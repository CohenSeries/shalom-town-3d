/* Pie Duo Audio & Dialogue Engine — original browser-native implementation.
 * One scene clock, one mix graph, explicit buses, subtitle-first dialogue,
 * speech priority, music ducking, and graceful no-audio fallbacks.
 */
export function createPieDuoAudio({ getMasterTime = () => 0 } = {}) {
  const state = {
    enabled: true, subtitles: true, voice: true,
    volumes: { master: 0.82, music: 0.24, ambience: 0.20, sfx: 0.48, voice: 0.92 },
    context: null, buses: {}, active: false, paused: false,
    musicNodes: [], ambienceNodes: [], sfxTimers: [], queue: [], spoken: new Set(),
    currentVoice: null, currentPriority: -1, voiceDucking: false, lastCueTime: -1,
    captionTimer: 0, captionElement: null, controls: null
  };
  const doc = document;
  const ensureGraph = () => {
    if (state.context) return state.context;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    const ctx = new Ctx();
    const master = ctx.createGain(); master.gain.value = state.volumes.master; master.connect(ctx.destination);
    const buses = {};
    for (const name of ['music','ambience','sfx','voice']) {
      const gain = ctx.createGain(); gain.gain.value = state.volumes[name]; gain.connect(master); buses[name] = gain;
    }
    state.context = ctx; state.buses = buses; state.master = master;
    return ctx;
  };
  const unlock = async () => {
    const ctx = ensureGraph();
    if (state.paused) return false;
    if (ctx && ctx.state !== 'running') { try { await ctx.resume(); } catch {} }
    state.active = true;
    return !!ctx;
  };
  const setBusVolume = (name, value) => {
    if (!(name in state.volumes)) return;
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) return;
    state.volumes[name] = Math.max(0, Math.min(1, numeric));
    if (name === 'master' && state.master) {
      state.master.gain.setTargetAtTime(state.enabled ? state.volumes.master : 0, state.context.currentTime, .025);
      if (state.currentVoice) state.currentVoice.volume = state.volumes.voice * state.volumes.master;
    } else if (name === 'voice' && state.currentVoice) {
      state.currentVoice.volume = state.volumes.voice * state.volumes.master;
    } else if (state.buses[name] && state.context) {
      state.buses[name].gain.setTargetAtTime(name === 'music' && state.voiceDucking ? state.volumes.music * .24 : state.volumes[name], state.context.currentTime, .025);
    }
    const input = state.controls?.querySelector('[data-volume="'+name+'"]');
    if (input) input.value = String(state.volumes[name]);
  };
  const setEnabled = enabled => {
    state.enabled = !!enabled;
    if (state.master && state.context) state.master.gain.setTargetAtTime(state.enabled ? state.volumes.master : 0, state.context.currentTime, .025);
    if (!state.enabled) stopVoice();
    updateControlLabels();
  };
  const setSubtitles = enabled => {
    state.subtitles = !!enabled;
    const el = doc.getElementById('pie-duo-caption');
    if (el) el.hidden = !state.subtitles;
    updateControlLabels();
  };
  const caption = (text, speaker = 'SYSTEM', duration = 2600) => {
    let el = doc.getElementById('pie-duo-caption');
    if (!el) {
      el = doc.createElement('div'); el.id = 'pie-duo-caption';
      el.setAttribute('role','status'); el.setAttribute('aria-live','polite');
      Object.assign(el.style,{position:'fixed',left:'50%',bottom:'18px',transform:'translateX(-50%)',zIndex:'1000',width:'min(92vw,760px)',padding:'12px 16px',border:'1px solid rgba(243,199,108,.75)',borderRadius:'14px',background:'rgba(4,12,22,.94)',color:'#fff',textAlign:'center',font:'500 14px/1.5 system-ui',boxShadow:'0 12px 38px #0009',pointerEvents:'none'});
      doc.body.appendChild(el);
    }
    el.hidden = !state.subtitles;
    el.innerHTML = '<span style="display:block;color:#f3c76c;font-size:10px;letter-spacing:.18em;margin-bottom:3px"></span><span></span>';
    el.children[0].textContent = speaker;
    el.children[1].textContent = text;
    state.captionElement = el;
    const scheduleHide = delay => {
      clearTimeout(state.captionTimer);
      state.captionTimer = setTimeout(() => {
        if (state.currentVoice) { scheduleHide(300); return; }
        if (state.captionElement === el) el.hidden = true;
      }, delay);
    };
    scheduleHide(duration);
  };
  const stopVoice = () => {
    if ('speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch {} }
    state.currentVoice = null; state.currentPriority = -1;
    state.voiceDucking = false;
    if (state.buses.music && state.context) state.buses.music.gain.setTargetAtTime(state.volumes.music, state.context.currentTime, .18);
    if (state.captionElement) {
      clearTimeout(state.captionTimer);
      state.captionTimer = setTimeout(() => { if (!state.currentVoice && state.captionElement) state.captionElement.hidden = true; }, 300);
    }
  };
  const say = ({ id, character = 'NARRATOR', text = '', locale = 'en-US', priority = 1, duration = 4200 } = {}) => {
    if (!text || state.paused) return;
    const cueId = id || character + ':' + text;
    caption(text, character, duration);
    if (state.spoken.has(cueId) || !state.enabled || !state.voice || !('speechSynthesis' in window)) return;
    if (state.currentVoice && priority < state.currentPriority) return;
    if (state.currentVoice) stopVoice();
    state.spoken.add(cueId);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale; utterance.rate = 0.96; utterance.pitch = 1.0;
    const voices = window.speechSynthesis.getVoices?.() || [];
    const voice = voices.find(v => v.lang.toLowerCase() === locale.toLowerCase()) || voices.find(v => v.lang.toLowerCase().startsWith(locale.slice(0,2).toLowerCase()));
    if (voice) utterance.voice = voice;
    utterance.volume = state.volumes.voice * state.volumes.master;
    state.currentVoice = utterance; state.currentPriority = priority;
    state.voiceDucking = true;
    if (state.buses.music && state.context) state.buses.music.gain.setTargetAtTime(state.volumes.music * .24, state.context.currentTime, .12);
    utterance.onend = utterance.onerror = () => {
      if (state.currentVoice === utterance) {
        state.currentVoice = null; state.currentPriority = -1; state.voiceDucking = false;
        if (state.buses.music && state.context) state.buses.music.gain.setTargetAtTime(state.volumes.music, state.context.currentTime, .2);
        if (state.captionElement) {
          clearTimeout(state.captionTimer);
          state.captionTimer = setTimeout(() => { if (!state.currentVoice && state.captionElement) state.captionElement.hidden = true; }, 700);
        }
      }
    };
    try { window.speechSynthesis.speak(utterance); } catch { state.currentVoice = null; }
  };
  const playTone = (frequency = 440, duration = .12, bus = 'sfx', type = 'sine') => {
    if (!state.enabled || state.paused) return;
    const ctx = ensureGraph(); if (!ctx) return;
    if (ctx.state === 'suspended' && !state.paused) ctx.resume().catch(()=>{});
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(Math.max(40,Math.min(2200,frequency)),ctx.currentTime);
    gain.gain.setValueAtTime(.0001,ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(.10,ctx.currentTime+.012);
    gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+Math.max(.045,duration));
    osc.connect(gain); gain.connect(state.buses[bus] || state.buses.sfx);
    osc.start(); osc.stop(ctx.currentTime+Math.max(.05,duration)+.02);
  };
  const patterns = {
    collect: [[660,.08],[880,.13]], relay: [[440,.08],[660,.1],[990,.18]],
    gadget: [[520,.07],[390,.12]], warning: [[210,.16],[170,.18]],
    complete: [[523,.12],[659,.12],[784,.24]], click: [[740,.045]]
  };
  const playSfx = name => {
    if (!state.enabled || state.paused) return;
    const seq = patterns[name] || patterns.click;
    seq.forEach(([f,d],i)=>{ const timer=setTimeout(()=>{state.sfxTimers=state.sfxTimers.filter(item=>item!==timer);playTone(f,d);},i*95);state.sfxTimers.push(timer); });
    const captions = {collect:'Sound cue: bright crystal chime',relay:'Sound cue: relay activation',gadget:'Sound cue: gadget deployment',warning:'Sound cue: pursuit warning',complete:'Sound cue: mission complete'};
    if (captions[name]) caption(captions[name],'SOUND DESCRIPTION',1500);
  };
  const startPad = (busName, freqs, volume, nodesKey) => {
    if (!state.enabled || state.paused || state[nodesKey].length) return;
    const ctx = ensureGraph(); if (!ctx) return;
    for (const f of freqs) {
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = 'sine'; osc.frequency.value = f; gain.gain.value = volume / freqs.length;
      osc.connect(gain); gain.connect(state.buses[busName]); osc.start();
      state[nodesKey].push({osc,gain});
    }
  };
  const startMusic = () => startPad('music',[110,164.81,220],.035,'musicNodes');
  const startAmbience = () => startPad('ambience',[55,82.41],.018,'ambienceNodes');
  const stopNodes = key => { for (const n of state[key]) { try { n.gain.gain.setTargetAtTime(0,state.context.currentTime,.15); n.osc.stop(state.context.currentTime+.6); } catch {} } state[key]=[]; };
  const stopMusic = () => stopNodes('musicNodes');
  const stopAmbience = () => stopNodes('ambienceNodes');
  const queueCue = cue => { if (!cue || !Number.isFinite(cue.start)) return; state.queue.push({...cue}); state.queue.sort((a,b)=>a.start-b.start); };
  const sync = masterTime => {
    if (state.paused || !Number.isFinite(masterTime)) return;
    while (state.queue.length && state.queue[0].start <= masterTime) {
      const cue = state.queue.shift();
      if (Number.isFinite(cue.end) && masterTime > cue.end) continue;
      say(cue);
    }
    state.lastCueTime = masterTime;
  };
  const pause = () => { state.paused=true; for(const timer of state.sfxTimers)clearTimeout(timer); state.sfxTimers=[]; stopVoice(); if(state.context?.state==='running')state.context.suspend().catch(()=>{}); };
  const resume = async () => { state.paused=false; await unlock(); };
  const updateControlLabels = () => {
    if (!state.controls) return;
    state.controls.querySelector('[data-action="mute"]').textContent = state.enabled ? 'MASTER SOUND: ON' : 'MASTER SOUND: OFF';
    state.controls.querySelector('[data-action="subs"]').textContent = state.subtitles ? 'SUBTITLES: ON' : 'SUBTITLES: OFF';
  };
  const buildControls = () => {
    if (state.controls || !doc.querySelector('.below')) return;
    const panel = doc.createElement('section'); panel.className='panel'; panel.style.gridColumn='1 / -1';
    panel.innerHTML = '<h2>Pie Duo Dialogue & Audio</h2><p style="margin:4px 0 10px;color:#c4d1df;font-size:12px">Independent mix controls · subtitle-first dialogue · one synchronized scene clock</p><div class="row"><button data-action="mute">MASTER SOUND: ON</button><button data-action="subs">SUBTITLES: ON</button><button data-action="music">MUSIC: PLAY</button><button data-action="ambience">AMBIENCE: PLAY</button></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:9px;margin-top:10px"></div>';
    const grid=panel.lastElementChild;
    for(const name of ['master','music','ambience','sfx','voice']){
      const label=doc.createElement('label');label.style.cssText='display:grid;gap:4px;color:#b9c9d9;font-size:10px;letter-spacing:.08em;text-transform:uppercase';
      const title=doc.createElement('span');title.textContent=name+' volume';
      const input=doc.createElement('input');input.type='range';input.min='0';input.max='1';input.step='.01';input.value=String(state.volumes[name]);input.setAttribute('aria-label',name+' volume');input.dataset.volume=name;
      input.addEventListener('input',()=>setBusVolume(name,input.value));label.append(title,input);grid.appendChild(label);
    }
    panel.addEventListener('click',async e=>{
      const b=e.target.closest('button[data-action]');if(!b)return;
      await unlock();
      if(b.dataset.action==='mute')setEnabled(!state.enabled);
      if(b.dataset.action==='subs')setSubtitles(!state.subtitles);
      if(b.dataset.action==='music'){if(state.musicNodes.length){stopMusic();b.textContent='MUSIC: PLAY'}else{startMusic();b.textContent='MUSIC: STOP'}}
      if(b.dataset.action==='ambience'){if(state.ambienceNodes.length){stopAmbience();b.textContent='AMBIENCE: PLAY'}else{startAmbience();b.textContent='AMBIENCE: STOP'}}
    });
    doc.querySelector('.below').appendChild(panel);state.controls=panel;updateControlLabels();
  };
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded',buildControls,{once:true}); else buildControls();
  return { unlock, setEnabled, setSubtitles, setBusVolume, say, caption, playTone, playSfx, startMusic, stopMusic, startAmbience, stopAmbience, queueCue, sync, pause, resume, stopVoice, getState:()=>({...state,context:undefined,buses:undefined,master:undefined,controls:undefined}) };
}
