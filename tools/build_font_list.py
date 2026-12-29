#!/usr/bin/env python3
"""Fonts of the designer's font list: python3 tools/build_font_list.py

Writes WEB_FONTS in index.html: the free fonts on Bunny Fonts (fonts.bunny.net): name, files, the characters in each file, size and
the preview (the name drawn as an outline, so the list loads nothing). Inter and Fira Mono are built into the app.
Bunny has no version in its addresses. Run this again when a font there got new characters.
To add a font: add a line to FONTS (group | name on Bunny | weight | full name | name shown and drawn).
Needs: pip install fonttools brotli uharfbuzz
"""
import concurrent.futures as cf, io, json, re, urllib.request
from pathlib import Path
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

FONTS = """
sans|roboto|500|Roboto Medium|Roboto
sans|open-sans|600|Open Sans SemiBold|Open Sans
sans|source-sans-3|600|Source Sans 3 SemiBold|Source Sans 3
sans|ibm-plex-sans|500|IBM Plex Sans Medium|IBM Plex Sans
sans|lato|400|Lato Regular|Lato
sans|lato|700|Lato Bold|Lato Bold
sans|montserrat|600|Montserrat SemiBold|Montserrat
sans|poppins|500|Poppins Medium|Poppins
sans|atkinson-hyperlegible|700|Atkinson Hyperlegible Bold|Atkinson Hyperlegible
narrow|roboto-condensed|500|Roboto Condensed Medium|Roboto Condensed
narrow|barlow-condensed|600|Barlow Condensed SemiBold|Barlow Condensed
narrow|archivo-narrow|600|Archivo Narrow SemiBold|Archivo Narrow
narrow|oswald|500|Oswald Medium|Oswald
mono|ibm-plex-mono|500|IBM Plex Mono Medium|IBM Plex Mono
mono|roboto-mono|500|Roboto Mono Medium|Roboto Mono
mono|jetbrains-mono|500|JetBrains Mono Medium|JetBrains Mono
mono|source-code-pro|600|Source Code Pro SemiBold|Source Code Pro
serif|roboto-slab|500|Roboto Slab Medium|Roboto Slab
serif|merriweather|700|Merriweather Bold|Merriweather
hand|caveat|700|Caveat Bold|Caveat
arabic|noto-sans-arabic|600|Noto Sans Arabic SemiBold|Noto Sans Arabic|العربية
chinese|noto-sans-sc|500|Noto Sans SC Medium|Noto Sans SC|简体中文
japanese|noto-sans-jp|500|Noto Sans JP Medium|Noto Sans JP|日本語
korean|noto-sans-kr|500|Noto Sans KR Medium|Noto Sans KR|한국어
""".strip().splitlines()
CDN = 'https://fonts.bunny.net/'
ORDER = ['latin', 'latin-ext', 'greek', 'greek-ext', 'cyrillic', 'cyrillic-ext', 'vietnamese', 'symbols', 'math']
BIG = {'chinese': 'chinese-simplified', 'japanese': 'japanese', 'korean': 'korean'}   # Bunny's CSS cuts these into about 100 pieces, this is one file
SKIP = {'hebrew', 'devanagari'}   # nothing in the list is meant for these
EM = 100   # preview units per font height

def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 Chrome/130'}), timeout=60).read()

def chars(font):
    """The characters of a font as gaps and lengths in base 36: "w.2n 1x" = skip 32, 95 characters, skip 69, one."""
    out, end, run = [], 0, []
    B = lambda n: '0' if not n else ''.join('0123456789abcdefghijklmnopqrstuvwxyz'[n // 36 ** i % 36] for i in reversed(range(6)) if n >= 36 ** i)
    for c in sorted(font.getBestCmap()) + [None]:
        if run and c != run[1] + 1:
            n = run[1] - run[0] + 1; out.append(B(run[0] - end) + (f'.{B(n)}' if n > 1 else '')); end = run[1] + 1; run = []
        if c is not None: run = [run[0] if run else c, c]
    return ' '.join(out)

def draw(data, font, text):
    ttf = io.BytesIO(); font.flavor = None; font.save(ttf)
    face = hb.Face(ttf.getvalue()); hf = hb.Font(face); buf = hb.Buffer(); buf.add_str(text); buf.guess_segment_properties(); hb.shape(hf, buf)
    assert all(g.codepoint for g in buf.glyph_infos), text
    glyphs, order, k = font.getGlyphSet(), font.getGlyphOrder(), EM / face.upem
    pen, x = SVGPathPen(glyphs, ntos=lambda v: str(round(v))), 0
    for g, p in zip(buf.glyph_infos, buf.glyph_positions):
        glyphs[order[g.codepoint]].draw(TransformPen(pen, (k, 0, 0, -k, (x + p.x_offset) * k, EM * 0.9 - p.y_offset * k)))
        x += p.x_advance
    return round(x * k), pen.getCommands()

def one(line):
    group, slug, weight, full, family, *text = line.split('|')
    css = get(f'{CDN}css?family={slug}:{weight}').decode()
    parts = [p for p in re.findall(r'/\* ([a-z-]+) \*/', css) if p not in SKIP]
    big = BIG.get(group)
    parts = [p for p in parts if p == 'latin' or not big] + ([big] if big else [])
    parts = sorted(set(parts), key=lambda p: ORDER.index(p) if p in ORDER else 99)
    files, size, drawn = [], 0, None
    for p in parts:
        data = get(f'{CDN}{slug}/files/{slug}-{p}-{weight}-normal.woff2'); size += len(data)
        font = TTFont(io.BytesIO(data)); files.append([p, chars(font)])
        if p == (parts[-1] if big else 'arabic' if group == 'arabic' else 'latin'): drawn = draw(data, font, text[0] if text else family)
    return dict(n=full, f=family, g=group, u=slug, t=int(weight), kb=round(size / 1000), s=files, w=drawn[0], d=drawn[1])

with cf.ThreadPoolExecutor(6) as ex:
    rows = list(ex.map(one, FONTS))
block = 'const WEB_FONTS = new Map([\n' + ''.join('  ' + json.dumps(r, ensure_ascii=False) + ',\n' for r in rows) + '].map(f => [f.n, f]));'
index = Path(__file__).resolve().parent.parent / 'index.html'
s = index.read_text(encoding='utf8')
s, n = re.subn(r'const WEB_FONTS = new Map\(\[\n.*?\]\.map\(f => \[f\.n, f\]\)\);', lambda m: block, s, flags=re.S)
assert n == 1, 'WEB_FONTS block not found'
index.write_text(s, encoding='utf8')
print(len(rows), 'fonts,', len(block) // 1000, 'KB in the app:', ', '.join(f"{r['n']} ({r['kb']} KB)" for r in rows))
