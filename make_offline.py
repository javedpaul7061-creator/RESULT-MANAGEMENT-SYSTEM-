#!/usr/bin/env python3
import os
import re
import shutil
import sys
import urllib.request

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UI_DIR = os.path.join(BASE_DIR, "ui")
INDEX_FILE = os.path.join(UI_DIR, "index.html")
BACKUP_HTML = os.path.join(UI_DIR, "index_backup_cdn.html")
VENDOR_DIR = os.path.join(UI_DIR, "vendor")
FONTS_DIR = os.path.join(VENDOR_DIR, "fonts")

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"

JS_ASSETS = [
    ("tailwindcss.js", "https://cdn.tailwindcss.com/3.4.17"),
    ("xlsx.full.min.js", "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"),
    ("qrcode.min.js", "https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js"),
]

FONTS_CSS_URL = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Merriweather:wght@700;900&display=swap"

def download(url, dest, ua=False):
    headers = {"User-Agent": UA} if ua else {"User-Agent": "Mozilla/5.0"}
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=30) as resp:
        data = resp.read()
    with open(dest, "wb") as f:
        f.write(data)
    return len(data)

def main():
    os.makedirs(VENDOR_DIR, exist_ok=True)
    os.makedirs(FONTS_DIR, exist_ok=True)

    if not os.path.exists(BACKUP_HTML) and os.path.exists(INDEX_FILE):
        shutil.copy2(INDEX_FILE, BACKUP_HTML)

    for name, url in JS_ASSETS:
        dest = os.path.join(VENDOR_DIR, name)
        size = download(url, dest)
        print(f"Downloaded {name} ({size:,} bytes)")

    req = urllib.request.Request(FONTS_CSS_URL, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as resp:
        css_text = resp.read().decode("utf-8", errors="replace")

    font_urls = re.findall(r"url\((https://fonts\.gstatic\.com/[^)]+)\)", css_text)
    local_css = css_text
    seen = {}
    for i, furl in enumerate(font_urls):
        if furl in seen:
            local_css = local_css.replace(furl, seen[furl])
            continue
        ext = "woff2" if ".woff2" in furl else "woff"
        fname = f"font_{i}.{ext}"
        fpath = os.path.join(FONTS_DIR, fname)
        download(furl, fpath)
        local_url = f"/vendor/fonts/{fname}"
        seen[furl] = local_url
        local_css = local_css.replace(furl, local_url)

    with open(os.path.join(VENDOR_DIR, "fonts.css"), "w", encoding="utf-8") as f:
        f.write(local_css)
    print(f"Downloaded fonts.css with {len(seen)} fonts")

    if os.path.exists(INDEX_FILE):
        with open(INDEX_FILE, "r", encoding="utf-8") as f:
            html = f.read()
        html = html.replace("https://cdn.tailwindcss.com/3.4.17", "/vendor/tailwindcss.js")
        html = html.replace("https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js", "/vendor/xlsx.full.min.js")
        html = html.replace("https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js", "/vendor/qrcode.min.js")
        html = html.replace(FONTS_CSS_URL, "/vendor/fonts.css")
        with open(INDEX_FILE, "w", encoding="utf-8") as f:
            f.write(html)
        print("Patched ui/index.html successfully")

    print("ALL DONE!")

if __name__ == "__main__":
    main()