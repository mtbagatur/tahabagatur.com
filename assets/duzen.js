// The seven stops on /curiosity/order/: no library, no network, no storage. The stone between the stops lives in merak.js.
(function(){
"use strict";
var TR=document.documentElement.lang==="tr",$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
function press(el,fn){
  el.setAttribute("tabindex","0");
  el.addEventListener("click",fn);
  el.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();if(!e.repeat)fn(e)}});
}
function on(id,fn){$(id).addEventListener("click",fn)}

/* ---------- Bread: three jobs fill a day ---------- */
(function(){
  var svg=$(".ekmek");if(!svg)return;
  var out=$("#ekmek-durum"),jobs=$$(".isle",svg),sun=$(".gunes",svg),call=$("#ekmek-cagir"),n,crowd,SUN=[[60,84],[205,36],[380,33],[540,84]];
  var T=TR?{start:"Sabah oldu ve yalnızsın. Altı işten birine dokun.",more:["Gün ilerliyor. Sıradaki iş?","Bir işe daha vaktin var."],night:"Akşam oldu. Üç iş bitti, üçü kaldı, ekmek yok. Üstelik sabanı ve fırını da biri yapmalıydı. Komşuları çağır.",done:"Altı kişi, altı iş. Akşam olmadan ekmek herkese yetti.",ok:", bitti"}
    :{start:"It is morning and you are alone. Tap one of the six jobs.",more:["The day moves on. What next?","You have time for one more job."],night:"Evening. Three jobs done, three to go, no bread. And somebody still had to make the plow and the oven. Call the neighbors.",done:"Six people, six jobs. Before evening there was bread for everyone.",ok:", done"};
  function look(){jobs.forEach(function(j){var d=j.classList.contains("bitti");j.setAttribute("aria-label",j.dataset.ad+(d?T.ok:""));j.setAttribute("aria-disabled",d||n>2)});
    sun.style.transform="translate("+SUN[crowd?2:n].join("px,")+"px)";svg.classList.toggle("aksam",n>2&&!crowd);svg.classList.toggle("komsulu",crowd)}
  function reset(){n=0;crowd=false;jobs.forEach(function(j){j.classList.remove("bitti")});look();out.textContent=T.start}
  jobs.forEach(function(j){j.setAttribute("role","button");press(j,function(){
    if(n>2||crowd||j.classList.contains("bitti"))return;
    n++;j.classList.add("bitti");look();out.textContent=n>2?T.night:T.more[n-1]})});
  call.addEventListener("click",function(){n=6;crowd=true;jobs.forEach(function(j){j.classList.add("bitti")});look();out.textContent=T.done});
  on("#ekmek-bastan",reset);reset();
})();

/* ---------- Ten by ten: the lines between a hundred people ---------- */
(function(){
  var svg=$(".onlu");if(!svg)return;
  var out=$("#onlu-durum"),path=$(".hat",svg),label=$("text",svg),b=[0,1,2].map(function(i){return $("#onlu-"+i)});
  var P=$$("circle",svg).map(function(c){return{x:c.getAttribute("cx"),y:c.getAttribute("cy"),out:c.classList.contains("son")}});
  var T=TR?["Yüz kişi, 4.950 hat. Kimse kimseyi duyamıyor.","Aynı yüz kişi, onarlı on grup. Grup başları da kendi arasında konuşuyor: 495 hat. Onda biri.","Sekizer kişilik on çadır: seksen asker, 325 hat. Herkes herkesle konuşsaydı 3.160 olurdu."]
    :["A hundred people, 4,950 lines. Nobody can hear anybody.","The same hundred people in ten groups of ten. The heads of the groups talk to each other too: 495 lines. One tenth.","Ten tents of eight: eighty soldiers, 325 lines. If everyone talked to everyone it would be 3,160."];
  function draw(m){
    var d=[],i,j;
    for(i=0;i<P.length;i++)for(j=0;j<i;j++){
      if(m===2&&(P[i].out||P[j].out))continue;
      if(m===0||(i/10|0)===(j/10|0)||(i%10===0&&j%10===0))d.push("M"+P[i].x+" "+P[i].y+"L"+P[j].x+" "+P[j].y);
    }
    path.setAttribute("d",d.join(""));svg.dataset.duzen=m;svg.dataset.sayi=d.length;
    label.textContent=d.length.toLocaleString(TR?"tr-TR":"en-US")+" "+svg.dataset.hat;out.textContent=T[m];
    b.forEach(function(x,k){x.setAttribute("aria-pressed",k===m)});
  }
  b.forEach(function(x,k){x.addEventListener("click",function(){draw(k)})});
  draw(0);
})();

