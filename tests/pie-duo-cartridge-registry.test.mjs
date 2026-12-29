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
  assert.match(deviceLab, /bible:\{title:\x27Bible Library\x27,desc:\x27Read · Study · Compare\x27,url:\x27\.\.\/#\/pie\/bible\x27\}/);
});

test("only experiences with declared routes claim integrated launch", () => {
  for (const item of registry.available) {
    if (item.launchStatus === "integrated-route") assert.ok(item.route, item.id + " needs a route");
    if (item.launchStatus === "planned") assert.equal(item.route ?? null, null);
  }
});

test("progress preservation and state separation are explicit", () => {
  assert.ok(registry.invariants.some((line) => /never deletes.*saved progress/i.test(line)));
  assert.ok(registry.invariants.some((line) => /active experience/i.test(line) && /showcase/i.test(line)));
});

test("Cohen Series launches its own app and never aliases the Alef-Bet cartridge", async () => {
  const routesMatch = deviceLab.match(/const routes=\{([^}]+)\};/);
  assert.ok(routesMatch, "Pie OS launch route table must exist");
  assert.doesNotMatch(routesMatch[1], /series:/, "Cohen Series must use its own registered route");
  const series = registry.available.find((item) => item.id === "series");
  assert.equal(series?.launchStatus, "integrated-route");
  assert.equal(series?.route, "../cohen-series.html");
  assert.equal(series?.progressKey, "cohen-series-letter-progress-v1");
  assert.match(deviceLab, /series:\{title:'Cohen Series'.*url:'\.\.\/cohen-series\.html'/);
  assert.match(deviceLab, /alefbet:\{title:'Shalom Town: Alef–Bet Journey'/);
  const app = await readFile(new URL("../cohen-series.html", import.meta.url), "utf8");
  assert.match(app, /Alef Gate · Seven capsules · Tav Final Gate/);
  assert.match(app, /const letters=\[/);
});

test("Cohen Series opens its own canonical 22-letter learning cartridge", () => {
  const series = registry.available.find((item) => item.id === "series");
  assert.equal(series?.launchStatus, "integrated-route");
  assert.equal(series?.route, "../cohen-series.html");
  assert.equal(series?.progressKey, "cohen-series-letter-progress-v1");
  assert.match(deviceLab, /series:\{title:'Cohen Series'.*url:'\.\.\/cohen-series\.html'/);
  assert.match(await readFile(new URL("../cohen-series.html", import.meta.url), "utf8"), /Alef Gate · Seven capsules · Tav Final Gate/);
});
