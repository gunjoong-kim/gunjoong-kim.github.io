"""Update cached counts from the public Scholar profile (pip install beautifulsoup4)."""
import json
from pathlib import Path
from urllib.parse import parse_qs, urlsplit
from urllib.request import urlopen

from bs4 import BeautifulSoup

CACHE = Path(__file__).resolve().parents[1] / "_data" / "scholar.json"


def query(link, field):
    return parse_qs(urlsplit(link).query).get(field, [""])[0]


def update(data, html):
    profile = data["profile"]
    entries = data["papers"]
    page = BeautifulSoup(html, "html.parser")
    found = set()
    for row in page.select(".gsc_a_tr"):
        title = row.select_one(".gsc_a_at")
        link = row.select_one(".gsc_a_ac")
        if not title or not link:
            continue
        user, _, key = query(title.get("href", ""), "citation_for_view").partition(":")
        if user != profile or key not in entries:
            continue
        count = link.get_text(strip=True).replace(",", "")
        cites = query(link.get("href", ""), "cites")
        if count.isdecimal() and cites.isdecimal():
            entries[key] = {"count": int(count), "cites": cites}
        elif count or link.get("href") or entries[key]:
            # Never replace a previously confirmed count with an empty response.
            continue
        found.add(key)
    if found != set(entries):
        raise ValueError(f"Missing or invalid Scholar rows: {sorted(set(entries) - found)}")


if __name__ == "__main__":
    data = json.loads(CACHE.read_text())
    url = "https://scholar.google.com/citations?user=" + data["profile"] + "&hl=en"
    with urlopen(url, timeout=25) as response:
        update(data, response.read())
    CACHE.write_text(json.dumps(data, indent=2, sort_keys=True) + "\n")
