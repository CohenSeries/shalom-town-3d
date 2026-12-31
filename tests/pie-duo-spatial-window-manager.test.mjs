import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const managerSource = await readFile(new URL("../duo-lab/spatial-window-manager.js", import.meta.url), "utf8");

test("Pie OS spatial windows are native Three.js scene groups", () => {
  assert.match(managerSource, /export function createSpatialWindowManager\(THREE, panels, options = \{\}\)/);
  assert.match(managerSource, /new THREE\.Group\(\)/);
  assert.match(managerSource, /new THREE\.Mesh\(/);
  assert.match(managerSource, /new THREE\.MeshPhysicalMaterial/);
  assert.match(managerSource, /window-content-surface/);
  assert.match(managerSource, /window-title-bar/);
});

test("The spatial window manager requires exactly the existing left and right displays", () => {
  assert.match(managerSource, /panels\.length !== 2/);
  assert.match(managerSource, /bySide\.has\('left'\)/);
  assert.match(managerSource, /bySide\.has\('right'\)/);
  assert.match(managerSource, /Pie Duo requires exactly one left panel and one right panel/);
  assert.doesNotMatch(managerSource, /bottomPanel|thirdDisplay|underDisplay/i);
});

test("Windows can open, focus, move between displays, span both, resize, and close", () => {
  for (const method of ["open", "focus", "move", "span", "resize", "reposition", "close", "dispose"]) {
    assert.match(managerSource, new RegExp(`function ${method}\\(`));
  }
  assert.match(managerSource, /state\.spanning \? \['left', 'right'\] : \[state\.side\]/);
  assert.match(managerSource, /segmentCount: state\.segments\.length/);
  assert.match(managerSource, /hitTargets/);
});

test("Spatial windows retain accessible semantic labels and interaction identity", () => {
  assert.match(managerSource, /accessibleLabel/);
  assert.match(managerSource, /windowId/);
  assert.match(managerSource, /userData\.action = 'close'/);
  assert.match(managerSource, /userData\.action = 'focus'/);
});

test("Window lifecycle works against a minimal Three.js scene graph", async () => {
  class Vector3 {
    constructor() { this.x = 0; this.y = 0; this.z = 0; }
    set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; }
  }
  class Group {
    constructor() { this.children = []; this.parent = null; this.position = new Vector3(); this.userData = {}; }
    add(...items) { for (const item of items) { item.parent?.remove(item); item.parent = this; this.children.push(item); } }
    remove(item) { this.children = this.children.filter(child => child !== item); item.parent = null; }
  }
  class Mesh extends Group {
    constructor(geometry, material) { super(); this.geometry = geometry; this.material = material; this.name = ""; this.renderOrder = 0; }
  }
  class Geometry { constructor(...args) { this.args = args; } }
  class Material { constructor(args) { Object.assign(this, args); } }
  const THREE = {
    Group, Mesh, BoxGeometry: Geometry, SphereGeometry: Geometry,
    MeshPhysicalMaterial: Material
  };
  const moduleUrl = `data:text/javascript;charset=utf-8,${encodeURIComponent(managerSource)}`;
  const { createSpatialWindowManager } = await import(moduleUrl);
  const left = new Group(), right = new Group();
  const manager = createSpatialWindowManager(THREE, [
    { side: "left", group: left }, { side: "right", group: right }
  ]);

  const opened = manager.open({ id: "bible", title: "Bible", side: "left" });
  assert.equal(opened.segmentCount, 1);
  assert.equal(left.children.length, 1);
  assert.equal(manager.get("bible").focused, true);

  assert.equal(manager.span("bible", true), true);
  assert.equal(manager.get("bible").segmentCount, 2);
  assert.equal(left.children.length, 1);
  assert.equal(right.children.length, 1);

  assert.equal(manager.move("bible", "right"), true);
  assert.equal(manager.get("bible").spanning, false);
  assert.equal(manager.get("bible").segmentCount, 1);
  assert.equal(left.children.length, 0);
  assert.equal(right.children.length, 1);

  assert.equal(manager.resize("bible", 2.1, 1.3), true);
  assert.equal(manager.reposition("bible", 0.4, -0.2), true);
  assert.equal(manager.get("bible").x, 0.4);
  assert.equal(manager.get("bible").y, -0.2);
  assert.equal(manager.close("bible"), true);
  assert.equal(right.children.length, 0);
  assert.deepEqual(manager.list(), []);
});
