3D Working Model

The Piezo-Guard 3D model demonstrates a smart road monitoring system. It simulates normal and overloaded vehicles, detects road cracks, and displays classification results through an interactive visual dashboard. 

Source Code

The following is the complete HTML source code used to create the Piezo-Guard 3D Working Model.

The code for this 3D model is:
<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Piezo-Guard 3D Working Model</title>
<style>
:root{--bg:#f4f5f7;--panel:#fff;--ink:#14181f;--mut:#5b6472;--line:#d5d9e0;--acc:#0b7a75;--warn:#c2410c;--chip:#eef0f3;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#0e1116;--panel:#171b22;--ink:#e8ebf0;--mut:#9aa4b2;--line:#2a313c;--acc:#3dd6c6;--warn:#fb923c;--chip:#222833}}
:root[data-theme="dark"]{--bg:#0e1116;--panel:#171b22;--ink:#e8ebf0;--mut:#9aa4b2;--line:#2a313c;--acc:#3dd6c6;--warn:#fb923c;--chip:#222833}
html,body{height:100%;margin:0}
body{background:var(--bg);color:var(--ink);font:14px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;display:flex;flex-direction:row}
#stage{flex:1;position:relative;min-width:0;min-height:0}
#c{width:100%;height:100%;display:block;touch-action:none;cursor:grab}
#hint{position:absolute;left:12px;bottom:10px;font-size:12px;color:#cfd6e0;background:#0008;padding:3px 8px;border-radius:6px;pointer-events:none}
#panel{width:360px;max-width:42vw;overflow-y:auto;background:var(--panel);border-left:1px solid var(--line);padding:14px;display:flex;flex-direction:column;gap:12px}
h1{font-size:16px;margin:0}
.sub{color:var(--mut);font-size:12px;margin:2px 0 0}
.row{display:flex;flex-wrap:wrap;gap:6px}
button{font:inherit;color:var(--ink);background:var(--chip);border:1px solid var(--line);border-radius:8px;padding:7px 10px;cursor:pointer}
button.on,button:hover{border-color:var(--acc)}
button.go{background:var(--acc);color:var(--bg);border-color:var(--acc);font-weight:600}
.lbl{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--mut);margin-bottom:4px}
.chips{display:flex;flex-wrap:wrap;gap:4px}
.chip{font-size:11px;padding:2px 7px;border-radius:999px;background:var(--chip);color:var(--mut);border:1px solid var(--line);transition:.15s}
.chip.on{background:var(--acc);color:var(--bg);border-color:var(--acc)}
.bar{height:10px;background:var(--chip);border-radius:6px;overflow:hidden;border:1px solid var(--line)}
.bar i{display:block;height:100%;width:0;background:var(--acc)}
canvas.g{width:100%;height:110px;display:block;background:var(--chip);border-radius:8px}
code{font:12px ui-monospace,Menlo,Consolas,monospace;color:var(--acc)}
#res{font-weight:700;font-size:15px;padding:8px 10px;border-radius:8px;background:var(--chip);border:1px solid var(--line)}
small{color:var(--mut);display:block}
@media (max-width:760px){body{flex-direction:column}#stage{flex:none;height:52vh}#panel{width:auto;max-width:none;flex:1;border-left:0;border-top:1px solid var(--line)}}
</style></head><body>
<div id="stage"><canvas id="c"></canvas><div id="hint">Drag to rotate · scroll/pinch to zoom</div></div>
<aside id="panel">
 <div><h1>Piezo-Guard: live working model</h1><p class="sub">Self-powered axle-load &amp; crack classifier (ECE001)</p></div>
 <div><div class="lbl">Send a vehicle over the speed-breaker</div>
  <div class="row"><button class="go" data-m="car">Normal car</button><button class="go" data-m="truck">Overloaded truck</button><button class="go" data-m="crack">Car over cracked deck</button></div>
  <div class="row" style="margin-top:6px"><button id="xr" class="on">X-ray road: on</button></div></div>
 <div><div class="lbl">Signal chain</div><div class="chips" id="chips"></div></div>
 <div><div class="lbl">Path A: supercapacitor (<span id="sv">0.00</span> V)</div><div class="bar"><i id="sb"></i></div><small id="esp">ESP32: asleep (zero-battery)</small></div>
 <div><div class="lbl">Path B: conditioned wave → 12-bit SAR ADC</div><canvas id="wv" class="g"></canvas><small>Latest sample: <code id="bin">000000000000</code> (<span id="dec">0</span>/4095)</small></div>
 <div><div class="lbl">256-point FFT (0–500 Hz)</div><canvas id="sp" class="g"></canvas></div>
 <div><div class="lbl">Edge AI result</div><div id="res">Waiting for traffic…</div></div>
 <small>Simplified visual model: waveforms are simulated from the fingerprints in the proposal (normal 120–300 Hz, overload 15–65 Hz, crack 320–480 Hz ring-down), slowed down so you can watch them. The classifier here picks the strongest FFT band, standing in for the TinyML 1D-CNN.</small>
</aside>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
const $=id=>document.getElementById(id), FS=2000, SLOW=.12, G=1.8, CL=1.65;
const cv=$('c'), R=new THREE.WebGLRenderer({canvas:cv,antialias:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));
const S=new THREE.Scene(); S.background=new THREE.Color(0x10151c);
const cam=new THREE.PerspectiveCamera(45,1,.1,100);
S.add(new THREE.HemisphereLight(0xdde8ff,0x202428,.9));
const dl=new THREE.DirectionalLight(0xffffff,.8); dl.position.set(5,9,6); S.add(dl);
const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.6,metalness:.1},o));
const add=(g,m,x,y,z,p=S)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
// ground + road deck (semi-transparent for x-ray)
add(new THREE.PlaneGeometry(40,40),M(0x161b22),0,-.8,0).rotation.x=-Math.PI/2;
const roadM=M(0x4a4f57,{transparent:true,opacity:.3,depthWrite:false});
add(new THREE.BoxGeometry(20,.5,4.2),roadM,0,-.25,0);
for(let x=-9;x<=9;x+=2)add(new THREE.BoxGeometry(.9,.02,.12),M(0xe8e2b0),x,.01,0);
// rubber speed-breaker dome
const bumpM=M(0x1d1d20,{transparent:true,opacity:.55,roughness:.9});
const bump=add(new THREE.CylinderGeometry(.62,.62,3.4,40),bumpM,0,0,0); bump.rotation.x=Math.PI/2; bump.scale.set(1,1,.42);
// acrylic housing + 4 PZT discs
add(new THREE.BoxGeometry(1.5,.28,3.1),M(0x9fd8ff,{transparent:true,opacity:.18}),0,-.2,0);
const discs=[];
[[-.38,-.9],[.38,-.9],[-.38,.9],[.38,.9]].forEach(p=>{
 const d=add(new THREE.CylinderGeometry(.26,.26,.05,32),M(0xd9a441,{emissive:0xff8800,emissiveIntensity:0,metalness:.6}),p[0],-.15,p[1]);discs.push(d)});