/* ---------- Three keys, one road ---------- */
(function(){
  var svg=$(".kilit");if(!svg)return;
  var out=$("#kilit-durum"),keys=$$(".anahtar",svg);
  var T=TR?{none:"Üç anahtar da kapalı. Birine dokun.",miss:["Konsül yok: orduyu yönetecek kimse çıkmadı.","Senato yok: orduya tahıl, giysi ve maaş gitmiyor.","Halk yok: savaşa da barışa da onay çıkmadı."],go:"Üçü de evet dedi, sefer başladı. Birini kapat, yine dursun."}
    :{none:"Nobody has said yes yet. Tap a key.",miss:["No consul: there is nobody to lead the army.","No Senate: no grain, no clothes and no pay for the army.","No people: nobody has agreed to war or to peace."],go:"All three said yes, and the campaign begins. Take one back and it stops again."};
  function draw(){
    var v=keys.map(function(k){return k.getAttribute("aria-checked")==="true"}),n=v.filter(Boolean).length;
    v.forEach(function(x,i){$(".t"+i,svg).classList.toggle("acik",x)});svg.classList.toggle("yuruyor",n===3);
    out.textContent=!n?T.none:n===3?T.go:T.miss.filter(function(_,i){return!v[i]}).join(" ");
  }
  keys.forEach(function(k){k.setAttribute("role","switch");k.setAttribute("aria-label",k.dataset.ad);k.setAttribute("aria-checked","false");press(k,function(){k.setAttribute("aria-checked",k.getAttribute("aria-checked")!=="true");draw()})});
  draw();
})();

/* ---------- The circle of justice: a weakness travels ---------- */
(function(){
  var svg=$(".daire");if(!svg)return;
  var out=$("#daire-durum"),links=$$(".bakla",svg),next=$("#daire-sonra"),first,n;
  // What the weak link i does to the next one.
  var S=TR?["Adalet zayıfladı: halk korumasız kalıyor.","Halk zayıfladı: üretim ve mal azalıyor.","Mal azaldı: askerin geçimi kesiliyor.","Asker zayıfladı: hükümdarın dayanağı gidiyor.","Hükümdar zayıfladı: düzeni yürütecek kimse kalmıyor.","Düzen bozuldu: devletin yaşatacağı bir şey kalmıyor.","Devlet zayıfladı: bahçenin çiti yıkılıyor.","Bahçe açıkta kaldı: adalet de tutunamıyor."]
    :["Justice is weak: the people have no protection.","The people are weak: they bring in less money.","Money is short: the soldiers lose their keep.","The soldiers are weak: the ruler loses support.","The ruler is weak: nobody directs good order.","Order is weak: the state has nothing left to keep alive.","The state is weak: the garden loses its fence.","The garden lies open: justice cannot hold either."];
  var T=TR?{start:"Bir halkaya dokun ve onu zayıflat.",end:"Sekiz adımda başladığı yere döndü. Hangi halkadan başlarsan başla, daire kapanıyor.",weak:", zayıf"}
    :{start:"Tap a link to weaken it.",end:"In eight steps it is back where it began. Whichever link you start from, the circle closes.",weak:", weak"};
  function look(){links.forEach(function(l,i){var w=n&&(i-first+8)%8<n;l.classList.toggle("zayif",!!w);l.classList.toggle("ilk",!!n&&i===first);l.setAttribute("aria-label",l.dataset.ad+(w?T.weak:""))});
    svg.dataset.adim=n;next.setAttribute("aria-disabled",!n||n>8)}
  function reset(){n=0;look();out.textContent=T.start}
  links.forEach(function(l,i){l.setAttribute("role","button");press(l,function(){first=i;n=1;look();out.textContent=S[i]})});
  next.addEventListener("click",function(){
    if(!n)return void(out.textContent=T.start);
    if(n>8)return;
    n++;look();out.textContent=n>8?T.end:S[(first+n-1)%8]});
  on("#daire-bastan",reset);reset();
})();

