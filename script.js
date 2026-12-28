'use strict';
const $=id=>document.getElementById(id);
const data=[
 {id:'kid',name:'SCHOOL KID',tag:'Follow the Sparkles!',ticker:'LOOK HERE!  ✦  LOOK THERE!  ✦  LOOK EVERYWHERE!',image:'assets/kid.webp',levels:['FREE TASTE','SNACK ATTACK','CUTE OVERLOAD','PLAY OR PAY?']},
 {id:'aunty',name:'GROCERY AUNTY',tag:'Shop Smart, Stay Local!',ticker:'SHOP SMART, STAY LOCAL!',image:'assets/aunty.webp',levels:['SAY GOOD MORNING','DOWN THE STREET','WHAT’S FOR DINNER?','CASH, PLEASE']},
 {id:'worker',name:'996 WORKER',tag:'Survive Another Commute!',ticker:'SURVIVE ANOTHER COMMUTE!',image:'assets/worker.webp',levels:['ENTER THE SYSTEM','KEEP MOVING','NOWHERE TO LOOK','NO ESCAPE']}
];
let selected=-1;
const home=$('home'), detail=$('detail');
const starPoints={kid:'75,3 105,35 139,15 146,62 188,75 158,109 175,153 135,145 113,197 85,160 57,188 49,149 12,158 28,114 0,94 35,65 16,32 58,43',aunty:'8,145 61,111 36,84 88,93 101,45 121,80 150,63 141,103 194,94 162,124 199,132 155,151 174,178 120,162 101,197 77,168 23,183 47,154',worker:'79,7 102,43 171,12 157,65 196,87 151,115 167,144 120,139 91,193 78,149 30,166 39,125 3,127 28,89 15,65 58,44'};
function figure(d,tag){return `<svg class="star star-${d.id}" viewBox="0 0 200 200" aria-hidden="true"><polygon points="${starPoints[d.id]}" fill="#fff000" stroke="#252525" stroke-width="1.1"/></svg><img class="figure" src="${d.image}" alt="${d.name}" draggable="false"><span class="name">${d.name}</span>${tag?`<span class="tag">${d.tag}</span>`:''}`}
function ticker(el,msg){el.replaceChildren();const group=document.createElement('div');group.className='ticker-group';for(let i=0;i<(6);i++){const s=document.createElement('span');s.textContent=msg;group.append(s)}el.append(group,group.cloneNode(true))}document.querySelectorAll('[data-message]').forEach(el=>ticker(el,el.dataset.message));
const glyphs={S:['11111','10000','10000','11111','00001','00001','11111'],E:['11111','10000','10000','11110','10000','10000','11111'],L:['10000','10000','10000','10000','10000','10000','11111'],C:['11111','10000','10000','10000','10000','10000','11111'],T:['11111','00100','00100','00100','00100','00100','00100'],Y:['10001','10001','01010','00100','00100','00100','00100'],O:['01110','10001','10001','10001','10001','10001','01110'],U:['10001','10001','10001','10001','10001','10001','01110'],R:['11110','10001','10001','11110','10100','10010','10001'],H:['10001','10001','10001','11111','10001','10001','10001'],A:['01110','10001','10001','11111','10001','10001','10001']};
function title(){const text='SELECT YOUR CHARACTER',ns='http://www.w3.org/2000/svg',svg=$('pixelTitle'),w=35,step=42;let n=text.length;[...text].forEach((c,i)=>{if(c===' ')return;let rows=glyphs[c],p='';rows.forEach((row,y)=>[...row].forEach((v,x)=>{if(v==='1')p+=`M${x*7} ${y*7}h7v7h-7z`}));let t=(i-(n-1)/2)/((n-1)/2),x=460+(i-(n-1)/2)*step-w/2,y=27+66*t*t;const g=document.createElementNS(ns,'g');g.setAttribute('transform',`translate(${x} ${y}) rotate(${t*24} 17.5 24.5)`);for(const cls of ['glyph-shadow','glyph-main']){const path=document.createElementNS(ns,'path');path.setAttribute('d',p);path.setAttribute('class',cls);g.append(path)}svg.append(g)})}title();
for(const d of data){const b=document.createElement('button');b.className='character';b.dataset.id=d.id;b.setAttribute('aria-label',`${d.name}: ${d.tag}`);b.innerHTML=figure(d,true);b.addEventListener('click',()=>openCharacter(d));b.addEventListener('pointerenter',()=>{selected=-1;updateSelection()});$('characters').append(b)}const buttons=[...document.querySelectorAll('.character')];function updateSelection(){buttons.forEach((b,i)=>b.classList.toggle('selected',i===selected))}function cycle(dir){selected=selected<0?(dir>0?0:data.length-1):(selected+dir+data.length)%data.length;updateSelection()}
$('prev').onclick=()=>cycle(-1);$('next').onclick=()=>cycle(1);document.addEventListener('keydown',e=>{if(home.hidden)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();cycle(e.key==='ArrowRight'?1:-1)}else if(e.key==='Enter'&&selected>=0&&!e.target.classList.contains('character')){e.preventDefault();openCharacter(data[selected])}});
const ads=[
{theme:'one',title:'Special Offer — City Ad Service',kicker:'CONGRATULATIONS!',headline:'MORE ADS!<br>100% FREE!',copy:'You have unlocked another advertising zone.<br>No purchase necessary. Your attention is enough.',burst:'FREE!',sideOne:'UNLIMITED AD EXPOSURE',sideTwo:'NEW ZONE UNLOCKED',sideSmall:'Preparing your next commercial experience…',sticker:'WOW!'},
{theme:'two',title:'Attention Centre — Priority Message',kicker:'ATTENTION REQUIRED!',headline:'YOUR ATTENTION<br>IS OUR BUSINESS.',copy:'Still looking? Excellent.<br>Thank you for staying connected.',burst:'HOT!',sideOne:'100% VISIBILITY GUARANTEED',sideTwo:'ATTENTION IN PROGRESS',sideSmall:'Your next advertisement is being prepared…',sticker:'100%'},
{theme:'three',title:'Premium Commute — Exclusive Deal',kicker:'TIRED OF ADS?',headline:'HERE’S<br>ANOTHER ONE.',copy:'More ads. Less space.<br>Enjoy the final leg of your commute!',burst:'NEW!',sideOne:'MORE ADS, SAME PRICE',sideTwo:'FINAL ZONE LOADING',sideSmall:'One more commercial break…',sticker:'SALE!'}
];
const localAds=[
{theme:'local1',title:'Neighbourhood Media — Space Available',kicker:'GOOD MORNING, RESIDENT!',headline:'YOUR FRONT DOOR<br>COULD BE AN AD!',copy:'Every surface has potential.<br>Let us turn your walk home into advertising space.',burst:'FOR RENT',sideOne:'COMMUNITY AD SPACE AVAILABLE',sideTwo:'GOOD MORNING, VALUED VIEWER',sideSmall:'Your next ad is just around the corner.',sticker:'NEW!'},
{theme:'local2',title:'Daily Deals — Fresh Today',kicker:'TODAY ONLY!',headline:'FRESH FOOD.<br>FRESH ADS.',copy:'You came for dinner.<br>Why not look at one more special offer?',burst:'FRESH!',sideOne:'DAILY SPECIALS',sideTwo:'PRICE UPDATE',sideSmall:'Check the price. Check it again.',sticker:'HOT!'},
{theme:'local3',title:'Smart Checkout — Upgrade Now',kicker:'GO DIGITAL!',headline:'CASH IS SO<br>LAST CENTURY!',copy:'Tap. Scan. Sign up.<br>Your groceries are only a few screens away.',burst:'SCAN!',sideOne:'SMART PAYMENT',sideTwo:'UPGRADE YOUR CHECKOUT',sideSmall:'More screens. More opportunities.',sticker:'NOW!'}
];
const surprises=[
 ['Free sample department','A LITTLE TASTE!','The first bite is free. Can we have a second of your time?','JUST A SECOND →','star'],
 ['Aisle of wonders','MORE COLOURS!','We made the shelves taller. Now the sky is on aisle three.','FIND THE SKY →','sweet'],
 ['Toy department','LOOK WHO’S HERE!','You spotted a teddy. The teddy spotted you first.','SAY HELLO →','bear']
];
const canvas=$('scratch'),ctx=canvas.getContext('2d',{alpha:false}),W=1280,H=720;
const make=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const mw=W/2,mh=H/2,mask=make(mw,mh),mg=mask.getContext('2d'),pixels=mg.createImageData(mw,mh);
const revealed=new Uint8Array(mw*mh),marks=new Float64Array(mw*mh),border=new Float64Array(mw*mh),outer=new Float64Array(mw*mh);
const fx=make(W,H),fg=fx.getContext('2d');
const permanentRadius=34,auntyRadius=permanentRadius*0.9,workerRadius=22;
let current=null,phase='home',level=0,media=null,next=null,muted=true,kid=false,aunty=false,worker=false,started=false;
let down=null,last=null,ready=false,raf=0,adTimer=0,adStart=0,dirty=true,attempt=0,stamp=null;
let totalAlpha=0,fadeUntil=0,held=[0,0,0,0],keyboard={x:320,y:180},durationSum=0;
const AD_MS=5000;
const fmt=t=>String(Math.floor((t||0)/60)).padStart(2,'0')+':'+String(Math.floor((t||0)%60)).padStart(2,'0');
function resetMask(){
 revealed.fill(0);marks.fill(0);border.fill(0);outer.fill(0);pixels.data.fill(0);
 totalAlpha=0;fadeUntil=0;last=null;dirty=true;keyboard={x:320,y:180};
 mg.clearRect(0,0,mw,mh);outline.data.fill(0);eg.clearRect(0,0,mw,mh);updateReveal();$('cursor').hidden=true;
}
function updateReveal(){
 $('dream').textContent=(aunty?'REAL WORLD ':'✦ ')+Math.round(100*totalAlpha/(255*mw*mh))+'%';
}
// The mask permanently reveals the lower video for Kid and Aunty.
// Worker marks expire after two seconds; a soft outline follows the mask.
function brushRadius(){return worker?workerRadius:aunty?auntyRadius:permanentRadius}
function brush(from,to,now=performance.now()){
 const radius=brushRadius(),R=radius+(worker?5:0);
 const a=from||to, dx=to.x-a.x,dy=to.y-a.y,len2=dx*dx+dy*dy;
 const x0=Math.max(0,Math.floor(Math.min(a.x,to.x)-R)),x1=Math.min(mw-1,Math.ceil(Math.max(a.x,to.x)+R));
 const y0=Math.max(0,Math.floor(Math.min(a.y,to.y)-R)),y1=Math.min(mh-1,Math.ceil(Math.max(a.y,to.y)+R));
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
  const u=x-a.x,v=y-a.y;
  // An Aunty pass counts when the brush enters a pixel, rather than on every pointer event.
  if(aunty&&from&&u*u+v*v<=radius*radius)continue;
  const z=len2?Math.max(0,Math.min(1,(u*dx+v*dy)/len2)):0;
  const dist=(u-dx*z)**2+(v-dy*z)**2;
  if(dist>R*R)continue;
  const i=y*mw+x;
  if(!worker){
   const old=revealed[i];
   if(old===255)continue;
   // Quantized opacity follows the requested three-pass reveal: 50%, 87.5%, 100%.
   const alpha=aunty?(old===0?128:old===128?223:255):255;
   revealed[i]=alpha;totalAlpha+=alpha-old;pixels.data[4*i+3]=alpha;
  }else{
   outer[i]=now;if(dist<=(radius+3)**2)border[i]=now;if(dist<=radius**2)marks[i]=now;
  }
 }
 if(!worker){mg.putImageData(pixels,0,0,x0,y0,x1-x0+1,y1-y0+1);updateReveal()}
 else fadeUntil=now+2900;
 dirty=true;
}
const edge=make(mw,mh),eg=edge.getContext('2d'),outline=eg.createImageData(mw,mh);
function alphaAt(t,now){return t===0?0:Math.max(0,Math.min(255,(t+2900-now)*255/900))}
function fadingMask(now){
 const rgba=outline.data;
 for(let i=0;i<marks.length;i++){
  if(!outer[i])continue;
  const j=i*4,inside=alphaAt(marks[i],now),pink=alphaAt(border[i],now),yellow=alphaAt(outer[i],now);
  pixels.data[j+3]=inside;rgba[j]=255;rgba[j+1]=pink>inside?21:240;rgba[j+2]=pink>inside?155:0;
  rgba[j+3]=Math.max(0,yellow-inside);
  if(!yellow)outer[i]=marks[i]=border[i]=0;
 }
 mg.putImageData(pixels,0,0);eg.putImageData(outline,0,0);
}
function draw(now){
 if(!media||media.readyState<2||!ready)return;
 const fades=worker&&fadeUntil>0;
 if(fades){fadingMask(now);if(now>=fadeUntil)fadeUntil=0}
 if(!dirty&&media.paused&&!fades)return;
 dirty=false;
 // Two synchronized 16:9 planes in each movie. Aunty reverses the layer order in the encoded file.
 ctx.drawImage(media,0,0,W,H,0,0,W,H);
 if(worker?fades:totalAlpha>0){
  fg.globalCompositeOperation='copy';fg.drawImage(media,0,H,W,H,0,0,W,H);
  fg.globalCompositeOperation='destination-in';fg.drawImage(mask,0,0,W,H);
  ctx.drawImage(fx,0,0);if(worker)ctx.drawImage(edge,0,0,W,H);
 }
 const p=media.duration?100*media.currentTime/media.duration:0;
 $('time').textContent=fmt(media.currentTime)+' / '+fmt(media.duration);
 $('progressFill').style.width=p+'%';$('progressFill').parentNode.setAttribute('aria-valuenow',Math.round(p));
}
function frame(now){if(phase!=='level')return;draw(now);raf=requestAnimationFrame(frame)}
function release(force=false){
 if(stamp!==null){held[level]+=(performance.now()-stamp)/1000;stamp=null}
 const id=down;down=null;last=null;dirty=true;
 if(force||kid){
  started=false;attempt++;media?.pause();
  if(ready&&id!==null)$('state').textContent='PAUSED';
 }
 if(typeof id==='number'&&canvas.hasPointerCapture(id))canvas.releasePointerCapture(id);
 $('cursor').hidden=true;
}
function position(e){
 const r=canvas.getBoundingClientRect();
 return {x:(e.clientX-r.left)*mw/r.width,y:(e.clientY-r.top)*mh/r.height};
}
function mark(p){
 brush(last,p);last=p;
 const cursor=$('cursor');cursor.hidden=false;cursor.style.left=(p.x/mw*100)+'%';cursor.style.top=(p.y/mh*100)+'%';
 cursor.style.width=(brushRadius()*200/mw)+'%';
}
function beginPlayback(auto=false){
 if(phase!=='level'||!ready||!media)return;
 const v=media;
 if((worker||aunty)&&started&&!v.paused)return;
 started=true;
 $('state').textContent='PLAYING';$('hint').hidden=true;
 const ticket=++attempt;
 function recover(){
  if(ticket!==attempt||media!==v||phase!=='level')return;
  // Muted playback is generally allowed without another user gesture.
  // Preserve audio when allowed; fall back to silence if audible autoplay is blocked.
  if(auto&&aunty&&!v.muted){
   v.muted=muted=true;updateSound();
   v.play().catch(blocked);return;
  }
  blocked();
 }
 function blocked(){
  if(ticket!==attempt||media!==v||phase!=='level')return;
  release(true);$('state').textContent='PAUSED';
  $('hint').textContent=aunty?'CLICK TO PLAY':'PRESS AGAIN TO PLAY';$('hint').hidden=false;
 }
 v.play().catch(recover);
}
function press(id,p){
 if(phase!=='level'||!ready||down!==null||media.ended)return;
 down=id;stamp=performance.now();if(typeof id==='number')canvas.setPointerCapture(id);
 $('hint').hidden=true;mark(p);beginPlayback();
}
canvas.onpointerdown=e=>{
 if(e.button!==0||!e.isPrimary)return;
 e.preventDefault();canvas.focus({preventScroll:true});press(e.pointerId,position(e));
};
canvas.onpointermove=e=>{
 if(down!==e.pointerId)return;
 if(e.pointerType==='mouse'&&!(e.buttons&1)){release();return}
 const p=position(e);
 if(p.x<0||p.y<0||p.x>mw||p.y>mh){last=null;$('cursor').hidden=true;return}
 mark(p);
};
for(const t of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(t,e=>{if(e.pointerId!==down)return;
 if(t==='pointerup'&&last){const p=position(e);if(p.x>=0&&p.y>=0&&p.x<=mw&&p.y<=mh&&(p.x!==last.x||p.y!==last.y))mark(p)}
 release()});
canvas.oncontextmenu=e=>e.preventDefault();
canvas.onkeydown=e=>{
 if(e.code==='Space'){e.preventDefault();if(!e.repeat)press('keyboard',keyboard);return}
 const vec={ArrowLeft:[-16,0],ArrowRight:[16,0],ArrowUp:[0,-16],ArrowDown:[0,16]}[e.key];
 if(!vec||down!=='keyboard')return;e.preventDefault();
 keyboard={x:Math.min(mw,Math.max(0,keyboard.x+vec[0])),y:Math.min(mh,Math.max(0,keyboard.y+vec[1]))};mark(keyboard);
};
canvas.onkeyup=e=>{if(e.code==='Space'&&down==='keyboard')release()};
canvas.onblur=()=>{if(down!==null)release()};
window.addEventListener('blur',()=>release());
document.addEventListener('visibilitychange',()=>{if(document.hidden)release()});
function video(i){
 const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';
 v.className='source-video';v.setAttribute('aria-hidden','true');v.src='assets/'+current.id+(i+1)+'.mp4';
 $('player').append(v);v.load();return v;
}
function drop(v){if(!v)return;v.oncanplay=v.onloadeddata=v.onended=v.onerror=v.onseeked=v.onplaying=v.onwaiting=null;v.pause();v.removeAttribute('src');v.load();v.remove()}
function closeOverlays(){
 clearInterval(adTimer);detail.inert=false;
 for(const id of ['surprise','checkout','adOverlay','endOverlay'])$(id).hidden=true;
}
function stop(){
 release(true);cancelAnimationFrame(raf);ready=false;closeOverlays();phase='home';drop(media);drop(next);media=next=null;
}
function startLevel(i){
 release(true);cancelAnimationFrame(raf);closeOverlays();drop(media);
 phase='level';level=i;ready=false;resetMask();
 const v=media=next||video(i);next=null;v.muted=muted;
 $('levelLabel').textContent='LEVEL 0'+(i+1)+' / 04';$('levelName').textContent=current.levels[i];
 $('levelDots').replaceChildren(...current.levels.map((_,n)=>{let el=document.createElement('span');el.textContent=n+1;el.className=n<i?'done':n===i?'active':'';return el}));
 $('time').textContent='00:00 / --:--';$('progressFill').style.width='0%';$('state').textContent='LOADING';
 $('loading').hidden=false;$('loading').textContent='LOADING THE CITY…';$('hint').hidden=true;
 $('hint').textContent=kid?'HOLD & DRAG TO DREAM ✦':aunty?'HOLD & DRAG TO SEE CLEARLY':'HOLD & DRAG TO START!';
 $('caption').textContent=kid?'RELEASE TO PAUSE  ·  EACH STROKE REVEALS MORE OF THE DREAM':aunty?'AUTO-PLAY  ·  HOLD & DRAG TO SEE MORE CLEARLY':'VIDEO KEEPS PLAYING  ·  THE ADS RETURN AFTER 2 SECONDS';
 canvas.setAttribute('aria-label',(aunty?'Video plays automatically. Hold and drag to scratch repeatedly.':kid?'Hold and drag to scratch. Release to pause.':'Hold and drag to start playback and scratch. Video keeps playing when released.')+' Keyboard: hold Space and move with the arrow keys.');
 $('clear').title=aunty?'Restore the processed top layer':'Restore the original top layer';
 $('dream').hidden=worker;ctx.clearRect(0,0,W,H);
 function loadOK(){
  if(media!==v||ready||phase!=='level')return;
  ready=true;dirty=true;$('state').textContent='READY';$('loading').hidden=true;$('hint').hidden=false;
  draw(performance.now());
  if(aunty)beginPlayback(true);
  if(i<3)next=video(i+1);
 }
 v.oncanplay=v.onloadeddata=loadOK;v.onseeked=()=>dirty=true;
 v.onwaiting=()=>{if(started)$('state').textContent='LOADING'};
 v.onplaying=()=>{if(!started||(kid&&down===null))v.pause();else $('state').textContent='PLAYING'};
 v.onerror=()=>{if(media!==v)return;release(true);ready=false;$('loading').hidden=false;$('state').textContent='ERROR';$('loading').textContent='VIDEO UNAVAILABLE · CHECK ASSETS OR RESTART'};
 v.onended=()=>{if(media===v&&phase==='level')finishLevel()};
 if(v.error)v.onerror();else if(v.readyState>=2)loadOK();
 raf=requestAnimationFrame(frame);
}
function openCharacter(d){
 stop();current=d;kid=d.id==='kid';aunty=d.id==='aunty';worker=d.id==='worker';held=[0,0,0,0];durationSum=0;
 detail.dataset.role=d.id;home.hidden=true;detail.hidden=false;
 $('portrait').innerHTML=figure(d,false);document.querySelectorAll('.detail-ticker').forEach(el=>ticker(el,d.ticker));
 for(const id of ['controls','levelHud','caption','scratch'])$(id).hidden=!d.levels;
 $('placeholder').hidden=!!d.levels;$('loading').hidden=$('hint').hidden=true;
 if(!d.levels){phase='placeholder';return}
 muted=true;updateSound();startLevel(0);
}
function goHome(){stop();detail.hidden=true;home.hidden=false;current=null;selected=-1;updateSelection()}
function finishLevel(){
 release(true);durationSum+=media.duration;cancelAnimationFrame(raf);detail.inert=true;
 if(level<3){phase='ad';if(kid)showSurprise();else showAd();return}
 phase='end';
 if(kid){
  $('items').replaceChildren(...current.levels.map((name,i)=>{const row=document.createElement('div');row.textContent=name;const b=document.createElement('b');b.textContent=held[i].toFixed(1)+'s';row.append(b);return row}));
  $('heldTime').textContent=held.reduce((a,b)=>a+b,0).toFixed(1)+'s';$('checkout').hidden=false;$('shopHome').focus();
 }else{
  $('endOverlay').dataset.role=aunty?'aunty':'worker';
  $('endWindowTitle').textContent=aunty?'Neighbourhood Trip — Complete':'Commute Status — Complete';
  $('endKicker').textContent=aunty?'TRANSACTION COMPLETE':'CONGRATULATIONS!';
  $('endTitle').innerHTML=aunty?'PAID IN<br>CASH.':'COMMUTE<br>COMPLETE!';
  $('endCopy').innerHTML=aunty?'Keep the change.<br>Keep your attention.':'Four levels down.<br>The ads are still here.';
  $('endTimeLabel').textContent=aunty?'TIME IN THE NEIGHBOURHOOD':'TIME IN COMMERCIAL SPACE';
  $('totalTime').textContent=Math.round(durationSum)+'s';$('endOverlay').hidden=false;$('endHome').focus();
 }
}
function showSurprise(){
 const [title,head,copy,button,style]=surprises[level];
 $('kicker').textContent=title;$('surpriseTitle').textContent=head;$('surpriseCopy').textContent=copy;
 $('nextKid').textContent=button;$('surprise').dataset.sticker=style;$('surprise').hidden=false;$('nextKid').focus();startAdClock('kidCountdown');
}
function startAdClock(id){
 clearInterval(adTimer);adStart=performance.now();
 function tick(){
  if(phase!=='ad'){clearInterval(adTimer);return}
  const left=Math.max(0,Math.ceil((AD_MS-(performance.now()-adStart))/1000));
  $(id).textContent=left?`AD BREAK · ${left}s`:'CLOSE TO CONTINUE';
  if(left===0)clearInterval(adTimer);
 }
 adTimer=setInterval(tick,100);tick();
}
function showAd(){phase='ad';const a=(aunty?localAds:ads)[level];$('adDesktop').dataset.theme=a.theme;$('adTitle').textContent=a.title;$('adKicker').textContent=a.kicker;$('adHeadline').innerHTML=a.headline;$('adCopy').innerHTML=a.copy;$('adBurst').textContent=a.burst;$('sideOne').textContent=a.sideOne;$('sideTwo').textContent=a.sideTwo;$('sideSmall').textContent=a.sideSmall;$('adSticker').textContent=a.sticker;$('adOverlay').hidden=false;$('continueAd').focus();startAdClock('adCountdown')}
function nextLevel(){if(phase!=='ad')return;startLevel(level+1);canvas.focus({preventScroll:true})}
function updateSound(){$('sound').textContent=muted?'SOUND OFF':'SOUND ON';$('sound').setAttribute('aria-label',muted?'Enable sound':'Mute sound')}
$('sound').onclick=()=>{muted=!muted;media.muted=muted;updateSound()};
$('restart').onclick=()=>{
 if(phase!=='level')return;
 release(true);if(!ready){drop(next);next=null;startLevel(level);return}
 media.currentTime=0;resetMask();$('hint').textContent=kid?'HOLD & DRAG TO DREAM ✦':aunty?'HOLD & DRAG TO SEE CLEARLY':'HOLD & DRAG TO START!';$('hint').hidden=false;$('state').textContent='READY';
 if(aunty)beginPlayback(true);
};
$('clear').onclick=()=>{if(phase==='level')resetMask()};
for(const id of ['back','endHome','endClose','shopHome','placeholderBack'])$(id).onclick=goHome;
for(const id of ['closeAd','continueAd','closeKid','nextKid'])$(id).onclick=nextLevel;
$('playKid').onclick=$('replayAll').onclick=()=>openCharacter(current);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!detail.hidden){if(phase==='ad')nextLevel();else goHome()}});
