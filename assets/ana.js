// Home pages: the dashed route from the compass rose. While the stones lie in a pile it stops at the orange stone;
// once the bridge stands it comes down on one bank and crosses over the arch. No network, no storage.
(function(){
var d=document,root=d.documentElement;
var blok=d.querySelector(".ust-blok"),kat=d.querySelector(".rota-kat"),yer=d.getElementById("yer");if(!blok||!kat||!yer)return;
var rota=kat.querySelector(".rota"),maske=kat.querySelector(".rota-maske"),uc=kat.querySelector(".rota-uc"),port=d.querySelector(".harita .port"),tas=d.getElementById("tas");
var az=window.matchMedia("(prefers-reduced-motion: reduce)"),son="";
function F(v){return v.toFixed(1)}
function ciz(canli){
  var K=window.__kopru;if(!K||!K.olcu)return;
  var du=K.durum();if(du!=="yigin"&&du!=="kopru"){kat.classList.add("sus");return}
  var h=blok.getBoundingClientRect(),g=port.getBoundingClientRect(),o=K.olcu(),W=h.width,dar=W<860;
  var px=g.left+g.width/2-h.left,py=g.top+g.height/2-h.top,cx=o.cx-h.left,gy=o.gy-h.top,s=o.s,p,ex,ey;
  if(du==="kopru"){
    var R=167*s,x1=cx+R,x0=cx-R,y=gy-4,serit=dar?W-9:x1+34;
    p="M"+F(px)+" "+F(py)+"C"+F(px+(serit-px)*.7)+" "+F(py+36)+" "+F(serit)+" "+F(py+(y-py)*.3)+" "+F(serit)+" "+F(py+(y-py)*.55)+
      "C"+F(serit)+" "+F(y-(y-py)*.2)+" "+F(x1+3)+" "+F(y-46)+" "+F(x1)+" "+F(y)+
      "A"+F(R)+" "+F(R)+" 0 0 0 "+F(x0)+" "+F(y);
    ex=x0;ey=y;
  }else{
    var t=tas.getBoundingClientRect();ex=t.left+t.width/2-h.left+10*s;ey=t.top+t.height/2-h.top-34*s;
    var se=dar?W-9:px+64;
    p="M"+F(px)+" "+F(py)+"C"+F(px+(se-px)*.7)+" "+F(py+36)+" "+F(se)+" "+F(py+(ey-py)*.35)+" "+F(se)+" "+F(py+(ey-py)*.6)+
      "C"+F(se)+" "+F(ey-(ey-py)*.12)+" "+F(ex+(se-ex)*.45)+" "+F(ey-30)+" "+F(ex)+" "+F(ey);
  }
  if(p===son&&!canli){kat.classList.remove("sus");return}
  son=p;rota.setAttribute("d",p);maske.setAttribute("d",p);uc.setAttribute("cx",F(ex));uc.setAttribute("cy",F(ey));uc.removeAttribute("hidden");
  var n=maske.getTotalLength();
  maske.style.transition="none";maske.style.strokeDasharray=n+" "+n;
  if(canli&&!az.matches){maske.style.strokeDashoffset=n;maske.getBoundingClientRect();maske.style.transition="stroke-dashoffset 1100ms cubic-bezier(.4,0,.2,1)"}
  maske.style.strokeDashoffset=0;kat.classList.remove("sus");
}
d.addEventListener("kopru:olcu",function(){ciz(false)});
d.addEventListener("kopru:kuruldu",function(){ciz(true)});
d.addEventListener("kopru:duruyor",function(){ciz(false)});
if(window.MutationObserver){
  new MutationObserver(function(){var du=yer.getAttribute("data-durum");if(du!=="yigin"&&du!=="kopru"){kat.classList.add("sus")}else if(du==="yigin"){setTimeout(function(){ciz(true)},120)}}).observe(yer,{attributes:true,attributeFilter:["data-durum"]});
  // The stones take their light from the theme: redraw when the toggle (tema.js) flips it.
  var koyu=root.classList.contains("is-dark");
  new MutationObserver(function(){var k=root.classList.contains("is-dark");if(k!==koyu){koyu=k;if(window.__kopru)window.__kopru.isik()}}).observe(root,{attributes:true,attributeFilter:["class"]});
}
window.addEventListener("load",function(){ciz(false)});
})();
