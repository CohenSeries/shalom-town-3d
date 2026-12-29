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

test("Gold Alone is labelled according to its actual 2D Canvas renderer", async () => {
  const game = await read("gold-alone.html");
  const design = await read("GOLD_ALONE_GAME_DESIGN.md");
  const registry = await read("PIE_CARTRIDGE_REGISTRY.json");
  assert.match(game, /canvas\.getContext\('2d'\)/);
  assert.match(game, /2D TOP-DOWN ACTION-ADVENTURE/);
  assert.match(design, /2D Canvas mechanics proof/);
  assert.match(registry, /2d-action-adventure-prototype/);
});

test("About page does not claim a complete verified interlinear Bible", async () => {
  const about = await read("about.html");
  assert.match(about, /66-book catalogue/);
  assert.match(about, /Complete verified verse coverage/);
  assert.doesNotMatch(about, /complete translucent KJV interlinear Bible/i);
});

test("README distinguishes the 3D device viewer from the future 3D adventure", async () => {
  const readme = await read("README.md");
  assert.match(readme, /Device Lab is a 3D interactive model of the Pie Duo device, not a 3D adventure game/i);
  assert.match(readme, /Gold Alone is currently a top-down 2D Canvas mechanics prototype/i);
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

test("Shalom Town learning cartridges stop cleanly at their final mission", async () => {
  const alefBet = await read("shalom-town-alef-bet.html");
  const grammar = await read("shalom-town-hebrew-grammar.html");

  // The final letter and final grammar mission are terminal states, not loops.
  assert.match(alefBet, /index===21&&earned\.includes\(x\[0\]\)/);
  assert.match(alefBet, /index===21\?"Journey complete"/);
  assert.match(alefBet, /index===21\)return;index\+\+/);
  assert.doesNotMatch(alefBet, /index=\(index\+1\)%22/);

  assert.match(grammar, /current===5&&done\.includes\(5\)/);
  assert.match(grammar, /current===5\?"Journey complete"/);
  assert.match(grammar, /current===5\)return;current\+\+/);
  assert.doesNotMatch(grammar, /current=\(current\+1\)%6/);
});
