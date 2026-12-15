#!/usr/bin/env python3
"""Build the Forbes Riley static site.

    python3 build.py            -> dist/            (full pages, deploy anywhere)
    python3 build.py --artifact -> dist-artifact/   (index.html without the html skeleton,
                                                     for publishing as a claude.ai artifact)

Each file in src/pages/*.html starts with one comment line:
    <!-- title: Page Title | desc: one sentence | nav: key -->
followed by the page body. Header and footer come from src/partials/.
"""
import re, shutil, sys
from pathlib import Path

ROOT = Path(__file__).parent
SRC = ROOT / "src"
artifact = "--artifact" in sys.argv
OUT = ROOT / ("dist-artifact" if artifact else "dist")

header = (SRC / "partials" / "header.html").read_text()
footer = (SRC / "partials" / "footer.html").read_text()
css = (SRC / "style.css").read_text()
import hashlib
css_v = hashlib.sha1(css.encode()).hexdigest()[:8]

HEAD = """<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Nunito+Sans:ital,opsz,wght@0,6..12,300;0,6..12,400;0,6..12,600;0,6..12,700;1,6..12,400&family=Pinyon+Script&display=swap">
<link rel="icon" type="image/png" href="img/favicon.png">
<link rel="stylesheet" href="style.css?v={css_v}">
"""

if OUT.exists():
    shutil.rmtree(OUT)
OUT.mkdir()
shutil.copytree(SRC / "img", OUT / "img")
(OUT / "style.css").write_text(css)
(OUT / "speak").mkdir(exist_ok=True)
(OUT / "speak" / "index.html").write_text('<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=/speak.html"><title>Forbes Riley | Speaker</title><a href="/speak.html">Forbes Riley speaker page</a>')  # short address /speak
(OUT / "nakedmastermind").mkdir(exist_ok=True)
(OUT / "nakedmastermind" / "index.html").write_text('<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=/nakedmastermind.html"><title>Naked Mastermind | Forbes Riley</title><a href="/nakedmastermind.html">Naked Mastermind</a>')  # short address /nakedmastermind
import time as _t
_v = str(int(_t.time()))[-6:]
for extra in sorted((SRC / "standalone").glob("*.html")):  # self-contained pages (own head/nav)
    _h = extra.read_text()
    _h = re.sub(r"(img/[^\s?'" + chr(34) + ")]+\.(?:png|jpg|jpeg|webp))", lambda m: m.group(1) + "?v=" + _v, _h)  # cache-bust every image
    (OUT / extra.name).write_text(_h)
if (SRC / "CNAME").exists():
    shutil.copy(SRC / "CNAME", OUT / "CNAME")  # custom domain for GitHub Pages

import gen_archive
sources = [(page.name, page.read_text()) for page in sorted((SRC / "pages").glob("*.html"))]
sources += sorted(gen_archive.generate().items())
if (SRC / "downloads").exists():
    shutil.copytree(SRC / "downloads", OUT / "downloads")
if (SRC / "postimg").exists():
    shutil.copytree(SRC / "postimg", OUT / "postimg")
if (SRC / "video").exists():
    shutil.copytree(SRC / "video", OUT / "video")
if (SRC / "thumbs").exists():
    shutil.copytree(SRC / "thumbs", OUT / "thumbs")

for name, text in sources:
    class page:  # keep the old loop's variables
        pass
    page.name = name
    page.stem = name[:-5]
    m = re.match(r"\s*<!--\s*title:\s*(.*?)\s*\|\s*desc:\s*(.*?)\s*\|\s*nav:\s*(\S*)\s*-->\s*", text, re.S)
    if not m:
        sys.exit(f"{page.name}: missing front-matter comment")
    title, desc, nav = m.groups()
    body = text[m.end():]
    hdr = header.replace(f'data-nav="{nav}"', f'data-nav="{nav}" aria-current="page"')
    inner = f"{hdr}\n<main id=\"main\">\n{body}\n</main>\n{footer}"
    head = HEAD.format(title=title, desc=desc, css_v=css_v)
    if artifact and page.name == "index.html":
        # The artifact host wraps the page in its own skeleton; keep head bits inline.
        inline_css = f"<style>\n{css}\n</style>"
        html = head.replace(f'<link rel="stylesheet" href="style.css?v={css_v}">', inline_css) + inner
    else:
        html = f"<!doctype html>\n<html lang=\"en\">\n<head>\n{head}</head>\n<body class=\"page-{page.stem}\">\n{inner}\n</body>\n</html>\n"
    (OUT / page.name).write_text(html)
print("built", len(sources), "pages")

print("->", OUT)

# GoHighLevel paste kit for the Inner Circle page (dist/ghl/)
import subprocess
subprocess.run([sys.executable, "tools/make-ghl.py"], check=True)
