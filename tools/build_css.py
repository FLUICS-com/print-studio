#!/usr/bin/env python3
"""Build the Tailwind CSS of PRINTStudio.html and write it into the file.

Usage: python3 tools/build_css.py

The app stays one self-contained HTML file: no Tailwind CDN at run time, so it
is styled offline and runs no outside code. Run this after adding or changing
Tailwind classes, and before every release. It needs Node (npx downloads the
pinned Tailwind version once).

The classes are read from a copy of PRINTStudio.html without the built CSS, so
classes that are no longer used drop out instead of keeping themselves alive.
"""
import os
import re
import subprocess
import sys

TAILWIND = "tailwindcss@3.4.17"
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
html_path = os.path.join(root, "PRINTStudio.html")
scan_path = os.path.join(root, "tools", "tailwind", ".scan.html")
block = re.compile(r'(<style id="tailwind-css">)(.*?)(</style>)', re.S)

html = open(html_path, encoding="utf-8").read()
if not block.search(html):
    sys.exit('PRINTStudio.html has no <style id="tailwind-css"> block')
open(scan_path, "w", encoding="utf-8").write(block.sub(r"\1\3", html))
try:
    css = subprocess.run(
        ["npx", "--yes", TAILWIND, "-c", "tools/tailwind/tailwind.config.js", "-i", "tools/tailwind/input.css", "--minify"],
        cwd=root, check=True, capture_output=True, text=True).stdout.strip()
finally:
    os.remove(scan_path)
if len(css) < 2000:
    sys.exit("Tailwind returned almost no CSS, nothing written")
note = f"/* Built by tools/build_css.py ({TAILWIND}, tools/tailwind/tailwind.config.js). Do not edit by hand. */\n"
html = block.sub(lambda m: m.group(1) + "\n" + note + css + "\n" + m.group(3), html)
open(html_path, "w", encoding="utf-8").write(html)
print(f"Tailwind CSS written: {len(css):,} characters")
