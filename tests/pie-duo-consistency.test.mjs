import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = async (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("Pie Duo cartridge shelf feature is not represented as a third display", async () => {
  const lab = await read("duo-lab/index.html");
  assert.match(lab, /featured:'universe'/);
  assert.match(lab, /Featured: /);
  assert.match(lab, /Feature on shelf/);
  assert.doesNotMatch(lab, /showcasePosition|displayPosition|Bottom rail/);
  assert.match(lab, /makePanel\(leftPivot,'left'\)/);
  assert.match(lab, /makePanel\(rightPivot,'right'\)/);
});

test("Gold Alone cartridge opens the three-level third-person campaign", async () => {
  const route = await read("gold-alone.html");
  const game = await read("gold-alone-campaign.html");
  const design = await read("GOLD_ALONE_GAME_DESIGN.md");
  const registry = JSON.parse(await read("PIE_CARTRIDGE_REGISTRY.json"));
  assert.match(route, /gold-alone-campaign/);
  assert.match(game, /new THREE.WebGLRenderer/);
  assert.match(game, /cameraFollow/);
  assert.match(game, /THE LAST LIGHT/);
  assert.match(game, /CITY ABOVE/);
  assert.match(game, /THE GOLDEN HOUR/);
  assert.match(game, /function addExitGate/);
  assert.match(game, /function completeMission/);
  assert.match(game, /DUAL DISPLAY/);
  assert.match(game, /UNIFIED WIDE/);
  assert.match(design, /third-person 3D campaign prototype/);
  assert.equal(registry.available.find((x) => x.id === "gold-alone")?.route, "../gold-alone-campaign.html");
});

test("About page does not claim a complete verified interlinear Bible", async () => {
  const about = await read("about.html");
  assert.match(about, /66-book catalogue/);
  assert.match(about, /Complete verified verse coverage/);
  assert.doesNotMatch(about, /complete translucent KJV interlinear Bible/i);
});

test("README distinguishes the Pie Duo device viewer from the playable 3D campaign prototype", async () => {
  const readme = await read("README.md");
  assert.match(readme, /Device Lab is a 3D interactive model of the Pie Duo device, not a 3D adventure game/i);
  assert.match(readme, /Gold Alone is currently a top-down 3D Three\.js\/WebGL gameplay prototype with a 2D Canvas tactical-map overlay/i);
  assert.match(readme, /exactly two internal displays/i);
});

test("Game status document preserves platform hierarchy and Cohen Series canon", async () => {
  const status = await read("GAME_IMPLEMENTATION_STATUS.md");
  for (const phrase of [
    "Pie Duo is the parent digital platform",
    "Pie OS is the operating environment",
    "Alef Gate / C0",
    "Seven capsules C1–C7",
    "Separate Tav Final Gate",
    "Be a light. Be saved.",
    "exactly two internal displays",
  ]) assert.ok(status.includes(phrase), "missing canonical statement: " + phrase);
});