// wires from housing to breadboard
const wire=(pts,c)=>{const g=new THREE.BufferGeometry().setFromPoints(pts.map(p=>new THREE.Vector3(...p)));S.add(new THREE.Line(g,new THREE.LineBasicMaterial({color:c})))};
wire([[0,-.2,1.6],[0,-.45,2.6],[2,-.45,3.2],[4,.05,3.2]],0xff5a5a);
wire([[.3,-.2,1.6],[.3,-.45,2.7],[2,-.45,3.35],[4,.05,3.35]],0x5aa0ff);
// breadboard rig
const rig=new THREE.Group(); rig.position.set(5.2,0,3.3); S.add(rig);
add(new THREE.BoxGeometry(3.4,.14,1.6),M(0xe8e6df),0,.07,0,rig);
const comp=(c,w,h,d,x,z)=>add(new THREE.BoxGeometry(w,h,d),M(c),x,.14+h/2,z,rig);
comp(0x222222,.5,.14,.3,-1.3,-.4);   // Schottky bridge
const scap=comp(0xb02a2a,.34,.5,.34,-.7,-.4); // supercap
comp(0x1a1a1a,.3,.12,.2,-.2,-.4);    // LDO
comp(0x2d7a3a,.12,.1,.12,.2,-.4);    // zener
comp(0x1a1a1a,.4,.12,.26,.6,-.4);    // IC 741
comp(0x1a1a1a,.4,.12,.26,1.1,-.4);   // bandpass
const esp=comp(0x222a33,.9,.14,.5,.2,.45); // ESP32
const led=add(new THREE.SphereGeometry(.07,12,12),M(0x330000,{emissive:0xff0000,emissiveIntensity:0}),-.6,.3,.45,rig);
// OLED display
const oc=document.createElement('canvas');oc.width=256;oc.height=128;const ox=oc.getContext('2d');
const otex=new THREE.CanvasTexture(oc);
const oled=add(new THREE.PlaneGeometry(1.4,.7),new THREE.MeshBasicMaterial({map:otex}),1.3,.85,.45,rig);oled.rotation.x=-.5;
function drawOled(a,b,col){ox.fillStyle='#02060a';ox.fillRect(0,0,256,128);ox.fillStyle=col;ox.textAlign='center';ox.font='bold 30px monospace';ox.fillText(a,128,56);ox.font='20px monospace';ox.fillText(b,128,92);otex.needsUpdate=true}
drawOled('PIEZO-GUARD','READY','#3dd6c6');
// hidden crack under deck
const crack=new THREE.Group(); S.add(crack); crack.visible=false;
const cm=new THREE.LineBasicMaterial({color:0xff3b3b});
[[[-1.2,-.45,-.4],[-.5,-.4,.1],[0,-.47,-.2],[.6,-.4,.3],[1.4,-.45,.0]],[[0,-.47,-.2],[.1,-.42,.5],[.5,-.46,.9]]].forEach(a=>{
 const g=new THREE.BufferGeometry().setFromPoints(a.map(p=>new THREE.Vector3(...p)));crack.add(new THREE.Line(g,cm))});
