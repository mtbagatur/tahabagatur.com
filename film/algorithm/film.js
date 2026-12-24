'use strict';
/* ===================== metin (senaryo v2) ===================== */
const TX={
tr:{title:'Algoritma, 1200 yıl önce yaşamış bir adamın adı.',titleH:'<em>Algoritma</em>, 1200 yıl önce yaşamış bir adamın adı.',word:'algoritma',
 start:'Oynat',note:'78 saniye · tamamı kodla yazıldı · sesli',play:'Oynat',pause:'Duraklat',again:'Baştan',src:'Kaynaklar',mute:'Sesi kapat',unmute:'Sesi aç',close:'Kapat',lang:'EN',langL:'Switch to English',seek:'Film konumu',
 cues:[
  [['Her gün bir algoritmaya soru soruyorsun.']],
  [['Bu kelime bir adamın adından geliyor.'],['Yaklaşık 1200 yıl önce Bağdat’ta yaşadı.']],
  [['Muhammed ibn Musa el-Hârizmî.'],['Bağdat’taki Beytülhikme’nin bilginlerindendi.'],['(y. 780–850)','d']],
  [['Hint rakamlarıyla nasıl hesap yapılacağını anlatan bir kitap yazdı.'],['Arapça aslı bugün kayıp.']],
  [['12. yüzyılda Latinceye aktarıldı.'],['Adı “Algoritmi” diye yazıldı.'],['Kelime buradan doğdu.']],
  [['Başka bir kitabının adındaki “el-cebr” de “algebra” oldu.'],['(y. 830)','d']],
  [['<b>1202:</b> Fibonacci bu rakamları Avrupa’da yaygınlaştırdı.']],
  [['<b>1843:</b> Ada Lovelace bir makine için adım adım yöntem yayımladı.']],
  [['<b>1936:</b> Turing neyin hesaplanabilir olduğunu tanımladı.']],
  [['Bu kelimeyi her söylediğinde onun adını anıyorsun.']]],
 srcUse:['el-Hârizmî, Bağdat, Beytülhikme, hesap kitabı','Arapça aslın kaybı, Latince aktarım, kelimenin kökeni','Cebir kitabı ve “algebra” (y. 830)','Fibonacci ve Liber abaci (1202)','Lovelace’ın 1843 notları','Turing ve hesaplanabilirlik (1936)'],
 notesT:'Okurken bilinmesi gerekenler',
 notes:[
  'Doğum ve ölüm yılları (y. 780–850) ile cebir kitabının yılı (y. 830) yaklaşıktır, kesin tarih bilinmiyor.',
  'Hesap kitabının Arapça aslı kayıp. Bu geleneği aktaran 12. yüzyıl Latince metni, 19. yüzyılda yayımlanırken “Algoritmi de numero Indorum” başlığıyla tanıtıldı. Başlık el-Hârizmî’nin kendi koyduğu ad olarak okunmamalı.',
  'Fibonacci’den önce de Avrupa’da bu rakamların izleri vardı. 1202, Liber abaci’nin ilk sürümü için verilen geleneksel tarih.',
  'Lovelace’ın yöntemi Bernoulli sayılarını hesaplar. Sık sık “ilk bilgisayar programı” diye anılır, bu ad tartışmalıdır. Makine hiç kurulmadı.',
  'Turing’in makalesi 1936–37’de iki bölüm hâlinde yayımlandı.',
  'Rakamlar ve Arapça yazı bugünkü yazı tipleriyle çizildi, dönemin elyazısını göstermez. الخوارزمي ile “Algoritmi” arasındaki parça eşlemesi bir canlandırmadır.',
  'Kıyı çizgileri Natural Earth verisinden (kamu malı). Yazı tipleri Fraunces, IBM Plex Mono ve Noto Naskh Arabic (SIL OFL 1.1). Görüntü ve ses bu sayfadaki kodla üretilir, dışarıdan dosya yüklenmez.']},
en:{title:'Algorithm was a man’s name.',titleH:'<em>Algorithm</em> was a man’s name.',word:'algorithm',
 start:'Play',note:'78 seconds · written entirely in code · with sound',play:'Play',pause:'Pause',again:'Restart',src:'Sources',mute:'Mute',unmute:'Unmute',close:'Close',lang:'TR',langL:'Türkçeye geç',seek:'Film position',
 cues:[
  [['You ask an algorithm something every day.']],
  [['The word comes from a man’s name.'],['He lived in Baghdad, about 1200 years ago.']],
  [['Muhammad ibn Musa al-Khwarizmi,'],['a scholar at the House of Wisdom in Baghdad.'],['(c. 780–850)','d']],
  [['He wrote a book on calculating with Indian numerals.'],['The Arabic original is lost.']],
  [['In the 12th century it reached Latin,'],['with his name written “Algoritmi”.'],['The word grew from there.']],
  [['Another of his books gave us “algebra”, from “al-jabr” in its title.'],['(c. 830)','d']],
  [['<b>1202:</b> Fibonacci spread these numerals in Europe.']],
  [['<b>1843:</b> Ada Lovelace published a step-by-step method for a machine.']],
  [['<b>1936:</b> Turing defined what can be computed.']],
  [['Every time you say the word, you say his name.']]],
 srcUse:['Al-Khwarizmi, Baghdad, the House of Wisdom, the book on calculation','The lost Arabic text, the Latin version, where the word comes from','The algebra treatise and the word “algebra” (c. 830)','Fibonacci and Liber abaci (1202)','Lovelace’s notes of 1843','Turing and computability (1936)'],
 notesT:'Worth knowing as you read',
 notes:[
  'His birth and death years (c. 780–850) and the year of the algebra treatise (c. 830) are approximate. No exact dates are known.',
  'The Arabic text of the book on calculation is lost. The 12th-century Latin text that carries the tradition was introduced as “Algoritmi de numero Indorum” when it was published in the 19th century. The title should not be read as al-Khwarizmi’s own.',
  'These numerals had left traces in Europe before Fibonacci. 1202 is the traditional date for the first version of Liber abaci.',
  'Lovelace’s method computes Bernoulli numbers. It is often called the first computer program, and that label is disputed. The machine was never built.',
  'Turing’s paper appeared in two parts in 1936–37.',
  'The numerals and the Arabic script are drawn with present-day typefaces and do not show the handwriting of the period. The piece-by-piece match between الخوارزمي and “Algoritmi” is an animation device.',
  'Coastlines come from Natural Earth (public domain). Typefaces are Fraunces, IBM Plex Mono and Noto Naskh Arabic (SIL OFL 1.1). Picture and sound are generated by the code on this page, and it loads no outside files.']}};
const SRC=[
 ['MacTutor, Al-Khwarizmi','https://mathshistory.st-andrews.ac.uk/Biographies/Al-Khwarizmi/'],
 ['MacTutor, Arabic numerals','https://mathshistory.st-andrews.ac.uk/HistTopics/Arabic_numerals/'],
 ['MacTutor, DSB: Al-Khwarizmi','https://mathshistory.st-andrews.ac.uk/DSB/Al-Khwarizmi.pdf'],
 ['MacTutor, Fibonacci','https://mathshistory.st-andrews.ac.uk/Biographies/Fibonacci/',['MAA Convergence, Fibonacci’s Liber Abaci','https://old.maa.org/press/periodicals/convergence/fibonaccis-liber-abaci']],
 ['Gresham College, The Ancient History of Computers and Code','https://www.gresham.ac.uk/watch-now/history-computers',['arXiv 2301.02919, Charles Babbage, Ada Lovelace, and the Bernoulli Numbers','https://arxiv.org/abs/2301.02919']],
 ['Stanford Encyclopedia of Philosophy, The Church-Turing Thesis','https://plato.stanford.edu/entries/church-turing/']];
/* blok: [giriş, çıkış, [parça girişleri], kaynak] */
const CUE=[
 [0.6,6.7,[0.8],''],
 [7.2,14.7,[7.4,10.4],'[1]'],
 [15.2,23.7,[15.5,18.0,20.2],'[1]'],
 [24.2,32.7,[24.5,28.8],'[1] [2]'],
 [33.2,41.7,[33.4,35.6,38.8],'[2]'],
 [42.2,48.7,[42.4,45.0],'[3]'],
 [49.6,55.3,[49.8],'[4]'],
 [55.8,61.3,[56.0],'[5]'],
 [61.8,66.9,[62.0],'[6]'],
 [68.0,74.9,[68.6],'[2]']];
const DUR=78,END_T=75.3;
const NAME='الخوارزمي',NAME0='محمد بن موسى',JABR='الجبر',EAST='٠١٢٣٤٥٦٧٨٩';

/* ===================== yardımcılar ===================== */
const $=id=>document.getElementById(id);
const qs=new URLSearchParams(location.search);
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,p)=>a+(b-a)*p;
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const eo=p=>1-Math.pow(1-p,4),eio=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const E=(t,a,b)=>eio(seg(t,a,b)),O=(t,a,b)=>eo(seg(t,a,b));
const win=(t,a,b,fi=.5,fo=.4)=>Math.min(seg(t,a,a+fi),1-seg(t,b-fo,b));
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const BG='#040e2a',SURF='#0c193a',LINE='#1a294e',INK='#e8edf3',MUTE='#acbcd1',LAL='#ef9b50',ZER='#73a9e1',YES='#77d0a2';
const cI=hex(INK),cZ=hex(ZER),cL=hex(LAL);
const mix=(a,b,p)=>`rgb(${a[0]+(b[0]-a[0])*p|0},${a[1]+(b[1]-a[1])*p|0},${a[2]+(b[2]-a[2])*p|0})`;
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches||qs.has('rm');
let lang=document.documentElement.lang;if(!TX[lang])lang='en';

