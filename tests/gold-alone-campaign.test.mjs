import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");
test("Gold Alone has three authored missions with distinct objective structures", async () => {
 const game = await read("gold-alone-campaign.html");
 for (const phrase of ["THE LAST LIGHT", "CITY ABOVE", "THE GOLDEN HOUR", "Find 3 power cells", "Activate all 3 relay pylons", "Disable 3 shield nodes"]) assert.ok(game.includes(phrase), "missing: " + phrase);
 assert.match(game, /function addExitGate/); assert.match(game, /function checkObjective/); assert.match(game, /Reach the glowing exit gate and press E/);
});
test("Gold Alone includes third-person controls, enemy behavior, gadgets and persistent unlocks", async () => {
 const game = await read("gold-alone-campaign.html");
 for (const phrase of ["cameraFollow(dt)", "pointermove", "ArrowUp", "userData.stun", "gold-alone-campaign-v1", "function completeMission"]) assert.ok(game.includes(phrase), "missing: " + phrase);
});
test("Pie Duo uses two gameplay displays and supports dual and unified modes", async () => {
 const game = await read("gold-alone-campaign.html");
 assert.match(game, /id="world"/); assert.match(game, /id="map"/); assert.match(game, /DUAL DISPLAY/); assert.match(game, /UNIFIED WIDE/); assert.doesNotMatch(game, /third screen|bottom display/i);
});

test("Gold Alone includes upgraded authored 3D art and lighting", async () => {
 const game = await read("gold-alone-campaign.html");
 for (const phrase of ["new THREE.CapsuleGeometry", "function buildPlayer()", "function buildEnemy(", "const beacon=new THREE.PointLight", "mapSize.set(2048,2048)", "player.userData.cape.rotation.z"]) assert.ok(game.includes(phrase), "missing visual upgrade: " + phrase);
});

test("Gold Alone includes an optional 3D hoverboard ride mode", async () => {
 const game = await read("gold-alone-campaign.html");
 for (const phrase of ["id=\"hoverboard\"", "new THREE.BoxGeometry(.72,.12,1.18)", "function toggleHoverboard()", "keys.has('Shift')?11.2:8.2", "if(k==='h')toggleHoverboard()"]) assert.ok(game.includes(phrase), "missing hoverboard feature: " + phrase);
});

test("Gold Alone exposes a separate Winterlight District free-roam slice", async () => {
 const game = await read("gold-alone-campaign.html");
 for (const phrase of ["WINTERLIGHT AFTER HOURS", "WINTERLIGHT DISTRICT", "id=\"exploreDistrict\"", "function drawMap()", "theme==='district'", "switches:[[-8,0,0],[8,0,0],[0,0,-12]]", "loadLevel(3)"]) assert.ok(game.includes(phrase), "missing district feature: " + phrase);
 assert.match(game, /if\(L\.exit\)addExitGate/);
});

test("Winterlight District includes named NPC dialogue and tactical-map markers", async () => {
 const game = await read("gold-alone-campaign.html");
 for (const phrase of ["function buildDistrictNpc(", "buildDistrictNpc('MIRA'", "buildDistrictNpc('JUN'", "n.lines[n.index%n.lines.length]", "for(const n of npcs)", "neighborhood character"]) assert.ok(game.includes(phrase), "missing district NPC feature: " + phrase);
});
