# DarkShield API regression tests: URL scan, screenshot scan, history CRUD, PDF
import os
import time
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL").rstrip("/")
DEVICE = f"TEST_dev_{uuid.uuid4().hex[:8]}"
OTHER = f"TEST_dev_{uuid.uuid4().hex[:8]}"
SAMPLE = "/app/tests/sample_shot.png"
KEYS = {"fake_urgency", "scarcity", "hidden_costs", "confirm_shaming", "forced_action", "misleading_discount"}
created = []


@pytest.fixture(scope="module", autouse=True)
def cleanup():
    yield
    for d in (DEVICE, OTHER):
        requests.delete(f"{BASE_URL}/api/scans", params={"device_id": d})


def _check_result(d):
    for k in ["id", "website_name", "scan_type", "risk_score", "risk_level", "patterns", "recommendations", "analysis_mode", "pattern_count"]:
        assert k in d, k
    assert "_id" not in d
    assert 0 <= d["risk_score"] <= 100
    assert d["risk_level"] in ("Low", "Medium", "High")
    assert d["analysis_mode"] in ("live", "estimated", "limited")
    assert len(d["recommendations"]) > 0
    for p in d["patterns"]:
        assert p["key"] in KEYS


# URL scan
@pytest.mark.parametrize("url", ["https://www.amazon.in", "https://www.flipkart.com", "https://www.myntra.com",
                                 "https://www.meesho.com", "example.com"])
def test_scan_url(url):
    preset = "example" not in url
    t = time.time()
    r = requests.post(f"{BASE_URL}/api/scan/url", json={"url": url, "device_id": DEVICE}, timeout=30)
    el = time.time() - t
    assert r.status_code == 200, r.text
    d = r.json()
    _check_result(d)
    assert d["scan_type"] == "URL Scan"
    created.append(d["id"])
    print(f"{url}: {el:.1f}s mode={d['analysis_mode']} score={d['risk_score']} site={d['website_name']} patterns={[p['key'] for p in d['patterns']]}")
    if preset:
        assert d["analysis_mode"] == "estimated", d["analysis_mode"]
        assert len(d["patterns"]) >= 3
        assert d["risk_level"] in ("Medium", "High"), d["risk_level"]
    else:
        assert d["analysis_mode"] == "live" and d["risk_level"] == "Low"
    assert el < 10


def test_scan_url_invalid():
    r = requests.post(f"{BASE_URL}/api/scan/url", json={"url": "notaurl", "device_id": DEVICE})
    assert r.status_code == 400


# Screenshot scan (JSON text from in-browser OCR)
SHOT_TEXT = "FLASH SALE - 90% OFF\nOnly 2 left in stock! Hurry up\nConvenience fee Rs 49 added\nNo thanks, I dont want savings\nLogin required to continue"


def test_scan_screenshot():
    t = time.time()
    r = requests.post(f"{BASE_URL}/api/scan/screenshot", json={"text": SHOT_TEXT, "filename": "sample_shot.png", "device_id": DEVICE}, timeout=30)
    el = time.time() - t
    assert r.status_code == 200, r.text
    d = r.json()
    _check_result(d)
    assert d["scan_type"] == "Screenshot Scan"
    assert d["analysis_mode"] == "live"
    assert d["url"] == "sample_shot.png"
    assert d["extracted_text"] == SHOT_TEXT
    keys = {p["key"] for p in d["patterns"]}
    print(f"screenshot: keys={keys} score={d['risk_score']}")
    assert {"fake_urgency", "scarcity", "hidden_costs", "confirm_shaming", "forced_action", "misleading_discount"} <= keys
    created.append(d["id"])
    assert el < 12


def test_scan_screenshot_empty_text():
    r = requests.post(f"{BASE_URL}/api/scan/screenshot", json={"text": "   ", "filename": "x.png", "device_id": DEVICE})
    assert r.status_code == 200
    d = r.json()
    assert d["analysis_mode"] == "limited" and d["patterns"] == []
    created.append(d["id"])


def test_scan_screenshot_missing_fields():
    r = requests.post(f"{BASE_URL}/api/scan/screenshot", json={"filename": "x.png"})
    assert r.status_code == 422