/* ===================== tuval ve yerleşim ===================== */
const cv=$('c'),ctx=cv.getContext('2d');
let W=0,H=0,dpr=1,P=false,U=1,cx=0,cy=0,GA=1,L={},V={k:1,tx:0,ty:0};
const al=a=>{ctx.globalAlpha=clamp(a)*GA};
const FR=px=>`400 ${px}px Fr`,FI=px=>`italic 400 ${px}px Fr`,PM=px=>`400 ${px}px Pm`,AR=px=>`400 ${px}px Ar`;
const wc=new Map();
function tw(font,s){const k=font+'|'+s;let v=wc.get(k);if(v===undefined){ctx.font=font;v=ctx.measureText(s).width;wc.set(k,v)}return v}
function txt(s,x,y,font,col,align,rtl){ctx.font=font;ctx.fillStyle=col;ctx.textAlign=align||'center';ctx.direction=rtl?'rtl':'ltr';ctx.fillText(s,x,y)}
function rr(x,y,w,h,r){ctx.beginPath();r=Math.min(r,w/2,h/2);ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}

/* harita: m=(lon*C,-lat) birimleri */
const C=Math.cos(35*Math.PI/180),COAST=[[43,63,36,63,27,63,19,61],[-108,61,-114,68,-117,69,-124,73,-129,78,-131,82,-132,89,-137,95],[-138,266,-131,276,-131,277,-126,280,-117,281,-109,288,-104,291,-96,299,-98,312,-94,320,-93,326,-87,332,-77,337,-69,341,-62,351,-59,358,-52,358,-46,353,-36,354,-26,352,-22,352,-12,357,-1,359,5,363,15,366,32,368,48,369,53,367,63,371,73,371,77,369,84,369,95,374,102,372,102,367,110,371,111,369,106,364,106,359,109,357,108,348,102,343,103,338,109,338,111,333,115,331,127,328,131,329,139,327,152,323,157,314,166,312,180,308,191,303,196,305,201,310,198,318,201,322,209,327,215,328,229,326,232,322,236,322,239,320,249,319,252,316,265,316,275,313,284,310,289,309,297,312,301,315,310,316,317,314,320,309,322,313,330,310,338,310,343,312,346,315,345,316,348,321,350,328,351,331,351,331,355,339,360,346,360,346,359,354,361,358,358,363,362,367,356,366,347,368,340,362,325,361,317,366,306,367,304,363,297,361,287,367,276,367,270,377,263,382,268,390,262,395,273,404,288,405,292,412,311,411,323,417,335,420,352,420,369,413,383,409,395,411,404,410,416,415,417,420,415,426,409,430,403,431,400,434,387,443,375,447,367,452,374,454,382,462,377,466,391,470,391,473,382,471,374,470,368,467,358,466,350,463,350,457,350,457,355,454,365,455,363,451,352,449,339,444,333,446,335,450,325,453,326,455,336,459,334,460,333,461,317,463,317,467,307,466,304,460,296,453,296,450,291,448,288,449,286,437,280,433,277,426,280,420,281,416,290,413,288,411,276,410,272,407,264,402,260,406,261,408,254,409,249,409,237,407,244,401,239,400,233,400,228,405,226,403,229,397,234,392,230,390,235,385,240,382,240,377,231,379,234,374,228,373,232,364,225,364,217,368,213,376,211,383,207,388,202,393,202,396,200,397,200,399,194,403,193,407,194,414,195,417,194,419,192,420,189,423,184,425,175,428,169,432,160,435,152,442,154,443,149,447,149,451,143,452,140,448,137,451,137,455,137,455,139,456,131,457,123,454,124,449,123,446,126,441,135,436,140,428,151,420,159,420,162,417,159,415,168,412,175,409,184,404,185,402,183,398,177,403,169,404,165,398,172,394,171,389,166,388,161,380,157,379,157,382,159,388,161,390,157,395,154,400,150,402,147,406,141,408,136,412,129,413,121,417,112,424,105,429,102,439,97,440,89,444,84,442,78,438,74,437,65,431,46,434,31,431,30,425,30,419,21,412,8,410,7,407,1,401,-3,393,1,387,-5,383,-7,376,-14,374,-21,367,-34,367,-44,367,-50,363,-54,359,-59,360,-62,364,-65,369,-75,371,-79,368,-84,370,-89,369,-87,377,-88,383,-93,384,-95,387,-94,394,-90,398,-90,402,-88,408,-88,412,-90,415,-90,419,-90,426,-94,430,-80,437,-68,436,-54,436,-43,434,-35,435,-19,434,-14,440,-12,460,-22,471,-30,476,-45,480,-46,487,-33,489,-16,486,-19,498,-10,493,13,501,16,509,25,511,33,513,38,516,47,531,61,535,69,535,71,537,79,537,81,535],[817,163,808,160,803,159,800,151,802,138,803,130,799,121,799,104,793,103,789,95,792,92,783,89,779,83,775,80,766,89,761,103,757,113,754,118,749,127,746,140,744,146,735,160,731,179,728,192,728,204,726,214,712,208,705,209,692,221,696,225,693,228,682,237,674,239,671,247,664,254,645,252,629,252,615,251,596,254,585,256,574,257,570,270,565,271,557,270,547,265,535,268,525,276,515,279,509,288,501,301,496,300,489,303,486,299,480,300,482,295,481,293,484,286,488,277,493,275,495,271,502,267,502,263,501,259,502,256,505,253,507,250,508,248,507,255,510,260,513,261,516,258,516,252,514,246,516,242,518,243,518,240,526,242,534,242,540,241,547,248,554,254,561,261,564,264,565,263,564,259,563,257,564,249,568,242,574,239,581,237,587,236,592,230,594,227,598,225,598,223,594,217,593,214,589,211,585,204,580,205,578,202,577,197,578,191,577,189,572,189,566,186,565,181,563,179,557,179,553,176,553,172,548,169,542,170,536,167,531,167,524,164,522,159,522,156,512,152,496,147,487,140,482,139,479,140,474,136,467,134,459,133,456,133,454,130,451,130,450,127,445,127,442,126,435,126,432,132,433,138,431,141,429,148,426,152,428,153,427,157,428,159,428,163,426,168,423,171,423,175,418,178,412,187,409,195,402,202,398,203,391,213,390,220,391,226,385,237,380,241,375,243,372,249,372,251,369,256,366,258,363,266,356,274,351,281,346,281,348,286,348,290,350,294,349,295,346,291,344,283,342,278,339,276,336,280,331,284,324,299,323,298,327,287,333,277,341,261,345,256,348,250,357,239,355,238,355,231,367,222,369,220,372,210,370,208,371,198,375,186,379,184,384,180,390,168,393,159,398,154,412,145,417,139,423,133,426,130,431,127,433,124,433,120,427,117,431,115,435,113,437,109,441,104,446,104,456,107,466,108,475,111,480,112,484,114,489,114,493,114,497,116,503,117,507,120,511,120,511,117,510,112,510,106,508,103,506,92,501,81,495,68],[489,383,492,376,501,374,508,369,523,367,538,370,539,372,537,379,539,390,531,393,534,400,527,400,529,409,539,406,547,410,540,416,537,421,529,419,528,411,525,418,524,420,527,424,525,428,513,431,509,440,503,443,503,446,513,445,513,452,522,454,530,453,532,462,530,469,520,468,512,470,500,466,491,464,486,458,477,456,467,446,476,437,475,430,486,418,491,413,496,406,501,405,504,403,496,402,494,394,492,390,489,388,489,383],[87,426,94,430,96,422,92,414,88,416,85,423,87,426],[263,353,262,350,247,349,247,351,235,353,237,357,242,354,250,354,258,354,257,352,263,353],[-62,539,-60,532,-68,523,-86,517,-100,518,-92,529,-97,539],[818,75,816,65,812,62],[799,68,797,82,801,98,808,93,813,86,818,75],[148,381,155,382,152,374,153,371,151,366,143,370,138,371,124,376,126,381,137,380,148,381],[87,409,92,412,98,405,97,392,92,392,88,389,84,392,84,404,82,410,87,409],[-31,534,-31,534,-29,540],[2,533,5,529,17,527,16,521,10,518,14,513,5,508,-8,508,-25,505,-30,507,-36,502,-45,503,-52,500,-58,502,-43,512,-34,514,-34,514,-50,516,-53,520,-42,523,-48,528,-46,535,-31,534],[327,351,328,351,329,354,337,354,346,357,339,352,340,351,340,350,330,346,325,347,323,351,327,351]],BAG=[44.4,33.3];
const RIV=[[40.2,37.9,43.1,36.3,43.9,34.2,44.4,33.3,45.8,32.5,47.4,31.0,48.6,30.0],[38.0,37.0,39.0,35.95,40.15,35.3,41.98,34.4,43.3,33.4,44.4,32.5,46.25,31.05,47.4,31.0]];
let coastP,rivP,netP,COASTL=1,SEGS=[[0,.5],[.5,.62],[.62,.74],[.74,1]];
function buildMap(){
  coastP=new Path2D();let mx=0;
  for(const r of COAST){let l=0,px,py;for(let i=0;i<r.length;i+=2){const x=r[i]/10*C,y=-r[i+1]/10;if(i){coastP.lineTo(x,y);l+=Math.hypot(x-px,y-py)}else coastP.moveTo(x,y);px=x;py=y}if(l>mx)mx=l}
  COASTL=mx+1;rivP=new Path2D();
  for(const r of RIV)for(let i=0;i<r.length;i+=2)i?rivP.lineTo(r[i]*C,-r[i+1]):rivP.moveTo(r[i]*C,-r[i+1]);
}
function buildNet(){
  netP=new Path2D();const hx=L.hub[0]*C,hy=-L.hub[1],R=L.netR,F=260;
  for(let i=0;i<16;i++){const a=i*Math.PI/16,c=Math.cos(a),s=Math.sin(a);netP.moveTo(hx-c*F,hy-s*F);netP.lineTo(hx+c*F,hy+s*F)}
  const hs=[];for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8;hs.push([hx+Math.cos(a)*R,hy+Math.sin(a)*R])}
  for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){netP.moveTo(hs[i][0],hs[i][1]);netP.lineTo(hs[j][0],hs[j][1])}
  netP.moveTo(hx+R,hy);netP.arc(hx,hy,R,0,Math.PI*2);netP.moveTo(hx+R*.2,hy);netP.arc(hx,hy,R*.2,0,Math.PI*2);
}
const pr=(lon,lat)=>[lon*C*V.k+V.tx,-lat*V.k+V.ty];
function setView(t){
  const e=E(t,15,17.2)-E(t,67,69.2),k0=L.k0,k=k0*Math.pow(1.9,e);
  const ax=cx+(BAG[0]-L.lonC)*C*k0,ay=cy+(35-BAG[1])*k0;
  const bx=lerp(ax,cx,e),by=lerp(ay,L.baseY3,e);
  V.k=k;V.tx=bx-BAG[0]*C*k;V.ty=by+BAG[1]*k;
}
function layout(){
  W=innerWidth;H=innerHeight;P=H>W;
  dpr=Math.min(devicePixelRatio||1,2);if(W*H*dpr*dpr>4.2e6)dpr=Math.sqrt(4.2e6/(W*H));
  cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
  U=P?Math.min(W/390,H/844):Math.min(W/1440,H/900);cx=W/2;cy=P?H*.36:H*.42;wc.clear();
  const l=L={};
  l.lonC=P?39:30;l.k0=W/((P?30:72)*C);l.hub=P?[29.5,33.6]:[17.5,35.2];l.netR=P?9:13;
  /* kemer */
  l.aw=(P?290:520)*U;l.ad=l.aw*.12;l.ar=l.aw/2+l.ad;l.apex=Math.sqrt(l.ar*l.ar-l.ad*l.ad);l.leg=(P?104:84)*U;
  l.ah=l.leg+l.apex;l.baseY3=cy+l.ah/2;l.springY=l.baseY3-l.leg;
  /* ad */
  l.fsN=(P?214:320)*U/tw(AR(100),NAME)*100;l.nameW=tw(AR(l.fsN),NAME);
  l.yName3=l.baseY3-l.ah*.33;l.hdrY=cy-(P?176:232)*U;l.yL5=cy+14*U;l.y5=l.yL5-l.fsN*.46;
  l.fl=l.nameW*1.06/tw(FI(100),'Algoritmi')*100;l.yB5=l.yL5+l.fl*.92;
  /* sahne 4 */
  l.y4=cy+(P?24:34)*U;l.bw4=P?W-44:1000*U;l.ds=(P?60:88)*U;l.dsr=(P?31:70)*U;
  /* sahne 6 */
  l.fl6=(P?42:74)*U;l.yMid=cy+(P?24:6)*U;l.row=(P?52:66)*U;l.xv=P?34*U:cx-170*U;l.xa=l.xv+(P?20:44)*U;
  /* sahne 7 */
  l.y7=cy+(P?6:34)*U;l.cs=(P?92:150)*U;l.ppy=(P?2.2:3.2)*U;
  /* sohbet kutusu */
  l.bw=P?Math.min(W-40,360*U):700*U;l.bh=(P?262:300)*U;l.bx=cx-l.bw/2;l.by=cy-l.bh/2;l.wfs=(P?22:25)*U;
  buildChat();buildNet();
  /* sahne 8 */
  l.yLine8=cy+16*U;
}
let BL=[],LN=[],WB=null;
function buildChat(){
  const l=L,r=rng(11),pad=24*U,inner=l.bw-pad*2,gap=9*U,ww=tw(FI(l.wfs),TX[lang].word);
  BL=[];LN=[];WB=null;let x=0,line=0,n=0;
  for(let g=0;g<200;g++){
    let w=(24+r()*46)*U,isW=false;
    if(line===2&&n===1&&!WB){w=ww;isW=true}
    if(x+w>inner){line++;x=0;n=0;if(line>=5)break;if(line===2&&false)continue}
    if(line===4&&x>inner*.5)break;
    const b={x:l.bx+pad+x,y:l.by+(P?92:96)*U+line*(P?30:32)*U,w,line,isW};BL.push(b);if(isW)WB=b;x+=w+gap;n++;
  }
  for(let i=0;i<5;i++){const bs=BL.filter(b=>b.line===i);if(!bs.length)continue;const a=bs[0].x,b=bs[bs.length-1].x+bs[bs.length-1].w;LN.push({x0:a,x1:b,y:bs[0].y})}
}
function measureAr(){
  const s=document.createElement('span');s.dir='rtl';s.lang='ar';s.style.cssText='position:absolute;left:0;top:0;visibility:hidden;white-space:nowrap;font:400 200px Ar';s.textContent=NAME;document.body.appendChild(s);
  const r0=s.getBoundingClientRect(),n=s.firstChild,out=[];
  for(const[a,b]of[[0,5],[5,6],[6,7],[7,9]]){const r=document.createRange();r.setStart(n,a);r.setEnd(n,b);const q=r.getBoundingClientRect();out.push([(q.left-r0.left)/r0.width,(q.right-r0.left)/r0.width])}
  s.remove();if(out.every(o=>isFinite(o[0])&&o[1]>o[0]))SEGS=out;
}

