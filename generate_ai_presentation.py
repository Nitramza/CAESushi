from pathlib import Path
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.util import Inches, Pt

OUT = Path("Artificial_Intelligence_and_Digital_Content.pptx")

WIDTH = Inches(13.333)
HEIGHT = Inches(7.5)

NAVY = RGBColor(18, 28, 46)
INK = RGBColor(29, 39, 55)
WHITE = RGBColor(248, 250, 252)
PAPER = RGBColor(241, 245, 249)
CYAN = RGBColor(26, 196, 211)
BLUE = RGBColor(62, 104, 255)
CORAL = RGBColor(255, 111, 97)
YELLOW = RGBColor(250, 200, 72)
MUTED = RGBColor(100, 116, 139)
LINE = RGBColor(203, 213, 225)

prs = Presentation()
prs.slide_width = WIDTH
prs.slide_height = HEIGHT
prs.core_properties.title = "Artificial Intelligence and the Future of Digital Content"
prs.core_properties.subject = "An English presentation about generative AI, social media, and digital content"
prs.core_properties.author = "Martin"

blank = prs.slide_layouts[6]


def rect(slide, x, y, w, h, fill, radius=False, line=None, transparency=0):
    shape_type = MSO_SHAPE.ROUNDED_RECTANGLE if radius else MSO_SHAPE.RECTANGLE
    shape = slide.shapes.add_shape(shape_type, x, y, w, h)
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill
    shape.fill.transparency = transparency
    shape.line.color.rgb = line or fill
    return shape


def add_text(slide, text, x, y, w, h, size=20, color=INK, bold=False,
             font="Aptos Display", align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.TOP,
             margin=0.03, italic=False):
    box = slide.shapes.add_textbox(x, y, w, h)
    frame = box.text_frame
    frame.clear()
    frame.margin_left = Inches(margin)
    frame.margin_right = Inches(margin)
    frame.margin_top = Inches(margin)
    frame.margin_bottom = Inches(margin)
    frame.vertical_anchor = valign
    paragraph = frame.paragraphs[0]
    paragraph.alignment = align
    run = paragraph.add_run()
    run.text = text
    run.font.name = font
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.italic = italic
    run.font.color.rgb = color
    return box


def add_multiline(slide, lines, x, y, w, h, size=19, color=INK, bullet=False,
                  bold_first=False, spacing=12):
    box = slide.shapes.add_textbox(x, y, w, h)
    frame = box.text_frame
    frame.clear()
    frame.word_wrap = True
    frame.margin_left = Inches(0.05)
    frame.margin_right = Inches(0.05)
    for idx, text in enumerate(lines):
        paragraph = frame.paragraphs[0] if idx == 0 else frame.add_paragraph()
        paragraph.text = text
        paragraph.font.name = "Aptos"
        paragraph.font.size = Pt(size)
        paragraph.font.color.rgb = color
        paragraph.space_after = Pt(spacing)
        if bullet:
            paragraph.text = "•  " + paragraph.text
        if bold_first and idx == 0:
            paragraph.font.bold = True
    return box


def slide_base(section, number, dark=False):
    slide = prs.slides.add_slide(blank)
    background = slide.background.fill
    background.solid()
    background.fore_color.rgb = NAVY if dark else PAPER
    add_text(slide, section.upper(), Inches(0.62), Inches(0.3), Inches(5), Inches(0.3),
             10, CYAN if dark else BLUE, True, margin=0)
    add_text(slide, f"{number:02d}", Inches(12.0), Inches(0.25), Inches(0.65), Inches(0.3),
             10, WHITE if dark else MUTED, True, align=PP_ALIGN.RIGHT, margin=0)
    rect(slide, Inches(0.62), Inches(7.18), Inches(0.8), Inches(0.04), CYAN if dark else BLUE)
    return slide


def title(slide, text, dark=False, width=11.8):
    add_text(slide, text, Inches(0.62), Inches(0.72), Inches(width), Inches(0.85),
             30, WHITE if dark else INK, True, margin=0)


