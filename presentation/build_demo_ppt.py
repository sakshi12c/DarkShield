from ppt_common import (
    AMBER,
    BLUE,
    CARD,
    CYAN,
    GREEN,
    GREY,
    IMG,
    MSO_SHAPE,
    PP_ALIGN,
    RED,
    VIOLET,
    WHITE,
    Inches,
    bullets,
    image,
    prs,
    rect,
    slide,
    text,
)

TOTAL = 7


def demo_slide(num, kicker, title, notes):
    s = slide(0, kicker, title, notes)
    text(s, 11.6, 6.95, 1.1, 0.4, f"{num:02d} / {TOTAL:02d}", 11, GREY, align=PP_ALIGN.RIGHT, font="Consolas")
    return s


def cue(s, t):
    rect(s, 9.3, 0.5, 3.3, 0.5, "052E2B", GREEN)
    text(s, 9.3, 0.55, 3.3, 0.45, t, 12, GREEN, True, "Consolas", PP_ALIGN.CENTER)


# 1 Title (0:00-0:20)
s = slide(0, "", "", "(0:00-0:20) Hi, this is DarkShield, a web app that finds dark patterns (manipulative design) on shopping websites. In the next 5 minutes I'll show you how it works live.")
s.shapes.add_picture(IMG + "ppt_home.jpeg", Inches(6.6), Inches(1.3), width=Inches(6.3))
text(s, 0.8, 1.6, 6, 0.4, "LIVE DEMO · 5 MINUTES", 13, CYAN, True, "Consolas")
text(s, 0.8, 2.1, 6, 1.2, "DarkShield", 60, WHITE, True)
text(s, 0.8, 3.25, 6, 0.6, "Shop Smarter. Detect Deception.", 24, CYAN, True)
text(s, 0.8, 4.1, 5.6, 1.2, "Detect dark patterns in e-commerce websites from a URL or a screenshot.", 18, "CBD5E1")

# 2 Problem (0:20-0:50)
s = demo_slide(2, "Why it matters", "Shopping sites use tricks on you", "(0:20-0:50) Shopping sites use tricks like fake countdowns, 'only 1 left', surprise fees at checkout and guilt-trip buttons. DarkShield detects these 6 types automatically and scores how risky a page is.")
cats = [("Fake Urgency", '"Hurry up!"', RED), ("Scarcity", '"Only 1 left"', AMBER), ("Hidden Costs", '"Convenience fee"', RED),
        ("Confirm Shaming", '"No thanks, I don\'t want savings"', VIOLET), ("Forced Actions", '"Login required"', CYAN), ("Misleading Discounts", '"90% OFF"', BLUE)]
