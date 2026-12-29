import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const SAVE_KEY = "shalom-town-3d-mission-v1";
const SAVE_VERSION = 1;
const canvas = document.querySelector("#world");
const statusEl = document.querySelector("#status");
const objectiveEl = document.querySelector("#objective");
const glyphCountEl = document.querySelector("#glyph-count");
const messageEl = document.querySelector("#message");
const joystick = document.querySelector("#joystick");
const stick = document.querySelector("#stick");
const interactButton = document.querySelector("#interact");
const resetButton = document.querySelector("#reset");

const scene = new THREE.Scene();
scene.background = new THREE.Color("#a9cbd0");
scene.fog = new THREE.Fog("#a9cbd0", 24, 76);
const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 140);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

scene.add(new THREE.HemisphereLight("#e8fbff", "#52606a", 2.0));
const sun = new THREE.DirectionalLight("#fff0c7", 3.2);
sun.position.set(-12, 24, 10);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -28; sun.shadow.camera.right = 28;
sun.shadow.camera.top = 28; sun.shadow.camera.bottom = -28;
scene.add(sun);

const mat = (color, roughness = 0.82, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const groundMat = mat("#c8c4ae");
const stoneMat = mat("#d8d0b8");
const wallMat = mat("#b7c4bf");
const darkMat = mat("#34545a");
const goldMat = new THREE.MeshStandardMaterial({ color: "#d4af37", metalness: 0.72, roughness: 0.26, emissive: "#62470d", emissiveIntensity: 0.22 });
const ground = new THREE.Mesh(new THREE.PlaneGeometry(100, 100), groundMat);
ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

function box(name, x, y, z, sx, sy, sz, material, cast = true) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), material);
  mesh.name = name; mesh.position.set(x, y + sy / 2, z); mesh.castShadow = cast; mesh.receiveShadow = true; scene.add(mesh);
  return mesh;
}
function tree(x, z) {
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.18, .24, 1.7, 8), mat("#795b42"));
  trunk.position.set(x, .85, z); trunk.castShadow = true; scene.add(trunk);
  const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(1.05, 1), mat("#688b72"));
  crown.position.set(x, 2.15, z); crown.castShadow = true; scene.add(crown);
}
function building(x, z, w, d, h, color) {
  box("town-house", x, 0, z, w, h, d, mat(color));
  const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w,d)*.72, 1.35, 4), mat("#8d6954"));
  roof.position.set(x, h + .66, z); roof.rotation.y = Math.PI / 4; roof.castShadow = true; scene.add(roof);
  box("door", x, 0, z + d/2 + .012, .72, 1.35, .05, darkMat, false);
  for (const dx of [-w*.28, w*.28]) {
    const window = new THREE.Mesh(new THREE.BoxGeometry(.52,.62,.06), goldMat);
    window.position.set(x+dx, 1.8, z+d/2+.04); scene.add(window);
  }
}
building(-10,-8,7,6,5.2,"#d9c6a5");
building(10,-9,7,6,4.7,"#c4d0c7");
building(-12,9,6,6,4.4,"#d1b8a0");
building(12,9,7,6,5.1,"#c7c9b8");
for (let i=0;i<7;i++) { tree(-20+i*6, -18); tree(-20+i*6, 18); }
for (let i=0;i<5;i++) { tree(-21, -12+i*6); tree(21, -12+i*6); }

const pathMat = mat("#b4a78e");
const path = new THREE.Mesh(new THREE.PlaneGeometry(8, 42), pathMat);
path.rotation.x=-Math.PI/2; path.position.set(0,.015,0); scene.add(path);
const plaza = new THREE.Mesh(new THREE.CircleGeometry(7, 48), mat("#d9d0bb"));
plaza.rotation.x=-Math.PI/2; plaza.position.y=.025; scene.add(plaza);
for (let i=0;i<8;i++) {
  const a=i*Math.PI/4;
  const lamp= new THREE.Group();
  const post=new THREE.Mesh(new THREE.CylinderGeometry(.07,.1,2.5,8),darkMat); post.position.y=1.25; lamp.add(post);
  const light=new THREE.Mesh(new THREE.SphereGeometry(.22,12,10),new THREE.MeshStandardMaterial({color:"#ffe5a0",emissive:"#ffbf55",emissiveIntensity:1.4}));
  light.position.y=2.55; lamp.add(light); lamp.position.set(Math.cos(a)*9,0,Math.sin(a)*9); scene.add(lamp);
}

