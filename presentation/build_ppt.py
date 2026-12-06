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

# 1 Title
s = slide(0, "", "", "(20 sec) Good morning. Our project is 'Analysis of Dark Patterns in E-Commerce Websites'. We built DarkShield, a web app that finds manipulative design on shopping sites. Shop smarter, detect deception.")
s.shapes.add_picture(IMG + "ppt_home.jpeg", Inches(6.6), Inches(1.3), width=Inches(6.3))
text(s, 0.8, 1.6, 6, 0.4, "FINAL YEAR PROJECT PRESENTATION", 13, CYAN, True, "Consolas")
text(s, 0.8, 2.1, 6, 1.2, "DarkShield", 60, WHITE, True)
text(s, 0.8, 3.25, 6, 0.6, "Shop Smarter. Detect Deception.", 24, CYAN, True)
text(s, 0.8, 4.1, 5.6, 1.2, "Analysis of Dark Patterns in E-Commerce Websites", 20, "CBD5E1")
rect(s, 0.8, 5.3, 2.6, 0.55, BLUE)
text(s, 0.8, 5.36, 2.6, 0.5, "Live web application", 14, WHITE, True, align=PP_ALIGN.CENTER)

# 2 Problem
s = slide(2, "The problem", "What are dark patterns?", "(35 sec) Dark patterns are deceptive design tricks that push shoppers into decisions they would not normally make. DarkShield detects six common types: fake urgency, scarcity, hidden costs, confirm shaming, forced actions and misleading discounts. Most shoppers don't notice them.")
text(s, 0.7, 1.75, 11.8, 0.8, "Deceptive design techniques that manipulate users into decisions they would not normally make.", 18, "CBD5E1")
cats = [("Fake Urgency", '"Only 1 item left", "Hurry up"', RED), ("Scarcity", '"Few items remaining", "Last chance"', AMBER),
        ("Hidden Costs", '"Convenience fee", "Extra charges"', RED), ("Confirm Shaming", '"No thanks, I don\'t want savings"', VIOLET),
        ("Forced Actions", '"Login required", "Sign up to continue"', CYAN), ("Misleading Discounts", '"Flash Sale", "90% OFF"', BLUE)]