const rings=[0,1,2].map(i=>{const r=add(new THREE.TorusGeometry(.5,.015,8,48),new THREE.MeshBasicMaterial({color:0xff6a3a,transparent:true,opacity:0}),0,-.45,-.2,crack);r.rotation.x=Math.PI/2;return r});
// vehicles
function wheel(r,x,z,p){const w=add(new THREE.CylinderGeometry(r,r,.16,20),M(0x111111),x,r,z,p);w.rotation.x=Math.PI/2;return w}
const car=new THREE.Group(),truck=new THREE.Group(); S.add(car,truck);
add(new THREE.BoxGeometry(2.1,.42,.95),M(0x2f6df0),0,.5,0,car);add(new THREE.BoxGeometry(1.0,.34,.85),M(0x9ec1ff),-.1,.88,0,car);
[-.7,.7].forEach(x=>[-.5,.5].forEach(z=>wheel(.25,x,z,car)));
add(new THREE.BoxGeometry(3.2,.9,1.15),M(0xc4511f),.3,1.05,0,truck);add(new THREE.BoxGeometry(1.0,.8,1.1),M(0x3a3f46),-1.9,.95,0,truck);
[-1.2,.2,1.3].forEach(x=>[-.58,.58].forEach(z=>wheel(.33,x,z,truck)));
const V={car:{g:car,ax:[-.7,.7],sp:6,cap:.14},truck:{g:truck,ax:[-1.2,.2,1.3],sp:2.6,cap:.32},crack:{g:car,ax:[-.7,.7],sp:5,cap:.14}};
// signal model
let mode='car',run=false,vx=-11,vt=0,sampled=0,events=[],buf=new Array(256).fill(0),mags=new Array(64).fill(0),best=null,result=null,sc=0,lastEv=-9,realT=0;
function imp(k,d){if(d<0)return 0;let s;
 if(k=='truck')return 1.4*Math.exp(-d/.12)*Math.sin(6.283*40*d);
 s=1.4*Math.exp(-d/.02)*Math.sin(6.283*200*d);
 if(k=='crack'&&d>.012)s+=Math.exp(-(d-.012)/.12)*Math.sin(6.283*400*d);return s}