def circle(slide, cx, cy, diameter, fill, text="", text_color=WHITE, size=18):
    shape = slide.shapes.add_shape(MSO_SHAPE.OVAL, cx, cy, diameter, diameter)
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill
    shape.line.color.rgb = fill
    if text:
        frame = shape.text_frame
        frame.clear()
        frame.vertical_anchor = MSO_ANCHOR.MIDDLE
        paragraph = frame.paragraphs[0]
        paragraph.alignment = PP_ALIGN.CENTER
        run = paragraph.add_run()
        run.text = text
        run.font.name = "Aptos Display"
        run.font.size = Pt(size)
        run.font.bold = True
        run.font.color.rgb = text_color
    return shape


def media_placeholder(slide, x, y, w, h, label, accent=CYAN):
    shape = rect(slide, x, y, w, h, WHITE, True, LINE)
    shape.line.width = Pt(1.4)
    rect(slide, x, y, Inches(0.12), h, accent, True)
    circle(slide, x + w / 2 - Inches(0.38), y + h / 2 - Inches(0.48), Inches(0.76), NAVY, "▶", WHITE, 22)
    add_text(slide, label, x + Inches(0.35), y + Inches(0.25), w - Inches(0.7), Inches(0.35),
             11, accent, True, align=PP_ALIGN.CENTER, margin=0)
    add_text(slide, "INSERT VIDEO / IMAGE", x + Inches(0.35), y + h - Inches(0.52), w - Inches(0.7),
             Inches(0.25), 9, MUTED, True, align=PP_ALIGN.CENTER, margin=0)


# 1. Cover
slide = slide_base("Opening", 1, dark=True)
rect(slide, Inches(8.85), Inches(0), Inches(4.48), Inches(7.5), BLUE)
for x, y, d, c in [
    (9.35, 1.08, 1.45, CYAN), (10.92, 2.1, 0.84, YELLOW), (9.72, 3.65, 2.02, CORAL),
    (11.55, 4.82, 1.12, CYAN), (9.1, 5.63, 0.58, WHITE)
]:
    circle(slide, Inches(x), Inches(y), Inches(d), c)
add_text(slide, "ARTIFICIAL INTELLIGENCE", Inches(0.7), Inches(1.15), Inches(7.6), Inches(0.35), 13, CYAN, True, margin=0)
add_text(slide, "and the Future of\nDigital Content", Inches(0.67), Inches(1.63), Inches(7.65), Inches(1.75), 37, WHITE, True, margin=0)
add_text(slide, "A look at how AI is changing what we create, watch, and believe.", Inches(0.72), Inches(3.65), Inches(6.7), Inches(0.75), 18, RGBColor(188, 203, 222), margin=0)
add_text(slide, "Martin  •  English Presentation", Inches(0.72), Inches(5.55), Inches(5.8), Inches(0.35), 13, WHITE, True, margin=0)
add_text(slide, "Good morning, everyone. My name is Martin.", Inches(0.72), Inches(6.13), Inches(6.9), Inches(0.4), 14, CYAN, italic=True, margin=0)

# 2. Audience hook
slide = slide_base("Audience check-in", 2)
title(slide, "Have you seen AI content online?")
add_text(slide, "Think about TikTok, Instagram, Facebook, or YouTube.", Inches(0.64), Inches(1.55), Inches(10.2), Inches(0.42), 18, MUTED, margin=0)
for idx, (label, icon, c) in enumerate([
    ("Funny videos", "▶", BLUE), ("Unusual images", "▧", CYAN), ("Voices or music", "♪", CORAL), ("AI stories", "Aa", YELLOW)
]):
    x = 0.68 + idx * 3.05
    rect(slide, Inches(x), Inches(2.45), Inches(2.55), Inches(2.25), WHITE, True, LINE)
    circle(slide, Inches(x + 0.78), Inches(2.75), Inches(1.0), c, icon, NAVY if c == YELLOW else WHITE, 21)
    add_text(slide, label, Inches(x + 0.28), Inches(4.0), Inches(2.0), Inches(0.4), 16, INK, True, align=PP_ALIGN.CENTER, margin=0)
add_text(slide, "QUESTION", Inches(0.7), Inches(5.48), Inches(1.2), Inches(0.27), 10, CORAL, True, margin=0)
add_text(slide, "What kind of AI content do you remember seeing?", Inches(0.68), Inches(5.78), Inches(10.7), Inches(0.58), 24, INK, True, margin=0)