for i, (n, e, c) in enumerate(cats):
    x, y = 0.7 + (i % 3) * 4.05, 2.7 + (i // 3) * 2.0
    rect(s, x, y, 3.8, 1.75, CARD, "334155")
    rect(s, x, y, 0.12, 1.75, c, shape=MSO_SHAPE.RECTANGLE)
    text(s, x + 0.35, y + 0.25, 3.3, 0.5, n, 20, WHITE, True)
    text(s, x + 0.35, y + 0.85, 3.3, 0.8, e, 14, GREY)

# 3 Objectives
s = slide(3, "Objectives", "Why DarkShield?", "(25 sec) Our objectives: detect dark patterns automatically, increase awareness, promote ethical shopping, generate PDF reports and help users make informed decisions. The user just gives a URL or a screenshot.")
bullets(s, 0.8, 2.0, 6.2, ["Detect dark patterns automatically", "Increase customer awareness", "Promote ethical shopping", "Generate professional PDF reports", "Help users make informed buying decisions"], 20)
rect(s, 7.4, 1.9, 5.2, 4.4, CARD, "334155")
text(s, 7.8, 2.15, 4.6, 0.4, "USER FLOW", 12, CYAN, True, "Consolas")
for i, st in enumerate(["Enter URL / Upload screenshot", "Animated scan (< 10 s)", "Risk score + detected patterns", "PDF report & Smart Buyer Checklist"]):
    yy = 2.7 + i * 0.88
    c = rect(s, 7.8, yy, 0.55, 0.55, [BLUE, CYAN, VIOLET, GREEN][i], shape=MSO_SHAPE.OVAL)
    text(s, 7.8, yy + 0.08, 0.55, 0.4, str(i + 1), 15, WHITE, True, align=PP_ALIGN.CENTER)
    text(s, 8.55, yy + 0.07, 3.9, 0.5, st, 16, "E2E8F0")

# 4 Tech & architecture
s = slide(4, "Technology", "Tech stack & architecture", "(35 sec) Frontend is React with Tailwind CSS and Framer Motion for the premium 3D glass UI. Backend is Python FastAPI with MongoDB to store scan history. Detection is a rule-based engine, no AI. Screenshot text is read in the browser using Tesseract OCR, and PDFs are generated with ReportLab.")
stack = [("Frontend", "React · JavaScript · Tailwind CSS · Framer Motion · Recharts", BLUE),
         ("Backend", "Python · FastAPI · BeautifulSoup page reader", VIOLET),
         ("Database", "MongoDB — scan history per device", GREEN),
         ("OCR", "Tesseract.js — text read from screenshot in the browser", CYAN),
         ("Reports", "ReportLab — downloadable PDF audit reports", AMBER)]
for i, (k, v, c) in enumerate(stack):
    y = 1.9 + i * 0.92
    rect(s, 0.7, y, 6.6, 0.78, CARD, "334155")
    rect(s, 0.7, y, 0.12, 0.78, c, shape=MSO_SHAPE.RECTANGLE)
    text(s, 1.0, y + 0.18, 1.6, 0.5, k, 16, c, True)
    text(s, 2.6, y + 0.2, 4.6, 0.5, v, 13, "E2E8F0")
rect(s, 7.8, 1.9, 4.8, 4.5, CARD, CYAN)
text(s, 8.15, 2.1, 4.2, 0.4, "DETECTION ENGINE (RULE-BASED)", 12, CYAN, True, "Consolas")
bullets(s, 8.15, 2.65, 4.3, ["Reads page text or OCR text", "Matches 60+ phrase rules", "Extracts quoted evidence", "Weights each category", "Score 0–100 → risk level"], 15, VIOLET)

# 5 URL scanner
s = slide(5, "Feature 1", "URL Scanner + one-click presets", "(30 sec) In URL mode the user pastes any shopping link or clicks a preset: Amazon, Flipkart, Myntra or Meesho. An animated scanner shows four steps: scanning website, detecting patterns, calculating risk and preparing results. It finishes in under 10 seconds.")
image(s, "ppt_scanner.jpeg", 0.7, 1.9, 6.0)
image(s, "ppt_scanning.jpeg", 7.0, 1.9, 5.6, CYAN)
text(s, 0.7, 5.5, 12, 1.2, ["Large URL input · Amazon / Flipkart / Myntra / Meesho presets · Animated 4-step scanner", "Sites that block automated reading use a reference profile of commonly reported phrases (clearly labelled)."], 14, GREY)

# 6 Screenshot
s = slide(6, "Feature 2", "Screenshot Analyser (OCR)", "(30 sec) In Screenshot mode there are no text boxes. The user drags and drops or uploads a screenshot, sees a preview and clicks Analyse. OCR extracts the text automatically and the same detection engine runs on it.")
image(s, "ppt_shot.jpeg", 0.7, 1.9, 6.6)
bullets(s, 7.8, 2.1, 4.9, ["Drag & drop zone + Upload button", "Instant image preview", "One-click 'Analyse Screenshot'", "OCR extracts text automatically", "No manual text entry fields"], 18)

# 7 Scoring
s = slide(7, "Risk calculation", "How the risk score works", "(30 sec) Each pattern category has a weight based on how harmful it is. Hidden costs carry the most. Extra instances add points, capped at 100. 0 to 30 is low risk, 31 to 70 medium, above 70 high, shown in green, amber and red.")
rows = [("Hidden Costs", 22, RED), ("Fake Urgency", 20, RED), ("Misleading Discounts", 18, BLUE), ("Confirm Shaming", 16, VIOLET), ("Scarcity", 15, AMBER), ("Forced Actions", 13, CYAN)]
for i, (n, w, c) in enumerate(rows):
    y = 1.95 + i * 0.68
    text(s, 0.7, y, 3.2, 0.5, n, 16, "E2E8F0")
    rect(s, 3.9, y + 0.1, 3.4, 0.32, "1E293B", shape=MSO_SHAPE.ROUNDED_RECTANGLE)
    rect(s, 3.9, y + 0.1, 3.4 * w / 22, 0.32, c, shape=MSO_SHAPE.ROUNDED_RECTANGLE)
    text(s, 7.4, y, 1, 0.5, f"{w} pts", 14, GREY, font="Consolas")
text(s, 0.7, 6.1, 7, 0.5, "+2 pts per extra instance · capped at 100", 13, GREY)
for i, (lv, rng, c) in enumerate([("Low Risk", "0 – 30", GREEN), ("Medium Risk", "31 – 70", AMBER), ("High Risk", "71 – 100", RED)]):
    y = 1.95 + i * 1.45
    rect(s, 8.9, y, 3.7, 1.2, CARD, c)
    text(s, 9.2, y + 0.15, 3.2, 0.5, lv, 20, c, True)
    text(s, 9.2, y + 0.62, 3.2, 0.5, rng, 16, "E2E8F0", font="Consolas")

# 8 Results
s = slide(8, "Feature 3", "Results dashboard & PDF report", "(35 sec) Every scan produces a results dashboard: website name, scan type, an animated circular risk gauge, radar and bar charts, cards for each pattern with the exact evidence and explanation, and recommendations. One click downloads a professional PDF report. For example Myntra scores 75, high risk, with fake urgency like 'Only 3 left'.")
image(s, "ppt_results.jpeg", 0.7, 1.9, 6.0)
image(s, "ppt_patterns.jpeg", 7.0, 1.9, 5.6, VIOLET)
text(s, 0.7, 5.5, 12, 1.2, ["Circular animated gauge · Radar + bar charts · Pattern cards with evidence · Recommendations", "Download PDF: scan date, URL, risk score, risk level, detected patterns, recommendations"], 14, GREY)

# 9 Awareness
s = slide(9, "Features 4–6", "History · Awareness Quiz · Smart Buyer Checklist", "(30 sec) Scan history stores URL, date, severity, score and pattern count, with view and delete. The awareness quiz has 8 questions with explanations, final score and awareness level. The Smart Buyer Checklist has 5 checks and returns Safe to Proceed, Proceed with Caution or High Risk.")
for i, (img, t, c) in enumerate([("ppt_history.jpeg", "Scan History — view & delete", GREEN), ("ppt_quiz.jpeg", "Awareness Quiz — 8 questions", AMBER), ("ppt_checklist.jpeg", "Smart Buyer Checklist — 5 checks", CYAN)]):
    x = 0.7 + i * 4.1
    image(s, img, x, 2.0, 3.8, c)
    text(s, x, 4.35, 3.8, 0.5, t, 15, WHITE, True)
text(s, 0.7, 5.1, 12, 1.4, ["Checklist results:  Safe to Proceed (4–5 checks)  ·  Proceed with Caution (2–3)  ·  High Risk (0–1)", "Fully responsive — desktop, laptop, tablet, Android and iPhone."], 15, GREY)

# 10 Conclusion
s = slide(10, "Conclusion", "Conclusion & future scope", "(20 sec) To conclude, DarkShield is a complete, responsive app that detects dark patterns through URL and screenshot analysis and raises shopper awareness. In future we plan AI-based detection, a browser extension, real-time monitoring and more categories. Thank you, we are happy to take questions.")
rect(s, 0.7, 1.9, 5.9, 4.3, CARD, GREEN)
text(s, 1.0, 2.1, 5.3, 0.4, "ACHIEVED", 12, GREEN, True, "Consolas")
bullets(s, 1.0, 2.6, 5.4, ["URL + screenshot analysis in < 10 s", "6 dark pattern categories detected", "Risk score, charts & PDF reports", "History, quiz & buyer checklist", "Premium responsive UI"], 16, GREEN)
rect(s, 6.9, 1.9, 5.7, 4.3, CARD, VIOLET)
text(s, 7.2, 2.1, 5.1, 0.4, "FUTURE SCOPE", 12, VIOLET, True, "Consolas")
bullets(s, 7.2, 2.6, 5.2, ["AI-based detection", "Browser extension", "Real-time monitoring", "More dark pattern categories"], 16, VIOLET)
text(s, 0.7, 6.3, 12, 0.6, "Thank you!  Questions?", 24, CYAN, True)

prs.save("/app/frontend/public/DarkShield_Presentation.pptx")
print("saved")
