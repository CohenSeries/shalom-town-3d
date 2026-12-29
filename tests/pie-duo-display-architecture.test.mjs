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

test("Pie Duo restores and saves display mode, orientation, hinge, and shell finish", () => {
  assert.match(deviceLab, /const deviceStateKey='pie-duo-device-state-v1'/);
  assert.match(deviceLab, /validModes=\['dual','unified','focus'\]/);
  assert.match(deviceLab, /validOrientations=\['landscape','portrait','tabletop'\]/);
  assert.match(deviceLab, /function saveDeviceState\(\)/);
  assert.match(deviceLab, /function setAngle\(a\)\{[^}]*saveDeviceState\(\);/);
  assert.match(deviceLab, /function setMode\(m\)\{[^}]*saveDeviceState\(\);/);
  assert.match(deviceLab, /function setOrientation\(o\)\{[^}]*saveDeviceState\(\);/);
  assert.match(deviceLab, /function setFinish\(c\)\{[^}]*saveDeviceState\(\);/);
});

test("Finger-first touch interaction targets the two physical displays", () => {
  assert.match(deviceLab, /canvas#device\{touch-action:none/);
  assert.match(deviceLab, /const interactiveScreens=\[\]/);
  assert.match(deviceLab, /interactiveScreens\.push\(visibleScreen\)/);
  assert.match(deviceLab, /new THREE\.Raycaster\(\)/);
  assert.match(deviceLab, /function hitPieScreen\(clientX,clientY\)/);
  assert.match(deviceLab, /function activateScreenPoint\(point\)/);
  assert.match(deviceLab, /function openCartridgeFromScreen\(id\)/);
  assert.match(deviceLab, /function stepLoadedCartridge\(direction\)/);
  assert.match(deviceLab, /canvas\.addEventListener\('pointerdown'/);
  assert.match(deviceLab, /canvas\.addEventListener\('pointerup'/);
  assert.match(deviceLab, /canvas\.addEventListener\('pointercancel'/);
  assert.match(deviceLab, /controls\.enabled=true/);
  assert.match(deviceLab, /Math\.abs\(dx\)>55/);
});

test("Running cartridges render on both device panels and unified mode", () => {
  assert.match(deviceLab, /function paintRunningApp\(ctx,side,active\)/);
  assert.match(deviceLab, /if\(state\.appOpen&&\(state\.mode!=='focus'\|\|!left\)\)\{paintRunningApp\(ctx,obj\.side,active\);return;\}/);
  assert.match(deviceLab, /if\(state\.appOpen\)\{const active=state\.active\?cartridges\[state\.active\]/);
  assert.match(deviceLab, /PIE OS HOME/);
  assert.match(deviceLab, /Returned to Pie OS Home from the device display/);
});

test("Display mode and physical orientation are separate controls", () => {
  assert.match(deviceLab, /function setMode\(m\)/);
  assert.match(deviceLab, /function setOrientation\(o\)/);
  assert.match(deviceLab, /data-orient="landscape"/);
  assert.match(deviceLab, /data-orient="portrait"/);
});


test("Focus mode keeps the companion panel on Pie OS Home while the selected panel runs the app", () => {
  assert.match(deviceLab, /Focus keeps the companion panel on Pie OS Home/);
  assert.match(deviceLab, /state\.appOpen&&\(state\.mode!=='focus'\|\|!left\)/);
  assert.match(deviceLab, /if\(state\.mode==='focus'&&!left\)/);
});

test("Pie Duo device stage exposes keyboard-operable launch, navigation, and Home actions", () => {
  assert.match(deviceLab, /<canvas id="device" tabindex="0" role="application"/);
  assert.match(deviceLab, /aria-keyshortcuts="Enter ArrowLeft ArrowRight Escape Home"/);
  assert.match(deviceLab, /canvas\.addEventListener\('keydown'/);
  assert.match(deviceLab, /event\.key==='Enter'/);
  assert.match(deviceLab, /event\.key==='ArrowRight'\|\|event\.key==='ArrowLeft'/);
  assert.match(deviceLab, /event\.key==='Escape'\|\|event\.key==='Home'/);
  assert.match(deviceLab, /stepLoadedCartridge\(event\.key==='ArrowRight'\?1:-1\)/);
});


const gameRoom = await readFile(new URL("../pie-duo-room.html", import.meta.url), "utf8");

test("The 3D game room keeps exactly two physical Pie Duo display leaves", () => {
  assert.match(gameRoom, /const left=new THREE\.Group\(\),right=new THREE\.Group\(\)/);
  assert.match(gameRoom, /device\.add\(left,right\)/);
  assert.match(gameRoom, /makeDisplay\(left,'L'\);makeDisplay\(right,'R'\)/);
  assert.doesNotMatch(gameRoom, /makeDisplay\([^)]*(?:bottom|third|lower)/i);
  assert.match(gameRoom, /no lower\/third screen/i);
});

test("The 3D game room exposes independent dual-panel and unified-wide display modes", () => {
  assert.match(gameRoom, /function setDisplayMode\(wide\)/);
  assert.match(gameRoom, /leftScreenPlane\.visible=!wide;rightScreenPlane\.visible=!wide;wideScreenPlane\.visible=wide/);
  assert.match(gameRoom, /id="displayMode"/);
  assert.match(gameRoom, /DUAL DISPLAY/);
  assert.match(gameRoom, /ONE CONTINUOUS PIE OS DISPLAY/);
});

test("The 3D game room exposes a user-controlled 90-degree device rotation", () => {
  assert.match(gameRoom, /function setDeviceRotation\(turned\)/);
  assert.match(gameRoom, /device\.rotation\.y=turned\?Math\.PI\/2:0/);
  assert.match(gameRoom, /id="rotateDevice"/);
});


const cadModel = await readFile(new URL("../cad/pie-duo-reference-model.scad", import.meta.url), "utf8");
const cadSpec = await readFile(new URL("../cad/PIE_DUO_CAD_REFERENCE_A0.md", import.meta.url), "utf8");
const cadSheet = await readFile(new URL("../cad/pie-duo-dimension-sheet.svg", import.meta.url), "utf8");

test("CAD reference model contains exactly two display leaves and the agreed envelope", () => {
  assert.match(cadModel, /leaf_w=132; hinge_w=20/);
  assert.match(cadModel, /overall_w=284; overall_h=190/);
  assert.match(cadModel, /leaf\(\s*-\(hinge_w\/2\+leaf_w\/2\)\)/);
  assert.match(cadModel, /leaf\(\s*\(hinge_w\/2\+leaf_w\/2\)\)/);
  assert.match(cadModel, /Exactly two display leaves/);
  assert.match(cadSpec, /284 W × 190 H × 9 T/);
  assert.match(cadSpec, /not a physical-device manufacturing release/);
});

test("CAD dimension sheet labels the two-screen architecture and key accessories", () => {
  assert.match(cadSheet, /LEFT DISPLAY/);
  assert.match(cadSheet, /RIGHT DISPLAY/);
  assert.match(cadSheet, /no third display/);
  assert.match(cadSheet, /145 × 58 × 18/);
  assert.match(cadSheet, /40 × 54 × 12/);
});