/* ===================== ip ===================== */
const NP=96;
function rs(pts){const n=pts.length,Ls=[0];for(let i=1;i<n;i++)Ls[i]=Ls[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);const T=Ls[n-1]||1e-6,o=new Float32Array(NP*2);let j=1;for(let i=0;i<NP;i++){const d=T*i/(NP-1);while(j<n-1&&Ls[j]<d)j++;const s=clamp((d-Ls[j-1])/((Ls[j]-Ls[j-1])||1e-6));o[i*2]=pts[j-1][0]+(pts[j][0]-pts[j-1][0])*s;o[i*2+1]=pts[j-1][1]+(pts[j][1]-pts[j-1][1])*s}return o}
function mixS(a,b,p){const o=new Float32Array(NP*2);for(let i=0;i<NP*2;i++)o[i]=a[i]+(b[i]-a[i])*p;return o}
const hl=(x0,x1,y)=>rs([[x0,y],[x1,y]]);
const caretS=(x,y)=>rs([[x,y-11*U],[x,y+11*U]]);
function routeS(f){const a=pr(L.hub[0],L.hub[1]),b=pr(BAG[0],BAG[1]),dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy),nx=-dy/d,ny=dx/d,s=d*.13;
  const c1=[a[0]+dx*.3+nx*s,a[1]+dy*.3+ny*s],c2=[a[0]+dx*.72+nx*s*.9,a[1]+dy*.72+ny*s*.9],pts=[];
  for(let i=0;i<=40;i++){const u=f*i/40,v=1-u;pts.push([v*v*v*a[0]+3*v*v*u*c1[0]+3*v*u*u*c2[0]+u*u*u*b[0],v*v*v*a[1]+3*v*v*u*c1[1]+3*v*u*u*c2[1]+u*u*u*b[1]])}return rs(pts)}
function archPts(inset){const l=L,hw=l.aw/2-inset,d=l.ad,r=hw+d,pts=[[cx-hw,l.baseY3],[cx-hw,l.springY]],a1=Math.acos(-d/r);
  for(let i=1;i<=24;i++){const a=Math.PI-(Math.PI-a1)*i/24;pts.push([cx+d+r*Math.cos(a),l.springY-r*Math.sin(a)])}
  for(let i=23;i>=0;i--){const a=Math.PI-(Math.PI-a1)*i/24;pts.push([cx-d-r*Math.cos(a),l.springY-r*Math.sin(a)])}
  pts.push([cx+hw,l.baseY3]);return pts}
