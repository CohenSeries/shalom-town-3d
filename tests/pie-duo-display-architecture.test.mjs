import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const deviceLab = await readFile(new URL("../duo-lab/index.html", import.meta.url), "utf8");
const register = await readFile(new URL("../PRODUCT-CONSISTENCY-REGISTER.md", import.meta.url), "utf8");
const readme = await readFile(new URL("../README.md", import.meta.url), "utf8");
const cartridgeRegistry = JSON.parse(await readFile(new URL("../PIE_CARTRIDGE_REGISTRY.json", import.meta.url), "utf8"));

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
  assert.match(deviceLab, /function setMode\(m\)\{[\s\S]*?saveDeviceState\(\);/);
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


test("Cartridge applications render as live CSS3D surfaces on the two physical displays", () => {
  assert.match(deviceLab, /CSS3DObject,CSS3DRenderer/);
  assert.match(deviceLab, /type="importmap"/);
  assert.match(deviceLab, /"three":"https:\/\/cdn\.jsdelivr\.net\/npm\/three@0\.160\.0\/build\/three\.module\.js"/);
  assert.match(deviceLab, /const cssRenderer=new CSS3DRenderer\(\)/);
  assert.match(deviceLab, /const liveScreens=\{\}/);
  assert.match(deviceLab, /const live=makeLiveSurface\(side\);const liveObject=new CSS3DObject\(live\.root\)/);
  assert.match(deviceLab, /makePanel\(leftPivot,'left'\);makePanel\(rightPivot,'right'\)/);
  assert.match(deviceLab, /liveScreens\[side\]=\{\.\.\.live,object:liveObject\}/);
  assert.match(deviceLab, /const unifiedLive=makeLiveSurface\('unified',1867\);const unifiedObject=new CSS3DObject\(unifiedLive\.root\)/);
  assert.match(deviceLab, /const unifiedLive=makeLiveSurface\('unified',1867\)/);
  assert.match(deviceLab, /function syncLiveDisplayMode\(\)/);
  assert.match(deviceLab, /cssRenderer\.render\(scene,camera\)/);
  assert.match(deviceLab, /surface\.frame\.src=target\.href/);
  assert.match(deviceLab, /Live app surface/);
});

test("Unified mode uses one continuous live surface and keeps the hinge flat", () => {
  assert.match(deviceLab, /unifiedObject\.position\.set\(0,0,\.205\)/);
  assert.match(deviceLab, /unifiedObject\.scale\.set\(7\.58\/1867,2\.28\/600,1\)/);
  assert.match(deviceLab, /state\.angleBeforeUnified=state\.angle;setAngle\(180\)/);
  assert.match(deviceLab, /document\.getElementById\('hinge'\)\.disabled=m==='unified'/);
  assert.match(deviceLab, /if\(state\.appOpen\)openActiveApp\(\)/);
});

test("Live display Home control closes the running app without ejecting its cartridge", () => {
  assert.match(deviceLab, /home\.textContent='⌂ Pie OS Home'/);
  assert.match(deviceLab, /home\.addEventListener\('click'/);
  assert.match(deviceLab, /closeActiveApp\(\);renderCartridgeState\('Returned to Pie OS Home/);
  assert.match(deviceLab, /state\.loaded\.delete\(id\)/);
});


test("The cartridge registry is the single source of truth for launch identity and routes", () => {
  assert.ok(deviceLab.includes("fetch(new URL('../PIE_CARTRIDGE_REGISTRY.json',document.baseURI)"));
  assert.ok(deviceLab.includes("const registryEntries=cartridgeRegistry.available"));
  assert.ok(deviceLab.includes("const registryIds=new Set()"));
  assert.ok(deviceLab.includes("const cartridges=Object.fromEntries(registryEntries.map"));
  assert.ok(deviceLab.includes("const route=app.launchStatus==='integrated-route'?app.url:null"));
  assert.ok(!deviceLab.includes("const routes={"));
  assert.ok(cartridgeRegistry.available.length >= 10);
  assert.ok(cartridgeRegistry.available.every(entry => typeof entry.id === "string" && typeof entry.name === "string"));
});

test("Registry routes stay on the Pie Duo origin and placeholders remain route-free", () => {
  const base = new URL("https://example.test/duo-lab/index.html");
  const root = new URL("../", base);
  const ids = new Set();
  for (const entry of cartridgeRegistry.available) {
    assert.ok(!ids.has(entry.id), "duplicate cartridge ID: " + entry.id);
    ids.add(entry.id);
    if (entry.launchStatus === "shell-placeholder") assert.equal(entry.route, null);
    if (entry.launchStatus === "integrated-route") {
      assert.equal(typeof entry.route, "string");
      assert.ok(entry.route.startsWith("../"));
      assert.ok(!entry.route.startsWith("../../"));
      assert.ok(!entry.route.includes(String.fromCharCode(92)));
      const target = new URL(entry.route, base);
      assert.equal(target.origin, base.origin);
      assert.ok(target.pathname.startsWith(root.pathname));
    }
  }
});
test("Cohen Series remains a placeholder and never aliases the Alef-Bet Journey", () => {
  const series = cartridgeRegistry.available.find(entry => entry.id === "series");
  const alefbet = cartridgeRegistry.available.find(entry => entry.id === "alefbet");
  assert.equal(series.launchStatus, "shell-placeholder");
  assert.equal(series.route, null);
  assert.equal(alefbet.launchStatus, "integrated-route");
  assert.equal(alefbet.route, "../shalom-town-alef-bet.html");
  assert.match(deviceLab, /const route=app\.launchStatus==='integrated-route'\?app\.url:null/);
});

test("Unknown cartridge identifiers and unsupported registry routes fail closed", () => {
  assert.match(deviceLab, /if\(!Object\.prototype\.hasOwnProperty\.call\(cartridges,id\)\)/);
  assert.match(deviceLab, /Launch blocked: this cartridge is not registered in Pie OS/);
  assert.match(deviceLab, /target\.origin!==location\.origin/);
  assert.match(deviceLab, /entry\.route\.startsWith\('\.\.\/'\)/);
  assert.match(deviceLab, /if\(!registryResponse\.ok\)throw new Error/);
});
