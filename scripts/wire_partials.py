#!/usr/bin/env python3
"""Convert view HTML pages to EJS partials (head, header, site-chrome, close)."""
import re
from pathlib import Path

VIEWS = Path(__file__).resolve().parent.parent / "views"

# use_header=False keeps custom top bar + header (services page only)
PAGE_CONFIG = {
    "about.html": {"use_header": True},
    "contact.html": {"use_header": True},
    "resources.html": {"use_header": True},
    "faqs.html": {"use_header": True},
    "flights.html": {"use_header": True},
    "portable-oxygen-rentals.html": {"use_header": True},
    "hospital-discharge.html": {"use_header": True},
    "oxygen-travel.html": {"use_header": True},
    "hospital-equipment.html": {"use_header": True},
    "travel-cruise-oxygen.html": {"use_header": True},
    "services.html": {"use_header": False},
}


def extract_title(text: str) -> str:
    m = re.search(r"<title>(.*?)</title>", text, re.S)
    return m.group(1).strip() if m else "All In One Medical Group"


def extract_meta(text: str):
    m = re.search(r'<meta name="description" content="([^"]*)"', text)
    return m.group(1) if m else None


def extract_content(text: str, use_header: bool) -> str:
    if use_header and "</header>" in text:
        m = re.search(r"</header>\s*(.*?)\s*<footer", text, re.S)
    else:
        m = re.search(r"<body[^>]*>\s*(.*?)\s*<footer", text, re.S)
    if not m:
        raise ValueError("Could not locate page content block")
    return m.group(1).strip()


def build_page(text: str, use_header: bool) -> str:
    title = extract_title(text).replace("'", "\\'")
    meta = extract_meta(text)
    content = extract_content(text, use_header)

    head_args = f"pageTitle: '{title}'"
    if meta:
        head_args += f", metaDescription: '{meta.replace(chr(39), '&#39;')}'"

    parts = [f"<%- include('partials/head.html', {{ {head_args} }}) %>"]
    if use_header:
        parts.append("<%- include('partials/header.html') %>")
    parts.append("")
    parts.append(content)
    parts.append("")
    parts.append("<%- include('partials/site-chrome.html') %>")
    parts.append("<%- include('partials/close.html') %>")
    return "\n".join(parts) + "\n"


def main():
    for rel, cfg in PAGE_CONFIG.items():
        path = VIEWS / rel
        original = path.read_text()
        updated = build_page(original, cfg["use_header"])
        path.write_text(updated)
        print("converted", rel)


if __name__ == "__main__":
    main()