function sig(t){let s=0;for(const e of events)s+=imp(e.k,t-e.t);s=s*G+(Math.random()-.5)*.03;return Math.max(-CL,Math.min(CL,s))}
const CH=['Piezo array','Schottky bridge','Supercap','Zener clamp','741 buffer','Bandpass','SAR ADC','FFT','1D-CNN','Alert'];
$('chips').innerHTML=CH.map(c=>'<span class="chip">'+c+'</span>').join('');
const chips=[...document.querySelectorAll('.chip')];
function start(m){mode=m;run=true;vx=-11;vt=0;sampled=0;events=[];buf.fill(0);mags.fill(0);best=null;result=null;
 car.visible=m!=='truck';truck.visible=m==='truck';crack.visible=m==='crack';
 $('res').textContent='Vehicle approaching…';$('res').style.color='';drawOled('PIEZO-GUARD','SENSING...','#3dd6c6')}
document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>start(b.dataset.m));
$('xr').onclick=e=>{const on=roadM.opacity<.9;roadM.opacity=on?1:.3;roadM.depthWrite=on;bumpM.opacity=on?1:.55;e.target.textContent='X-ray road: '+(on?'off':'on');e.target.classList.toggle('on',!on)};
// FFT (DFT, Hann window)
function fft(){for(let k=1;k<=64;k++){let re=0,im=0;for(let n=0;n<256;n++){const h=.5-.5*Math.cos(6.283*n/255),a=6.2832*k*n/256;re+=buf[n]*h*Math.cos(a);im-=buf[n]*h*Math.sin(a)}mags[k-1]=Math.hypot(re,im)/128}
 const b=(a,z)=>Math.max(...mags.slice(a-1,z)),L=b(2,8),Mi=b(15,38),H=b(41,61),m=Math.max(L,Mi,H);
 if(m>.08&&(!best||m>best.m))best={m,c:m==L?'truck':m==Mi?'car':'crack'}}
const OUT={truck:['OVERLOAD ALERT','e-challan sent','#fb923c','Class 2: OVERLOADED AXLE → alert next toll plaza'],car:['NORMAL','logged, sleeping','#3dd6c6','Class 1: NORMAL VEHICLE → count logged, back to low-power sleep'],crack:['CRACK FLAG','GPS sent','#ff5a5a','Class 3: SUB-SURFACE CRACK → bridge GPS flagged for repair']};
// camera orbit
let th=.75,ph=1.05,rad=15;const tg=new THREE.Vector3(1.5,.2,1);
function cpos(){cam.position.set(tg.x+rad*Math.sin(ph)*Math.sin(th),tg.y+rad*Math.cos(ph),tg.z+rad*Math.sin(ph)*Math.cos(th));cam.lookAt(tg)}
const ptr=new Map();let pd=0;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,e);pd=0});
cv.addEventListener('pointerup',e=>ptr.delete(e.pointerId));cv.addEventListener('pointercancel',e=>ptr.delete(e.pointerId));
cv.addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(!p)return;
 if(ptr.size==1){th-=(e.clientX-p.clientX)*.007;ph=Math.max(.2,Math.min(1.5,ph-(e.clientY-p.clientY)*.007))}
 else{const o=[...ptr.values()].find(q=>q!==p),d0=Math.hypot(p.clientX-o.clientX,p.clientY-o.clientY),d1=Math.hypot(e.clientX-o.clientX,e.clientY-o.clientY);rad=Math.max(6,Math.min(30,rad*d0/d1))}
 ptr.set(e.pointerId,e)});
