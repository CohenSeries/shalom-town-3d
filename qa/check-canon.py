from pathlib import Path
import sys

checks = {
    "about.html": [
        "the 22 Hebrew letters",
        "Alef Gate C0",
        "seven capsules C1–C7",
        "Tav Final Gate",
    ],
    "index.html": [
        "four simultaneous digital cartridges",
        "22 Hebrew letters",
        "Alef Gate C0",
        "seven capsules C1–C7",
        "Tav Final Gate",
    ],
    "privacy.html": [
        "four-slot digital cartridge magazine",
        "pie-duo-cartridge-state-v1",
        "cohen-cluster-dual-save-v2",
    ],
}
forbidden = {
    "about.html": ["23 letter levels", "23 letters"],
    "index.html": ["one Pie Duo cartridge slot", "23 levels Alef to Tav"],
    "privacy.html": ["one Pie Duo slot", "one cartridge slot"],
}
failed = False
for filename, required in checks.items():
    content = Path(filename).read_text(encoding="utf-8")
    for phrase in required:
        if phrase not in content:
            print(f"FAIL: {filename} missing canonical phrase: {phrase}")
            failed = True
    for phrase in forbidden.get(filename, []):
        if phrase in content:
            print(f"FAIL: {filename} contains outdated phrase: {phrase}")
            failed = True
    if not any(phrase not in content for phrase in required) and not any(phrase in content for phrase in forbidden.get(filename, [])):
        print(f"PASS: {filename} canon and architecture copy")
sys.exit(1 if failed else 0)