# 3. Before AI comparison
slide = slide_base("Then & now", 3)
title(slide, "What did social media look like before?")
media_placeholder(slide, Inches(0.68), Inches(1.68), Inches(5.72), Inches(3.7), "PRE-AI SOCIAL MEDIA CLIP", BLUE)
media_placeholder(slide, Inches(6.87), Inches(1.68), Inches(5.72), Inches(3.7), "RECENT AI-GENERATED CLIP", CORAL)
add_text(slide, "Human-made content", Inches(0.9), Inches(5.72), Inches(5.2), Inches(0.42), 19, BLUE, True, align=PP_ALIGN.CENTER, margin=0)
add_text(slide, "AI-generated content", Inches(7.1), Inches(5.72), Inches(5.2), Inches(0.42), 19, CORAL, True, align=PP_ALIGN.CENTER, margin=0)
add_text(slide, "Can you recognize the difference?", Inches(2.78), Inches(6.32), Inches(7.8), Inches(0.42), 20, INK, True, align=PP_ALIGN.CENTER, margin=0)

# 4. Roadmap
slide = slide_base("Presentation map", 4, dark=True)
title(slide, "Where are we going?", dark=True)
steps = [
    ("01", "UNDERSTAND AI", "What is artificial intelligence?", CYAN),
    ("02", "SEE THE CHANGE", "How did digital content evolve?", BLUE),
    ("03", "QUESTION REALITY", "Can we still trust what we see?", CORAL),
]
for idx, (num, heading, body, color) in enumerate(steps):
    x = 0.75 + idx * 4.18
    rect(slide, Inches(x), Inches(2.05), Inches(3.72), Inches(3.55), RGBColor(31, 45, 68), True, RGBColor(55, 72, 100))
    circle(slide, Inches(x + 0.28), Inches(2.35), Inches(0.76), color, num, NAVY if color == CYAN else WHITE, 14)
    add_text(slide, heading, Inches(x + 0.3), Inches(3.42), Inches(3.05), Inches(0.38), 16, color, True, margin=0)
    add_text(slide, body, Inches(x + 0.3), Inches(4.02), Inches(3.05), Inches(0.85), 18, WHITE, True, margin=0)

# 5. AI definition
slide = slide_base("The basics", 5)
title(slide, "What is artificial intelligence?")
rect(slide, Inches(0.68), Inches(1.65), Inches(12.0), Inches(1.28), NAVY, True)
add_text(slide, "AI is technology that lets computers perform tasks usually associated with human intelligence.", Inches(1.05), Inches(1.98), Inches(11.2), Inches(0.65), 23, WHITE, True, align=PP_ALIGN.CENTER, margin=0)
items = [("PATTERNS", "Recognize", BLUE, "◉"), ("LANGUAGE", "Understand", CYAN, "Aa"), ("VISUALS", "Create", CORAL, "▧"), ("SOUND", "Generate", YELLOW, "♪")]
for idx, (label, word, color, icon) in enumerate(items):
    x = 0.95 + idx * 3.0
    circle(slide, Inches(x), Inches(3.72), Inches(1.08), color, icon, NAVY if color in (CYAN, YELLOW) else WHITE, 21)
    add_text(slide, label, Inches(x - 0.18), Inches(5.02), Inches(1.45), Inches(0.27), 10, color, True, align=PP_ALIGN.CENTER, margin=0)
    add_text(slide, word, Inches(x - 0.26), Inches(5.4), Inches(1.6), Inches(0.37), 17, INK, True, align=PP_ALIGN.CENTER, margin=0)

# 6. Digital content
slide = slide_base("The basics", 6)
title(slide, "What is digital content?")
add_text(slide, "Information and media that we create, edit, and share online.", Inches(0.68), Inches(1.55), Inches(11.0), Inches(0.42), 18, MUTED, margin=0)
labels = [("PHOTOS", "▧", BLUE), ("VIDEOS", "▶", CORAL), ("MUSIC", "♪", YELLOW), ("TEXT", "T", CYAN), ("POSTS", "@", BLUE)]
for idx, (label, icon, color) in enumerate(labels):
    x = 0.72 + idx * 2.48
    rect(slide, Inches(x), Inches(2.35), Inches(2.05), Inches(2.65), WHITE, True, LINE)
    circle(slide, Inches(x + 0.55), Inches(2.72), Inches(0.95), color, icon, NAVY if color in (YELLOW, CYAN) else WHITE, 20)
    add_text(slide, label, Inches(x + 0.2), Inches(4.18), Inches(1.65), Inches(0.4), 14, INK, True, align=PP_ALIGN.CENTER, margin=0)
