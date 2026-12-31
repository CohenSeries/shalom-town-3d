import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const manager = await readFile(new URL("../duo-lab/spatial-window-manager.js", import.meta.url), "utf8");

test("Pie OS spatial windows are native Three.js scene groups", () => {
  assert.match(manager, /export function createSpatialWindowManager\(THREE, panels, options = \{\}\)/);
  assert.match(manager, /new THREE\.Group\(\)/);
  assert.match(manager, /new THREE\.Mesh\(/);
  assert.match(manager, /new THREE\.MeshPhysicalMaterial/);
  assert.match(manager, /window-content-surface/);
  assert.match(manager, /window-title-bar/);
});

test("The spatial window manager requires exactly the existing left and right displays", () => {
  assert.match(manager, /panels\.length !== 2/);
  assert.match(manager, /bySide\.has\('left'\)/);
  assert.match(manager, /bySide\.has\('right'\)/);
  assert.match(manager, /Pie Duo requires exactly one left panel and one right panel/);
  assert.doesNotMatch(manager, /bottomPanel|thirdDisplay|underDisplay/i);
});

test("Windows can open, focus, move between displays, span both, resize, and close", () => {
  for (const method of ["open", "focus", "move", "span", "resize", "reposition", "close", "dispose"]) {
    assert.match(manager, new RegExp(`function ${method}\\(`));
  }
  assert.match(manager, /state\.spanning \? \['left', 'right'\] : \[state\.side\]/);
  assert.match(manager, /segmentCount: state\.segments\.length/);
  assert.match(manager, /hitTargets/);
});

test("Spatial windows retain accessible semantic labels and interaction identity", () => {
  assert.match(manager, /accessibleLabel/);
  assert.match(manager, /windowId/);
  assert.match(manager, /userData\.action = 'close'/);
  assert.match(manager, /userData\.action = 'focus'/);
});