/* ---------- Rooms and walls: how far a change travels ---------- */
(function(){
  var svg=$(".odalar");if(!svg)return;
  var out=$("#oda-durum"),parts=$$(".parca-k",svg),b=$("#oda-duvar"),names=[b.textContent,b.dataset.kur],walls;
  var T=TR?{open:"Duvar yok, her parça ötekilerin içini biliyor. Birine dokunup değiştir.",shut:"Şimdi üç oda var. Aynı parçayı yeniden değiştir.",all:"On iki parçanın on ikisine de yeniden bakman gerekiyor.",room:"Yalnız dört parçaya bakıyorsun. Öteki odalar kapıyı tanıyor, içeriyi bilmiyor."}
    :{open:"There are no walls, and every part knows the insides of the others. Tap one to change it.",shut:"Now there are three rooms. Change the same part again.",all:"All twelve parts need another look.",room:"Only four parts need another look. The other rooms know the door and nothing of what is inside."};
  function clear(){parts.forEach(function(p){p.classList.remove("bak","degisen")});svg.dataset.bak=0}
  function set(w){walls=w;clear();svg.classList.toggle("duvarli",w);b.textContent=names[w?0:1];out.textContent=w?T.shut:T.open}
  parts.forEach(function(p,i){p.setAttribute("role","button");p.setAttribute("aria-label",p.dataset.ad);press(p,function(){
    clear();var n=0;parts.forEach(function(q,j){if(!walls||(i/4|0)===(j/4|0)){q.classList.add("bak");n++}});
    p.classList.add("degisen");svg.dataset.bak=n;out.textContent=walls?T.room:T.all})});
  b.addEventListener("click",function(){set(!walls)});set(false);
})();

