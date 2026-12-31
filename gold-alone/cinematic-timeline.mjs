/**
 * Deterministic cinematic timeline contracts for Gold Alone.
 * Engine-independent by design; scene/camera/audio integration is a separate task.
 */
export function validateCinematic(sequence) {
  const errors = [];
  if (!sequence || typeof sequence !== "object") return ["sequence must be an object"];
  if (!sequence.id || typeof sequence.id !== "string") errors.push("sequence.id is required");
  if (!Number.isFinite(sequence.durationMs) || sequence.durationMs <= 0) errors.push("durationMs must be positive");
  if (!Array.isArray(sequence.shots) || sequence.shots.length === 0) errors.push("at least one shot is required");
  const shots = Array.isArray(sequence.shots) ? sequence.shots : [];
  const ids = new Set();
  let previousEnd = 0;
  for (const [index, shot] of shots.entries()) {
    if (!shot.id || ids.has(shot.id)) errors.push(`shot[${index}] needs a unique id`);
    ids.add(shot.id);
    if (!Number.isFinite(shot.startMs) || !Number.isFinite(shot.endMs) || shot.startMs < 0 || shot.endMs <= shot.startMs) {
      errors.push(`shot[${index}] has an invalid time window`);
      continue;
    }
    if (shot.startMs !== previousEnd) errors.push(`shot[${index}] must begin at ${previousEnd}ms to avoid timeline gaps or overlaps`);
    previousEnd = shot.endMs;
    if (!["cut", "blend", "rail"].includes(shot.transition ?? "cut")) errors.push(`shot[${index}] has an unsupported transition`);
  }
  if (Number.isFinite(sequence.durationMs) && shots.length && previousEnd !== sequence.durationMs) {
    errors.push("shots must cover the complete sequence duration");
  }
  const cueIds = new Set();
  for (const [index, cue] of (Array.isArray(sequence.cues) ? sequence.cues : []).entries()) {
    if (!cue.id || cueIds.has(cue.id)) errors.push(`cue[${index}] needs a unique id`);
    cueIds.add(cue.id);
    if (!Number.isFinite(cue.atMs) || cue.atMs < 0 || cue.atMs > sequence.durationMs) errors.push(`cue[${index}] is outside the sequence`);
    if (!cue.type) errors.push(`cue[${index}] needs a type`);
  }
  return errors;
}

export function sampleCinematic(sequence, timeMs) {
  const errors = validateCinematic(sequence);
  if (errors.length) throw new Error(`Invalid cinematic "${sequence?.id ?? "unknown"}": ${errors.join("; ")}`);
  const time = Math.max(0, Math.min(sequence.durationMs, Number.isFinite(timeMs) ? timeMs : 0));
  const shot = sequence.shots.find((item, index) =>
    time >= item.startMs && (time < item.endMs || index === sequence.shots.length - 1)
  );
  const progress = (time - shot.startMs) / (shot.endMs - shot.startMs);
  return {
    sequenceId: sequence.id,
    timeMs: time,
    shotId: shot.id,
    shotProgress: Math.max(0, Math.min(1, progress)),
    activeCues: (sequence.cues ?? []).filter(cue => cue.atMs <= time)
  };
}

export function eventsBetween(sequence, fromMs, toMs) {
  const errors = validateCinematic(sequence);
  if (errors.length) throw new Error(`Invalid cinematic "${sequence?.id ?? "unknown"}": ${errors.join("; ")}`);
  const from = Math.max(-1, Number.isFinite(fromMs) ? fromMs : -1);
  const to = Math.min(sequence.durationMs, Number.isFinite(toMs) ? toMs : from);
  if (to < from) throw new RangeError("toMs must be greater than or equal to fromMs");
  return (sequence.cues ?? [])
    .filter(cue => cue.atMs > from && cue.atMs <= to)
    .sort((a, b) => a.atMs - b.atMs);
}