function caretPos(ts,total,t){const n=BL.length,dt=total/n,j=clamp(Math.floor((t-ts)/dt),-1,n-1);if(j<0)return[BL[0].x,BL[0].y];const b=BL[j];return[b.x+b.w+6*U,b.y]}
function thread(t){
  const l=L;let s,dash=0,tip=0,a=seg(t,.05,.6);
  const base4=()=>{const f=E(t,26.7,27.8),cw=l.ds*.74,h=lerp(l.bw4/2,cw*2.35,f),c=cx-cw*.05*f;return hl(c-h,c+h,l.y4)},u5=()=>hl(cx-l.nameW*.6,cx+l.nameW*.6,l.yL5);
  const u5r=()=>hl(cx+l.nameW*.6,cx-l.nameW*.6,l.yL5);
  const br=()=>rs([[l.xa,l.yMid-l.row],[l.xv,l.yMid-l.row],[l.xv,l.yMid+l.row],[l.xa,l.yMid+l.row]]);
  const tl=()=>hl(-60,W+60,l.y7);
  const wb=()=>WB?hl(WB.x,WB.x+WB.w,WB.y):caretS(BL[0].x,BL[0].y);
  if(t<4.5){const c=caretPos(1.3,2.6,t);s=caretS(c[0],c[1])}
  else if(t<5.1){const c=caretPos(1.3,2.6,9);s=mixS(caretS(c[0],c[1]),wb(),E(t,4.5,5.1))}
  else if(t<7.4)s=mixS(wb(),routeS(.07),E(t,5.1,7.4));
  else if(t<15){s=routeS(lerp(.07,1,E(t,8.8,10.6)));dash=seg(t,7.6,8.6);tip=seg(t,8.6,9)*(1-seg(t,10.5,10.8))}
  else if(t<17.2){s=mixS(routeS(1),rs(archPts(0)),E(t,15,17.2));dash=1-seg(t,15,15.7)}
  else if(t<24)s=rs(archPts(0));
  else if(t<25.6)s=mixS(rs(archPts(0)),base4(),E(t,24,25.6));
  else if(t<33)s=base4();
  else if(t<34.4)s=mixS(base4(),u5(),E(t,33,34.4));
  else if(t<42)s=u5();
  else if(t<43.4)s=mixS(u5r(),br(),E(t,42,43.4));
  else if(t<49)s=br();
  else if(t<50.4)s=mixS(br(),tl(),E(t,49,50.4));
  else if(t<67)s=tl();
  else if(t<68.6){const c=caretPos(68.6,2,0);s=mixS(tl(),caretS(BL[0].x,BL[0].y),E(t,67,68.6))}
  else if(t<70.9){const c=caretPos(68.6,2,t);s=caretS(c[0],c[1])}
  else{const c=caretPos(68.6,2,99),w=Math.max(l.nameW,tw(FI(l.fl),TX[lang].word))*.6;s=mixS(caretS(c[0],c[1]),hl(cx-w,cx+w,l.yLine8),E(t,71.5,72.6))}
  return{s,dash,tip,a};
}
function drawThread(t){
  const th=thread(t),s=th.s;if(th.a<=0)return;
  ctx.strokeStyle=LAL;ctx.lineWidth=Math.max(1.6,2.2*U);ctx.lineCap='round';ctx.lineJoin='round';al(th.a);
  if(th.dash>.05)ctx.setLineDash([lerp(40,4,th.dash)*U,6*U*th.dash]);
  ctx.beginPath();ctx.moveTo(s[0],s[1]);for(let i=1;i<NP;i++)ctx.lineTo(s[i*2],s[i*2+1]);ctx.stroke();ctx.setLineDash([]);
  if(th.tip>0){al(th.tip);ctx.fillStyle=LAL;ctx.beginPath();ctx.arc(s[NP*2-2],s[NP*2-1],3.6*U,0,7);ctx.fill()}
}