/* ---------- A small state: the way of one job ---------- */
(function(){
  var svg=$(".devlet");if(!svg)return;
  var out=$("#devlet-durum"),way=$(".iz",svg),stone=$(".is-tasi",svg),who={},still=matchMedia("(prefers-reduced-motion:reduce)").matches,run=0,guard=$("#bekci-cik"),names=[guard.textContent,guard.dataset.geri],open=false;
  $$(".makam",svg).forEach(function(m){who[m.dataset.k]={el:m,at:m.getAttribute("transform").match(/-?[\d.]+/g).map(Number)}});
  var W=[["ben","lala","kurmay","lala","ulak","lala","ben"],["ben","lala","bekci","lala","ben"],["ben","lala","tugra","lala","ben"]],BARE=["ben","lala"];
  var T=TR?["Bir iş seç, taşın yolunu izle.","Kurmay hedeflere bakıp yarın için tek bir iş seçti. Ulak da haberi telefonuma getirdi.","Bekçi komutu çalışmadan önce durdurdu. Silmenin dönüşü yok, karar bana geldi.","Tuğra metni hazırladı. Yayınlamak dışarıya söz söylemek demek, son sözü ben söylüyorum.","Kapıda kimse yoktu. Komut çalıştı, klasör silindi, bana soran olmadı.","Bekçi gitti. Şimdi klasörü sil."]
    :["Pick a job and follow the stone.","Kurmay looked at the goals and chose one job for tomorrow. Ulak brought the news to my phone.","Bekçi stopped the command before it ran. Deleting has no way back, so the decision came to me.","Tuğra prepared the text. To publish is to speak in public, so the last word is mine.","Nobody was at the gate. The command ran, the folder is gone, and no one asked me.","Bekçi is gone. Now delete the folder."];
  function put(k){var a=who[k].at;stone.style.transform="translate("+(a[0]+66)+"px,"+(a[1]-36)+"px)"}
  function go(i){
    var r=++run,bare=open&&i===1,w=bare?BARE:W[i],s=0;
    Object.keys(who).forEach(function(k){who[k].el.classList.remove("gecti")});
    way.setAttribute("d",w.map(function(k,n){return(n?"L":"M")+who[k].at.join(" ")}).join(""));
    $$("[id^=gorev-]").forEach(function(b,n){b.setAttribute("aria-pressed",n===i)});
    out.textContent=T[bare?4:i+1];svg.dataset.gorev=i;
    if(still){w.forEach(function(k){who[k].el.classList.add("gecti")});return put(w[w.length-1])}
    (function step(){if(r!==run)return;put(w[s]);who[w[s]].el.classList.add("gecti");if(++s<w.length)setTimeout(step,560)})();
  }
  [0,1,2].forEach(function(i){on("#gorev-"+i,function(){go(i)})});
  guard.addEventListener("click",function(){
    open=!open;run++;guard.textContent=names[open?1:0];svg.classList.toggle("bekcisiz",open);
    Object.keys(who).forEach(function(k){who[k].el.classList.remove("gecti")});way.setAttribute("d","");
    $$("[id^=gorev-]").forEach(function(b){b.setAttribute("aria-pressed","false")});put("ben");out.textContent=T[open?5:0]});
  put("ben");out.textContent=T[0];
})();

/* ---------- Three generations and a bridge ---------- */
(function(){
  var svg=$(".kemer");if(!svg)return;
  var out=$("#kemer-durum"),pass=$("#kemer-gec"),n;
  var S=$$(".kama",svg).map(function(el){return{el:el,at:el.dataset.at.split(",").map(Number)}});
  // Where each stone ends up in the heap: two rows, every stone still there.
  var HEAP=[[150,316,-20],[196,324,14],[240,318,-8],[222,284,30],[272,322,22],[262,286,-16],[312,318,6],[306,282,24],[352,324,-24],[348,288,10],[398,320,18]];
  var T=TR?["Köprü ilk kuşağın elinden çıktı. Her taşın neden orada durduğunu biliyorlar.","İkinci kuşak ustaları gördü ama taşı kendisi taşımadı. Birkaç taş oynadı, kimse üzerinde durmadı.","Üçüncü kuşak köprüyü hep oradaymış sanıyor. Aralıklar açıldı, neden önemli olduklarını bilen yok.","Köprü yıkıldı. Say istersen: on bir taşın on biri de burada."]
    :["The first generation built this bridge. They know why every stone sits where it does.","The second generation watched the builders but never carried a stone. A few have shifted, and nobody minds.","The third generation thinks the bridge was always there. The gaps are opening, and nobody knows why they matter.","The bridge is down. Count them if you like: all eleven stones are still here."];
  function draw(){
    S.forEach(function(s,i){var x=s.at[0],y=s.at[1],r=0,k=i-5;
      if(n===1&&i%4===1){y+=5;r=3}
      if(n===2){x+=k*2.4;y+=i%2?9:2;r=(i%2?5:-4)}
      if(n===3){x=HEAP[i][0]+26;y=HEAP[i][1]-4;r=HEAP[i][2]*3}
      s.el.style.transform="translate("+x+"px,"+y+"px) rotate("+r+"deg)"});
    svg.dataset.kusak=n;out.textContent=T[n];pass.setAttribute("aria-disabled",n>2);
  }
  pass.addEventListener("click",function(){if(n<3){n++;draw()}});
  on("#kemer-diz",function(){n=0;draw()});
  n=0;draw();
})();
})();
