import asyncio
import ipaddress
import logging
import socket
import re
from urllib.parse import urljoin, urlparse

import httpx
from bs4 import BeautifulSoup

logger = logging.getLogger(__name__)

PATTERNS = {
    "fake_urgency": {
        "name": "Fake Urgency",
        "weight": 20,
        "explanation": "Creates time pressure so you buy before thinking. Countdown timers and 'hurry' messages are often reset or fabricated.",
        "recommendation": "Ignore countdowns and 'hurry' banners. Real deals rarely vanish in minutes, so take time to compare prices.",
        "regex": [
            r"only \d+ (?:items? )?left", r"hurry(?: up)?", r"selling fast", r"(?:deal|offer|sale) ends? (?:in|soon|today)",
            r"limited[- ]time (?:offer|deal)", r"\d+ (?:people|others|users) (?:are )?(?:viewing|looking|watching|bought)",
            r"order (?:within|in the next)", r"today only", r"ends in \d", r"don'?t miss out", r"act now",
        ],
    },
    "scarcity": {
        "name": "Scarcity",
        "weight": 15,
        "explanation": "Claims that stock is running out to trigger fear of missing out, even when supply is plentiful.",
        "recommendation": "Treat low-stock alerts with caution. Check other sellers or come back later; items rarely sell out as claimed.",
        "regex": [
            r"few (?:items? )?(?:left|remaining)", r"last chance", r"almost (?:gone|sold out)", r"limited stock",
            r"low stock", r"in high demand", r"left in stock", r"while stocks? last", r"only a few left", r"selling out",
        ],
    },
    "hidden_costs": {
        "name": "Hidden Costs",
        "weight": 22,
        "explanation": "Extra fees are revealed late in checkout, making the final price higher than the advertised one.",
        "recommendation": "Always review the final order summary before paying. Compare the total price, not the headline price.",
        "regex": [
            r"convenience fee", r"extra charges?", r"handling (?:fee|charges?)", r"platform fee", r"packaging (?:fee|charges?)",
            r"service (?:fee|charges?)", r"delivery charges? (?:may )?apply", r"taxes? (?:extra|additional)",
            r"cod (?:fee|charges?)", r"additional (?:fee|charges?)", r"processing fee",
        ],
    },
    "confirm_shaming": {
        "name": "Confirm Shaming",
        "weight": 16,
        "explanation": "Guilt-trips you with emotionally loaded opt-out text so declining feels foolish.",
        "recommendation": "Decline offers you don't need without guilt. The wording is designed to manipulate, not to inform.",
        "regex": [
            r"no thanks,? i", r"i don'?t want (?:to save|savings|discounts?|deals?)", r"i'?d rather pay (?:full|more)",
            r"i (?:hate|don'?t like) (?:saving|deals|discounts)", r"no,? i prefer", r"i'?ll pay full price",
            r"no,? i don'?t (?:want|like)",
        ],
    },
    "forced_action": {
        "name": "Forced Actions",
        "weight": 13,
        "explanation": "Forces you to sign up, log in or install an app before you can do something that shouldn't need it.",
        "recommendation": "Look for guest checkout options and avoid sharing personal data just to browse or compare.",
        "regex": [
            r"login (?:required|to continue)", r"sign ?up to (?:continue|view|unlock|see|get)", r"log ?in to (?:continue|view|see|unlock|buy)",
            r"create an account to", r"download (?:the|our) app to", r"register to (?:continue|view)", r"sign in to (?:continue|view|see)",
        ],
    },
    "misleading_discount": {
        "name": "Misleading Discounts",
        "weight": 18,
        "explanation": "Inflated 'original' prices and huge percentage-off claims make ordinary prices look like bargains.",
        "recommendation": "Use price-history trackers and compare with other stores before trusting a big discount claim.",
        "regex": [
            r"flash sale", r"mega sale", r"(?:up ?to )?[5-9]\d\s?% ?off", r"lowest price ever", r"biggest sale",
            r"big billion", r"price drop", r"clearance sale", r"best price guaranteed", r"maha sale",
        ],
    },
}

GENERAL_RECS = [
    "Compare prices on at least two other stores before buying.",
    "Pause before purchasing: urgency and scarcity messages are designed to stop you thinking.",
]

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"

def site_name_from(url: str) -> str:
    host = urlparse(url).netloc or url
    host = host.replace("www.", "").split(":")[0]
    base = host.split(".")[0] if host else "Website"
    return base.capitalize()


def normalize_url(url: str) -> str:
    url = url.strip()
    if not re.match(r"^https?://", url, re.I):
        url = "https://" + url
    return url


def snippet_at(text: str, start: int, end: int) -> str:
    seps = ".!?|\n•·"
    s = max([text.rfind(c, max(0, start - 50), start) for c in seps] + [max(0, start - 50) - 1]) + 1
    e_candidates = [i for i in (text.find(c, end, end + 50) for c in seps) if i != -1]
    e = min(e_candidates) + 1 if e_candidates else min(len(text), end + 50)
    if s > 0 and s == start - 50 and " " in text[s:start]:
        s = text.index(" ", s) + 1
    if e == end + 50 and " " in text[end:e]:
        e = text.rindex(" ", end, e)
    return re.sub(r"\s+", " ", text[s:e]).strip()


