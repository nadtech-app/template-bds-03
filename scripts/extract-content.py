#!/usr/bin/env python3
"""Extract the backed-up WordPress snapshots into content records, never layout markup."""
import html, json, os, re
from bs4 import BeautifulSoup

SOURCE = "/Users/nad/Documents/GitHub/.wp-dump-backup-2026-11-30/template-bds-03/src/data"
DEST = "src/data"
os.makedirs(DEST, exist_ok=True)

def clean_text(value):
    return re.sub(r"\s+", " ", html.unescape(value or "")).strip()

def page_data(filename):
    data = json.load(open(os.path.join(SOURCE, filename), encoding="utf8"))
    sections = []
    for record in data.get("sections", []):
        soup = BeautifulSoup(record.get("html", ""), "html.parser")
        root = soup.find("section") or soup
        headings = [clean_text(x.get_text(" ", strip=True)) for x in root.select("h1,h2,h3")]
        images = []
        for image in root.select("img[src]"):
            src = image.get("src", "")
            if src and not src.startswith(("http://", "https://", "data:")):
                images.append({"src": src, "alt": clean_text(image.get("alt", ""))})
        texts = []
        for node in root.select("p, .content, .number, .point_name, .date_post, .button_link"):
            text = clean_text(node.get_text(" ", strip=True))
            if text and text not in headings and text not in texts:
                texts.append(text)
        links = []
        for anchor in root.select("a[href]"):
            label = clean_text(anchor.get_text(" ", strip=True))
            href = anchor.get("href", "")
            if label and href and not href.startswith("#"):
                links.append({"label": label, "href": href})
        sections.append({"id": record.get("id", "section"), "headings": headings, "texts": texts, "images": images, "links": links})
    return {"locale": "vi" if data.get("lang", "").startswith("vi") else "en", "title": data.get("title", ""), "description": data.get("description", ""), "sections": sections}

homes = {"en": page_data("en.json"), "vi": page_data("vi.json")}
json.dump(homes, open(os.path.join(DEST, "home.json"), "w", encoding="utf8"), ensure_ascii=False, indent=2)

# The page-level article HTML is the only rich text retained. Whitelist semantic tags and
# strip all attributes except safe link and image attributes.
allowed = {"article", "div", "section", "p", "br", "hr", "h1", "h2", "h3", "h4", "h5", "strong", "b", "em", "i", "u", "ul", "ol", "li", "a", "img", "figure", "figcaption", "blockquote", "table", "thead", "tbody", "tr", "th", "td", "span"}
posts = []
for row in json.load(open(os.path.join(SOURCE, "news.json"), encoding="utf8")):
    soup = BeautifulSoup(row.get("html", ""), "html.parser")
    for bad in soup.select("script,style,iframe,form,video,audio,source,link,meta"):
        bad.decompose()
    for node in soup.find_all(True):
        if node.name not in allowed:
            node.unwrap(); continue
        attrs = {}
        if node.name == "a" and node.get("href", "").startswith(("/", "https://", "http://", "mailto:", "tel:")):
            attrs["href"] = node["href"]
        if node.name == "img":
            for key in ("src", "alt", "width", "height"):
                if node.get(key): attrs[key] = node[key]
        node.attrs = attrs
    title = clean_text(row.get("title", "")).replace("&#038;", "&")
    slug = re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")
    # Use the authoritative post slug from the homepage cards when available.
    for home in homes.values():
        for section in home["sections"]:
            for link in section["links"]:
                if title.lower() in link["label"].lower() and link["href"].startswith("/news/"):
                    slug = link["href"].strip("/").split("/")[-1]
    posts.append({"id": row["id"], "locale": "vi" if row.get("locale") == "vi" else "en", "title": title, "date": row.get("date", ""), "slug": slug, "body": str(soup)})
json.dump(posts, open(os.path.join(DEST, "posts.json"), "w", encoding="utf8"), ensure_ascii=False, indent=2)

# Navigation is content too: parse the language-specific source navigation into links/anchors.
nav = {}
for key, filename in (("en", "en.json"), ("vi", "vi.json")):
    data = json.load(open(os.path.join(SOURCE, filename), encoding="utf8"))
    soup = BeautifulSoup(data.get("sideNav", ""), "html.parser")
    menu = []
    for a in soup.select(".side-nav-menu a[data-target]"):
        menu.append({"label": clean_text(a.get_text(" ", strip=True)), "target": a["data-target"]})
    nav[key] = menu
json.dump(nav, open(os.path.join(DEST, "navigation.json"), "w", encoding="utf8"), ensure_ascii=False, indent=2)
print(f"Extracted {sum(len(h['sections']) for h in homes.values())} homepage sections and {len(posts)} article bodies")
