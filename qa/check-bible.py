from pathlib import Path
import gzip
import json
import re
import sys

APP = Path("assets/app.js")
DATA = Path("assets/bible")
failed = False

def fail(message):
    global failed
    print(f"FAIL: {message}")
    failed = True

source = APP.read_text(encoding="utf-8")
match = re.search(r"var oc=(\[.*?\]),To=31102,kH=447125", source, re.S)
if not match:
    fail("Bible book metadata was not found in assets/app.js")
    books = []
else:
    pattern = re.compile(
        r'\{n:(\d+),name:"([^"]+)",colorName:"([^"]+)",'
        r'color:"(#[0-9a-fA-F]{6})",chapters:(\d+),verses:(\d+),'
        r'firstPage:(\d+),lastPage:(\d+),volume:(\d+)\}'
    )
    books = [
        {
            "n": int(m.group(1)), "name": m.group(2),
            "color_name": m.group(3), "color": m.group(4).lower(),
            "chapters": int(m.group(5)), "verses": int(m.group(6)),
            "first": int(m.group(7)), "last": int(m.group(8)),
            "volume": int(m.group(9)),
        }
        for m in pattern.finditer(match.group(1))
    ]

if len(books) != 66:
    fail(f"expected 66 book records; found {len(books)}")
else:
    print("PASS: exactly 66 Bible book records")

if [b["n"] for b in books] != list(range(1, 67)):
    fail("Bible book IDs are not consecutive from 1 through 66")

if len({b["color"] for b in books}) != 66:
    fail("each Bible book must have its own distinct color")

if books:
    if books[0]["name"] != "Genesis" or books[0]["first"] != 1:
        fail("page 1 must begin with Genesis")
    if books[-1]["name"] != "Revelation" or books[-1]["last"] != 31102:
        fail("page 31,102 must end with Revelation")
    if sum(b["verses"] for b in books) != 31102:
        fail("book verse totals do not equal 31,102 pages")
    previous_last = 0
    for book in books:
        if book["first"] != previous_last + 1:
            fail(f"{book['name']} page range does not continue the previous book")
        if book["last"] - book["first"] + 1 != book["verses"]:
            fail(f"{book['name']} page range does not match its verse count")
        previous_last = book["last"]
    if {b["volume"] for b in books} != set(range(1, 13)):
        fail("Bible metadata must reference all 12 data volumes")
    else:
        print("PASS: all 66 color layers cover pages 1–31,102 without gaps")

    volumes = {}
    for number in range(1, 13):
        path = DATA / f"vol-{number}.json.gz"
        if not path.is_file():
            fail(f"missing Bible data volume {path}")
            continue
        try:
            with gzip.open(path, "rt", encoding="utf-8") as handle:
                payload = json.load(handle)
        except Exception as exc:
            fail(f"{path} is not a readable gzip JSON volume: {exc}")
            continue
        if not isinstance(payload, dict) or not isinstance(payload.get("books"), dict):
            fail(f"{path} does not contain the expected books object")
            continue
        volumes[number] = payload["books"]
        print(f"PASS: Bible volume {number:02d} decompresses and parses")

    for book in books:
        volume_books = volumes.get(book["volume"], {})
        record = volume_books.get(str(book["n"]))
        if not isinstance(record, dict):
            fail(f"{book['name']} is missing from volume {book['volume']}")
            continue
        verses = record.get("verses")
        if not isinstance(verses, list):
            fail(f"{book['name']} does not contain a verses array")
            continue
        if len(verses) != book["verses"]:
            fail(f"{book['name']} has {len(verses)} records; expected {book['verses']}")
            continue
        if not verses or not isinstance(verses[0], list) or len(verses[0]) < 3:
            fail(f"{book['name']} has an invalid first verse record")
            continue
        if not isinstance(verses[0][0], int) or not isinstance(verses[0][1], int) or not isinstance(verses[0][2], str):
            fail(f"{book['name']} verse records have an invalid field shape")
            continue
        if not verses[0][2].strip():
            fail(f"{book['name']} first verse has empty KJV text")
    if not failed:
        print("PASS: all 66 books have the expected number of readable verse records")

    genesis = volumes.get(books[0]["volume"], {}).get("1", {}).get("verses", [])
    revelation = volumes.get(books[-1]["volume"], {}).get("66", {}).get("verses", [])
    if not genesis or genesis[0][:2] != [1, 1]:
        fail("Genesis 1:1 is not present at the beginning of the Bible data")
    else:
        print("PASS: Genesis 1:1 data record exists")
    if not revelation or revelation[-1][:2] != [22, 21]:
        fail("Revelation 22:21 is not present at the end of the Bible data")
    else:
        print("PASS: Revelation 22:21 data record exists")

sys.exit(1 if failed else 0)