const player = new THREE.Group();
const body = new THREE.Mesh(new THREE.CapsuleGeometry(.42,.72,4,8), mat("#285b63"));
body.position.y=.86; body.castShadow=true; player.add(body);
const head = new THREE.Mesh(new THREE.SphereGeometry(.31,16,12), mat("#bd8c6b"));
head.position.y=1.65; head.castShadow=true; player.add(head);
const sash = new THREE.Mesh(new THREE.TorusGeometry(.43,.055,8,24), goldMat);
sash.position.y=.95; sash.rotation.x=Math.PI/2; player.add(sash);
player.position.set(0,0,14); scene.add(player);

const companion = new THREE.Group();
const npcBody = new THREE.Mesh(new THREE.CapsuleGeometry(.34,.62,4,8), mat("#6a557f"));
npcBody.position.y=.76; npcBody.castShadow=true; companion.add(npcBody);
const npcHead = new THREE.Mesh(new THREE.SphereGeometry(.27,16,12), mat("#bd8c6b"));
npcHead.position.y=1.48; npcHead.castShadow=true; companion.add(npcHead);
const npcHalo = new THREE.Mesh(new THREE.TorusGeometry(.36,.035,8,24), goldMat);
npcHalo.position.y=1.95; npcHalo.rotation.x=Math.PI/2; companion.add(npcHalo);
companion.position.set(2,0,15); scene.add(companion);

const glyphs = ["א","ב","ג"];
const glyphPositions = [[-5,0,2],[5,0,-1],[0,0,-10]];
const pickups = glyphPositions.map(([x,y,z],i) => {
  const group = new THREE.Group(); group.position.set(x,y,z);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.68,.075,12,36), goldMat);
  ring.rotation.x=Math.PI/2; group.add(ring);
  const bead = new THREE.Mesh(new THREE.OctahedronGeometry(.27,1), new THREE.MeshStandardMaterial({color:"#b5f2eb",emissive:"#3c9d98",emissiveIntensity:.75,metalness:.3,roughness:.2}));
  bead.position.y=.2; group.add(bead);
  const sprite = document.createElement("canvas"); sprite.width=128; sprite.height=128;
  const ctx=sprite.getContext("2d"); ctx.fillStyle="#fff4c7"; ctx.font="bold 82px serif"; ctx.textAlign="center"; ctx.textBaseline="middle"; ctx.fillText(glyphs[i],64,66);
  const texture=new THREE.CanvasTexture(sprite);
  const label=new THREE.Mesh(new THREE.PlaneGeometry(.65,.65),new THREE.MeshBasicMaterial({map:texture,transparent:true,side:THREE.DoubleSide}));
  label.position.y=1.05; group.add(label); scene.add(group);
  return {group, bead, id:glyphs[i], collected:false};
});

const gate = new THREE.Group(); gate.position.set(0,0,-20);
const gateFrameMat = mat("#526c6e",.4,.25);
const gateLeft = new THREE.Mesh(new THREE.BoxGeometry(.6,4.8,.55),gateFrameMat); gateLeft.position.set(-2.6,2.4,0); gateLeft.castShadow=true; gate.add(gateLeft);
const gateRight = gateLeft.clone(); gateRight.position.x=2.6; gate.add(gateRight);
const gateTop = new THREE.Mesh(new THREE.BoxGeometry(5.8,.65,.55),gateFrameMat); gateTop.position.set(0,4.48,0); gateTop.castShadow=true; gate.add(gateTop);
const gatePortal = new THREE.Mesh(new THREE.PlaneGeometry(4.5,3.8),new THREE.MeshBasicMaterial({color:"#24464a",transparent:true,opacity:.72,side:THREE.DoubleSide}));
gatePortal.position.set(0,2.2,-.03); gate.add(gatePortal);
const gateSigil = new THREE.Mesh(new THREE.TorusGeometry(.8,.09,12,48), goldMat);
gateSigil.position.set(0,2.4,.42); gate.add(gateSigil);
scene.add(gate);

