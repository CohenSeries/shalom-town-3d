import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const lab = await readFile(new URL("../duo-lab/index.html", import.meta.url), "utf8");
const registry = JSON.parse(await readFile(new URL("../PIE_CARTRIDGE_REGISTRY.json", import.meta.url), "utf8"));
const office = await readFile(new URL("../pie-office.html", import.meta.url), "utf8");

test("Pie Office is registered as a first-class Pie OS cartridge", () => {
  const officeEntry = registry.available.find((entry) => entry.id === 'office');
  assert.equal(officeEntry?.name, 'Pie Office');
  assert.equal(officeEntry?.route, '../pie-office.html');
  assert.equal(officeEntry?.launchStatus, 'integrated-route');
  assert.ok(lab.includes("const route=app.launchStatus==='integrated-route'?app.url:null"));
  assert.match(lab, /const tiles=\['Cohen Series','Cluster Dual','Bible Library','Ren Hebrew Academy','Theater','Storehouse','Pie Office'\]/);
  assert.match(lab, /const ids=\['series','cluster','bible','academy','theater','store','office'\]/);
  assert.match(lab, /row\*3\+col/);
  assert.match(lab, /data-cart="office"/);
  assert.match(lab, /'Pie Office'/);
});

test("Pie Office provides local documents, autosave, tasks, notes and export", () => {
  assert.match(office, /pie-office-local-v1/);
  assert.match(office, /function persist\(\)/);
  assert.match(office, /function saveEditor\(\)/);
  assert.match(office, /id="taskForm"/);
  assert.match(office, /data\.notes/);
  assert.match(office, /URL\.createObjectURL/);
  assert.match(office, /text\/plain;charset=utf-8/);
});

test("Pie Office states local-only storage honestly and supports narrow screens", () => {
  assert.match(office, /stored locally in this browser/);
  assert.match(office, /Cloud sync and shared editing are not enabled/);
  assert.match(office, /@media\(max-width:760px\)/);
  assert.match(office, /prefers-reduced-motion/);
  assert.match(office, /aria-live="polite"/);
});