cv.addEventListener('wheel',e=>{e.preventDefault();rad=Math.max(6,Math.min(30,rad*(1+e.deltaY*.001)))},{passive:false});
function size(){const r=$('stage').getBoundingClientRect();R.setSize(r.width,r.height,false);cam.aspect=r.width/r.height;cam.updateProjectionMatrix()}
addEventListener('resize',size);size();
// 2D graphs
function cs(c){const d=devicePixelRatio||1,w=c.clientWidth,h=c.clientHeight;if(c.width!==w*d){c.width=w*d;c.height=h*d}const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);return[x,w,h]}
const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function drawWave(){const[x,w,h]=cs($('wv'));x.strokeStyle=css('--line');x.beginPath();x.moveTo(0,h/2);x.lineTo(w,h/2);x.stroke();
 x.setLineDash([4,4]);[-1,1].forEach(s=>{const y=h/2-s*(h/2-6);x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke()});x.setLineDash([]);
 x.fillStyle=css('--mut');x.font='10px system-ui';x.fillText('3.3 V Zener clip',4,10);
 x.strokeStyle=css('--acc');x.lineWidth=1.5;x.beginPath();buf.forEach((v,i)=>{const px=i/255*w,py=h/2-v/CL*(h/2-6);i?x.lineTo(px,py):x.moveTo(px,py)});x.stroke()}
function drawSpec(){const[x,w,h]=cs($('sp'));const bw=w/64,B=[[2,8,'15–65'],[15,38,'120–300'],[41,61,'320–480']];
 B.forEach(b=>{x.fillStyle=css('--line');x.globalAlpha=.5;x.fillRect((b[0]-1)*bw,0,(b[1]-b[0]+1)*bw,h);x.globalAlpha=1;x.fillStyle=css('--mut');x.font='10px system-ui';x.fillText(b[2]+' Hz',(b[0]-1)*bw+2,10)});
 x.fillStyle=css('--acc');mags.forEach((m,i)=>{const bh=Math.min(h-14,m*(h-14)*.9);x.fillRect(i*bw+1,h-bh,Math.max(1,bw-2),bh)})}
// main loop
let last=performance.now(),fr=0;
function tick(now){requestAnimationFrame(tick);const dt=Math.min(.05,(now-last)/1000);last=now;realT+=dt;fr++;
 if(run){const v=V[mode],pv=vx;vx+=v.sp*dt;vt+=dt*SLOW;
  v.ax.forEach(a=>{if(pv+a<0&&vx+a>=0){events.push({t:vt,k:mode});sc=Math.min(3.3,sc+v.cap);lastEv=realT}});
  v.g.position.x=vx;
  const n=Math.floor(vt*FS);while(sampled<n){buf.push(sig(sampled/FS));buf.shift();sampled++}
  if(fr%6==0)fft();
  if(vx>11&&vt>.5){run=false;if(best){result=best.c;const o=OUT[result];$('res').textContent=o[3];$('res').style.color=o[2];drawOled(o[0],o[1],o[2])}}}
 else if(fr%6==0){buf.push(0);buf.shift();for(let i=0;i<64;i++)mags[i]*=.9}
 sc=Math.max(0,sc-.01*dt);
 const last1=buf[255],env=Math.min(1,Math.abs(last1)/CL),awake=realT-lastEv<3;
 discs.forEach(d=>{d.material.emissiveIntensity=env*1.5;d.scale.y=1-.5*env});bump.scale.z=.42*(1-.06*env);
 if(crack.visible){rings.forEach((r,i)=>{const k=run?((realT*.8+i/3)%1):0;r.scale.setScalar(1+k*3);r.material.opacity=run&&mode==='crack'&&vx>-1?(1-k)*.8:0});cm.color.setHex(env>.1?0xffa040:0xff3b3b)}
 led.material.emissiveIntensity=awake?1.2:0;
 $('sv').textContent=sc.toFixed(2);$('sb').style.width=sc/3.3*100+'%';$('esp').textContent=awake?'ESP32: awake – sampling at 2 kHz':'ESP32: asleep (zero-battery)';
 const a=Math.max(0,Math.min(4095,Math.round((last1+CL)/(2*CL)*4095)));$('bin').textContent=a.toString(2).padStart(12,'0');$('dec').textContent=a;
 const on=[env>.03,env>.03,sc>.05,Math.abs(last1)>=CL-.01,run||awake,run||awake,run||awake,Math.max(...mags)>.05,!!best,!!result];
 chips.forEach((c,i)=>c.classList.toggle('on',on[i]));
 if(fr%2==0){drawWave();drawSpec()}
 cpos();R.render(S,cam)}
car.position.x=truck.position.x=-11;truck.visible=false;
requestAnimationFrame(tick);setTimeout(()=>start('car'),700);
</script></body></html>
