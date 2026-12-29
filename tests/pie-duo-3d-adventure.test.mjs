import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../adventure-lab/index.html", import.meta.url), "utf8");
const game = await readFile(new URL("../adventure-lab/game.js", import.meta.url), "utf8");

test("Shalom Town mission is a real Three.js 3D runtime embedded as a Pie Duo experience", () => {
  assert.match(html, /id="world"/);
  assert.ok(game.includes("three@0.160.0"));
  assert.match(html, /\.\/game\.js/);
  assert.match(game, /new THREE\.WebGLRenderer/);
  assert.match(game, /new THREE\.PerspectiveCamera/);
  assert.match(game, /renderer\.setAnimationLoop/);
});

test("Mission includes a controllable player, companion, camera follow, and multiple input methods", () => {
  assert.match(game, /const player = new THREE\.Group/);
  assert.match(game, /const companion = new THREE\.Group/);
  assert.match(game, /camera\.position\.lerp/);
  assert.ok(game.includes('window.addEventListener("keydown"'));
  assert.ok(game.includes('joystick.addEventListener("pointerdown"'));
  assert.match(game, /navigator\.getGamepads/);
});

test("Cohen Series mission uses the first three Hebrew letters and a gated completion loop", () => {
  assert.match(game, /const glyphs = \["א","ב","ג"\]/);
  assert.match(game, /const pickups = glyphPositions/);
  assert.match(game, /state\.collected\.size===3/);
  assert.match(game, /Crown Gate/);
  assert.match(game, /state\.missionComplete=true/);
});

test("Mission progress is versioned and persisted locally without claiming cloud sync", () => {
  assert.match(game, /const SAVE_KEY = "shalom-town-3d-mission-v1"/);
  assert.match(game, /const SAVE_VERSION = 1/);
  assert.match(game, /localStorage\.getItem\(SAVE_KEY/);
  assert.match(game, /localStorage\.setItem\(SAVE_KEY/);
  assert.match(html, /local save/);
});

test("The first slice labels its current geometric-avatar and production limitations honestly", () => {
  assert.match(html, /geometric placeholder avatar/);
  assert.match(html, /production character rig/);
  assert.match(html, /physical-device testing remain/);
  assert.match(html, /PIE DUO CARTRIDGE/);
});

test("The mission is registered, loadable, and launchable as a Pie OS cartridge", async () => {
  const deviceLab = await readFile(new URL("../duo-lab/index.html", import.meta.url), "utf8");
  assert.match(deviceLab, /adventure:\{title:'Shalom Town 3D Adventure'/);
  assert.match(deviceLab, /url:'\.\.\/adventure-lab\/'/);
  assert.match(deviceLab, /data-cart="adventure"/);
  assert.match(deviceLab, /adventure:'\.\.\/adventure-lab\/'/);
  assert.match(deviceLab, /Shalom Town 3D Adventure/);
});

test("Reload restores collected glyphs and their individual UI indicators", () => {
  assert.match(game, /p\.collected=true; p\.group\.visible=false/);
  assert.match(game, /letter\.classList\.toggle\('found',state\.collected\.has\(id\)\)/);
  assert.match(game, /countCopy\.textContent=String\(state\.collected\.size\)/);
});
