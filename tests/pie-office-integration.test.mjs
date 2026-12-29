import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const lab = await readFile(new URL("../duo-lab/index.html", import.meta.url), "utf8");
const office = await readFile(new URL("../pie-office.html", import.meta.url), "utf8");

test("Pie Office is registered in the shared Pie OS cartridge navigation", () => {
  assert.ok(lab.includes("office:{title:'Pie Office'"));
  assert.ok(lab.includes("const screenCartridgeTiles=["));
  for (const id of ["universe","series","cluster","bible","academy","theater","store","alefbet","grammar","gold-alone","office"]) {
    assert.ok(lab.includes("id:'" + id + "'"), "missing on-screen cartridge " + id);
  }
  assert.ok(lab.includes("row*3+col"));
  assert.ok(lab.includes('data-cart="office"'));
  assert.ok(lab.includes("'Pie Office'"));
  assert.ok(lab.includes("office:'../pie-office.html'"));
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