const state = { collected: new Set(), gateOpen:false, missionComplete:false, messageUntil:0, joystick:{x:0,y:0}, keys:new Set(), npcMode:"companion" };
function loadSave() {
  try {
    const saved=JSON.parse(localStorage.getItem(SAVE_KEY)||"null");
    if (!saved || saved.version!==SAVE_VERSION) return;
    state.collected=new Set(Array.isArray(saved.collected)?saved.collected.filter(x=>glyphs.includes(x)):[]);
    state.gateOpen=state.collected.size===3;
    state.missionComplete=!!saved.missionComplete && state.gateOpen;
  } catch { /* Invalid local save safely falls back to a fresh mission. */ }
}
function save() {
  try { localStorage.setItem(SAVE_KEY,JSON.stringify({version:SAVE_VERSION,collected:[...state.collected],missionComplete:state.missionComplete})); } catch {}
}
function say(message, duration=2600) { messageEl.textContent=message; state.messageUntil=performance.now()+duration; }
function updateHud() {
  glyphCountEl.textContent=String(state.collected.size);
  const countCopy=document.querySelector('#glyph-count-copy'); if(countCopy) countCopy.textContent=String(state.collected.size);
  for(const id of glyphs){const letter=document.querySelector('#letter-'+id);if(letter)letter.classList.toggle('found',state.collected.has(id));}
  objectiveEl.textContent=state.missionComplete?"Mission complete — Shalom Town is open.":state.gateOpen?"Return to the Crown Gate and interact.":"Gather the three Hebrew letters.";
  statusEl.textContent=state.missionComplete?"JOURNEY COMPLETE":state.gateOpen?"GATE UNLOCKED":"EXPLORATION";
}
loadSave();
for (const p of pickups) if (state.collected.has(p.id)) { p.collected=true; p.group.visible=false; }
if(state.gateOpen) gatePortal.material.opacity=.18;
updateHud();

function nearestTarget() {
  let best=null, distance=2.4;
  for(const p of pickups) if(!p.collected) {
    const d=player.position.distanceTo(p.group.position);
    if(d<distance){best={type:"glyph",item:p,distance:d};distance=d;}
  }
  const gd=player.position.distanceTo(gate.position);
  if(gd<3.5 && state.gateOpen && !state.missionComplete) best={type:"gate",item:gate,distance:gd};
  return best;
}
function interact() {
  const target=nearestTarget();
  if(!target){say("Explore the plaza and follow the glowing Hebrew letters.");return;}
  if(target.type==="glyph"){
    const p=target.item; p.collected=true; p.group.visible=false; state.collected.add(p.id);
    say("Letter "+p.id+" collected. "+state.collected.size+" of 3.");
    if(state.collected.size===3){state.gateOpen=true;gatePortal.material.opacity=.18;gateSigil.material=goldMat;say("All three letters gathered. The Crown Gate is open!",4200);}
    save();updateHud();
  } else {
    state.missionComplete=true; say("Shalom! Mission one is complete. Your progress is saved.",5000); save();updateHud();
  }
}
interactButton.addEventListener("click",interact);
resetButton.addEventListener("click",()=>{if(!confirm("Reset this mission's local progress?"))return;state.collected.clear();state.gateOpen=false;state.missionComplete=false;gatePortal.material.opacity=.72;for(const p of pickups){p.collected=false;p.group.visible=true;}save();updateHud();say("Mission progress reset.");});

window.addEventListener("keydown",e=>{const key=e.key.toLowerCase();if(["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"," "].includes(key))e.preventDefault();state.keys.add(key);if(key==="e"||key===" ")interact();});
window.addEventListener("keyup",e=>state.keys.delete(e.key.toLowerCase()));
window.addEventListener("blur",()=>state.keys.clear());