/* ===================== katmanlar ===================== */
function drawMap(t){
  const k=V.k,z=E(t,15,17.2),na=.05+.17*seg(t,6.2,7.6)-.13*z+.02*E(t,67,69);
  ctx.save();ctx.setTransform(dpr*k,0,0,dpr*k,dpr*V.tx,dpr*V.ty);
  ctx.strokeStyle=ZER;ctx.lineWidth=.7/k;al(na);ctx.stroke(netP);
  const ca=.55*seg(t,6.8,7.4)*(1-.7*z)*(1-seg(t,24,25.4));
  if(ca>.003){const cp=E(t,6.8,9.8);ctx.strokeStyle=INK;ctx.lineWidth=1.1/k;ctx.lineJoin='round';al(ca);if(cp<1)ctx.setLineDash([cp*COASTL,COASTL]);ctx.stroke(coastP);ctx.setLineDash([]);
    const rp=E(t,9,10.4);if(rp>0){ctx.strokeStyle=ZER;al(ca*1.2);if(rp<1)ctx.setLineDash([rp*14,40]);ctx.stroke(rivP);ctx.setLineDash([])}}
  ctx.restore();
  /* rüzgârgülü */
  const ra=seg(t,6.9,8.1)*(1-seg(t,15,16.2));
  if(ra>0){const h=pr(L.hub[0],L.hub[1]),s=(P?.62:1)*U;ctx.fillStyle=ZER;al(ra*.55);ctx.beginPath();
    for(let i=0;i<16;i++){const a=i*Math.PI/8-Math.PI/2,len=(i%4===0?46:i%2===0?34:22)*s,b=6*s,c=Math.cos(a),sn=Math.sin(a);ctx.moveTo(h[0]-sn*b*.55,h[1]+c*b*.55);ctx.lineTo(h[0]+c*len,h[1]+sn*len);ctx.lineTo(h[0]+sn*b*.55,h[1]-c*b*.55)}
    ctx.fill();ctx.strokeStyle=ZER;ctx.lineWidth=1;al(ra*.5);ctx.setLineDash([1,5]);ctx.beginPath();ctx.arc(h[0],h[1],54*s,0,7);ctx.stroke();ctx.setLineDash([])}
  /* altta metin için sönüm */
  const g=ctx.createLinearGradient(0,H*.58,0,H*.8);g.addColorStop(0,'rgba(4,14,42,0)');g.addColorStop(1,'rgba(4,14,42,.95)');ctx.globalAlpha=GA;ctx.fillStyle=g;ctx.fillRect(0,H*.58,W,H*.42);
  /* Bağdat */
  const ba=seg(t,10.6,10.75)*(1-seg(t,24,24.8));
  if(ba>0){const b=pr(BAG[0],BAG[1]),pp=seg(t,10.6,12.4);ctx.fillStyle=LAL;al(ba);ctx.beginPath();ctx.arc(b[0],b[1],lerp(2.5,5,O(t,10.6,11))*U,0,7);ctx.fill();
    if(pp<1){ctx.strokeStyle=LAL;ctx.lineWidth=1.4;al((1-pp)*.8);ctx.beginPath();ctx.arc(b[0],b[1],(6+46*eo(pp))*U,0,7);ctx.stroke()}}
}
function drawChat(t,s8){
  const l=L,ts=s8?68.6:1.3,total=s8?2:2.6,n=BL.length,dt=total/n;
  const boxA=s8?seg(t,67.5,68.5)*(1-seg(t,70.9,71.8)):win(t,.15,5.5,.7,.8);
  if(boxA>0){ctx.strokeStyle=ZER;ctx.lineWidth=1;al(boxA*.5);rr(l.bx,l.by,l.bw,l.bh,12*U);ctx.stroke();
    ctx.fillStyle=YES;al(boxA*.9);ctx.beginPath();ctx.arc(l.bx+22*U,l.by+22*U,3.2*U,0,7);ctx.fill();
    /* soru */
    const qa=boxA*O(t,s8?67.9:.4,s8?68.5:1.0),qw=(P?150:184)*U,qh=32*U,qx=l.bx+l.bw-24*U-qw,qy=l.by+(P?34:36)*U;
    if(qa>0){ctx.fillStyle=SURF;al(qa);rr(qx,qy,qw,qh,qh/2);ctx.fill();ctx.strokeStyle=LINE;ctx.stroke();
      let x=qx+16*U;const ws=[38,24,46],q0=s8?68.0:.55;ctx.fillStyle=YES;
      for(let i=0;i<3;i++){al(qa*.8*seg(t,q0+i*.16,q0+i*.16+.14));rr(x,qy+qh/2-3.5*U,ws[i]*U*(P?.8:1),7*U,3.5*U);ctx.fill();x+=ws[i]*U*(P?.8:1)+7*U}
      al(qa*seg(t,q0+.5,q0+.64));txt('?',x+4*U,qy+qh/2+5*U,PM(15*U),YES,'left')}}
  /* cevap */
  const merge=s8?0:E(t,4.7,5.6),dim=s8?seg(t,70.9,71.7):0;
  if(s8?t<71.9:t<5.65){const bh=lerp(9*U,1.4,merge);ctx.fillStyle=INK;
    for(let j=0;j<n;j++){const b=BL[j],a=O(t,ts+j*dt,ts+j*dt+.2);if(a<=0)break;if(b.isW&&s8)continue;
      if(b.isW){const pu=Math.max(0,Math.sin((t-ts-j*dt)*2.6))*.5,hh=9*U*(1.15+.25*pu);ctx.fillStyle=LAL;al(a*(1-seg(t,4.6,5.05)));rr(b.x,b.y-hh/2,b.w,hh,hh/2);ctx.fill();ctx.fillStyle=INK;continue}
      al(a*.5*(1-dim)*(s8?1:1-seg(t,5.45,5.65)));const g=4.5*U*merge;rr(b.x-g,b.y-bh/2,b.w+g*2,bh,bh/2);ctx.fill()}}
  if(!s8&&t>5.4&&t<7.75){const h=pr(L.hub[0],L.hub[1]),far=Math.hypot(W,H)*1.2,ang=[-56.25,-22.5,0,22.5,56.25];ctx.lineCap='butt';
    for(let i=0;i<LN.length;i++){const ln=LN[i],p=E(t,5.5+i*.1,7.25+i*.07),a=ang[i]*Math.PI/180*p,xc=lerp((ln.x0+ln.x1)/2,h[0],p),yc=lerp(ln.y,h[1],p),hf=lerp((ln.x1-ln.x0)/2,far,Math.pow(p,2.4)),c=Math.cos(a),s=Math.sin(a);
      ctx.strokeStyle=mix(cI,cZ,p);ctx.lineWidth=lerp(1.4,.8,p);al(lerp(.5,.22,p)*seg(t,5.4,5.6)*(1-seg(t,7.35,7.75)));ctx.beginPath();ctx.moveTo(xc-c*hf,yc-s*hf);ctx.lineTo(xc+c*hf,yc+s*hf);ctx.stroke()}}
}
function drawName(t){
  const l=L;if(t<16||t>=35.4)return;
  const e4=E(t,24,25.4)-E(t,33.2,34.8),y=lerp(t<29?l.yName3:l.y5,l.hdrY,e4),fs=lerp(l.fsN,l.fsN*.36,e4),w=l.nameW*fs/l.fsN;
  const rv=E(t,17,19.1);if(rv<=0)return;
  ctx.save();if(rv<1){ctx.beginPath();ctx.rect(cx+w/2+8-rv*(w+16),y-fs*1.3,rv*(w+16),fs*2.4);ctx.clip()}
  al(lerp(1,.62,e4));txt(NAME,cx,y,AR(fs),ZER,'center',1);ctx.restore();
  if(rv<1&&rv>0){ctx.fillStyle=ZER;al(1);ctx.beginPath();ctx.arc(cx+w/2+8-rv*(w+16),y-fs*.12,2.6*U,0,7);ctx.fill()}
}
function drawS3(t){
  const l=L,a=seg(t,16.4,17.4)*(1-seg(t,24,24.9));if(a<=0)return;
  ctx.strokeStyle=ZER;ctx.lineWidth=1;al(a*.4);const p=archPts(14*U);ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);for(const q of p)ctx.lineTo(q[0],q[1]);ctx.stroke();
  al(a*.3);ctx.beginPath();ctx.moveTo(cx-l.aw*.82,l.baseY3);ctx.lineTo(cx+l.aw*.82,l.baseY3);ctx.stroke();
  const gp=seg(t,19.4,23.6);if(gp>0&&gp<1){const sp=rs(archPts(0)),i0=Math.floor(eio(gp)*(NP-9));ctx.strokeStyle='#ffe2b8';ctx.lineWidth=3.2*U;ctx.lineCap='round';al(Math.sin(Math.PI*gp)*.95);ctx.beginPath();ctx.moveTo(sp[i0*2],sp[i0*2+1]);for(let i=i0+1;i<i0+8;i++)ctx.lineTo(sp[i*2],sp[i*2+1]);ctx.stroke()}
  if(t>18&&t<24){const pp=((t-18)%2.4)/2.4;ctx.strokeStyle=LAL;ctx.lineWidth=1.3;al((1-pp)*.6*a);ctx.beginPath();ctx.arc(cx,l.baseY3,(6+30*eo(pp))*U,0,7);ctx.stroke()}
  const fs=l.fsN*.4,w=tw(AR(fs),NAME0),rv=E(t,16.2,17.3),y=l.yName3-l.fsN*.98;
  if(rv>0){ctx.save();ctx.beginPath();ctx.rect(cx+w/2+6-rv*(w+12),y-fs*1.3,rv*(w+12),fs*2.4);ctx.clip();al(.85*(1-seg(t,24,24.8)));txt(NAME0,cx,y,AR(fs),ZER,'center',1);ctx.restore()}
}
function odo(val,xc,yb,size,minD,col,a,blur){
  const dw=size*.6,iv=Math.floor(val+1e-6),f=val-iv,cols=[];let width=0;
  for(let i=0;i<5;i++){const p10=Math.pow(10,i),d=Math.floor(iv/p10)%10,roll=i===0?f:(iv%p10===p10-1?f:0),pres=i<minD?1:clamp(val-(p10-1));if(pres<=0)break;cols.push([d,roll,pres,iv<p10&&i>0]);width+=dw*pres}
  ctx.save();ctx.beginPath();ctx.rect(xc-width/2-6,yb-size*.8,width+12,size*1.0);ctx.clip();ctx.font=FR(size);ctx.fillStyle=col;ctx.textAlign='center';ctx.direction='ltr';
  let xr=xc+width/2;
  for(let i=0;i<cols.length;i++){const c=cols[i],x=xr-dw*c[2]/2;xr-=dw*c[2];al(a*(1-(blur||0)*(i===0?.8:i===1?.5:0)));const y0=yb-c[1]*size;
    if(!c[3])ctx.fillText(c[0],x,y0);if(c[1]>0)ctx.fillText((c[0]+1)%10,x,y0+size)}
  ctx.restore();
}
const SUM3=[8,3,4],TGT={4:[0,0],7:[1,0],8:[2,0],3:[0,1],5:[1,1],6:[2,1]},STP=[28.0,28.8,29.6];
/* sahne 4: on rakam, sonra elde ile toplama (478 + 356 = 834); ip toplam çizgisidir */
function drawS4(t){
  const l=L;if(t<25||t>33.8)return;
  const A=1-seg(t,33,33.7),sw=l.bw4/10,x0=cx-l.bw4/2,rowY=l.y4-10*U,ds=l.ds,dr=l.dsr,cw=ds*.74,fly=E(t,26.7,27.8);
  const colX=c=>cx+(c-1)*cw+cw*.3,rowB=[l.y4-ds*1.3,l.y4-ds*.22];
  const act=c=>(t<27.9||t>30.2)?1:.5+.5*win(t,STP[2-c]-.15,STP[2-c]+.8,.2,.3);
  const dig=(d,x,y,size,a,ci,colE)=>{const cv=E(t,30.5+ci*.07,31.3+ci*.07);
    if(cv<1){al(a*(1-cv));txt(EAST[d],x,y-cv*8*U,AR(size*1.18),colE||ZER,'center')}
    if(cv>0){al(a*cv);txt(''+d,x,y+(1-cv)*8*U,FR(size),colE||INK,'center')}};
  for(let i=0;i<10;i++){const ain=O(t,25.3+i*.11,25.8+i*.11);if(ain<=0)continue;const x=x0+(i+.5)*sw,tg=TGT[i],y=rowY+(1-ain)*12*U;
    if(tg)dig(i,lerp(x,colX(tg[0]),fly),lerp(y,rowB[tg[1]],fly),lerp(dr,ds,fly),A*ain*act(tg[0]),tg[0]+tg[1]*3);
    else{const o=E(t,26.5,27.2);if(o<1){al(A*ain*(1-o)*.9);txt(EAST[i],x,y+o*10*U,AR(dr*1.18),ZER,'center')}}}
  const pa=seg(t,27.5,28)*A;if(pa>0){al(pa*.75);txt('+',colX(0)-cw*1.05,rowB[1]-ds*.04,FR(ds*.8),MUTE,'center')}
  for(let k=0;k<2;k++){const ca=O(t,STP[k]+.35,STP[k]+.7)*A;if(ca>0)dig(1,colX(1-k),rowB[0]-ds*.98+(1-ca)*10*U,ds*.42,ca,1-k,LAL)}
  ctx.save();ctx.beginPath();ctx.rect(0,l.y4+1,W,H);ctx.clip();
  for(let k=0;k<3;k++){const c=2-k,e=O(t,STP[k]+.2,STP[k]+.8);if(e>0)dig(SUM3[c],colX(c),l.y4+ds*1.04-(1-e)*ds*1.15,ds,A*(.35+.65*e),6+c)}
  ctx.restore();
}
function morph(pairs,p,x,y,font,cA,cB,center,a){
  const src=pairs.map(q=>q[0]||'').join(''),dst=pairs.map(q=>q[1]||'').join(''),ws=tw(font,src),wt=tw(font,dst);
  let is=0,it=0;const org=center?x-lerp(ws,wt,p)/2:x;ctx.font=font;ctx.textAlign='left';ctx.direction='ltr';
  for(const q of pairs){const xs=tw(font,src.slice(0,is)),xt=tw(font,dst.slice(0,it)),xx=org+lerp(xs,xt,p);
    if(q[0]===q[1]){ctx.fillStyle=mix(cA,cB,p);al(a);ctx.fillText(q[0],xx,y)}
    else{if(q[0]&&p<.7){ctx.fillStyle=mix(cA,cB,p);al(a*(1-seg(p,0,.6)));ctx.fillText(q[0],xx,y-p*10*U)}
      if(q[1]&&p>.3){ctx.fillStyle=mix(cA,cB,p);al(a*seg(p,.35,.95));ctx.fillText(q[1],xx,y+(1-p)*10*U)}}
    if(q[0])is+=q[0].length;if(q[1])it+=q[1].length}
  return lerp(ws,wt,p);
}
const W_TR=[['A','a'],['l','l'],['g','g'],['o','o'],['r','r'],['i','i'],['t','t'],['m','m'],['i','a']];
const W_EN=[['A','a'],['l','l'],['g','g'],['o','o'],['r','r'],['i','i'],['t','t'],[null,'h'],['m','m'],['i',null]];
const W_JB=[['a','a'],['l','l'],['-',null],['j','g'],['a','e'],['b','b'],['r','r'],[null,'a']];
const LSEG=['Algo','ri','t','mi'];
function drawS5(t){
  const l=L;if(t<35.4||t>=49.9)return;
  const f=FI(l.fl),wL=tw(f,'Algoritmi'),y=l.yB5,ya=l.y5,yl=l.yL5;
  if(t<38.5){
    for(let j=0;j<4;j++){const e=E(t,35.4+j*.62,36.5+j*.62),sg=SEGS[j],ax0=cx-l.nameW/2+sg[0]*l.nameW,ax1=cx-l.nameW/2+sg[1]*l.nameW,lw=tw(f,LSEG[j]),lx=cx-wL/2+tw(f,LSEG.slice(0,j).join(''));
      const acx=(ax0+ax1)/2,lcx=lx+lw/2,dx=(lcx-acx)*e,ea=seg(e,0,.62),eb=seg(e,.38,1);
      /* ad parçası çizgiye iner, çizginin altından Latin harfle çıkar */
      if(ea<1){ctx.save();ctx.beginPath();ctx.rect(0,0,W,yl-1);ctx.clip();ctx.translate(dx,ea*l.fsN*1.05);ctx.beginPath();ctx.rect(ax0-(j===3?60:0),ya-l.fsN*1.4,ax1-ax0+(j===0?60:0)+(j===3?60:0),l.fsN*2.6);ctx.clip();al(1-ea*.3);txt(NAME,cx,ya,AR(l.fsN),ZER,'center',1);ctx.restore()}
      if(eb>0){ctx.save();ctx.beginPath();ctx.rect(0,yl+1,W,H);ctx.clip();al(.4+.6*eb);txt(LSEG[j],acx+dx-lw/2,y-(1-eb)*l.fl*1.05,f,INK,'left');ctx.restore()}
    }
  }else{
    const p=E(t,38.9,40.4),e6=E(t,42,43.3),fs=lerp(l.fl,l.fl6,e6),ff=FI(fs),pairs=lang==='tr'?W_TR:W_EN;
    const w1=tw(ff,TX[lang].word),xc=lerp(cx,l.xa+18*U+w1/2,e6),yy=lerp(y,l.yMid-l.row+l.fl6*.28,e6);
    morph(pairs,p,xc,yy,ff,cI,cL,true,1-seg(t,49,49.8));
  }
}
function drawS6(t){
  const l=L,a=1-seg(t,49,49.8);if(t<42.5||a<=0)return;
  /* ad etiketi ve bağ */
  const ta=seg(t,42.7,43.5)*a,fsT=(P?38:54)*U;ctx.strokeStyle=ZER;ctx.lineWidth=1;
  if(P){al(ta*.85);txt(NAME,l.xv-6*U,l.yMid-l.row-58*U,AR(fsT),ZER,'left',1);al(ta*.5);ctx.beginPath();ctx.moveTo(l.xv,l.yMid-l.row-40*U);ctx.lineTo(l.xv,l.yMid-l.row);ctx.stroke()}
  else{al(ta*.85);txt(NAME,l.xv-30*U,l.yMid+fsT*.2,AR(fsT),ZER,'right',1);al(ta*.5);ctx.beginPath();ctx.moveTo(l.xv-22*U,l.yMid);ctx.lineTo(l.xv,l.yMid);ctx.stroke()}
  /* ikinci satır */
  const f=FI(l.fl6),x=l.xa+18*U,y=l.yMid+l.row+l.fl6*.28,p=E(t,45.3,46.7),la=seg(t,44,44.6)*a;
  let w=tw(f,'al-jabr');if(la>0)w=morph(W_JB,p,x,y,f,cI,cL,false,la);
  const fa=l.fl6*.82,wa=tw(AR(fa),JABR),rv=E(t,43.2,44.1),ax=x+w+22*U;
  if(rv>0){ctx.save();ctx.beginPath();ctx.rect(ax+wa+6-rv*(wa+12),y-fa*1.3,rv*(wa+12),fa*2.4);ctx.clip();al(.9*a);txt(JABR,ax,y,AR(fa),ZER,'left',1);ctx.restore()}
}
const STOPS=[[1202,50.6],[1843,56.7],[1936,62.5]];
function yearAt(t){return t<49.2?830:t<55.3?lerp(830,1202,E(t,49.2,50.6)):t<61.3?lerp(1202,1843,E(t,55.4,56.7)):t<66.9?lerp(1843,1936,E(t,61.4,62.5)):1936+Math.pow(t-66.9,2)*150}
function drawS7(t){
  const l=L,A=seg(t,49.7,50.5)*(1-seg(t,67,67.7));if(A<=0)return;
  const yr=yearAt(t),sp=Math.abs(yearAt(t+.02)-yr)/.02,blur=clamp(sp/260),span=W/2/l.ppy+10;
  ctx.strokeStyle=ZER;ctx.lineWidth=1;ctx.beginPath();
  for(let Y=Math.ceil((yr-span)/10)*10;Y<=yr+span;Y+=10){const x=cx+(Y-yr)*l.ppy;ctx.moveTo(x,l.y7);ctx.lineTo(x,l.y7+(Y%100===0?15:7)*U)}
  al(A*.55);ctx.stroke();
  for(const[Y,ta]of STOPS){const x=cx+(Y-yr)*l.ppy;if(x<-20||x>W+20||t<ta-.15)continue;ctx.fillStyle=LAL;al(A*seg(t,ta-.15,ta+.1));ctx.beginPath();ctx.arc(x,l.y7,5.5*U,0,7);ctx.fill();
    const pp=seg(t,ta,ta+1.5);if(pp<1&&pp>0){ctx.strokeStyle=LAL;ctx.lineWidth=1.4;al(A*(1-pp)*.8);ctx.beginPath();ctx.arc(x,l.y7,(7+40*eo(pp))*U,0,7);ctx.stroke()}}
  odo(yr,cx,l.y7-(P?30:38)*U,l.cs,3,INK,A,blur);
  const top=l.y7+(P?46:56)*U;
  /* 1202: rakamlar yayılır */
  let a=win(t,50.7,55.3,.5,.4);
  if(a>0){const gap=(P?32:66)*U,fs=(P?27:46)*U,gr=1+.07*seg(t,50.7,55.3);
    for(let r=0;r<3;r++){const ra=r===0?1:O(t,51.5+r*.5,52.3+r*.5);if(ra<=0)continue;
      for(let i=0;i<10;i++){const e=O(t,50.7+i*.05+(r?.9+r*.4:0),51.6+i*.05+(r?.9+r*.4:0)),d=r===0?i:(i*(r===1?3:7)+r*3)%10;
        al(a*e*(r===0?.95:.42));txt(''+d,cx+(i-4.5)*gap*e*gr,top+fs+r*(P?38:58)*U*gr,FR(fs),r===0?INK:ZER,'center')}}}
  /* 1843: adım adım */
  a=win(t,56.8,61.3,.5,.4);
  if(a>0){const seq=[0,1,2,3,4,1,2,3,4],st=.44,t0=57.3,si=clamp(Math.floor((t-t0)/st),-1,8),hw=(P?145:270)*U,rh=(P?26:36)*U,xl=cx-hw,xr=cx+hw,len=[.9,.62,1,.74,.84];
    const seen=new Set(seq.slice(0,Math.max(0,si)));
    for(let r=0;r<5;r++){const y=top+10*U+r*rh,act=si>=0&&seq[si]===r,done=seen.has(r);
      al(a*(act?1:done?.8:.45));txt(''+(r+1),xl,y+(P?4:5)*U,PM((P?12:16)*U),act?LAL:ZER,'left');
      ctx.strokeStyle=act?LAL:INK;ctx.lineWidth=act?2.4*U:done?1.6*U:1;al(a*(act?1:done?.7:.22));ctx.beginPath();ctx.moveTo(xl+24*U,y);ctx.lineTo(xl+24*U+(hw*2-24*U)*len[r],y);ctx.stroke()}
    if(si>=0){const cur=seq[si],prev=si>0?seq[si-1]:cur,e=O(t,t0+si*st,t0+si*st+.26),y=top+10*U+lerp(prev,cur,e)*rh;ctx.fillStyle=LAL;al(a);ctx.fillRect(xl-14*U,y-3.5*U,7*U,7*U)}
    const la=seg(t,t0+4.6*st,t0+5.2*st);if(la>0){const y1=top+10*U+rh,y4=top+10*U+4*rh,x=xr+12*U;ctx.strokeStyle=ZER;ctx.lineWidth=1.2;al(a*la*.9);ctx.beginPath();ctx.moveTo(x,y4);ctx.bezierCurveTo(x+34*U,y4,x+34*U,y1,x,y1);ctx.stroke();ctx.beginPath();ctx.moveTo(x+7*U,y1-5*U);ctx.lineTo(x,y1);ctx.lineTo(x+7*U,y1+5*U);ctx.stroke()}}
  /* 1936: şerit */
  a=win(t,62.6,66.9,.5,.4);
  if(a>0){const cs=(P?38:66)*U,t0=63.1,st=.44,ops=['1',0,'1',0,'0',0,'1',0],y=top+(P?26:22)*U;let pos=0;const wr={};
    for(let i=0;i<ops.length;i++){const ti=t0+i*st;if(t<ti)break;if(ops[i]===0)pos+=E(t,ti,ti+st*.8);else wr[Math.round(pos)]=[ops[i],ti]}
    ctx.strokeStyle=ZER;ctx.lineWidth=1;const nv=P?5:6;
    for(let c=Math.floor(pos)-nv;c<=Math.ceil(pos)+nv;c++){const x=cx+(c-pos)*cs,ed=clamp(1-Math.abs(c-pos)/(nv+.3));al(a*.5*ed);ctx.strokeRect(x-cs/2,y,cs,cs);
      const w=wr[c];if(w){al(a*ed*seg(t,w[1],w[1]+.2));txt(w[0],x,y+cs*.68,PM(cs*.5),INK,'center')}}
    ctx.strokeStyle=LAL;ctx.lineWidth=2*U;al(a);ctx.strokeRect(cx-cs/2-3*U,y-3*U,cs+6*U,cs+6*U);ctx.fillStyle=LAL;ctx.beginPath();ctx.moveTo(cx-6*U,y-14*U);ctx.lineTo(cx+6*U,y-14*U);ctx.lineTo(cx,y-6*U);ctx.fill()}
}
function drawS8(t){
  const l=L;if(t<68.6||!WB)return;
  const n=BL.length,dt=2/n,j=BL.indexOf(WB),a=O(t,68.6+j*dt,68.6+j*dt+.25);if(a<=0)return;
  const e=E(t,70.9,72.0),fs=lerp(l.wfs,l.fl,e),f=FI(fs),w=tw(f,TX[lang].word);
  const x=lerp(WB.x+WB.w/2,cx,e),y=lerp(WB.y+l.wfs*.3,l.yLine8+l.fl*.92,e);
  al(a);txt(TX[lang].word,x-w/2,y,f,LAL,'left');
  const rv=E(t,72.5,74.1);if(rv>0){const fsn=l.fsN,wn=l.nameW,yn=l.yLine8-fsn*.46;ctx.save();ctx.beginPath();ctx.rect(cx+wn/2+8-rv*(wn+16),yn-fsn*1.3,rv*(wn+16),fsn*2.4);ctx.clip();al(1);txt(NAME,cx,yn,AR(fsn),ZER,'center',1);ctx.restore();
    if(rv<1){ctx.fillStyle=ZER;al(1);ctx.beginPath();ctx.arc(cx+wn/2+8-rv*(wn+16),yn-fsn*.12,2.6*U,0,7);ctx.fill()}}
}
function drawAll(t,ga){
  GA=ga;setView(t);drawMap(t);
  if(t<7.8)drawChat(t,false);
  if(t>=15&&t<25)drawS3(t);
  drawName(t);drawS4(t);drawS5(t);drawS6(t);drawS7(t);
  if(t>=67.4){drawChat(t,true);drawS8(t)}
  drawThread(t);
}
const RB=[0,7,15,24,28.8,33,38.7,42,49,55.5,61.6,67,71.6],RK=[4.4,13,22,28.2,32.7,38.45,41,48,54,60.6,66.3,70.75,76];
function render(t){
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.globalAlpha=1;ctx.fillStyle=BG;ctx.fillRect(0,0,W,H);
  if(RM&&t>0){let i=RB.length-1;while(i>0&&t<RB[i])i--;const p=i>0?seg(t,RB[i],RB[i]+.7):1;if(p<1)drawAll(RK[i-1],1-p);drawAll(RK[i],p)}
  else drawAll(t,1);
  caps(t);
}

