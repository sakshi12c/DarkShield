# DarkShield — PRD
Tagline: Shop Smarter. Detect Deception.

## Original problem
Web app that analyses e-commerce URLs and screenshots for dark patterns (Fake Urgency, Scarcity, Hidden Costs, Confirm Shaming, Forced Actions, Misleading Discounts), scores risk (Low/Medium/High), shows a results dashboard (gauge, charts, pattern cards, recommendations), PDF reports, scan history, awareness quiz, presets (Amazon/Flipkart/Myntra/Meesho), Smart Buyer Checklist, About page. Premium glassmorphism/neumorphism cyber UI, palette #0F172A/#3B82F6/#8B5CF6/#06B6D4. Must work on any device.

## User decisions
- NO AI: rule-based detection engine; screenshot OCR runs in-browser (tesseract.js)
- Hero: remove "AI-powered" badge; only a "Start Scan" button
- Stack: React + FastAPI + MongoDB (platform), not Django/Bootstrap
- No login; history saved per device (localStorage device id)

## Architecture
- backend/detector.py: regex rules, sentence-trimmed evidence, scoring (weights 13-22 + extras, cap 100; 0-30 Low, 31-70 Medium, 71+ High), page fetch with SSRF guard (per redirect hop), curated reference profiles for preset sites that block bots (mode "estimated" x0.8)
- backend/server.py: /api/scan/url, /api/scan/screenshot (OCR text JSON), /api/scans CRUD, /api/scans/{id}/pdf (reportlab)
- frontend pages: Home, Scanner, Results, History, Quiz (8 Qs), Checklist, About

## Implemented (Dec 2026)
- All modules above; tested in 2 testing iterations (28/28 backend tests, all frontend flows, 5 viewports)

## Backlog
- P1: Browser extension; price-history check; share results card
- P2: Real-time monitoring of a store; more categories (subscription traps, nagging)
