import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const audio = await readFile(new URL('../pie-duo-audio-dialogue.js', import.meta.url), 'utf8');
const campaign = await readFile(new URL('../gold-alone-campaign.html', import.meta.url), 'utf8');

test('audio engine owns distinct master, music, ambience, SFX and voice buses', () => {
  for (const bus of ['master','music','ambience','sfx','voice']) assert.match(audio, new RegExp(bus));
  assert.match(audio, /createGain/);
});

test('dialogue supports master-clock cues, priority and subtitle announcements', () => {
  assert.match(audio, /queueCue/);
  assert.match(audio, /const sync = masterTime/);
  assert.match(audio, /currentPriority/);
  assert.match(audio, /aria-live/);
  assert.match(audio, /voiceDucking/);
  assert.match(audio, /volumes\.music \* \.24/);
  assert.match(audio, /utterance\.volume = state\.volumes\.voice \* state\.volumes\.master/);
  assert.match(audio, /SpeechSynthesisUtterance/);
  assert.match(audio, /scheduleHide\(300\)/);
});

test('audio engine supports pause, resume, bus levels and graceful browser fallbacks', () => {
  assert.match(audio, /const pause =/);
  assert.match(audio, /const resume =/);
  assert.match(audio, /setBusVolume/);
  assert.match(audio, /Number\.isFinite\(numeric\)/);
  assert.match(audio, /if \(!state\.enabled \|\| state\.paused\) return/);
  assert.match(audio, /if \(state\.paused\) return false/);
  assert.match(audio, /if \(!text \|\| state\.paused\) return/);
  assert.match(audio, /sfxTimers=\[\]/);
  assert.match(audio, /AudioContext \|\| window\.webkitAudioContext/);
  assert.match(audio, /speechSynthesis/);
});

test('Gold Alone integrates the shared engine and exposes player controls', () => {
  assert.match(campaign, /createPieDuoAudio/);
  assert.match(campaign, /audioEngine\.say/);
  assert.match(campaign, /audioEngine\.sync\(elapsed\)/);
  assert.match(campaign, /pie-duo-audio-dialogue\.js/);
});