/* ===================== altyazı ve arayüz ===================== */
let cueEls=[];
function setS(el,k,v){if(el['_'+k]!==v){el['_'+k]=v;el.style[k]=v}}
function buildText(){
  const T=TX[lang],cp=$('caps');cueEls.forEach(c=>c.el.remove());cueEls=[];
  T.cues.forEach((parts,i)=>{const p=document.createElement('p');p.className='cue';const sp=[];
    parts.forEach((q,j)=>{const s=document.createElement('span');if(q[1])s.className=q[1];s.innerHTML=q[0];p.appendChild(s);sp.push(s)});
    if(CUE[i][3]){const r=document.createElement('span');r.className='ref';r.textContent=CUE[i][3];p.appendChild(r);sp.push(r)}
    cp.insertBefore(p,$('end'));cueEls.push({el:p,sp})});
  document.documentElement.lang=lang;document.title=T.title;$('title').innerHTML=T.titleH;$('endT').textContent=T.title;
  $('bStart').textContent=T.start+'  ▸';$('note').textContent=T.note;$('bSrc').textContent=T.src;$('bSrc2').textContent=T.src;$('bAgain').textContent=T.again;
  $('bLang').textContent=T.lang;$('bLang').setAttribute('aria-label',T.langL);$('bRe').setAttribute('aria-label',T.again);$('bClose').setAttribute('aria-label',T.close);$('prog').setAttribute('aria-label',T.seek);
  $('dlgT').textContent=T.src;
  $('dlgIn').innerHTML='<ol>'+SRC.map((s,i)=>`<li><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>${s[2]?`<br><a href="${s[2][1]}" target="_blank" rel="noopener">${s[2][0]}</a>`:''}<small>${T.srcUse[i]}</small></li>`).join('')+'</ol><h3>'+T.notesT+'</h3><ul>'+T.notes.map(n=>'<li>'+n+'</li>').join('')+'</ul>';
  $('transcript').innerHTML='<h2>'+T.title+'</h2>'+T.cues.map(c=>'<p>'+c.map(q=>q[0]).join(' ')+'</p>').join('');
  uiState();
}
function caps(t){
  for(let i=0;i<cueEls.length;i++){const c=cueEls[i],q=CUE[i],o=win(t,q[0],q[1],.5,.4);setS(c.el,'opacity',o.toFixed(3));
    if(o>0){if(!RM)setS(c.el,'transform',`translateY(${((1-O(t,q[0],q[0]+.7))*8).toFixed(1)}px)`);
      for(let j=0;j<c.sp.length;j++){const ti=q[2][Math.min(j,q[2].length-1)]+(j>=q[2].length?.3:0);setS(c.sp[j],'opacity',O(t,ti,ti+.6).toFixed(3))}}}
  const e=seg(t,END_T,END_T+.8),en=$('end');setS(en,'opacity',e.toFixed(3));setS(en,'visibility',e>0?'visible':'hidden');en.classList.toggle('on',e>.5);
  setS($('fill'),'transform',`scaleX(${(t/DUR).toFixed(4)})`);
  const s=Math.floor(t),ts=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');if($('time')._t!==ts){$('time')._t=ts;$('time').textContent=ts;$('prog').setAttribute('aria-valuenow',s)}
}
let T=0,playing=false,started=false,muted=qs.has('mute'),dirty=true,last=0,idleT=0;
function uiState(){
  const X=TX[lang];$('iPlay').innerHTML=playing?'<path d="M6 4v12M14 4v12"/>':'<path d="M6 4l10 6-10 6z"/>';$('bPlay').setAttribute('aria-label',playing?X.pause:X.play);
  $('iSnd').innerHTML='<path d="M3 8v4h3l4 3.5v-11L6 8z"/>'+(muted?'<path d="M13.5 8l4 4M17.5 8l-4 4"/>':'<path d="M13.5 7.5a3.5 3.5 0 0 1 0 5M15.5 5a7 7 0 0 1 0 10"/>');$('bSnd').setAttribute('aria-label',muted?X.unmute:X.mute);
  $('poster').classList.toggle('off',started);
}
function wake(){document.body.classList.remove('idle');clearTimeout(idleT);if(playing)idleT=setTimeout(()=>document.body.classList.add('idle'),2600)}
function play(){if(T>=DUR-.01)seek(0);started=true;playing=true;last=performance.now();audioPlay();uiState();wake()}
function pause(){playing=false;audioPause();uiState();wake()}
function seek(t){T=clamp(t,0,DUR);dirty=true;audioSeek()}
function frame(now){
  if(playing){const dt=Math.min(.1,(now-last)/1000);last=now;T+=dt;if(T>=DUR){T=DUR;playing=false;audioEnd();uiState();wake()}audioTick();dirty=true}
  if(dirty){dirty=false;render(T)}
  requestAnimationFrame(frame);
}

