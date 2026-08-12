#!/usr/bin/env python3
"""Convert MANUEL.md to a styled PDF book."""

import markdown
from weasyprint import HTML
import os

MD_PATH = '/home/z/my-project/MANUEL.md'
HTML_PATH = '/tmp/manuel.html'
PDF_PATH = '/home/z/my-project/download/MANUEL_ECOLE_HAITIENNE_IA.pdf'

# Read markdown
with open(MD_PATH, 'r', encoding='utf-8') as f:
    md_content = f.read()

# Convert to HTML
html_body = markdown.markdown(md_content, extensions=['tables', 'fenced_code', 'toc'])

# Full HTML with CSS styling
full_html = f"""<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<style>
@page {{
  size: A4;
  margin: 2cm;
  @bottom-center {{
    content: "Page " counter(page) " / " counter(pages);
    font-size: 10px;
    color: #666;
  }}
}}
body {{
  font-family: 'Noto Sans', 'DejaVu Sans', sans-serif;
  font-size: 11pt;
  line-height: 1.6;
  color: #1a1a1a;
  max-width: none;
}}
h1 {{
  color: #059669;
  font-size: 22pt;
  border-bottom: 3px solid #059669;
  padding-bottom: 8px;
  margin-top: 30px;
  page-break-before: always;
}}
h1:first-of-type {{
  page-break-before: avoid;
}}
h2 {{
  color: #047857;
  font-size: 16pt;
  margin-top: 25px;
  border-bottom: 1px solid #d1d5db;
  padding-bottom: 4px;
}}
h3 {{
  color: #065f46;
  font-size: 13pt;
  margin-top: 20px;
}}
h4 {{
  color: #064e3b;
  font-size: 11pt;
}}
p {{
  text-align: justify;
  margin-bottom: 8px;
}}
table {{
  width: 100%;
  border-collapse: collapse;
  margin: 12px 0;
  font-size: 10pt;
}}
th {{
  background-color: #059669;
  color: white;
  padding: 8px;
  text-align: left;
  border: 1px solid #047857;
}}
td {{
  padding: 6px 8px;
  border: 1px solid #d1d5db;
}}
tr:nth-child(even) {{
  background-color: #f9fafb;
}}
code {{
  background-color: #f3f4f6;
  padding: 2px 4px;
  border-radius: 3px;
  font-family: 'DejaVu Sans Mono', monospace;
  font-size: 9pt;
}}
pre {{
  background-color: #1e293b;
  color: #f1f5f9;
  padding: 12px;
  border-radius: 6px;
  overflow-x: auto;
  font-size: 9pt;
}}
pre code {{
  background-color: transparent;
  padding: 0;
  color: inherit;
}}
blockquote {{
  border-left: 4px solid #059669;
  padding-left: 16px;
  margin: 12px 0;
  color: #4b5563;
  font-style: italic;
}}
strong {{
  color: #1f2937;
}}
a {{
  color: #059669;
  text-decoration: none;
}}
hr {{
  border: none;
  border-top: 2px solid #059669;
  margin: 30px 0;
}}
ul, ol {{
  margin-bottom: 8px;
}}
li {{
  margin-bottom: 4px;
}}
</style>
</head>
<body>
{html_body}
</body>
</html>"""

# Save HTML
with open(HTML_PATH, 'w', encoding='utf-8') as f:
    f.write(full_html)

# Convert to PDF
print("Generating PDF...")
HTML(string=full_html).write_pdf(PDF_PATH)
print(f"PDF saved: {PDF_PATH}")
print(f"Size: {os.path.getsize(PDF_PATH) / 1024:.0f} KB")
