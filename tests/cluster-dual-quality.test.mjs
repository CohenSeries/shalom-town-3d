import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const play = await readFile(new URL("../play.html", import.meta.url), "utf8");
const deviceLab = await readFile(new URL("../duo-lab/index.html", import.meta.url), "utf8");

const start = play.indexOf("function scoreRound(");
const end = play.indexOf("function chooseRival(", start);
assert.ok(start >= 0 && end > start, "pure round resolver must be present");
const scoreRound = new Function("facets", "alefMode", play.slice(start, end) + "; return scoreRound;")(
  ["Glyph", "Meaning", "Pictograph", "Number"],
  "trump"
);
const card = (glyph, name, number, facet = "Glyph") => ({
  facet,
  letter: [glyph, name, "x", number, "study meaning", "symbol"]
});

test("Cluster Dual keeps the complete 22 × 4 = 88 card deck", () => {
  assert.match(play, /const facets=\['Glyph','Meaning','Pictograph','Number'\]/);
  assert.match(play, /deck=L\.flatMap/);
  assert.match(play, /22 LETTERS × 4 FACETS/);
});

test("Alef and Tav cancel before special abilities are evaluated", () => {
  assert.equal(scoreRound(card("א", "Alef", 1), card("ת", "Tav", 400)).winner, 0);
  assert.equal(scoreRound(card("ת", "Tav", 400), card("א", "Alef", 1)).winner, 0);
});

test("Alef Trump and Reset have distinct, testable outcomes", () => {
  assert.equal(scoreRound(card("א", "Alef", 1), card("ב", "Bet", 2)).winner, 1);
  const reset = new Function("facets", "alefMode", play.slice(start, end) + "; return scoreRound;")(
    ["Glyph", "Meaning", "Pictograph", "Number"], "reset"
  );
  assert.equal(reset(card("א", "Alef", 1), card("ב", "Bet", 2)).winner, 0);
  assert.equal(reset(card("ב", "Bet", 2), card("א", "Alef", 1)).winner, 0);
  assert.equal(scoreRound(card("ב", "Bet", 2), card("א", "Alef", 1)).winner, -1);
});

test("Tav closes a non-Alef round and facet tier precedes number tie-break", () => {
  const tav = scoreRound(card("ב", "Bet", 2), card("ת", "Tav", 400));
  assert.equal(tav.winner, -1);
  assert.equal(tav.closed, true);
  assert.equal(scoreRound(card("ב", "Bet", 2, "Meaning"), card("ג", "Gimel", 3, "Glyph")).winner, 1);
  assert.equal(scoreRound(card("ב", "Bet", 2, "Number"), card("ג", "Gimel", 3, "Number")).winner, -1);
});

test("Local two-player mode uses concealed pass-and-play turns and independent scores", () => {
  assert.match(play, /value="local">2 players · Pass & play/);
  assert.match(play, /function playLocalTurn\(card\)/);
  assert.match(play, /function resolveLocalRound\(first,second\)/);
  assert.match(play, /localScores=\{one:0,two:0\}/);
  assert.match(play, /deck\.filter\(c=>!localFirstHandIds\.includes\(c\.id\)\)/);
  assert.match(play, /localFirstHandIds=hand\.map\(c=>c\.id\)/);
  assert.match(play, /Player 1 selection is hidden/);
  assert.match(play, /PASS DEVICE · PLAYER 2/);
  assert.match(play, /Player 2 wins this round/);
  assert.match(play, /b\[1\]==='Alef'\?\(alefMode==='trump'\?1000:0\)/);
  assert.match(play, /r\[1\]==='Alef'&&alefMode==='reset'/);
});

test("Game presentation includes dimensional cards, strategic rival levels, and reduced-motion support", () => {
  assert.match(play, /duel-showcase/);
  assert.match(play, /transform:rotateY\(13deg\)/);
  assert.match(play, /value="story"/);
  assert.match(play, /value="strategist"/);
  assert.match(play, /value="master"/);
  assert.match(play, /prefers-reduced-motion:reduce/);
  assert.match(play, /function chooseRival/);
});

test("Device Lab keeps a two-panel 3D model and premium glass depth", () => {
  assert.match(deviceLab, /makePanel\(leftPivot,'left'\)/);
  assert.match(deviceLab, /makePanel\(rightPivot,'right'\)/);
  assert.equal([...deviceLab.matchAll(/makePanel\((?:leftPivot,'left'|rightPivot,'right')\)/g)].length, 2);
  assert.match(deviceLab, /transmission:\.72/);
  assert.match(deviceLab, /const haloGroup=new THREE\.Group\(\)/);
  assert.match(deviceLab, /perspective:900px/);
});