add_text(slide, "Can you name one app you use that includes AI?", Inches(0.88), Inches(5.72), Inches(11.5), Inches(0.6), 24, INK, True, align=PP_ALIGN.CENTER, margin=0)

# 7. Everyday AI
slide = slide_base("AI around us", 7)
title(slide, "AI is already part of everyday tools")
columns = [
    ("CREATE", "Image, video, writing, and music tools", CYAN, "✦"),
    ("RECOMMEND", "Feeds, searches, playlists, and ads", BLUE, "↗"),
    ("RECOGNIZE", "Faces, voices, text, and objects", CORAL, "◎"),
    ("ASSIST", "Translation, captions, and editing", YELLOW, "✓"),
]
for idx, (heading, body, color, icon) in enumerate(columns):
    x = 0.7 + idx * 3.08
    rect(slide, Inches(x), Inches(1.85), Inches(2.58), Inches(3.72), WHITE, True, LINE)
    circle(slide, Inches(x + 0.72), Inches(2.25), Inches(1.12), color, icon, NAVY if color in (CYAN, YELLOW) else WHITE, 26)
    add_text(slide, heading, Inches(x + 0.25), Inches(3.75), Inches(2.08), Inches(0.33), 13, color, True, align=PP_ALIGN.CENTER, margin=0)
    add_text(slide, body, Inches(x + 0.3), Inches(4.38), Inches(1.98), Inches(0.75), 15, INK, True, align=PP_ALIGN.CENTER, margin=0)
add_text(slide, "Examples: search engines, phones, cameras, maps, and social media feeds", Inches(1.25), Inches(6.1), Inches(10.8), Inches(0.4), 15, MUTED, align=PP_ALIGN.CENTER, margin=0)

# 8. History timeline
slide = slide_base("A brief history", 8)
title(slide, "AI did not appear overnight")
rect(slide, Inches(1.1), Inches(3.18), Inches(10.9), Inches(0.06), LINE)
events = [
    (1.35, "1950s", "Early AI research", BLUE),
    (4.15, "1970s", "AARON creates drawings", CYAN),
    (7.25, "2010s", "Filters + recommendation systems", CORAL),
    (10.25, "2020s", "Generative AI becomes accessible", YELLOW),
]
for x, year, text, color in events:
    circle(slide, Inches(x), Inches(2.82), Inches(0.76), color, "", NAVY, 14)
    add_text(slide, year, Inches(x - 0.2), Inches(2.15), Inches(1.2), Inches(0.35), 16, color, True, align=PP_ALIGN.CENTER, margin=0)
    add_text(slide, text, Inches(x - 0.72), Inches(3.8), Inches(2.2), Inches(0.8), 15, INK, True, align=PP_ALIGN.CENTER, margin=0)
add_text(slide, "Harold Cohen began developing AARON in the 1970s.", Inches(2.2), Inches(5.55), Inches(8.9), Inches(0.42), 18, MUTED, align=PP_ALIGN.CENTER, margin=0)

# 9. Before generative AI
slide = slide_base("Social media evolution", 9)
title(slide, "Before generative AI")
add_text(slide, "Most content was created directly by people.", Inches(0.68), Inches(1.55), Inches(9.5), Inches(0.42), 19, MUTED, margin=0)
process = [("CAPTURE", "camera / phone", BLUE), ("EDIT", "software + skill", CYAN), ("CREATE", "draw / write / record", CORAL), ("PUBLISH", "time + effort", YELLOW)]
for idx, (heading, body, color) in enumerate(process):
    x = 0.78 + idx * 3.02
    rect(slide, Inches(x), Inches(2.55), Inches(2.48), Inches(2.35), WHITE, True, LINE)
    add_text(slide, str(idx + 1), Inches(x + 0.22), Inches(2.82), Inches(0.48), Inches(0.5), 25, color, True, margin=0)
    add_text(slide, heading, Inches(x + 0.23), Inches(3.6), Inches(2.0), Inches(0.35), 14, INK, True, margin=0)
    add_text(slide, body, Inches(x + 0.23), Inches(4.12), Inches(1.95), Inches(0.42), 15, MUTED, margin=0)
    if idx < 3:
        add_text(slide, "→", Inches(x + 2.5), Inches(3.4), Inches(0.5), Inches(0.45), 23, MUTED, align=PP_ALIGN.CENTER, margin=0)
