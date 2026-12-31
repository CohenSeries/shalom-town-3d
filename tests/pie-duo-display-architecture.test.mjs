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

test("The first Pie OS cartridge controls are real 3D meshes attached to both panel groups", async () => {
  const spatial = await readFile(new URL("../duo-lab/spatial-cartridge-controls.js", import.meta.url), "utf8");
  assert.match(deviceLab, /import \{createSpatialCartridgeControls\} from '\.\/spatial-cartridge-controls\.js'/);
  assert.match(deviceLab, /const spatialUI=createSpatialCartridgeControls\(THREE,g,side\)/);
  assert.match(deviceLab, /spatialButtonMeshes\.push\(\.\.\.spatialUI\.buttons\.map\(item=>item\.face\)\)/);
  assert.match(deviceLab, /intersectObjects\(\[\.\.\.spatialWindowManager\.hitTargets,\.\.\.spatialButtonMeshes,\.\.\.interactiveScreens\],false\)/);
  assert.match(deviceLab, /if\(point\.cartridgeId\)\{openCartridgeFromScreen\(point\.cartridgeId\);return true;\}/);
  assert.match(spatial, /new THREE\.BoxGeometry\(0\.72, 0\.27, 0\.055\)/);
  assert.match(spatial, /new THREE\.MeshPhysicalMaterial/);
  assert.match(spatial, /userData\.cartridgeId = item\.id/);
  assert.match(spatial, /function setActive\(activeId, loadedIds = \[\]\)/);
  assert.equal((spatial.match(/id: '(?:universe|series|bible|cluster)'/g) || []).length, 4);
  assert.match(spatial, /function makeRaisedLabel\(THREE, text, material\)/);
  assert.match(spatial, /new THREE\.BoxGeometry\(cell, cell, 0\.012\)/);
  assert.match(spatial, /accessibleLabel/);
  assert.match(spatial, /label: 'SERIES'/);
  assert.match(spatial, /label: 'BIBLE'/);
});


test("Pie OS apps create real spatial windows on the existing two displays", () => {
  assert.match(deviceLab, /import \{createSpatialWindowManager\} from '\.\/spatial-window-manager\.js'/);
  assert.match(deviceLab, /createSpatialWindowManager\(THREE,panels\)/);
  assert.match(deviceLab, /const spatialWindowManager=createSpatialWindowManager\(THREE,panels\)/);
  assert.match(deviceLab, /function syncSpatialAppWindow\(\)/);
  assert.match(deviceLab, /spatialWindowManager\.span\(id,state\.mode==='unified'\)/);
  assert.match(deviceLab, /state\.appOpen=true;syncSpatialAppWindow\(\)/);
  assert.match(deviceLab, /spatialWindowManager\.close\(activeSpatialWindowId\)/);
  assert.match(deviceLab, /\.\.\.spatialWindowManager\.hitTargets/);
  assert.match(deviceLab, /point\.windowAction==='close'/);
  assert.match(deviceLab, /point\.windowAction==='focus'/);
  assert.match(deviceLab, /makePanel\(leftPivot,'left'\);makePanel\(rightPivot,'right'\)/);
});
