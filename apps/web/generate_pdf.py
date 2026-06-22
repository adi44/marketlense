from fpdf import FPDF
from PIL import Image
import os

SCREENSHOTS_DIR = "screenshots"
OUTPUT = "MarketLense_UI_Screenshots.pdf"

pages = [
    ("01-landing.png", "Landing Page", "Empty state with search bar and call-to-action. Clean, minimal interface encouraging users to enter their first query."),
    ("02-search-typed.png", "Search Input", "User types a natural language query like 'Find clothing stores near Select City Walk Delhi'."),
    ("03-pipeline-progress.png", "Pipeline Progress", "Real-time step indicator showing the analysis pipeline progressing through Geocoding > Search > Filter > Scoring > Promotions > AI Insights."),
    ("04-results-full.png", "Analysis Results", "Complete results view with summary bar, color-coded competitor cards (threat scores, ratings, promotions), and AI-generated strategic insights panel."),
    ("05-mobile-view.png", "Mobile Responsive", "The same results view adapted for mobile (390px width) with stacked cards and responsive layout."),
]

pdf = FPDF()
pdf.set_auto_page_break(auto=False)

# Title page
pdf.add_page()
pdf.set_font("Helvetica", "B", 32)
pdf.ln(60)
pdf.cell(0, 20, "MarketLense", ln=True, align="C")
pdf.set_font("Helvetica", "", 16)
pdf.set_text_color(100, 100, 100)
pdf.cell(0, 10, "Frontend UI Design - Screenshots", ln=True, align="C")
pdf.ln(10)
pdf.set_font("Helvetica", "", 12)
pdf.cell(0, 8, "AI-Powered Competitive Intelligence Platform", ln=True, align="C")
pdf.cell(0, 8, "for Location-Based Businesses", ln=True, align="C")
pdf.ln(30)
pdf.set_font("Helvetica", "", 10)
pdf.set_text_color(140, 140, 140)
pdf.cell(0, 8, "Tech Stack: React + Tailwind CSS + Vite", ln=True, align="C")
pdf.cell(0, 8, "Backend: FastAPI + LangGraph + Claude AI", ln=True, align="C")

for filename, title, description in pages:
    filepath = os.path.join(SCREENSHOTS_DIR, filename)
    if not os.path.exists(filepath):
        continue

    img = Image.open(filepath)
    img_w, img_h = img.size

    pdf.add_page()
    pdf.set_text_color(0, 0, 0)
    pdf.set_font("Helvetica", "B", 18)
    pdf.cell(0, 12, title, ln=True)
    pdf.set_font("Helvetica", "", 10)
    pdf.set_text_color(80, 80, 80)
    pdf.multi_cell(0, 5, description)
    pdf.ln(5)

    # Calculate image dimensions to fit page width
    page_w = pdf.w - 2 * pdf.l_margin
    max_h = pdf.h - pdf.get_y() - 15

    scale_w = page_w / img_w
    scale_h = max_h / img_h
    scale = min(scale_w, scale_h)

    display_w = img_w * scale
    display_h = img_h * scale

    x = pdf.l_margin + (page_w - display_w) / 2
    pdf.image(filepath, x=x, y=pdf.get_y(), w=display_w, h=display_h)

pdf.output(OUTPUT)
print(f"PDF generated: {OUTPUT}")
