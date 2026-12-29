from pathlib import Path
import re
import sys

checks = {
    "duo-lab/index.html": [
        "url:'../#/pie/bible'",
        "featured:'universe'",
        "Featured: ",
    ],
    "about.html": [
        "the 22 Hebrew letters",
        "Alef Gate C0",
        "seven capsules C1–C7",
        "Tav Final Gate",
        "66-book catalogue",
        "Complete verified verse coverage and word-level Hebrew/Greek interlinear alignment remain subject to source and scholarly validation",
    ],
    "index.html": [
        "up to 12 simultaneously docked digital cartridges",
        "up to 12 simultaneously docked digital cartridges in the browser prototype",
        "22 Hebrew letters",
        "Alef Gate C0",
        "seven capsules C1–C7",
        "Tav Final Gate",
    ],
    "privacy.html": [
        "twelve-slot cartridge magazine",
        "pie-duo-cartridge-state-v1",
        "cohen-cluster-dual-save-v2",
    ],
    "gold-alone-campaign.html": [
        "new THREE.WebGLRenderer",
        "function cameraFollow(dt)",
        "THE GOLDEN HOUR",
        "DUAL DISPLAY",
        "UNIFIED WIDE",
        "DUAL DISPLAY",
        "UNIFIED WIDE",
    ],
    "play.html": [
        "const facets=['Glyph','Meaning','Pictograph','Number'];",
        "const deck=L.flatMap",
        "Alef Trump defeats the rival card with power 1000.",
        "Tav, the Final Gate · 400, closes the round. You win.",
        "wins the final tie-break.",
        "Alef and Tav cancel each other out. No winner and no points.",
        "Alef and Tav cancel each other out; this clash is a draw with no points",
    ],
}
forbidden = {
    "about.html": ["23 letter levels", "23 letters", "complete translucent KJV interlinear Bible"],
    "duo-lab/index.html": ["showcasePosition", "displayPosition", "value=\"bottom\">Bottom rail"],
    "gold-alone-campaign.html": ["top-down 3D gameplay prototype"],
    "index.html": ["one Pie Duo cartridge slot", "23 levels Alef to Tav", "four simultaneous digital cartridges"],
    "privacy.html": ["one Pie Duo slot", "one cartridge slot"],
    "play.html": ["Number value decides ordinary rounds.", "Number value decides the round."],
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

game = Path("play.html").read_text(encoding="utf-8")
letter_block = game.split("const L=[", 1)[1].split("\n];", 1)[0] if "const L=[" in game else ""
letter_count = len(re.findall(r"\['[^']*','[^']*','[^']*',\d+,", letter_block))
if letter_count != 22:
    print(f"FAIL: Cluster Dual must define 22 Hebrew letters; found {letter_count}")
    failed = True
else:
    print("PASS: Cluster Dual contains exactly 22 Hebrew letter records")
sys.exit(1 if failed else 0)