/* ===================== ses ===================== */
const NOTE={D2:73.42,A2:110,D3:146.83,A3:220,C4:261.63,D4:293.66,Eb:322.1,F4:349.23,G4:392,A4:440,C5:523.25,D5:587.33};
/* [zaman, tür, nota, şiddet, süre]  p: tel, n: nefes, k: tık, w: geçiş */
const SCORE=[
 [.6,'p','D4',.5],[1.6,'p','A3',.4],[2.6,'p','A4',.45],[4.8,'p','Eb',.4],[5.7,'p','D4',.45],[5.2,'w',0,.5,2.2],
 [7.4,'p','D4',.5],[8.3,'p','F4',.4],[9.1,'p','G4',.4],[10.6,'p','A4',.6],[10.6,'p','D3',.6],[10.6,'n','D4',.5,3.4],
 [15.2,'w',0,.4,1.8],[15.6,'n','A3',.5,3],[17,'p','A4',.45],[17.6,'p','G4',.4],[18.2,'p','F4',.4],[18.7,'p','Eb',.4],[19.2,'p','D4',.55],[20.2,'p','D3',.5],
 [24.5,'p','D3',.5],...Array.from({length:10},(_,i)=>[25.3+i*.11,'k',1400+i*60,.5]),[28.8,'p','C4',.5],[28.8,'n','A3',.45,2.6],[29.6,'p','A3',.45],
 [28,'k',900,.7],[28.8,'k',900,.7],[29.6,'k',900,.7],[28,'p','F4',.35],[30.5,'p','G4',.4],[31.3,'p','D4',.45],
 [33.4,'p','D4',.45],[35.5,'p','D4',.5],[36.12,'p','F4',.5],[36.74,'p','G4',.5],[37.36,'p','A4',.55],[38.9,'p','D5',.6],[38.9,'p','D3',.5],[38.9,'n','A3',.5,3],
 [42.3,'p','C4',.45],[43.2,'p','Eb',.45],[44.1,'p','G4',.4],[45.4,'p','A4',.5],[46.6,'p','D4',.5],
 [49.2,'w',0,.7,1.5],[50.6,'p','D4',.6],[50.6,'p','A4',.5],[50.6,'n','D3',.5,3.6],[51.6,'p','F4',.3],[52.4,'p','G4',.3],
 [55.4,'w',0,.7,1.4],[56.7,'p','F4',.6],[56.7,'p','C5',.5],[56.7,'n','C4',.45,3.6],...Array.from({length:9},(_,i)=>[57.3+i*.44,'k',i===5?1300:700,.6]),
 [61.4,'w',0,.7,1.2],[62.5,'p','G4',.6],[62.5,'p','D5',.5],[62.5,'n','D4',.45,3.6],...Array.from({length:8},(_,i)=>[63.1+i*.44,'k',i%2?520:1100,.55]),
 [67,'w',0,.6,1.8],[68.6,'p','D4',.45],[69.4,'p','A3',.4],[70.2,'p','Eb',.4],[71,'p','D4',.5],[72.5,'p','D4',.5],[72.95,'p','F4',.5],[73.4,'p','A4',.55],[74.1,'p','D5',.6],[74.1,'p','D3',.55],[74.1,'n','A3',.55,4],[75.4,'n','D4',.4,3.5]
].sort((a,b)=>a[0]-b[0]);
function buildAudio(ac){
  const out=ac.createGain(),comp=ac.createDynamicsCompressor();out.connect(comp);comp.connect(ac.destination);
  const dl=ac.createDelay(1),fb=ac.createGain(),lp=ac.createBiquadFilter(),send=ac.createGain();dl.delayTime.value=.36;fb.gain.value=.3;lp.type='lowpass';lp.frequency.value=1700;send.gain.value=.3;send.connect(dl);dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(out);
  const sr=ac.sampleRate,bufs={},r=rng(5);
  function ks(f){if(bufs[f])return bufs[f];const n=Math.floor(sr*2.6),N=Math.round(sr/f),b=ac.createBuffer(1,n,sr),d=b.getChannelData(0),ring=new Float32Array(N);let p=0;
    for(let i=0;i<N;i++){const v=r()*2-1;p=p*.55+v*.45;ring[i]=p}
    for(let i=0;i<n;i++){const j=i%N,v=ring[j];d[i]=v*Math.min(1,i/90)*Math.min(1,(n-i)/4000);ring[j]=(v+ring[(j+1)%N])*.5*.9972}
    return bufs[f]=b}
  const nb=ac.createBuffer(1,sr*2,sr),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=r()*2-1;
  /* dem */
  const dg=ac.createGain();dg.gain.value=0;dg.connect(out);
  [[NOTE.D2,'sine',.05],[NOTE.A2,'sine',.032],[NOTE.D3,'triangle',.016]].forEach(([f,ty,g])=>{const o=ac.createOscillator(),gg=ac.createGain();o.type=ty;o.frequency.value=f;gg.gain.value=g;o.connect(gg);gg.connect(dg);o.start()});
  function ev(e,when){
    const[,ty,nt,vol,dur]=e,f=NOTE[nt]||nt,g=ac.createGain();
    if(ty==='p'){const s=ac.createBufferSource();s.buffer=ks(f);g.gain.value=vol*.72;s.connect(g);g.connect(out);g.connect(send);s.start(when)}
    else if(ty==='n'){const o=ac.createOscillator(),o2=ac.createOscillator(),g2=ac.createGain(),lfo=ac.createOscillator(),lg=ac.createGain(),D=dur||3;o.frequency.value=f;o2.frequency.value=f*2;g2.gain.value=.16;lfo.frequency.value=4.6;lg.gain.value=f*.004;lfo.connect(lg);lg.connect(o.frequency);
      g.gain.setValueAtTime(0,when);g.gain.linearRampToValueAtTime(vol*.11,when+.6);g.gain.setValueAtTime(vol*.11,when+D*.55);g.gain.linearRampToValueAtTime(0,when+D);
      o.connect(g);o2.connect(g2);g2.connect(g);g.connect(out);g.connect(send);[o,o2,lfo].forEach(x=>{x.start(when);x.stop(when+D+.05)})}
    else if(ty==='k'){const o=ac.createOscillator();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(vol*.08,when);g.gain.exponentialRampToValueAtTime(.0004,when+.07);o.connect(g);g.connect(out);g.connect(send);o.start(when);o.stop(when+.09)}
    else if(ty==='w'){const s=ac.createBufferSource(),bp=ac.createBiquadFilter(),D=dur||1.5;s.buffer=nb;bp.type='bandpass';bp.Q.value=1.1;bp.frequency.setValueAtTime(260,when);bp.frequency.exponentialRampToValueAtTime(1900,when+D*.55);bp.frequency.exponentialRampToValueAtTime(420,when+D);
      g.gain.setValueAtTime(0,when);g.gain.linearRampToValueAtTime(vol*.05,when+D*.5);g.gain.linearRampToValueAtTime(0,when+D);s.connect(bp);bp.connect(g);g.connect(out);s.start(when);s.stop(when+D+.05)}
  }
  return{out,dg,ev};
}
let ac=null,AU=null,evI=0;
function audioInit(){if(ac)return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;try{ac=new AC();AU=buildAudio(ac);AU.out.gain.value=muted?0:.9}catch(e){ac=null}}
function audioSeek(){evI=SCORE.findIndex(e=>e[0]>=T-.01);if(evI<0)evI=SCORE.length}
function audioPlay(){if(muted&&!ac)return;audioInit();if(!ac)return;ac.resume();audioSeek();AU.dg.gain.cancelScheduledValues(ac.currentTime);AU.dg.gain.setTargetAtTime(1,ac.currentTime,.8)}
function audioPause(){if(ac)ac.suspend()}
function audioEnd(){if(!ac)return;AU.dg.gain.setTargetAtTime(0,ac.currentTime,1.2);const a=ac;setTimeout(()=>{if(!playing)a.suspend()},5000)}
function audioTick(){if(!ac)return;while(evI<SCORE.length&&SCORE[evI][0]<T+.2){const e=SCORE[evI++];AU.ev(e,ac.currentTime+Math.max(0,e[0]-T))}}
function setMute(m){muted=m;if(ac)AU.out.gain.setTargetAtTime(m?0:.9,ac.currentTime,.05);else if(!m&&playing)audioPlay();uiState()}