add_text(slide, "Does AI make creating content easier?", Inches(1.55), Inches(5.72), Inches(10.2), Inches(0.55), 25, INK, True, align=PP_ALIGN.CENTER, margin=0)

# 10. Generative AI workflow
slide = slide_base("Generative AI", 10)
title(slide, "A new creative workflow")
add_text(slide, "One prompt can start an image, a video, a voice, or a song.", Inches(0.68), Inches(1.55), Inches(10.2), Inches(0.4), 18, MUTED, margin=0)
flow = [
    ("YOUR IDEA", "Describe what you want", BLUE),
    ("AI TOOL", "Generate and transform", CYAN),
    ("YOUR EDIT", "Choose, refine, verify", CORAL),
    ("CONTENT", "Share with an audience", YELLOW),
]
for idx, (heading, body, color) in enumerate(flow):
    x = 0.72 + idx * 3.08
    circle(slide, Inches(x + 0.8), Inches(2.55), Inches(0.95), color, str(idx + 1), NAVY if color in (CYAN, YELLOW) else WHITE, 20)
    if idx < 3:
        rect(slide, Inches(x + 2.15), Inches(2.97), Inches(0.65), Inches(0.05), LINE)
    add_text(slide, heading, Inches(x + 0.1), Inches(3.82), Inches(2.4), Inches(0.34), 13, color, True, align=PP_ALIGN.CENTER, margin=0)
    add_text(slide, body, Inches(x + 0.15), Inches(4.35), Inches(2.3), Inches(0.75), 16, INK, True, align=PP_ALIGN.CENTER, margin=0)
rect(slide, Inches(2.15), Inches(5.7), Inches(9.0), Inches(0.72), NAVY, True)
add_text(slide, "Faster creation  •  More access  •  More need for judgment", Inches(2.4), Inches(5.9), Inches(8.5), Inches(0.34), 17, WHITE, True, align=PP_ALIGN.CENTER, margin=0)

# 11. Transformations
slide = slide_base("Examples", 11)
title(slide, "AI can transform content")
examples = [
    ("A STILL IMAGE", "can become motion", BLUE),
    ("A PERSON'S VOICE", "can be cloned", CORAL),
    ("A SCENE", "can be generated", CYAN),
]
for idx, (top, bottom, color) in enumerate(examples):
    y = 1.8 + idx * 1.52
    rect(slide, Inches(0.82), Inches(y), Inches(5.4), Inches(1.08), WHITE, True, LINE)
    rect(slide, Inches(0.82), Inches(y), Inches(0.12), Inches(1.08), color, True)
    add_text(slide, top, Inches(1.18), Inches(y + 0.2), Inches(2.3), Inches(0.3), 12, color, True, margin=0)
    add_text(slide, bottom, Inches(3.55), Inches(y + 0.19), Inches(2.25), Inches(0.38), 18, INK, True, align=PP_ALIGN.RIGHT, margin=0)
media_placeholder(slide, Inches(6.75), Inches(1.8), Inches(5.75), Inches(4.12), "AI TRANSFORMATION EXAMPLE", CORAL)
add_text(slide, "Entertainment or deception? The tool alone does not decide.", Inches(1.1), Inches(6.12), Inches(11.2), Inches(0.42), 17, MUTED, align=PP_ALIGN.CENTER, margin=0)