def rule_detect(text: str) -> dict:
    found, used = {}, set()
    low = text.lower()
    for key, p in PATTERNS.items():
        ev = []
        for rx in p["regex"]:
            for m in re.finditer(rx, low):
                snippet = snippet_at(text, m.start(), m.end())
                if snippet.lower() not in used and all(m.group(0) not in x.lower() for x in ev):
                    used.add(snippet.lower())
                    ev.append(snippet)
                if len(ev) >= 4:
                    break
            if len(ev) >= 4:
                break
        if ev:
            found[key] = ev
    return found


BLOCK_MARKERS = ("captcha", "continue shopping", "maintenance", "access denied", "robot", "something went wrong")


def is_public_host(url: str) -> bool:
    host = urlparse(url).hostname or ""
    try:
        infos = socket.getaddrinfo(host, None)
    except Exception:
        return False
    for info in infos:
        ip = ipaddress.ip_address(info[4][0])
        if ip.is_private or ip.is_loopback or ip.is_link_local or ip.is_reserved or ip.is_multicast or ip.is_unspecified:
            return False
    return True


async def fetch_page(url: str) -> tuple[str, bool]:
    try:
        async with httpx.AsyncClient(follow_redirects=False, timeout=4.5, headers={
            "User-Agent": UA, "Accept-Language": "en-IN,en;q=0.9", "Accept": "text/html,application/xhtml+xml"}) as c:
            for _ in range(4):
                r = await c.get(url)
                if not r.is_redirect:
                    break
                url = str(r.next_request.url) if r.next_request else urljoin(url, r.headers.get("location", ""))
                if not await asyncio.to_thread(is_public_host, url):
                    return "", False
        soup = BeautifulSoup(r.text, "html.parser")
        for t in soup(["script", "style", "noscript", "svg"]):
            t.decompose()
        text = re.sub(r"\s+", " ", soup.get_text(" ")).strip()
        head = text.lower()[:3000]
        blocked = r.status_code >= 400 or len(text) < 50 or any(w in head for w in BLOCK_MARKERS)
        return text[:20000], not blocked
    except Exception as exc:
        logger.warning("fetch failed %s: %s", url, exc)
        return "", False


# Curated reference phrases commonly reported on these stores; used only when the live page blocks fetching.
REFERENCE_PROFILES = {
    "amazon": "Only 2 left in stock - order soon. Limited time deal. Deal ends in 05:12:44. Up to 70% off. Lowest price ever. "
              "Sign in to continue. No thanks, I don't want free delivery.",
    "flipkart": "Hurry, only a few left! Big Billion Days. Flash Sale up to 80% off. Platform fee applies. "
                "Selling fast. Login to continue. Price drop.",
    "myntra": "Hurry! Only 3 left. Deal ends in 02:15:09. Flat 60% off. Mega sale. Convenience fee at checkout. "
              "Few items left. Login to view offers.",
    "meesho": "Lowest price ever. 85% off. Only 1 left. Limited stock. Handling fee may apply. "
              "Download the app to continue. Selling out fast.",
}


def reference_profile(url: str) -> str:
    host = urlparse(url).netloc.lower()
    return next((v for k, v in REFERENCE_PROFILES.items() if k in host), "")


def make_summary(site: str, patterns: list, level: str, mode: str) -> str:
    if mode == "limited":
        return "The website blocked automated access, so only a limited check was possible. Upload a screenshot for a precise analysis."
    if not patterns:
        return f"No known dark pattern phrases were found on {site}. Still review the final price and policies before paying."
    names = ", ".join(p["name"] for p in patterns[:3])
    src = "its commonly reported interface phrases" if mode == "estimated" else "the analysed content"
    return f"{site} shows {len(patterns)} dark pattern categor{'y' if len(patterns) == 1 else 'ies'} in {src}, led by {names}. Overall risk is {level.lower()}."


def build_result(rules: dict, estimated: bool = False) -> dict:
    patterns, score = [], 0
    for k, ev in rules.items():
        cnt = len(ev)
        pts = PATTERNS[k]["weight"] + min(cnt - 1, 3) * 2
        score += pts
        patterns.append({"key": k, "name": PATTERNS[k]["name"], "evidence": ev[:5], "explanation": PATTERNS[k]["explanation"],
                         "recommendation": PATTERNS[k]["recommendation"], "points": pts, "count": cnt})
    if estimated:
        score = round(score * 0.8)
    score = min(100, score) if patterns else 6
    patterns.sort(key=lambda x: -x["points"])
    level = "Low" if score <= 30 else "Medium" if score <= 70 else "High"
    recs = [p["recommendation"] for p in patterns] + GENERAL_RECS
    return {"patterns": patterns, "risk_score": score, "risk_level": level, "recommendations": recs[:6], "pattern_count": len(patterns)}
