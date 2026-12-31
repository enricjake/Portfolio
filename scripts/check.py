#!/usr/bin/env python3
"""Validate the static site's data layer. Stdlib only; run from repo root."""
import json
import re
import sys
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent.parent
errors = []


def fail(msg):
    errors.append(msg)


def check_projects():
    path = ROOT / "projects.json"
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except Exception as exc:
        fail(f"projects.json: invalid JSON ({exc})")
        return
    if not isinstance(data, list) or not data:
        fail("projects.json: must be a non-empty list")
        return
    for i, p in enumerate(data):
        where = f"projects.json[{i}] {p.get('title', '?')!r}"
        if not isinstance(p, dict):
            fail(f"{where}: not an object")
            continue
        for field in ("title", "description", "link"):
            if not isinstance(p.get(field), str) or not p[field].strip():
                fail(f"{where}: missing/empty '{field}'")
        link = urlparse(p.get("link", ""))
        if link.scheme != "https" or not link.netloc:
            fail(f"{where}: link must be https ({p.get('link')!r})")
        tech = p.get("technologies")
        if not isinstance(tech, list) or not tech or not all(isinstance(t, str) and t.strip() for t in tech):
            fail(f"{where}: 'technologies' must be a non-empty list of strings")
        shot = p.get("shot")
        if shot is not None:
            if not isinstance(shot, str) or not re.fullmatch(r"assets/[^:\s]+", shot):
                fail(f"{where}: 'shot' must be a relative assets/ path ({shot!r})")
            elif not (ROOT / shot).is_file():
                fail(f"{where}: shot file missing ({shot})")
            if not isinstance(p.get("alt"), str) or not p["alt"].strip():
                fail(f"{where}: 'shot' requires non-empty 'alt'")


def check_html_refs():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    if re.search(r"javascript\s*:", html, re.I):
        fail("index.html: javascript: URL present")
    for ref in re.findall(r'(?:src|href)="(assets/[^"?#]+|css/[^"?#]+|style\.css|script\.js)', html):
        if not (ROOT / ref).is_file():
            fail(f"index.html: referenced file missing ({ref})")
    form = re.search(r'<form[^>]+id="contactForm"[^>]*action="([^"]+)"', html)
    if not form:
        fail("index.html: #contactForm missing")
    elif urlparse(form.group(1)).scheme != "https":
        fail("index.html: contact form action must be https")
    if 'name="_gotcha"' not in html:
        fail("index.html: Formspree honeypot (_gotcha) missing")


def main():
    check_projects()
    check_html_refs()
    if errors:
        print("CHECK FAILED:")
        for e in errors:
            print(f" - {e}")
        return 1
    print("check ok: projects.json schema, https links, local assets, form endpoint")
    return 0


if __name__ == "__main__":
    sys.exit(main())