# 12. Algorithms and feeds
slide = slide_base("Behind the feed", 12)
title(slide, "AI also chooses what you see")
rect(slide, Inches(0.75), Inches(1.85), Inches(3.18), Inches(3.72), NAVY, True)
add_text(slide, "YOU", Inches(1.1), Inches(2.22), Inches(2.5), Inches(0.4), 23, WHITE, True, align=PP_ALIGN.CENTER, margin=0)
add_text(slide, "watch\nlike\nshare", Inches(1.35), Inches(3.0), Inches(2.0), Inches(1.5), 20, CYAN, True, align=PP_ALIGN.CENTER, margin=0)
add_text(slide, "→", Inches(4.25), Inches(3.15), Inches(0.75), Inches(0.7), 33, BLUE, True, align=PP_ALIGN.CENTER, margin=0)
rect(slide, Inches(5.1), Inches(1.85), Inches(3.18), Inches(3.72), BLUE, True)
add_text(slide, "SYSTEM", Inches(5.45), Inches(2.22), Inches(2.5), Inches(0.4), 23, WHITE, True, align=PP_ALIGN.CENTER, margin=0)
add_text(slide, "learns patterns\nand predicts\nwhat keeps you", Inches(5.55), Inches(3.0), Inches(2.25), Inches(1.55), 19, WHITE, True, align=PP_ALIGN.CENTER, margin=0)
add_text(slide, "→", Inches(8.6), Inches(3.15), Inches(0.75), Inches(0.7), 33, BLUE, True, align=PP_ALIGN.CENTER, margin=0)
rect(slide, Inches(9.45), Inches(1.85), Inches(3.18), Inches(3.72), WHITE, True, LINE)
add_text(slide, "YOUR FEED", Inches(9.8), Inches(2.22), Inches(2.5), Inches(0.4), 23, CORAL, True, align=PP_ALIGN.CENTER, margin=0)
add_text(slide, "is personalized\nfor you", Inches(9.9), Inches(3.22), Inches(2.3), Inches(1.1), 21, INK, True, align=PP_ALIGN.CENTER, margin=0)
add_text(slide, "Which AI content appears most in your feed: images, videos, voices, or music?", Inches(1.15), Inches(6.05), Inches(11.0), Inches(0.55), 19, INK, True, align=PP_ALIGN.CENTER, margin=0)

# 13. Deepfakes
slide = slide_base("Filters to deepfakes", 13)
title(slide, "From simple filters to deepfakes")
add_text(slide, "FILTERS", Inches(0.82), Inches(2.03), Inches(2.4), Inches(0.42), 14, BLUE, True, align=PP_ALIGN.CENTER, margin=0)
add_text(slide, "FACE SWAPS", Inches(5.35), Inches(2.03), Inches(2.6), Inches(0.42), 14, CYAN, True, align=PP_ALIGN.CENTER, margin=0)
add_text(slide, "DEEPFAKES", Inches(10.0), Inches(2.03), Inches(2.4), Inches(0.42), 14, CORAL, True, align=PP_ALIGN.CENTER, margin=0)
for x, color in [(1.25, BLUE), (5.88, CYAN), (10.45, CORAL)]:
    circle(slide, Inches(x), Inches(2.72), Inches(1.55), color, "◉", NAVY if color == CYAN else WHITE, 31)
rect(slide, Inches(2.82), Inches(3.44), Inches(3.0), Inches(0.06), LINE)
rect(slide, Inches(7.42), Inches(3.44), Inches(2.92), Inches(0.06), LINE)
add_text(slide, "Change the style", Inches(0.82), Inches(4.7), Inches(2.4), Inches(0.4), 16, INK, True, align=PP_ALIGN.CENTER, margin=0)
add_text(slide, "Change the person", Inches(5.4), Inches(4.7), Inches(2.55), Inches(0.4), 16, INK, True, align=PP_ALIGN.CENTER, margin=0)
add_text(slide, "Create a false event", Inches(9.95), Inches(4.7), Inches(2.5), Inches(0.4), 16, INK, True, align=PP_ALIGN.CENTER, margin=0)
rect(slide, Inches(2.1), Inches(5.72), Inches(9.1), Inches(0.7), NAVY, True)
add_text(slide, "When you see a surprising video: do you scroll, share, or verify?", Inches(2.35), Inches(5.9), Inches(8.6), Inches(0.34), 17, WHITE, True, align=PP_ALIGN.CENTER, margin=0)