/* ===================== olaylar ===================== */
$('bStart').onclick=play;$('bPlay').onclick=()=>playing?pause():play();
$('bRe').onclick=$('bAgain').onclick=()=>{seek(0);play()};
$('bSnd').onclick=()=>setMute(!muted);
$('bLang').onclick=()=>{lang=lang==='tr'?'en':'tr';history.replaceState(null,'',(lang==='tr'?'/tr':'')+'/film/algorithm/');$('home').href=(lang==='tr'?'/tr':'')+'/curiosity/';buildText();layout();dirty=true};
const dlg=$('dlg');$('bSrc').onclick=$('bSrc2').onclick=()=>{if(playing)pause();dlg.showModal()};$('bClose').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
cv.onclick=()=>{if(!started)return;playing?pause():play()};
const pg=$('prog');function pgSeek(e){const r=pg.getBoundingClientRect();started=true;uiState();seek((e.clientX-r.left)/r.width*DUR)}
pg.onpointerdown=e=>{pg.setPointerCapture(e.pointerId);pgSeek(e);pg.onpointermove=pgSeek};pg.onpointerup=pg.onpointercancel=()=>{pg.onpointermove=null};
addEventListener('keydown',e=>{if(dlg.open||e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key.toLowerCase(),inBtn=e.target.tagName==='BUTTON';
  if(k===' '&&!inBtn){e.preventDefault();playing?pause():play()}else if(k==='arrowright'){started=true;uiState();seek(T+5)}else if(k==='arrowleft'){started=true;uiState();seek(T-5)}else if(k==='m')setMute(!muted);else if(k==='l')$('bLang').click();else if(k==='r'){seek(0);play()}});
addEventListener('pointermove',wake,{passive:true});addEventListener('pointerdown',wake,{passive:true});
addEventListener('resize',()=>{layout();dirty=true});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()});

/* ===================== başlangıç ===================== */
(async function(){
  buildText();
  try{await Promise.all(['400 20px Fr','italic 400 20px Fr','400 20px Pm'].map(f=>document.fonts.load(f,'Aığş0')).concat([document.fonts.load('400 20px Ar',NAME)]));await document.fonts.ready}catch(e){}
  measureAr();buildMap();layout();
  if(qs.has('t')){started=true;T=clamp(parseFloat(qs.get('t'))||0,0,DUR);uiState()}
  if(qs.has('play')){muted=true;play()}
  window.__film={TX,seek:t=>{started=true;uiState();seek(t);render(T)},get t(){return T},DUR,SCORE,buildAudio,CUE,render:()=>render(T)};
  document.documentElement.dataset.ready='1';dirty=true;requestAnimationFrame(frame);
})();
