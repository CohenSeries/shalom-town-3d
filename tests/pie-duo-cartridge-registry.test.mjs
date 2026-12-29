import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const registry = JSON.parse(await readFile(new URL("../PIE_CARTRIDGE_REGISTRY.json", import.meta.url), "utf8"));
const deviceLab = await readFile(new URL("../duo-lab/index.html", import.meta.url), "utf8");
const readme = await readFile(new URL("../README.md", import.meta.url), "utf8");

test("cartridge registry has unique IDs across available and planned entries", () => {
  const all = [...registry.available, ...registry.planned];
  const ids = all.map((item) => item.id);
  assert.equal(new Set(ids).size, ids.length, "cartridge IDs must be unique");
  for (const item of all) {
    assert.match(item.id, /^[a-z0-9-]+$/);
    assert.ok(item.name && item.category && item.launchStatus);
  }
});

test("Cohen Laban experience uses the canonical Universe identity", () => {
  const universe = registry.available.find((item) => item.id === "universe");
  assert.equal(universe?.name, "Cohen Laban Universe");
  assert.equal(universe?.category, "universe");
  assert.equal(universe?.description, "Explore · Learn · Play · Collect");
});

test("prototype dock capacity is explicit and agrees with Device Lab", () => {
  assert.equal(registry.capacity.prototypeMaxDocked, 12);
  assert.match(deviceLab, /state\.loaded\.size>=12/);
  assert.match(deviceLab, /of 12 prototype dock slots occupied/);
  assert.match(readme, /(?:twelve|12) simultaneously docked experiences/i);
  assert.equal(registry.capacity.physicalHardwareLimit, null);
});

test("available registry IDs match the Device Lab cartridge shelf", () => {
  const shelfIds = [...deviceLab.matchAll(/data-cart="([^"]+)"/g)].map((match) => match[1]);
  const registryIds = registry.available.map((item) => item.id);
  assert.deepEqual([...new Set(shelfIds)].sort(), [...registryIds].sort());
});

test("Bible Library opens the existing reader inside Pie OS", () => {
  const bible = registry.available.find((item) => item.id === "bible");
  assert.equal(bible?.launchStatus, "integrated-route");
  assert.equal(bible?.route, "../#/pie/bible");
  assert.equal(bible?.name, 'Bible Library / Bible Scrolls');
  assert.equal(bible?.description, 'Read · Study · Compare');
  assert.ok(deviceLab.includes("const route=app.launchStatus==='integrated-route'?app.url:null"));
});

test("only experiences with declared routes claim integrated launch", () => {
  for (const item of registry.available) {
    if (item.launchStatus === "integrated-route") assert.ok(item.route, item.id + " needs a route");
    if (item.launchStatus === "planned") assert.equal(item.route ?? null, null);
  }
});

test("Ejecting a cartridge preserves its app data and separates dock state from progress", () => {
  assert.ok(registry.invariants.some((line) => /never deletes.*saved progress/i.test(line)));
  assert.ok(registry.invariants.some((line) => /active experience/i.test(line) && /showcase/i.test(line)));
  const eject = deviceLab.slice(deviceLab.indexOf("function ejectCart"), deviceLab.indexOf("function loadCart"));
  assert.match(eject, /state\.loaded\.delete\(id\)/);
  assert.match(eject, /saveCartridgeState\(\)/);
  assert.doesNotMatch(eject, /localStorage\.removeItem/);
});