# History
def test_list_isolated_per_device():
    r = requests.post(f"{BASE_URL}/api/scan/url", json={"url": "example.org", "device_id": OTHER}, timeout=30)
    assert r.status_code == 200
    other_id = r.json()["id"]
    mine = requests.get(f"{BASE_URL}/api/scans", params={"device_id": DEVICE}).json()
    ids = [s["id"] for s in mine]
    assert other_id not in ids
    assert all(s["device_id"] == DEVICE for s in mine)
    assert set(created).issubset(set(ids))
    # sorted desc
    dates = [s["created_at"] for s in mine]
    assert dates == sorted(dates, reverse=True)


def test_get_scan_and_404():
    sid = created[0]
    r = requests.get(f"{BASE_URL}/api/scans/{sid}")
    assert r.status_code == 200 and r.json()["id"] == sid
    assert requests.get(f"{BASE_URL}/api/scans/nonexistent-id").status_code == 404


def test_pdf():
    for sid in created[:1] + created[-1:]:
        r = requests.get(f"{BASE_URL}/api/scans/{sid}/pdf")
        assert r.status_code == 200
        assert r.headers["content-type"].startswith("application/pdf")
        assert r.content[:4] == b"%PDF"
        assert "attachment" in r.headers.get("content-disposition", "")
    assert requests.get(f"{BASE_URL}/api/scans/nope/pdf").status_code == 404


def test_delete_scan():
    sid = created.pop()
    # wrong device can't delete
    assert requests.delete(f"{BASE_URL}/api/scans/{sid}", params={"device_id": OTHER}).status_code == 404
    r = requests.delete(f"{BASE_URL}/api/scans/{sid}", params={"device_id": DEVICE})
    assert r.status_code == 200
    assert requests.get(f"{BASE_URL}/api/scans/{sid}").status_code == 404


def test_clear_scans():
    r = requests.delete(f"{BASE_URL}/api/scans", params={"device_id": DEVICE})
    assert r.status_code == 200 and r.json()["deleted"] >= 1
    assert requests.get(f"{BASE_URL}/api/scans", params={"device_id": DEVICE}).json() == []


# SSRF and input validation (iteration 2)
@pytest.mark.parametrize("url", ["http://127.0.0.1:8001/api/", "http://localhost:8001/api/", "http://10.0.0.1/",
                                 "http://169.254.169.254/latest/meta-data/", "http://192.168.1.1", "http://[::1]/",
                                 "http://0.0.0.0/", "http://2130706433/", "http://localtest.me/"])
def test_ssrf_blocked(url):
    r = requests.post(f"{BASE_URL}/api/scan/url", json={"url": url, "device_id": DEVICE}, timeout=15)
    assert r.status_code == 400, (url, r.status_code, r.text[:200])


@pytest.mark.parametrize("dev", ["", "short", "x" * 65])
def test_device_id_length(dev):
    r = requests.post(f"{BASE_URL}/api/scan/url", json={"url": "example.com", "device_id": dev})
    assert r.status_code == 422
    r = requests.post(f"{BASE_URL}/api/scan/screenshot", json={"text": "hi", "device_id": dev})
    assert r.status_code == 422


def test_url_max_length():
    r = requests.post(f"{BASE_URL}/api/scan/url", json={"url": "https://example.com/" + "a" * 2100, "device_id": DEVICE})
    assert r.status_code == 422


def test_snippets_word_boundaries():
    text = "Welcome to our shop. Only 2 left in stock! Hurry up now. We add a convenience fee of Rs 49 at the end. No thanks, I dont want savings."
    r = requests.post(f"{BASE_URL}/api/scan/screenshot", json={"text": text, "device_id": DEVICE}, timeout=15)
    d = r.json()
    words = set(text.replace(".", " ").replace("!", " ").replace(",", " ").split())
    for p in d["patterns"]:
        for ev in p["evidence"]:
            print(p["key"], "->", repr(ev))
            toks = ev.replace(".", " ").replace("!", " ").replace(",", " ").split()
            assert toks[0] in words and toks[-1] in words, ev