let pointerId=null;
joystick.addEventListener("pointerdown",e=>{pointerId=e.pointerId;joystick.setPointerCapture(pointerId);moveStick(e);});
joystick.addEventListener("pointermove",e=>{if(e.pointerId===pointerId)moveStick(e);});
function moveStick(e){const r=joystick.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),len=Math.max(1,Math.hypot(dx,dy)),scale=Math.min(1,36/len);state.joystick.x=dx/r.width*2*scale;state.joystick.y=dy/r.height*2*scale;stick.style.transform="translate("+state.joystick.x*36+"px,"+state.joystick.y*36+"px)";}
function releaseStick(e){if(e.pointerId!==pointerId)return;pointerId=null;state.joystick.x=0;state.joystick.y=0;stick.style.transform="translate(0,0)";}
joystick.addEventListener("pointerup",releaseStick);joystick.addEventListener("pointercancel",releaseStick);

const clock=new THREE.Clock();
const cameraOffset=new THREE.Vector3(0,7.5,10.5);
const forward=new THREE.Vector3(), right=new THREE.Vector3(), move=new THREE.Vector3();
function update(dt,time) {
  let x=state.joystick.x, z=state.joystick.y;
  if(state.keys.has("a")||state.keys.has("arrowleft"))x-=1;
  if(state.keys.has("d")||state.keys.has("arrowright"))x+=1;
  if(state.keys.has("w")||state.keys.has("arrowup"))z-=1;
  if(state.keys.has("s")||state.keys.has("arrowdown"))z+=1;
  const pads=navigator.getGamepads?.()||[];
  const pad=[...pads].find(Boolean);
  if(pad){x+=Math.abs(pad.axes[0]||0)>.16?pad.axes[0]:0;z+=Math.abs(pad.axes[1]||0)>.16?pad.axes[1]:0;if(pad.buttons[0]?.pressed)interact();}
  const length=Math.hypot(x,z); if(length>1){x/=length;z/=length;}
  camera.getWorldDirection(forward); forward.y=0;forward.normalize(); right.crossVectors(forward,new THREE.Vector3(0,1,0)).normalize();
  move.set(0,0,0).addScaledVector(right,x).addScaledVector(forward,-z);
  if(move.lengthSq()>.001){move.normalize();player.position.addScaledVector(move,dt*5.2);player.rotation.y=Math.atan2(move.x,move.z);}
  player.position.x=THREE.MathUtils.clamp(player.position.x,-18,18);
  player.position.z=THREE.MathUtils.clamp(player.position.z,-23,22);
  const desired=player.position.clone().add(cameraOffset);
  camera.position.lerp(desired,1-Math.exp(-dt*5));
  camera.lookAt(player.position.x,1.1,player.position.z-1.2);
  const follow=player.position.clone().add(new THREE.Vector3(1.7,0,1.5));
  const gap=companion.position.distanceTo(follow);
  if(gap>1.8){companion.position.lerp(follow,1-Math.exp(-dt*2.4));}
  companion.position.y=0;
  companion.rotation.y=Math.atan2(player.position.x-companion.position.x,player.position.z-companion.position.z);
  for(const p of pickups){p.group.rotation.y=time*.6;p.bead.position.y=.2+Math.sin(time*2+p.group.position.x)*.12;}
  gateSigil.rotation.z=Math.sin(time*.7)*.12;
  const target=nearestTarget();interactButton.disabled=!target;
  interactButton.textContent=target?(target.type==="glyph"?"Collect letter":"Open Crown Gate"):"Explore";
  if(time*1000>state.messageUntil && target)messageEl.textContent="Nearby: "+(target.type==="glyph"?"Hebrew letter "+target.item.id:"Crown Gate");
}
function resize(){
  const rect=canvas.getBoundingClientRect(),w=Math.max(1,rect.width),h=Math.max(1,rect.height);
  camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);
}
new ResizeObserver(resize).observe(canvas);resize();
renderer.setAnimationLoop(()=>{const dt=Math.min(clock.getDelta(),.04),time=clock.elapsedTime;update(dt,time);renderer.render(scene,camera);});
