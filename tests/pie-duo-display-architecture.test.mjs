import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const deviceLab = await readFile(new URL("../duo-lab/index.html", import.meta.url), "utf8");
const register = await readFile(new URL("../PRODUCT-CONSISTENCY-REGISTER.md", import.meta.url), "utf8");
const readme = await readFile(new URL("../README.md", import.meta.url), "utf8");

test("Pie Duo has exactly two display panels and no third or bottom display", () => {
  assert.match(deviceLab, /makePanel\(leftPivot,'left'\)/);
  assert.match(deviceLab, /makePanel\(rightPivot,'right'\)/);
  const panelCreations = [...deviceLab.matchAll(/makePanel\((?:leftPivot,'left'|rightPivot,'right')\)/g)];
  assert.equal(panelCreations.length, 2, "the 3D model must construct exactly two panels");
  assert.match(register, /exactly two internal display panels/i);
  assert.match(register, /no third display, no bottom display/i);
  assert.match(register, /no separate outer glance\/status display/i);
  assert.match(readme, /two-panel Pie Duo model/i);
});

test("Unified mode paints one continuous workspace across both panels", () => {
  assert.match(deviceLab, /const unifiedCanvas=document\.createElement\('canvas'\);unifiedCanvas\.width=1800;unifiedCanvas\.height=600/);
  assert.match(deviceLab, /ctx\.drawImage\(unifiedCanvas,p\.side==='left'\?0:900,0,900,600,0,0,900,600\)/);
  assert.match(deviceLab, /data-mode="unified"/);
  assert.match(deviceLab, /One wide screen/);
});

test("Display mode and physical orientation are separate controls", () => {
  assert.match(deviceLab, /function setMode\(m\)/);
  assert.match(deviceLab, /function setOrientation\(o\)/);
  assert.match(deviceLab, /data-orient="landscape"/);
  assert.match(deviceLab, /data-orient="portrait"/);
});
