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

test("Gold Alone exposes a working touch controller and standard gamepad input", async () => {
 const game = await read("gold-alone-campaign.html");
 for (const phrase of ['id="touchController"', 'id="stickBase"', 'data-touch-action="interact"', 'navigator.getGamepads', 'gamepadconnected', 'padMoveX', 'padLookX', "useTool('foam')", "useTool('decoy')", "useTool('glitter')"]) assert.ok(game.includes(phrase), "missing controller feature: " + phrase);
});
test("Gold Alone touch controller has a visible, responsive two-thumb layout", async () => {
 const game = await read("gold-alone-campaign.html");
 assert.match(game, /\.stick-base/); assert.match(game, /\.touch-actions/); assert.match(game, /orientation:landscape/); assert.match(game, /has-gamepad \.mobile/);
});
