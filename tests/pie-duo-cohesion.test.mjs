import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");
const [registry, lab, universe, series] = await Promise.all([
  read("PIE_CARTRIDGE_REGISTRY.json").then(JSON.parse),
  read("duo-lab/index.html"),
  read("cohen-laban-universe.html"),
  read("cohen-series.html"),
]);

test("the cartridge shelf and both Pie OS display home screens share one complete ID list", () => {
  const registryIds = registry.available.map((item) => item.id).sort();
  const shelfIds = [...new Set([...lab.matchAll(/data-cart="([^"]+)"/g)].map((m) => m[1]))].sort();
  const screenBlock = lab.match(/const screenCartridgeTiles=\[([\s\S]*?)\];/);
  assert.ok(screenBlock, "shared Pie OS screen tile list must exist");
  const screenIds = [...screenBlock[1].matchAll(/id:'([^']+)'/g)].map((m) => m[1]).sort();
  assert.deepEqual(shelfIds, registryIds);
  assert.deepEqual(screenIds, registryIds);
  assert.match(lab, /screenCartridgeTiles\.forEach/);
  assert.equal((lab.match(/screenCartridgeTiles\.forEach/g) || []).length, 2,
    "Dual and Unified home screens must render the same tile source");
});

test("touch hit targets use the same 11-tile order and four-row geometry as rendered screens", () => {
  assert.match(lab, /const ids=screenCartridgeTiles\.map\(tile=>tile\.id\)/);
  assert.match(lab, /row>=0&&row<4/);
  assert.match(lab, /Math\.floor\(\(y-218\)\/78\)/);
  assert.match(lab, /Math\.floor\(\(y-200\)\/74\)/);
  assert.match(lab, /series:'\.\.\/cohen-series\.html'/);
  assert.match(lab, /url:'\.\.\/cohen-laban-universe\.html'/);
});

test("Universe is a child experience hub inside Pie OS and links to the core destinations", () => {
  assert.match(registry.available.find((x) => x.id === "universe")?.route || "", /cohen-laban-universe\.html/);
  for (const href of ["./cohen-series.html", "./play.html", "./#/pie/bible",
    "./shalom-town-alef-bet.html", "./shalom-town-hebrew-grammar.html"]) {
    assert.ok(universe.includes('href="' + href + '"'), "Universe hub missing " + href);
  }
  assert.match(universe, /Pie Duo is the platform; Pie OS is the operating environment/);
});

test("Cohen Series hub preserves the sealed seven-capsule canon", () => {
  assert.equal(registry.available.find((x) => x.id === "series")?.launchStatus, "integrated-route");
  assert.match(series, /Alef Gate \/ C0/);
  assert.match(series, /Seven capsules \/ C1–C7/);
  assert.match(series, /separate Tav Final Gate/i);
  assert.match(series, /Be a light\. Be saved\./);
  assert.doesNotMatch(series, /eight capsules/i);
});

test("the 3D Pie Duo model remains exactly two panels", () => {
  const panels = [...lab.matchAll(/makePanel\((?:leftPivot,'left'|rightPivot,'right')\)/g)];
  assert.equal(panels.length, 2);
  assert.match(lab, /data-mode="dual"/);
  assert.match(lab, /data-mode="unified"/);
});
test("Pie OS Home uses the canonical registry and eject keeps the featured cartridge valid", async () => {
  const lab = await read("duo-lab/index.html");
  assert.match(lab, /fetch\('\.\.\/PIE_CARTRIDGE_REGISTRY\.json'/);
  assert.match(lab, /registry\.available/);
  assert.match(lab, /screenCartridgeTiles\.splice/);
  assert.match(lab, /for\(const tile of screenCartridgeTiles\)/);
  assert.match(lab, /if\(state\.featured===id\)state\.featured=\[\.\.\.state\.loaded\]\[0\]\|\|null/);
  assert.doesNotMatch(lab, /if\(state\.featured===id\)state\.display=/);
});
