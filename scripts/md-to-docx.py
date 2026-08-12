#!/usr/bin/env python3
"""Convert MANUEL.md to DOCX using python-docx."""

import re
from docx import Document
from docx.shared import Pt, Inches, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT

MD_PATH = '/home/z/my-project/MANUEL.md'
DOCX_PATH = '/home/z/my-project/download/MANUEL_ECOLE_HAITIENNE_IA.docx'

doc = Document()

# Set default style
style = doc.styles['Normal']
font = style.font
font.name = 'Calibri'
font.size = Pt(11)

# Configure heading colors
for i, color in enumerate([RGBColor(0x05, 0x96, 0x69), RGBColor(0x04, 0x78, 0x57), RGBColor(0x06, 0x5f, 0x46), RGBColor(0x06, 0x4e, 0x3b)]):
    heading_style = doc.styles[f'Heading {i+1}']
    heading_style.font.color.rgb = color

with open(MD_PATH, 'r', encoding='utf-8') as f:
    lines = f.readlines()

in_table = False
table_rows = []

def flush_table(doc, rows):
    if not rows:
        return
    # Detect column count
    cols = len(rows[0])
    table = doc.add_table(rows=len(rows), cols=cols)
    table.style = 'Light Shading Accent 1'
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, row in enumerate(rows):
        for j, cell in enumerate(row):
            if j < cols:
                table.rows[i].cells[j].text = cell.strip()
                if i == 0:
                    for p in table.rows[i].cells[j].paragraphs:
                        for r in p.runs:
                            r.bold = True
    doc.add_paragraph()
    rows.clear()

for line in lines:
    line = line.rstrip('\n')
    # Tables
    if line.startswith('|') and line.endswith('|'):
        cells = [c.strip() for c in line.split('|')[1:-1]]
        # Skip separator rows
        if all(re.match(r'^[-:]+$', c) for c in cells):
            continue
        table_rows.append(cells)
        in_table = True
        continue
    elif in_table:
        flush_table(doc, table_rows)
        in_table = False

    # Headings
    if line.startswith('# '):
        doc.add_heading(line[2:], level=1)
    elif line.startswith('## '):
        doc.add_heading(line[3:], level=2)
    elif line.startswith('### '):
        doc.add_heading(line[4:], level=3)
    elif line.startswith('#### '):
        doc.add_heading(line[5:], level=4)
    elif line.startswith('---'):
        # Horizontal rule → page break
        doc.add_page_break()
    elif line.startswith('- ') or line.startswith('* '):
        doc.add_paragraph(line[2:], style='List Bullet')
    elif re.match(r'^\d+\. ', line):
        text = re.sub(r'^\d+\. ', '', line)
        doc.add_paragraph(text, style='List Number')
    elif line.startswith('```'):
        # Skip code blocks for simplicity (just add as paragraph)
        pass
    elif line.strip() == '':
        continue
    else:
        # Handle bold inline
        text = re.sub(r'\*\*(.+?)\*\*', r'\1', line)
        p = doc.add_paragraph(text)
        # Bold detection
        if '**' in line:
            parts = re.split(r'\*\*(.+?)\*\*', line)
            for i, part in enumerate(parts):
                if i % 2 == 1:
                    run = p.add_run(part)
                    run.bold = True

# Flush any remaining table
if in_table:
    flush_table(doc, table_rows)

doc.save(DOCX_PATH)
print(f"DOCX saved: {DOCX_PATH}")
