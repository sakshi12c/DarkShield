from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN
from pptx.util import Inches, Pt

IMG = "/app/presentation/img/"
BG, CARD, BLUE, CYAN, VIOLET = "0F172A", "1E293B", "3B82F6", "06B6D4", "8B5CF6"
GREEN, AMBER, RED, WHITE, GREY = "22C55E", "F59E0B", "EF4444", "FFFFFF", "94A3B8"

prs = Presentation()
prs.slide_width, prs.slide_height = Inches(13.333), Inches(7.5)
BLANK = prs.slide_layouts[6]


def rgb(h):
    return RGBColor.from_string(h)


def rect(s, x, y, w, h, fill, line=None, shape=MSO_SHAPE.ROUNDED_RECTANGLE):
    r = s.shapes.add_shape(shape, Inches(x), Inches(y), Inches(w), Inches(h))
    r.fill.solid(); r.fill.fore_color.rgb = rgb(fill)
    if line:
        r.line.color.rgb = rgb(line); r.line.width = Pt(1)
    else:
        r.line.fill.background()
    if shape == MSO_SHAPE.ROUNDED_RECTANGLE:
        r.adjustments[0] = 0.08
    r.shadow.inherit = False
    return r


def text(s, x, y, w, h, t, size=18, color=WHITE, bold=False, font="Segoe UI", align=PP_ALIGN.LEFT):
    tb = s.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame; tf.word_wrap = True
    lines = t if isinstance(t, list) else [t]
    for i, ln in enumerate(lines):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = align
        r = p.add_run(); r.text = ln
        r.font.size = Pt(size); r.font.bold = bold; r.font.color.rgb = rgb(color); r.font.name = font
        p.space_after = Pt(6)
    return tb


def bullets(s, x, y, w, items, size=17, dot=CYAN):
    for i, it in enumerate(items):
        yy = y + i * 0.62
        d = s.shapes.add_shape(MSO_SHAPE.OVAL, Inches(x), Inches(yy + 0.13), Inches(0.14), Inches(0.14))
        d.fill.solid(); d.fill.fore_color.rgb = rgb(dot); d.line.fill.background()
        text(s, x + 0.3, yy, w - 0.3, 0.6, it, size, "E2E8F0")


def slide(num, kicker, title, notes):
    s = prs.slides.add_slide(BLANK)
    s.background.fill.solid(); s.background.fill.fore_color.rgb = rgb(BG)
    glow = s.shapes.add_shape(MSO_SHAPE.OVAL, Inches(9.5), Inches(-2.5), Inches(6), Inches(6))
    glow.fill.solid(); glow.fill.fore_color.rgb = rgb("172554"); glow.line.fill.background()
    rect(s, 0, 0, 13.333, 0.08, BLUE, shape=MSO_SHAPE.RECTANGLE)
    if title:
        text(s, 0.7, 0.45, 9, 0.4, kicker.upper(), 12, CYAN, True, "Consolas")
        text(s, 0.7, 0.8, 11.5, 0.9, title, 34, WHITE, True)
    text(s, 0.7, 6.95, 6, 0.4, "DarkShield  ·  Shop Smarter. Detect Deception.", 11, GREY)
    if num:
        text(s, 11.6, 6.95, 1.1, 0.4, f"{num:02d} / 10", 11, GREY, align=PP_ALIGN.RIGHT, font="Consolas")
    s.notes_slide.notes_text_frame.text = notes
    return s


def image(s, name, x, y, w, border=BLUE):
    rect(s, x - 0.06, y - 0.06, w + 0.12, w * 810 / 1440 + 0.12, CARD, border)
    s.shapes.add_picture(IMG + name, Inches(x), Inches(y), width=Inches(w))


