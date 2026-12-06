import asyncio
import logging
import os
import re
import time
from urllib.parse import urlparse
import uuid
from contextlib import suppress
from datetime import datetime, timezone
from pathlib import Path

from dotenv import load_dotenv
from fastapi import APIRouter, FastAPI, HTTPException, Query
from fastapi.responses import Response
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field
from pymongo import DESCENDING, IndexModel
from starlette.middleware.cors import CORSMiddleware

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

from detector import build_result, fetch_page, is_public_host, make_summary, normalize_url, reference_profile, rule_detect, site_name_from  # noqa: E402
from pdf_report import build_pdf  # noqa: E402

client = AsyncIOMotorClient(os.environ["MONGO_URL"])
db = client[os.environ["DB_NAME"]]
logger = logging.getLogger(__name__)
logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(name)s - %(levelname)s - %(message)s")

INDEXES = {
    "scans": [
        IndexModel([("id", 1)], name="id", unique=True),
        IndexModel([("device_id", 1), ("created_at", DESCENDING)], name="device_created"),
    ],
}


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logger.error("ensure_indexes(%s): %s", collection, exc)


app = FastAPI()
api = APIRouter(prefix="/api")
PROJ = {"_id": 0}


class UrlScanIn(BaseModel):
    url: str = Field(min_length=3, max_length=2048)
    device_id: str = Field(min_length=8, max_length=64)


class ShotScanIn(BaseModel):
    text: str = Field(max_length=50000)
    filename: str = Field(default="", max_length=255)
    device_id: str = Field(min_length=8, max_length=64)


async def save_scan(device_id: str, website: str, url: str, scan_type: str, result: dict, mode: str, started: float, extra=None) -> dict:
    doc = {"id": str(uuid.uuid4()), "device_id": device_id, "website_name": website, "url": url, "scan_type": scan_type,
           "analysis_mode": mode, "created_at": datetime.now(timezone.utc).isoformat(),
           "duration_ms": int((time.time() - started) * 1000), **result, **(extra or {})}
    await db.scans.insert_one(dict(doc))
    return doc


@api.get("/")
async def root():
    return {"message": "DarkShield API"}


@api.post("/scan/url")
async def scan_url(body: UrlScanIn):
    started = time.time()
    url = normalize_url(body.url)
    host = urlparse(url).hostname or ""
    if not re.fullmatch(r"[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}", host.lower()):
        raise HTTPException(400, "Please enter a valid website URL")
    if not await asyncio.to_thread(is_public_host, url):
        raise HTTPException(400, "This address can't be scanned. Enter a public website URL.")
    text, live = await fetch_page(url)
    rules = rule_detect(text) if text else {}
    mode = "live"
    ref = reference_profile(url)
    if not live or (ref and (len(rules) < 2 or len(text) < 1000)):
        if ref:
            ref_rules = rule_detect(ref)
            for k, v in ref_rules.items():
                rules.setdefault(k, v)
            mode = "estimated"
        else:
            mode = "live" if rules else "limited"
    result = build_result(rules, estimated=mode == "estimated")
    website = site_name_from(url)
    result["summary"] = make_summary(website, result["patterns"], result["risk_level"], mode)
    return await save_scan(body.device_id, website, url, "URL Scan", result, mode, started)


@api.post("/scan/screenshot")
async def scan_screenshot(body: ShotScanIn):
    started = time.time()
    text = body.text.strip()
    result = build_result(rule_detect(text))
    mode = "live" if text else "limited"
    result["summary"] = ("No readable text was found in this screenshot. Try a clearer, higher-resolution screenshot." if not text
                         else make_summary("This screenshot", result["patterns"], result["risk_level"], mode))
    return await save_scan(body.device_id, "Uploaded Screenshot", body.filename, "Screenshot Scan", result, mode, started,
                           {"extracted_text": text[:3000]})


@api.get("/scans")
async def list_scans(device_id: str = Query(...), limit: int = Query(100, le=200)):
    return await db.scans.find({"device_id": device_id}, PROJ).sort("created_at", -1).limit(limit).to_list(limit)


@api.get("/scans/{scan_id}")
async def get_scan(scan_id: str):
    doc = await db.scans.find_one({"id": scan_id}, PROJ)
    if not doc:
        raise HTTPException(404, "Scan not found")
    return doc


@api.delete("/scans/{scan_id}")
async def delete_scan(scan_id: str, device_id: str = Query(...)):
    r = await db.scans.delete_one({"id": scan_id, "device_id": device_id})
    if not r.deleted_count:
        raise HTTPException(404, "Scan not found")
    return {"deleted": 1}


@api.delete("/scans")
async def clear_scans(device_id: str = Query(...)):
    r = await db.scans.delete_many({"device_id": device_id})
    return {"deleted": r.deleted_count}


@api.get("/scans/{scan_id}/pdf")
async def scan_pdf(scan_id: str):
    doc = await db.scans.find_one({"id": scan_id}, PROJ)
    if not doc:
        raise HTTPException(404, "Scan not found")
    pdf = await asyncio.to_thread(build_pdf, doc)
    name = f"DarkShield_{doc['website_name'].replace(' ', '_')}_{scan_id[:8]}.pdf"
    return Response(pdf, media_type="application/pdf", headers={"Content-Disposition": f'attachment; filename="{name}"'})


app.include_router(api)
app.add_middleware(CORSMiddleware, allow_credentials=True, allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
                   allow_methods=["*"], allow_headers=["*"])


@app.on_event("startup")
async def startup():
    app.state.index_task = asyncio.create_task(ensure_indexes())


@app.on_event("shutdown")
async def shutdown():
    app.state.index_task.cancel()
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()