for i, (n, e, c) in enumerate(cats):
    x, y = 0.7 + (i % 3) * 4.05, 2.0 + (i // 3) * 2.2
    rect(s, x, y, 3.8, 1.9, CARD, "334155")
    rect(s, x, y, 0.12, 1.9, c, shape=MSO_SHAPE.RECTANGLE)
    text(s, x + 0.35, y + 0.3, 3.3, 0.5, n, 21, WHITE, True)
    text(s, x + 0.35, y + 0.95, 3.3, 0.8, e, 15, GREY)
text(s, 0.7, 6.4, 12, 0.5, "Result in under 10 seconds  ·  Risk score 0–100  ·  Low / Medium / High", 15, CYAN, True)

# 3 Demo URL (0:50-1:40)
s = demo_slide(3, "Demo step 1", "Scan a website in one click", "(0:50-1:40) DEMO: open the Scanner page. Click the Myntra preset (or paste any shopping URL). Point out the animated scanner: Scanning Website, Detecting Patterns, Calculating Risk, Preparing Results. It finishes in a few seconds.")
cue(s, "▶ SWITCH TO APP: /scanner")
image(s, "ppt_scanner.jpeg", 0.7, 1.9, 6.0)
image(s, "ppt_scanning.jpeg", 7.0, 1.9, 5.6, CYAN)
bullets(s, 0.7, 5.55, 12, ["Click a preset: Amazon · Flipkart · Myntra · Meesho  — or paste any URL"], 16)

# 4 Demo Results (1:40-2:40)
s = demo_slide(4, "Demo step 2", "Read the risk report", "(1:40-2:40) DEMO: on the results page show the circular risk gauge, the risk level, the radar and bar charts. Scroll to the pattern cards: each shows the exact phrase found and why it is manipulative, plus recommendations. Click Download PDF to show the report.")
cue(s, "▶ SHOW RESULTS + PDF")
image(s, "ppt_results.jpeg", 0.7, 1.9, 6.0)
image(s, "ppt_patterns.jpeg", 7.0, 1.9, 5.6, VIOLET)
bullets(s, 0.7, 5.55, 12, ["Risk gauge · charts · evidence for each pattern · recommendations · Download PDF"], 16)

# 5 Demo Screenshot (2:40-3:30)
s = demo_slide(5, "Demo step 3", "Analyse a screenshot", "(2:40-3:30) DEMO: switch to Screenshot Analyser. Drag in a screenshot of a product or checkout page. There is no typing: OCR reads the text automatically. Click Analyse Screenshot and show the new result with the extracted text.")
cue(s, "▶ UPLOAD A SCREENSHOT")
image(s, "ppt_shot.jpeg", 0.7, 1.9, 6.6)
bullets(s, 7.8, 2.1, 4.9, ["Drag & drop or Upload", "Preview appears instantly", "Click 'Analyse Screenshot'", "OCR reads the text for you", "Same risk report + PDF"], 18)

# 6 Demo extras (3:30-4:30)
s = demo_slide(6, "Demo step 4", "History · Quiz · Smart Buyer Checklist", "(3:30-4:30) DEMO: open History to show saved scans and delete one. Open the Quiz and answer one question to show the explanation. From a result, open the Smart Buyer Checklist, tick 4 items and show 'Safe to Proceed'.")
cue(s, "▶ HISTORY → QUIZ → CHECKLIST")
for i, (img, t, c) in enumerate([("ppt_history.jpeg", "Scan History", GREEN), ("ppt_quiz.jpeg", "Awareness Quiz (8 Qs)", AMBER), ("ppt_checklist.jpeg", "Smart Buyer Checklist", CYAN)]):
    x = 0.7 + i * 4.1
    image(s, img, x, 2.0, 3.8, c)
    text(s, x, 4.35, 3.8, 0.5, t, 16, WHITE, True)
text(s, 0.7, 5.2, 12, 1.2, ["Checklist:  Safe to Proceed  ·  Proceed with Caution  ·  High Risk", "Works on desktop, tablet, Android and iPhone."], 15, GREY)

# 7 Close (4:30-5:00)
s = demo_slide(7, "Wrap up", "Shop smarter with DarkShield", "(4:30-5:00) DarkShield detects dark patterns from URLs and screenshots in seconds, explains them and helps shoppers decide safely. Next we plan a browser extension and real-time monitoring. Thank you!")
for i, (v, l, c) in enumerate([("6", "pattern types", BLUE), ("< 10 s", "per scan", CYAN), ("PDF", "audit reports", VIOLET), ("5", "buyer checks", GREEN)]):
    x = 0.7 + i * 3.05
    rect(s, x, 2.0, 2.8, 2.0, CARD, c)
    text(s, x, 2.3, 2.8, 0.9, v, 40, c, True, align=PP_ALIGN.CENTER)
    text(s, x, 3.25, 2.8, 0.5, l, 16, "E2E8F0", align=PP_ALIGN.CENTER)
text(s, 0.7, 4.5, 12, 0.6, "Next: browser extension · real-time monitoring · more categories", 17, GREY)
text(s, 0.7, 5.5, 12, 0.8, "Thank you!  Questions?", 32, CYAN, True)

prs.save("/app/frontend/public/DarkShield_Demo_5min.pptx")
print("saved")
