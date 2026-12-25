// The eight stops on /curiosity/: no library, no network, no storage.
(function(){
"use strict";
var TR=document.documentElement.lang==="tr",$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var NS="http://www.w3.org/2000/svg";
// An SVG group that behaves as a button: click, tap, Enter and Space.
function press(el,fn){
  el.addEventListener("click",fn);
  el.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();if(!e.repeat)fn(e)}});
}

/* ---------- 1. Completing the square ---------- */
(function(){
  var svg=$(".kare");if(!svg)return;
  var out=$("#kare-durum"),again=$("#kare-bastan");
  var T=TR?[
    "Karenin ve iki şeridin alanı toplam 39. Şeritleri karenin yanlarına sürükle ya da üstlerine dokun.",
    "Biri yerinde. Öbürünü de yerleştir.",
    "Bir köşe eksik kaldı: beşe beş, yani 25. Onu da yerine koy.",
    "39 + 25 = 64, büyük karenin kenarı 8. Şeridin 5’ini çıkar: x = 3."
  ]:[
    "The square and the two strips cover 39 in all. Drag the strips to the sides of the square, or tap them.",
    "One is in place. Now the other.",
    "A corner is missing: five by five, so 25. Put that in too.",
    "39 + 25 = 64, so the big square is 8 wide. Take away the strip’s 5: x = 3."
  ];
  var pieces=$$(".parca[data-ev]",svg).map(function(el){
    return{el:el,home:el.dataset.ev.split(",").map(Number),goal:el.dataset.yer.split(",").map(Number),corner:el.classList.contains("kose"),label:el.dataset.ad,placed:false};
  });
  function put(p,x,y){p.at=[x,y];p.el.style.transform="translate("+x+"px,"+y+"px)"}
  function step(){var n=pieces.filter(function(p){return p.placed}).length;svg.dataset.adim=n;out.textContent=T[n];$(".olcu-x",svg).textContent=n===3?"3":"x";
    pieces.forEach(function(p){p.el.setAttribute("aria-label",p.label+(p.placed?(TR?", yerinde":", in place"):""));p.el.setAttribute("aria-disabled",p.placed);p.el.classList.toggle("yerinde",p.placed);if(p.corner)p.el.setAttribute("tabindex",n<2?-1:0)});
  }
  function place(p){if(p.placed)return;p.placed=true;put(p,p.goal[0],p.goal[1]);step()}
  function reset(){pieces.forEach(function(p){p.placed=false;put(p,p.home[0],p.home[1])});step()}
  function point(e){var m=svg.getScreenCTM().inverse();return[e.clientX*m.a+m.e,e.clientY*m.d+m.f]}
  pieces.forEach(function(p){
    var el=p.el,from=null,dragged=false;
    el.setAttribute("role","button");el.setAttribute("tabindex","0");
    press(el,function(){if(dragged){dragged=false;return}place(p)});
    el.addEventListener("pointerdown",function(e){
      if(p.placed||from||e.button)return;
      var q=point(e);from={id:e.pointerId,dx:q[0]-p.at[0],dy:q[1]-p.at[1],x:e.clientX,y:e.clientY};dragged=false;
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener("pointermove",function(e){
      if(!from||e.pointerId!==from.id)return;
      if(!dragged&&Math.hypot(e.clientX-from.x,e.clientY-from.y)<6)return;
      dragged=true;el.classList.add("tasiniyor");
      var q=point(e);put(p,q[0]-from.dx,q[1]-from.dy);
    });
    function drop(e){
      if(!from||e.pointerId!==from.id)return;
      from=null;el.classList.remove("tasiniyor");
      if(!dragged)return;
      // Near enough is enough; anywhere else the piece goes back to where it was.
      if(e.type==="pointerup"&&Math.hypot(p.at[0]-p.goal[0],p.at[1]-p.goal[1])<110)place(p);else put(p,p.home[0],p.home[1]);
      setTimeout(function(){dragged=false},0);
    }
    el.addEventListener("pointerup",drop);el.addEventListener("pointercancel",drop);
  });
  again.addEventListener("click",reset);
  reset();
})();

/* ---------- 2. The seven bridges ---------- */
(function(){
  var svg=$(".harita");if(!svg)return;
  var out=$("#kopru-durum"),again=$("#kopru-bastan"),why=$("#kopru-neden"),walker=$(".yuru",svg),trail=$(".iz",svg);
  var lands={},bridges=$$(".kopru",svg).map(function(el){return{el:el,ends:el.dataset.uc.split(" "),path:el.dataset.yol.split(" ").map(function(s){return s.split(",").map(Number)}),label:el.getAttribute("aria-label"),extra:el.classList.contains("yeni"),used:false}});
  $$(".kara",svg).forEach(function(el){lands[el.dataset.yer]={el:el,at:el.dataset.nokta.split(",").map(Number),degree:$('.derece[data-yer="'+el.dataset.yer+'"]',svg)}});
  var here=null,count=0,mode=0; // mode 0: walk; 1: the numbers are shown; 2: with the eighth bridge
  var L=TR?{
    start:"Başlayacağın yeri seç, sonra köprülere dokun.",
    go:function(n){return n===1?"1 köprü geçtin.":n+" köprü geçtin."},
    first:"Önce başlayacağın yeri seç.",far:"O köprü bulunduğun yere bağlı değil.",used:"O köprüden bir kez geçtin.",
    stuck:function(n,k){return n+" köprü geçtin, "+k+" köprü kaldı. Buradan çıkacak yol yok. Baştan dene ya da neden olmadığına bak."},
    stuck8:"Buradan çıkacak yol kalmadı. Adadan ya da güneyden başlayıp başka bir sırayla dene.",
    why:"Sayılar, her yere bağlanan köprüleri gösteriyor: 5, 3, 3, 3. Bir yere girip çıkmak iki köprü ister. Sayı tekse yürüyüş orada başlar ya da orada biter. Burada dört yer de tek.",
    eight:"Sekizinci köprüyle kuzey ve doğu çift oldu. Tek kalan iki yer var: ada ve güney. Birinden başla.",
    won:"Oldu. Sekiz köprüden de birer kez geçtin.",
    b:["Neden olmuyor?","Sekizinci köprüyü kur","Yedi köprüye dön"]
  }:{
    start:"Pick a place to start, then tap the bridges.",
    go:function(n){return n===1?"1 bridge crossed.":n+" bridges crossed."},
    first:"Pick a place to start first.",far:"That bridge does not touch the place you are in.",used:"You have crossed that bridge once already.",
    stuck:function(n,k){return n+" bridges crossed, "+k+" left, and no way out of here. Start over, or see why it fails."},
    stuck8:"No way out of here. Start on the island or in the south and try another order.",
    why:"The numbers count the bridges at each place: 5, 3, 3, 3. Passing through a place takes two bridges, one in and one out. An odd place can only be where the walk starts or ends. Here all four are odd.",
    eight:"With an eighth bridge, north and east are even. Two odd places are left: the island and the south. Start at one of them.",
    won:"Done. All eight bridges, once each.",
    b:["Why does it fail?","Build an eighth bridge","Back to seven bridges"]
  };
  function open(){return bridges.filter(function(b){return mode===2||!b.extra})}
  function say(s){out.textContent=s}
  function go(id){here=id;var a=lands[id].at;walker.removeAttribute("hidden");walker.style.transform="translate("+a[0]+"px,"+a[1]+"px)";
    Object.keys(lands).forEach(function(k){if(k===id)lands[k].el.setAttribute("aria-current","location");else lands[k].el.removeAttribute("aria-current")})}
  function clear(){here=null;count=0;walker.setAttribute("hidden","");trail.setAttribute("d","");
    Object.keys(lands).forEach(function(k){lands[k].el.removeAttribute("aria-current")});
    bridges.forEach(function(b){b.used=false;b.el.setAttribute("aria-pressed","false")})}
  function numbers(){
    svg.classList.toggle("sayili",mode>0);
    Object.keys(lands).forEach(function(k){var n=open().filter(function(b){return b.ends.indexOf(k)>=0}).length,d=lands[k].degree;d.textContent=n;d.classList.toggle("tek",n%2===1);
      lands[k].el.setAttribute("aria-label",lands[k].el.dataset.ad+(mode?", "+n+(TR?" köprü":" bridges"):""))});
    bridges.forEach(function(b){if(b.extra){if(mode===2)b.el.removeAttribute("hidden");else b.el.setAttribute("hidden","")}});
    why.textContent=L.b[mode];
  }
  function cross(b){
    if(here===null)return say(L.first);
    if(b.used)return say(L.used);
    var i=b.ends.indexOf(here);if(i<0)return say(L.far);
    var p=i?b.path.slice().reverse():b.path,a=lands[here].at;
    if(!count)trail.setAttribute("d","M"+a);
    b.used=true;count++;b.el.setAttribute("aria-pressed","true");
    go(b.ends[1-i]);
    trail.setAttribute("d",trail.getAttribute("d")+"L"+p.join("L")+"L"+lands[here].at);
    var left=open().filter(function(x){return!x.used});
    if(!left.length)return say(L.won);
    if(!left.some(function(x){return x.ends.indexOf(here)>=0}))return say(mode===2?L.stuck8:L.stuck(count,left.length));
    say(L.go(count));
  }
  bridges.forEach(function(b){b.el.setAttribute("role","button");b.el.setAttribute("tabindex","0");press(b.el,function(){cross(b)})});
  Object.keys(lands).forEach(function(k){var el=lands[k].el;el.setAttribute("role","button");el.setAttribute("tabindex","0");press(el,function(){
    if(here===null){go(k);return say(TR?el.dataset.ad+". Şimdi bir köprü seç.":el.dataset.ad+". Now pick a bridge.")}
    if(k===here)return;
    // Tapping the far bank takes a free bridge there, if there is one.
    var b=open().filter(function(x){return!x.used&&x.ends.indexOf(k)>=0&&x.ends.indexOf(here)>=0})[0];
    if(b)cross(b);
  })});
  again.addEventListener("click",function(){clear();say(mode===2?L.eight:L.start)});
  why.addEventListener("click",function(){mode=(mode+1)%3;if(mode!==1)clear();numbers();say(mode===1?L.why:mode===2?L.eight:L.start)});
  clear();numbers();say(L.start);
})();

/* ---------- 3. Meeting again ---------- */
(function(){
  var svg=$(".oyun-cizim");if(!svg)return;
  var out=$("#oyun-durum"),share=$("#oyun-paylas"),keep=$("#oyun-sakla"),again=$("#oyun-bastan"),bars=$(".cubuklar",svg);
  var N=10,H=20,MID=130,name=svg.getAttribute("aria-label"),round,mine,theirs,last,kept;
  var P={"11":[3,3],"01":[5,0],"10":[0,5],"00":[1,1]};
  var M=TR?{"11":"İkiniz de paylaştınız","01":"Sen sakladın, o paylaştı","10":"Sen paylaştın, o sakladı","00":"İkiniz de sakladınız"}:{"11":"You both shared","01":"You kept, it shared","10":"You shared, it kept","00":"You both kept"};
  function bar(col,pts,mv,who){
    var r=document.createElementNS(NS,"rect"),h=pts*H||3,x=col*56;
    r.setAttribute("x",x);r.setAttribute("width",36);r.setAttribute("height",h);r.setAttribute("y",who==="ben"?MID-6-h:MID+6);
    r.setAttribute("class","cubuk "+who+(mv?"":" sakla"));bars.appendChild(r);
  }
  function total(){var a=$(".toplam-ben",svg),b=$(".toplam-o",svg);a.textContent=mine;b.textContent=theirs;svg.setAttribute("aria-label",name+" "+(TR?"Sen "+mine+", karşındaki "+theirs+".":"You "+mine+", the other "+theirs+"."))}
  // aria-disabled, so the keyboard focus stays where it is when the game ends.
  function lock(on){share.setAttribute("aria-disabled",on);keep.setAttribute("aria-disabled",on)}
  function play(me){
    if(round>=N)return;
    var it=last,k=(me?"1":"0")+(it?"1":"0"),p=P[k]; // tit for tat: first share, then copy the reader's last move
    bar(round,p[0],me,"ben");bar(round,p[1],it,"o");
    mine+=p[0];theirs+=p[1];last=me;if(!me)kept++;round++;total();
    var s=M[k]+": "+p[0]+"–"+p[1]+". ";
    if(round<N)return void(out.textContent=(TR?round+". el. ":"Round "+round+". ")+s);
    var rule=TR?" Karşındakinin kuralı tek cümle: önce paylaş, sonra rakibin en son ne yaptıysa onu yap.":" Its whole rule is one sentence: share first, then do what the other one did last.";
    out.textContent=(TR?"Bitti: "+mine+"–"+theirs+". ":"Over: "+mine+"–"+theirs+". ")+(
      !kept?(TR?"Kimse kimseyi yenmedi, ikiniz de 30 aldınız.":"Nobody beat anybody, and you both got 30."):
      mine>30?(TR?"Son elde sakladın ve kazançlı çıktın, çünkü bir daha karşılaşmayacaktınız.":"You kept in the last round and it paid, because you were never going to meet again."):
      (TR?"Hep paylaşsaydınız 30–30 biterdi.":"Sharing every time would have ended 30–30."))+rule;
    lock(true);
  }
  function reset(){round=mine=theirs=kept=0;last=true;bars.textContent="";lock(false);total();
    out.textContent=TR?"On el oynayacaksınız ve aynı anda karar veriyorsunuz. İlk hamlen?":"Ten rounds, and you both decide at the same moment. Your first move?"}
  share.addEventListener("click",function(){play(true)});
  keep.addEventListener("click",function(){play(false)});
  again.addEventListener("click",reset);
  reset();
})();

/* ---------- A stone and a sheep ---------- */
(function(){
  var svg=$(".suru");if(!svg)return;
  var out=$("#tas-durum"),lost=$(".kayip",svg),sheep=$$(".koyun:not(.kayip)",svg),stones=$$(".tas",svg).map(function(el){return{el:el,home:el.dataset.ev.split(",").map(Number)}}),n;
  var T=TR?{start:"Akşam oldu, sürü döndü. Her koyuna dokun, bir taş ver.",one:"Bir koyun, bir taş.",go:"Devam et: her koyuna bir taş.",left:"Koyunlar bitti, elinde bir taş kaldı. Demek ki bir koyun dönmedi. Kaç koyunun olduğunu bilmen gerekmedi. Şimdi kalan taşa dokun.",end:"Eksik koyun da geldi. Taş bitti, koyun bitti: sürü tamam.",last:"Kalan taş"}
    :{start:"It is evening and the flock is back. Tap each sheep to give it a stone.",one:"One sheep, one stone.",go:"Keep going: a stone for every sheep.",left:"No more sheep, and one stone still in your hand. So one sheep has not come back. You never needed to know how many you have. Now tap the stone.",end:"The missing sheep is in. No stones left, no sheep left: the flock is whole.",last:"The stone that is left"};
  function put(s,x,y){s.el.style.transform="translate("+x+"px,"+y+"px)"}
  function give(at){var a=at.dataset.at.split(",").map(Number);put(stones[n],a[0]+4,a[1]+54);n++}
  function finish(){if(n!==7)return;var s=stones[7].el;lost.classList.add("geldi");give(lost);s.removeAttribute("role");s.removeAttribute("tabindex");s.removeAttribute("aria-label");svg.dataset.adim=n;out.textContent=T.end}
  function reset(){n=0;stones.forEach(function(s){put(s,s.home[0],s.home[1]);["role","tabindex","aria-label"].forEach(function(a){s.el.removeAttribute(a)})});
    sheep.forEach(function(k){k.setAttribute("aria-pressed","false")});lost.classList.remove("geldi");svg.dataset.adim=0;out.textContent=T.start}
  sheep.forEach(function(k){k.setAttribute("role","button");k.setAttribute("tabindex","0");press(k,function(){
    if(k.getAttribute("aria-pressed")==="true")return;
    k.setAttribute("aria-pressed","true");give(k);svg.dataset.adim=n;out.textContent=n===7?T.left:n===1?T.one:T.go;
    if(n===7){var s=stones[7].el;put(stones[7],300,304);s.setAttribute("role","button");s.setAttribute("tabindex","0");s.setAttribute("aria-label",T.last)}
  })});
  press(stones[7].el,finish);
  $("#tas-bastan").addEventListener("click",reset);
  reset();
})();

/* ---------- From stones to digits ---------- */
(function(){
  var svg=$(".basamak");if(!svg)return;
  var out=$("#rakam-durum"),cols=$$(".sutun",svg),beads=$$(".boncuk",svg).map(function(el){return{el:el,first:+el.dataset.c}}),piles;
  var T=TR?{start:"478 ile 356 yan yana. Bir sütunda en çok dokuz taş kalabilir. Fazla olan sütuna dokun.",less:"Bu sütunda dokuzdan fazla taş yok.",carry:"On taş kalktı, soldaki sütuna bir taş geçti. Bir sütun daha dolu.",done:"834. Taşlar azaldı, sayı değişmedi. Hangi sütundan başlarsan başla sonuç aynı.",n:" taş"}
    :{start:"478 and 356, side by side. A column can hold nine stones at most. Tap one that has too many.",less:"This column has no more than nine stones.",carry:"Ten stones left, and one stone moved into the column on the left. One more column is too full.",done:"834. Fewer stones, same number. Whichever column you start with, it comes out the same.",n:" stones"};
  function draw(){piles.forEach(function(p,c){
    p.forEach(function(b,i){b.el.style.transform="translate("+(46+c*200+(i%5)*27)+"px,"+(66+(i/5|0)*30)+"px)"});
    $(".rakam",cols[c]).textContent=p.length;cols[c].classList.toggle("dolu",p.length>9);cols[c].setAttribute("aria-label",cols[c].dataset.ad+" "+p.length+T.n)})}
  function full(){return piles.some(function(p){return p.length>9})}
  function reset(){piles=[[],[],[]];beads.forEach(function(b){b.el.classList.remove("gitti");piles[b.first].push(b)});draw();out.textContent=T.start}
  cols.forEach(function(el,c){el.setAttribute("role","button");el.setAttribute("tabindex","0");press(el,function(){
    if(piles[c].length<10)return void(out.textContent=full()?T.less:T.done);
    var ten=piles[c].splice(piles[c].length-10,10),one=ten.pop();
    ten.forEach(function(b){b.el.style.transform="translate("+(100+c*200)+"px,238px)";b.el.classList.add("gitti")});
    piles[c-1].push(one);draw();out.textContent=full()?T.carry:T.done;
  })});
  $("#rakam-bastan").addEventListener("click",reset);
  reset();
})();

/* ---------- Four cards ---------- */
(function(){
  var cards=$$(".kart");if(!cards.length)return;
  var box=$(".kartlar"),out=$("#kart-durum"),turn=$("#kart-cevir"),dress=$("#kart-kilik"),mode=0,shown;
  var K=[["E","K","4","7"],TR?["Araba kullanıyor","Yürüyor","Ehliyeti var","Ehliyeti yok"]:["Driving","Walking","Has a license","Has no license"]];
  var B=[["2","9","K","A"],TR?["Ehliyeti var","Ehliyeti yok","Yürüyor","Araba kullanıyor"]:["Has a license","Has no license","Walking","Driving"]];
  var T=TR?{
    start:["Kuralı sınamak için hangi kartları çevirmek zorundasın? Seç, sonra çevir.","Kural: araba kullanıyorsa ehliyeti olmalı. Her kart bir kişi: bir yüzünde ne yaptığı, öbür yüzünde ehliyeti olup olmadığı yazıyor. Kimi kontrol edersin?"],
    none:"Önce en az bir kart seç.",
    right:["Doğru: E ve 7. 7’nin arkasında A var, kural bozulmuş. Çoğu kişi 7’yi atlıyor.","Doğru: araba kullanan ve ehliyeti olmayan. Bu da E ile 7’nin aynısı, yalnız kılığı değişti."],
    wrong:["Cevap E ve 7. 7’nin arkasında A var, kural bozulmuş. 4’ün arkasında ne olursa olsun kural bozulmaz: çift sayının arkasında sesli harf olmalı diyen yok.","Cevap: araba kullanan ve ehliyeti olmayan. Ehliyeti olan yürüyebilir, bu kuralı bozmaz."],
    again:"Yeniden seç",turn:"Çevir",dress:["Aynı soru, başka kılıkta","Harflere dön"]
  }:{
    start:["Which cards must you turn over to test the rule? Pick them, then turn.","The rule: if you drive, you need a license. Each card is a person, with what they are doing on one side and whether they have a license on the other. Whom do you check?"],
    none:"Pick at least one card first.",
    right:["Right: E and 7. There is an A behind the 7, so the rule is broken. Most people leave the 7 out.","Right: the one driving and the one without a license. That is E and 7 again, in other clothes."],
    wrong:["It is E and 7. There is an A behind the 7, so the rule is broken. Nothing behind the 4 can break it: nobody said an even number needs a vowel.","It is the one driving and the one without a license. Someone with a license may walk; that breaks nothing."],
    again:"Pick again",turn:"Turn over",dress:["Same question, other clothes","Back to the letters"]
  };
  function reset(){shown=false;cards.forEach(function(c,i){$(".on",c).textContent=K[mode][i];$(".arka",c).textContent="";c.setAttribute("aria-pressed","false");c.classList.remove("acik","gerek");c.removeAttribute("aria-disabled")});
    box.classList.toggle("sozlu",mode===1);turn.textContent=T.turn;dress.textContent=T.dress[mode];out.textContent=T.start[mode]}
  cards.forEach(function(c){c.addEventListener("click",function(){if(!shown)c.setAttribute("aria-pressed",c.getAttribute("aria-pressed")!=="true")})});
  turn.addEventListener("click",function(){
    if(shown)return reset();
    var pick=cards.map(function(c){return c.getAttribute("aria-pressed")==="true"?1:0}).join("");
    if(pick==="0000")return void(out.textContent=T.none);
    shown=true;cards.forEach(function(c,i){$(".arka",c).textContent=B[mode][i];c.classList.add("acik");c.classList.toggle("gerek",i===0||i===3);c.setAttribute("aria-disabled","true")});
    turn.textContent=T.again;out.textContent=(pick==="1001"?T.right:T.wrong)[mode];
  });
  dress.addEventListener("click",function(){mode=1-mode;reset()});
  reset();
})();

/* ---------- Switches and lamps ---------- */
(function(){
  var svg=$(".devre");if(!svg)return;
  var out=$("#lamba-durum"),sw=$$(".anahtar",svg),lamps=$$(".ampul",svg);
  var T=TR?{"00":"0 + 0 = 0. İkisi de kapalı, lambalar sönük. Anahtarlara dokun.","10":"1 + 0 = 1. Yalnız biri açık, 1 numaralı lamba yandı.","01":"0 + 1 = 1. Yalnız biri açık, 1 numaralı lamba yandı.","11":"1 + 1 = 2. İkisi de açık: 1 söndü, 2 yandı. Lamba saymayı bilmiyor ama topladı."}
    :{"00":"0 + 0 = 0. Both are off and so are the lamps. Tap the switches.","10":"1 + 0 = 1. Exactly one is on, so lamp 1 is lit.","01":"0 + 1 = 1. Exactly one is on, so lamp 1 is lit.","11":"1 + 1 = 2. Both are on: lamp 1 went out and lamp 2 came on. The lamps cannot count, yet they added."};
  function draw(){var v=sw.map(function(s){return s.getAttribute("aria-checked")==="true"?1:0}),r=[v[0]^v[1],v[0]&v[1]];
    v.forEach(function(x,i){$$(".t"+i,svg).forEach(function(e){e.classList.toggle("acik",!!x)})});
    r.forEach(function(x,i){lamps[i].classList.toggle("yanik",!!x);$(".c"+i,svg).classList.toggle("acik",!!x)});out.textContent=T[v.join("")]}
  sw.forEach(function(s){s.setAttribute("role","switch");s.setAttribute("tabindex","0");s.setAttribute("aria-label",s.dataset.ad);s.setAttribute("aria-checked","false");press(s,function(){s.setAttribute("aria-checked",s.getAttribute("aria-checked")!=="true");draw()})});
  draw();
})();

/* ---------- The sentence outside the ring ---------- */
(function(){
  var svg=$(".sinir");if(!svg)return;
  var out=$("#sinir-durum"),s=$(".cumle",svg),add=$("#sinir-ekle");
  var T=TR?["“Bu cümle, bu kurallarla ispatlanamaz.” Sence ispatlanır mı?","İspatlanırsa söylediği yanlış olur. O zaman kurallar yanlış bir şeyi ispatlamış olur ve hiçbirine güvenemeyiz. Öbürünü dene.","O zaman söylediği doğru. Doğru bir cümle var ve kurallar ona yetişemiyor. Taş elinde kaldı.","Taş çembere girdi. Ama kurallar değişince yeni bir cümle doğdu: “Bu cümle, yeni kurallarla ispatlanamaz.” Elinde yine bir taş var."]
    :["“This sentence cannot be proved with these rules.” Can it be proved?","If it can, what it says is false. Then the rules have proved something false, and none of them can be trusted. Try the other one.","Then what it says is true. There is a true sentence, and the rules cannot reach it. The stone stays in your hand.","The stone is in the ring. But with the new rules comes a new sentence: “This sentence cannot be proved with the new rules.” You are holding a stone again."];
  function set(k){svg.dataset.hal=k;s.style.transform=k===1?"translate(220px,150px)":"translate(480px,150px)";out.textContent=T[k];add.hidden=k<2;if(k!==3)svg.classList.remove("eklendi")}
  $("#sinir-evet").addEventListener("click",function(){set(1)});
  $("#sinir-hayir").addEventListener("click",function(){set(2)});
  add.addEventListener("click",function(){svg.classList.add("eklendi");set(3)});
  set(0);
})();

/* ---------- One stone goes down the page and changes shape between the stops ---------- */
(function(){
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  var list=$$(".gecis svg").map(function(el){return{el:el,path:$("path",el),a:el.dataset.a.split(" ").map(Number),b:el.dataset.b.split(" ").map(Number),last:-1}}),wait=false;
  if(!list.length)return;
  function draw(){wait=false;var h=innerHeight;list.forEach(function(g){
    var r=g.el.getBoundingClientRect(),p=Math.min(1,Math.max(0,(h*.88-r.top)/(h*.42)));
    if(p===g.last)return;g.last=p;var q=p*p*(3-2*p),n=g.a.length,d="";
    for(var i=0;i<n;i++){var v=g.a[i]+(g.b[i]-g.a[i])*q,t=2*Math.PI*i/n+(1-q)*-.9;d+=(i?"L":"M")+(v*Math.cos(t)).toFixed(1)+" "+(v*Math.sin(t)).toFixed(1)}
    g.path.setAttribute("d",d+"Z")})}
  function ask(){if(!wait){wait=true;requestAnimationFrame(draw)}}
  addEventListener("scroll",ask,{passive:true});addEventListener("resize",ask);draw();
})();
})();
