import test from "node:test";
import assert from "node:assert/strict";
import { validateCinematic, sampleCinematic, eventsBetween } from "../gold-alone/cinematic-timeline.mjs";

const sequence = {
  id: "night-01-opening",
  durationMs: 5000,
  shots: [
    { id: "city-establishing", startMs: 0, endMs: 2000, transition: "cut" },
    { id: "hero-reveal", startMs: 2000, endMs: 5000, transition: "blend" }
  ],
  cues: [
    { id: "score-rise", atMs: 500, type: "music" },
    { id: "hero-line", atMs: 2600, type: "dialogue", subtitle: "The lights should be on." },
    { id: "control-handoff", atMs: 5000, type: "gameplay-handoff" }
  ]
};

test("accepts a complete, gap-free cinematic timeline", () => {
  assert.deepEqual(validateCinematic(sequence), []);
});

test("rejects timeline gaps and duplicate identifiers", () => {
  const invalid = {
    ...sequence,
    shots: [
      { id: "same", startMs: 0, endMs: 1000 },
      { id: "same", startMs: 1200, endMs: 5000 }
    ]
  };
  const errors = validateCinematic(invalid);
  assert.ok(errors.some(error => error.includes("unique id")));
  assert.ok(errors.some(error => error.includes("timeline gaps")));
});

test("samples the correct shot and normalized progress", () => {
  assert.deepEqual(sampleCinematic(sequence, 3500), {
    sequenceId: "night-01-opening",
    timeMs: 3500,
    shotId: "hero-reveal",
    shotProgress: 0.5,
    activeCues: sequence.cues.slice(0, 2)
  });
});

test("returns only cues crossed during forward playback", () => {
  assert.deepEqual(eventsBetween(sequence, 1000, 3000).map(cue => cue.id), ["hero-line"]);
});

test("clamps sampling to the sequence boundaries", () => {
  assert.equal(sampleCinematic(sequence, -20).timeMs, 0);
  assert.equal(sampleCinematic(sequence, 9000).timeMs, 5000);
});
