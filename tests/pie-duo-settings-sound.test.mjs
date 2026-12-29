import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const lab = await readFile(new URL('../duo-lab/index.html', import.meta.url), 'utf8');

test('Pie OS exposes persistent system sound settings and preview controls', () => {
  for (const id of ['pieOsSettings','systemSoundsEnabled','hingeSoundProfile','systemSoundVolume','previewOpenSound','previewCloseSound']) {
    assert.ok(lab.includes('id="'+id+'"') || lab.includes("id='"+id+"'"), 'missing settings control: '+id);
  }
  assert.match(lab, /pie-duo-os-sound-settings-v1/);
  assert.match(lab, /function saveSoundPrefs\(/);
  assert.match(lab, /function syncSoundSettings\(/);
});

test('Pie Duo has original distinct open and close hinge signatures', () => {
  assert.match(lab, /function playHingeSound\(direction\)/);
  assert.match(lab, /direction==='open'/);
  assert.match(lab, /playHingeSound\('open'\)/);
  assert.match(lab, /playHingeSound\('close'\)/);
  assert.match(lab, /AudioContextClass/);
  assert.match(lab, /createBiquadFilter/);
  assert.match(lab, /createBufferSource/);
  assert.match(lab, /quiet/);
});

test('hinge sounds trigger only when crossing the closed/open threshold', () => {
  assert.match(lab, /previousAngle>12&&state\.angle<=12/);
  assert.match(lab, /previousAngle<=12&&state\.angle>12/);
  assert.match(lab, /hingeSoundArmed=true/);
});

test('sound preferences are user-controlled and persisted locally', () => {
  assert.match(lab, /soundPrefs\.enabled/);
  assert.match(lab, /soundPrefs\.profile/);
  assert.match(lab, /soundPrefs\.volume/);
  assert.match(lab, /localStorage\.setItem\(soundPrefsKey/);
  assert.match(lab, /localStorage\.getItem\(soundPrefsKey/);
});