# 14. Big question
slide = slide_base("The big question", 14, dark=True)
title(slide, "Will we still be able to tell?", dark=True)
rect(slide, Inches(0.75), Inches(1.82), Inches(11.85), Inches(3.65), RGBColor(31, 45, 68), True, RGBColor(55, 72, 100))
add_text(slide, "REAL", Inches(1.1), Inches(2.2), Inches(4.9), Inches(0.75), 36, CYAN, True, align=PP_ALIGN.CENTER, margin=0)
add_text(slide, "or", Inches(5.95), Inches(2.42), Inches(1.4), Inches(0.48), 24, MUTED, True, align=PP_ALIGN.CENTER, margin=0)
add_text(slide, "AI?", Inches(7.3), Inches(2.2), Inches(4.9), Inches(0.75), 36, CORAL, True, align=PP_ALIGN.CENTER, margin=0)
add_text(slide, "If a post has no AI label, visual clues may not be enough.", Inches(1.55), Inches(3.35), Inches(10.2), Inches(0.75), 23, WHITE, True, align=PP_ALIGN.CENTER, margin=0)
add_text(slide, "Pause. Check the source. Look for context. Compare reliable reports.", Inches(1.5), Inches(4.55), Inches(10.3), Inches(0.42), 16, RGBColor(188, 203, 222), align=PP_ALIGN.CENTER, margin=0)
add_text(slide, "AUDIENCE QUESTION", Inches(0.78), Inches(6.08), Inches(2.25), Inches(0.28), 10, YELLOW, True, margin=0)
add_text(slide, "What would convince you that a video is real?", Inches(0.78), Inches(6.4), Inches(11.0), Inches(0.42), 21, WHITE, True, margin=0)

# 15. Future
slide = slide_base("The future", 15)
title(slide, "The future of digital content")
columns = [
    ("OPPORTUNITY", "Create faster", "More people can share ideas, learn skills, and build businesses.", CYAN),
    ("RESPONSIBILITY", "Create carefully", "Ask for permission. Credit sources. Respect faces, voices, and ownership.", CORAL),
    ("LITERACY", "Question wisely", "Check the source and context before you believe or share.", BLUE),
]
for idx, (label, heading, body, color) in enumerate(columns):
    x = 0.78 + idx * 4.1
    rect(slide, Inches(x), Inches(1.85), Inches(3.58), Inches(4.3), WHITE, True, LINE)
    rect(slide, Inches(x), Inches(1.85), Inches(3.58), Inches(0.12), color, True)
    add_text(slide, label, Inches(x + 0.3), Inches(2.28), Inches(2.98), Inches(0.32), 11, color, True, align=PP_ALIGN.CENTER, margin=0)
    add_text(slide, heading, Inches(x + 0.35), Inches(3.03), Inches(2.88), Inches(0.5), 22, INK, True, align=PP_ALIGN.CENTER, margin=0)
    add_text(slide, body, Inches(x + 0.42), Inches(3.92), Inches(2.72), Inches(1.42), 16, MUTED, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE, margin=0.02)

# 16. Conclusion
slide = slide_base("Conclusion", 16, dark=True)
add_text(slide, "AI changes the tools.", Inches(0.72), Inches(1.42), Inches(8.8), Inches(0.62), 31, WHITE, True, margin=0)
add_text(slide, "We still choose how to use them.", Inches(0.72), Inches(2.28), Inches(10.5), Inches(0.72), 31, CYAN, True, margin=0)
rect(slide, Inches(0.75), Inches(3.48), Inches(11.85), Inches(0.06), RGBColor(55, 72, 100))
add_text(slide, "CREATE", Inches(0.8), Inches(4.15), Inches(2.6), Inches(0.4), 13, BLUE, True, margin=0)
add_text(slide, "QUESTION", Inches(4.85), Inches(4.15), Inches(2.6), Inches(0.4), 13, CORAL, True, margin=0)
add_text(slide, "VERIFY", Inches(8.9), Inches(4.15), Inches(2.6), Inches(0.4), 13, YELLOW, True, margin=0)
add_text(slide, "Make useful things.", Inches(0.8), Inches(4.78), Inches(3.1), Inches(0.45), 18, WHITE, True, margin=0)
add_text(slide, "Do not trust automatically.", Inches(4.85), Inches(4.78), Inches(3.35), Inches(0.45), 18, WHITE, True, margin=0)
add_text(slide, "Check before sharing.", Inches(8.9), Inches(4.78), Inches(3.1), Inches(0.45), 18, WHITE, True, margin=0)
add_text(slide, "Thank you for listening.", Inches(0.72), Inches(6.15), Inches(7.8), Inches(0.55), 23, WHITE, True, margin=0)
add_text(slide, "Questions?", Inches(9.6), Inches(6.12), Inches(2.95), Inches(0.6), 24, CYAN, True, align=PP_ALIGN.RIGHT, margin=0)

prs.save(OUT)
print(f"Created {OUT} with {len(prs.slides)} slides")
