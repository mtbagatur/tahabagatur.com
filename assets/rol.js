// The role game: nine stones become a target, an arch or a gate. No network, no storage.
'use strict';
const TR=document.documentElement.lang==='tr',P=TR?'/tr/':'/';
const L=TR?{
 ayni:'Taşlar aynı, düzen farklı.',merak:'Merak · Yığını köprü yapan ne? →',kilit:'Sıra turuncu kilit taşında.',kemer:'Kemerin iki yanını birlikte yükselt.',yerinde:' / 9 taş yerinde',kilitle:'Kilidi yerleştir',iki:'İki taş koy',
 bekci:'Bekçi · Riskli her kabuk komutunu çalışmadan önce denetler.',durdun:'Durdurdun. Arşiv yerinde.',gectin:'Geçirdin. Bu komut arşiv klasörünü siler.',karar:'Bekçi · 8 günde 223 karar →',ornek:'Örnek komut · <code>rm -r arsiv/</code> · Geçsin mi?',durdur:'Durdur',gecir:'Geçir',
 ger:'Yayı gererken nefes al.',yay:'Yayı ger',bekle:'“Bırak” işaretini bekle.',halka:'Halka daralınca nefes ver ve bırak.',birak:'Oku bırak',ust:'Ok merkezin üstünde.',merkez:'Ok merkezde.',kiris:'Kiriş’e geç →',tekrar:'Tekrar',simdi:'Bırak. Nefes ver.',kirisUrl:'https://kiris.tahabagatur.com/'
}:{
 ayni:'The same stones, in a different order.',merak:'Curiosity · What makes a bridge? →',kilit:'The orange keystone is next.',kemer:'Raise both sides of the arch together.',yerinde:' / 9 stones in place',kilitle:'Set the keystone',iki:'Lay two stones',
 bekci:'Bekçi · Checks every risky shell command before it runs.',durdun:'You stopped it. The archive is still there.',gectin:'You let it through. This command deletes the archive folder.',karar:'Bekçi · 223 decisions in 8 days →',ornek:'Sample command · <code>rm -r archive/</code> · Let it through?',durdur:'Stop',gecir:'Let it through',
 ger:'Breathe in as you draw the bow.',yay:'Draw the bow',bekle:'Wait for the “Let go” sign.',halka:'When the ring closes in, breathe out and let go.',birak:'Let go',ust:'The arrow is above the centre.',merkez:'The arrow is in the centre.',kiris:'Go to Kiriş →',tekrar:'Again',simdi:'Let go. Breathe out.',kirisUrl:'https://kiris.tahabagatur.com/en/'
};
const $=s=>document.querySelector(s);
const d=document,root=d.documentElement;
for(let a=-90;a<=90;a+=3){
 const major=a%30===0;
 $('#ticks').insertAdjacentHTML('beforeend',`<path transform="rotate(${a})" d="M0 -200v${major?-12:a%15?-4:-8}" stroke="${major?'var(--lal)':'var(--zer)'}" opacity="${major?1:.65}"/>`)
}
for(let i=-6;i<=6;i++){
 $('#stage').insertAdjacentHTML('beforeend',`<path d="M${i*26} 0L${i*32} 29" opacity=".25"/>`)
}
const pile=[[-139,-9,81],[-85,-13,-26],[-29,-9,154],[22,-14,18],[-48,-62,-17],[123,-12,101],[72,-6,-69],[8,-60,209],[165,-5,-82]];
const arch=pile.map((_,i)=>{
 const a=(i-4)*20,t=a*Math.PI/180;
 return [138*Math.sin(t),12-138*Math.cos(t),a]
});
const target=pile.map((_,i)=>[(i%3-1)*50,Math.floor(i/3)*49-112,i%2?180:0]);
const gate=[[-60,-8,0],[-60,-56,180],[-60,-104,0],[-50,-152,180],[0,-152,0],[50,-152,180],[60,-104,0],[60,-56,180],[60,-8,0]];
const prop=$('#prop'),fx=$('#effect'),stones=$('#stones');
$('#art').insertAdjacentHTML('afterbegin',`<defs>
<linearGradient id="blue" x2=".3" y2="1"><stop stop-color="#d5edf6"/><stop offset="1" stop-color="#8cbfd5"/></linearGradient>
<linearGradient id="rust" x2=".4" y2="1"><stop stop-color="#ffc189"/><stop offset="1" stop-color="#da601e"/></linearGradient>
</defs><ellipse cy="13" rx="190" ry="12" fill="var(--zer)" opacity=".16"/>`);
pile.forEach(([x,y,a],i)=>{
 const key=i===4;
 const nick=i*13%29-15;
 let marks='';
 for(let j=0;j<28;j++){
  const x=Math.sin(j*31+i)*17,y=Math.cos(j*7+i)*18;
  marks+=`M${x.toFixed(1)} ${y.toFixed(1)}l${1+j%3} -0.5`
 }
 stones.insertAdjacentHTML('beforeend',`<g style="transform:translate(${x}px,${y}px) rotate(${a}deg)">
 <path fill="${key?'#aa4511':'#407b99'}" stroke="#386d89" d="M-27 -23H27L32 -18L24 26H-15L-19 21Z"/>
 <path fill="${key?'#cc571a':'#649bb9'}" d="M27 -23L32 -18L24 26L19 21Z"/>
 <path fill="url(#${key?'rust':'blue'})" stroke="#386d89" d="M-27 -23H${nick}l2 2 4 -2H26L24 -11L22 -9L23 -6L19 21H-8L-11 20L-14 21H-19Z"/>
 <path fill="none" stroke="#fff" stroke-width="1.2" opacity=".75" d="M-19 18L-26 -22H${nick}m6 0H25"/>
 <path fill="#396887" opacity=".46" d="M-19 21l4 -5 1 5ZM23 -7l-5 -3 6 -2Z"/>
 <path stroke="#386d89" opacity=".19" stroke-width=".8" d="${marks}"/></g>`)
});
// The role marks are small copies of the stage stones, in the same order.
[target,arch,gate].forEach((poses,index)=>{
 const view=['-90 -153 180 180','-173 -237 346 346','-110 -187 220 220'][index];
 const blocks=poses.map(([x,y,a],i)=>`<path transform="translate(${x} ${y}) rotate(${a})" fill="${i===4?'var(--lal)':'inherit'}" d="M-24 -21H24L17 19H-17Z"/>`).join('');
 document.querySelectorAll('.roles button')[index].insertAdjacentHTML('afterbegin',`<svg aria-hidden="true" viewBox="${view}">${blocks}</svg>`)
});
function arrange(poses){
 poses.forEach(([x,y,a],i)=>stones.children[i].style.transform=`translate(${x}px,${y}px) rotate(${a}deg)`)
}
const cue=$('#cue'),actions=$('#actions'),roles=$('.roles'),play=$('#play');
let timer,role;
function panel(message,...choices){
 cue.innerHTML=message;
 actions.replaceChildren();
 for(const [label,action] of choices){
  const link=typeof action==='string',el=document.createElement(link?'a':'button');
  el.textContent=label;
  el.className='btn';
  if(link)el.href=action;else el.onclick=action;
  actions.append(el)
 }
 actions.firstChild?.focus({preventScroll:true});
 if($('#back').getBoundingClientRect().bottom>innerHeight)$('#back').scrollIntoView({block:'end'})
}
function bridge(n=0){
 const order=[0,8,1,7,2,6,3,5,4],laid=order.slice(0,n);
 function stock(i){
  const slot=Math.min(i,8-i);
  return [(i<4?-1:1)*(26+51*(slot%2)),-8-(slot<2?48:0),slot%2*180]
 }
 arrange(arch.map((p,i)=>laid.includes(i)?p:i===4?[0,-168,0]:stock(i)));
 prop.innerHTML=n===9?'<path stroke="var(--zer)" fill="none" stroke-width="2" d="M-97 6q20 -4 40 0t40 0t40 0t40 0t40 0M-70 14h50m10 0h70"/>':'<path d="M-114 12a114 114 0 0 1 228 0M0 -102V12M-80 -68L0 12L80 -68" fill="none" stroke="var(--zer)" stroke-width="6"/>';
 if(n===9)return panel(L.ayni,[L.merak,P+'curiosity/order/']);
 panel(n===8?L.kilit:`${L.kemer} <small>${n}${L.yerinde}</small>`,[n===8?L.kilitle:L.iki,()=>bridge(Math.min(9,n+2))])
}
function guard(){
 arrange(gate);
 prop.innerHTML='<path fill="var(--surface)" stroke="var(--zer)" stroke-width="3" d="M-40 14V-136H40V14M0 14V-136M-38 -94H38M-38 -30H38"/>';
 const question=L.bekci;
 function decide(stop){
  if(!stop)prop.replaceChildren();
  else fx.innerHTML='<path stroke="var(--lal)" stroke-width="10" d="M-56 -63H56"/>';
  panel(stop?L.durdun:L.gectin,[L.karar,P+'notes/bekci-agent-security'])
 }
 panel(question+'<small>'+L.ornek+'</small>',[L.durdur,()=>decide(true)],[L.gecir,()=>decide(false)])
}
function bow(){
 arrange(target);
 fx.innerHTML='<g fill="none" stroke="#023560" stroke-width="3" transform="translate(0 -63)"><circle r="63"/><circle r="43"/><circle r="24" stroke="#fff"/><circle id="aim" r="90" stroke="var(--lal)" stroke-dasharray="5 5"/></g>';
 panel(L.ger,[L.yay,()=>{
  const start=performance.now();
  $('#aim').style.transform='scale(.18)';
  panel(matchMedia('(prefers-reduced-motion: reduce)').matches?L.bekle:L.halka,[L.birak,()=>{
   clearTimeout(timer);
   const y=-63-Math.max(0,1-(performance.now()-start)/4000)*58;
   $('#aim').remove();
   fx.insertAdjacentHTML('beforeend',`<g transform="translate(0 ${y}) rotate(-14)" stroke="var(--ink)" stroke-width="4"><path d="M0 0H-130"/><path fill="var(--lal)" stroke-width="1" d="M-100 0L-111 -9H-138L-128 0L-138 9H-111Z"/></g>`);
   panel(y<-78?L.ust:L.merkez,[L.kiris,L.kirisUrl],[L.tekrar,bow])
  }]);
  timer=setTimeout(()=>cue.textContent=L.simdi,4000)
 }])
}
[...roles.children].forEach((b,i)=>b.onclick=()=>{
 role=b;roles.hidden=true;play.hidden=false;
 [bow,bridge,guard][i]()
});
$('#back').onclick=()=>{
 clearTimeout(timer);prop.replaceChildren();fx.replaceChildren();arrange(pile);
 play.hidden=true;roles.hidden=false;role.focus()
};
