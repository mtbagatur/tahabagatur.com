// The time now (Türkiye, UTC+3) on the home page's day ruler. No network, no storage.
(function(){
var g=document.querySelector(".gun"),m=g&&g.querySelector(".gun-mark.now");if(!m)return;
// On the home pages the ruler is the ground the stones stand on: the label sits under the line (.gun-simdi), clear of the stones.
var u=document.querySelector(".gun-simdi"),label=(u||m).querySelector("i"),base=g.getAttribute("aria-label"),tr=document.documentElement.lang==="tr",f;
try{f=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Istanbul",hour:"2-digit",minute:"2-digit",hourCycle:"h23"})}catch(e){return}
function tick(){
  var h,mi;f.formatToParts(new Date()).forEach(function(x){if(x.type==="hour")h=x.value;if(x.type==="minute")mi=x.value});
  if(h==="24")h="00";
  var p=h+":"+mi;
  m.style.setProperty("--t",(+h+mi/60).toFixed(3));
  if(u){u.style.setProperty("--t",(+h+mi/60).toFixed(3));u.hidden=false}
  label.textContent=(tr?"şimdi ":"now ")+p;
  m.hidden=false;
  g.setAttribute("aria-label",base+(tr?" Şu an saat "+p+" (UTC+3).":" It is "+p+" now (UTC+3)."));
}
// Wake on each new minute, so the clock never lags behind by up to half a minute.
function next(){setTimeout(function(){tick();next()},60000-Date.now()%60000+50)}
tick();next();
document.addEventListener("visibilitychange",function(){if(!document.hidden)tick()});
})();
