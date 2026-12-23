/* Nova va Mirrix: ovozli savol-javob. Javoblar shu sahifadagi portfel ma'lumotidan hisoblanadi.
   Ovozda faqat foiz va birja narxi aytiladi; portfel summasi va dona soni faqat ekranda ko'rinadi.
   Gemini (ixtiyoriy): kalit faqat shu brauzerda turadi. Unga faqat nom, foiz, ulush va birja narxi boradi. */
(function(root){
'use strict';
/* ---------- sonni o'zbekcha so'zga ---------- */
const BIR=['','bir','ikki','uch',"to'rt",'besh','olti','yetti','sakkiz',"to'qqiz"],ON=['',"o'n",'yigirma',"o'ttiz",'qirq','ellik','oltmish','yetmish','sakson',"to'qson"];
function butun(n){n=Math.round(Math.abs(n));if(!n)return'nol';const Q=[[1e9,'milliard'],[1e6,'million'],[1e3,'ming']],o=[];
  const uch=k=>[k>=100?(k>=200?BIR[k/100|0]+' ':'bir ')+'yuz':'',ON[(k%100)/10|0],BIR[k%10]].filter(Boolean).join(' ');
  for(const[a,s]of Q)if(n>=a){o.push(uch(Math.floor(n/a))+' '+s);n%=a}if(n)o.push(uch(n));return o.join(' ')}
function kasr(v){v=Math.abs(v);if(v>=100)return butun(v);let k=v<1||Math.round(v*10)%10===0&&v<10&&Math.round(v*100)%100?2:1,m=k===2?100:10,r=Math.round(v*m);if(k===2&&r%10===0){r/=10;m=10}
  const b=Math.floor(r/m),q=r%m;return q?`${butun(b)} butun ${m===10?"o'ndan":'yuzdan'} ${butun(q)}`:butun(b)}
const foiz=v=>kasr(v)+' foiz';
const narxSoz=(pr,$v)=>{if($v){const b=Math.floor(pr+.005),c=Math.round((pr-b)*100);return butun(b)+' dollar'+(pr<1000&&c>0?' '+butun(c)+' sent':'')}return(pr<100?kasr2(pr):butun(pr))+" so'm"};
function kasr2(v){const r=Math.round(v*100),b=Math.floor(r/100),q=r%100;return q?`${butun(b)} butun ${q%10?'yuzdan '+butun(q):"o'ndan "+butun(q/10)}`:butun(b)}
const OY=['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentabr','oktabr','noyabr','dekabr'];
const sana=s=>{const[y,m,d]=s.split('-').map(Number);return{soz:`${butun(d)}inchi ${OY[m-1]}`,yoz:`${d}-${OY[m-1]} ${y}`}};
const tartib=s=>s.replace(/(\S+)inchi/,(q,w)=>w+(/[aeiou]$/.test(w)?'nchi':'inchi'));
/* ---------- matnni soddalashtirish va moslash ---------- */
const sodda=s=>String(s).toLowerCase().replace(/[‘’ʻʼ`´'"]/g,'').replace(/&/g,' ').replace(/[^\p{L}\p{N} ]/gu,' ').replace(/\s+/g,' ').trim();
function farq(a,b){if(Math.abs(a.length-b.length)>3)return 9;const p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let q=p[0];p[0]=i;for(let j=1;j<=b.length;j++){const t=p[j];p[j]=Math.min(p[j]+1,p[j-1]+1,q+(a[i-1]===b[j-1]?0:1));q=t}}return p[b.length]}
const NOM={HMKB:['hamkorbank','hamkor','hmkb'],UZTL:['ozbektelekom','telekom','uztelekom','uztl'],UZNF:['ozbekistonmilliyinvestitsiyafondi','milliyfond','milliyinvestitsiya','oznif','uznif','uznf','nif'],SQBN:['sanoatqurilishbank','ozsanoatqurilishbank','sanoatqurilish','sqb','sqbn'],UZMK:['ozmetkombinat','metkombinat','metallurgiya','uzmk'],URTS:['tovarxomashyobirjasi','xomashyobirjasi','xomashyo','ozrtxb','birja','urts'],UZINP:['ozbekinvest','uzbekinvest','uzinp'],IPTB:['ipotekabank','ipoteka','iptb'],NVDA:['nvidia','envidia','nvidiya','envidiya','nvda'],VOO:['vanguard','sandp','esendpi','vangard','voo','vuu'],SPCX:['spacex','speysiks','speyseks','spcx','ilonmask'],BTC:['bitkoin','bitcoin','bitkoyin','btc'],USDC:['usdc','yusdisi'],NBU:['oltin','tilla','gold','nbu']};
const AYT={HMKB:'Hamkorbank',UZTL:"O'zbektelekom",UZNF:'Milliy investitsiya fondi',SQBN:'Sanoat qurilish bank',UZMK:"O'zmetkombinat",URTS:'Xomashyo birjasi',UZINP:"O'zbekinvest",IPTB:'Ipoteka bank',NVDA:'Nvidia',VOO:'Vanguard fondi',SPCX:'Speys Iks',BTC:'Bitkoin',USDC:'Dollar qoldig\'i',NBU:'Oltin',HMKBP:'Hamkorbank imtiyozli',SQBNP:'Sanoat qurilish bank imtiyozli',IPTBP:'Ipoteka bank imtiyozli'};
const QOSH=/(?:lar)?(?:im|ing|i|imiz|si)?(?:ning|ni|ga|da|dan|cha|day|dagi|niki)?(?:mi|chi)?$/;
function mosmi(w,a){if(w===a)return 3;if(a.length>=4&&w.startsWith(a))return 2.8;const k=w.replace(QOSH,'');if(k===a)return 2.8;if(a.length>=6){const f=Math.min(farq(k,a),farq(w,a),w.length>a.length?farq(w.slice(0,a.length),a):9),ch=a.length>=9?2:1;if(f<=ch)return 2.5-f*.4}return 0}
function top(W,A){let b=0;for(let i=0;i<W.length;i++)for(let n=1;n<=4&&i+n<=W.length;n++){const w=W.slice(i,i+n).join('');if(w.length>34)break;for(const a of A){const m=mosmi(w,a);if(m)b=Math.max(b,m+a.length*.01)}}return b}

/* ---------- javob mantig'i ---------- */
function Miya(A){ // A:{G,D,USD,totSom,fmt,usd,num}
  const{G,D,USD,totSom,fmt,usd,num}=A,H=[];G.forEach((g,gi)=>g.items.forEach((it,k)=>H.push({it,g,gi,k,$v:g.cur==='$',som:g.cur==='$'?it.v*USD:it.v,nom:AYT[it.t]||it.n||it.t})));
  const bor=t=>H.find(h=>h.it.t===t),bugunmi=(G[0].sana||'').split('-').reverse().join('.')===String(D.vaqt).slice(0,10),kunSoz=h=>h.gi===0&&!bugunmi?'oxirgi savdo kunida':'bugun';
  const K=H.filter(h=>h.it.kun!=null&&h.it.t!=='USDC'),kunJ=K.reduce((q,h)=>q+h.som-h.som/(1+h.it.kun/100),0),kunP=kunJ/(totSom-kunJ)*100;
  const kat=v=>v>0?"o'sdi":v<0?'tushdi':"o'zgarmadi",sg=v=>(v>=0?'+':'−'),P=v=>sg(v)+Math.abs(v).toFixed(Math.abs(v)<1?2:1)+'%';
  const narxYoz=h=>h.$v?usd(h.it.pr):num(h.it.pr)+" so'm"+(h.it.unit?'/'+h.it.unit:''),qiymat=h=>h.$v?`${usd(h.it.v)} (${fmt(h.som)} so'm)`:fmt(h.it.v)+" so'm";
  const kunGap=h=>h.it.kun==null?'bugungi o\'zgarishi ma\'lum emas':Math.abs(h.it.kun)<.05?`${kunSoz(h)} deyarli o'zgarmadi`:`${kunSoz(h)} ${foiz(h.it.kun)} ${kat(h.it.kun)}`;
  const foydaGap=h=>h.it.p==null?'foydasi hisoblanmagan':h.it.p>=0?`olganingizdan beri ${foiz(h.it.p)} foydada`:`olganingizdan beri ${foiz(h.it.p)} zararda`;
  const J=(gap,ekran,q)=>Object.assign({gap,ekran:ekran||[]},q||{});let kutish=null,oxirgi=null;
  function topAktiv(W,s){let R=[];for(const t in NOM){const b=top(W,NOM[t]);if(b)R.push([b,t])}R.sort((a,b)=>b[0]-a[0]);if(!R.length)return null;let t=R[0][1];if(/imtiyoz|privileg/.test(s)&&bor(t+'P'))t+='P';for(const h of H)if(W.includes(h.it.t.toLowerCase()))t=h.it.t;return bor(t)||{yoq:t}}
  function savat(W){if(top(W,['goinvest','goinvestda','invest','ozbekaksiyalar','ozbekaksiyalari']))return 0;if(top(W,['binance','baynens','binans','xorijiy']))return 1;return-1}
  const satr=h=>[h.it.t,`${narxYoz(h)}${h.it.kun!=null?' · '+P(h.it.kun):''}`];
  function hisobot(){const S=[...K].sort((a,b)=>b.it.kun-a.it.kun),y=S[0],p=S[S.length-1];
    return J(`Portfelingiz bugun ${Math.abs(kunP)<.05?"deyarli o'zgarmadi":foiz(kunP)+' '+kat(kunP)}. Eng ko'p o'sgani ${y.nom}, ${foiz(y.it.kun)}.${p.it.kun<0?` Eng ko'p tushgani ${p.nom}, ${foiz(p.it.kun)}.`:''}${D.maqsad_jami?` Maqsadning ${foiz(Math.floor(totSom/D.maqsad_jami*100))}iga yetdingiz.`.replace('foiziga','foiziga'):''}`,
      [['Jami',fmt(totSom)+" so'm"],['Bugun',`${sg(kunJ)}${fmt(Math.abs(kunJ))} so'm (${P(kunP)})`],["Eng ko'p o'sgan",`${y.it.t} ${P(y.it.kun)}`],["Eng ko'p tushgan",`${p.it.t} ${P(p.it.kun)}`]],{och:'u'})}
  function zonaGap(h){const z=(h.it.zona||[]).map(q=>({q,f:q.yuqori?q.narx/h.it.pr-1:h.it.pr/q.narx-1}));if(!z.length)return J(`${h.nom} uchun kelishilgan xarid zonasi yo'q. Hozirgi narxi ${narxSoz(h.it.pr,h.$v)}.`,[satr(h)],{och:h});
    const past=z.filter(x=>!x.q.yuqori).sort((a,b)=>a.f-b.f),kel=past.filter(x=>x.f<=0),b=past.find(x=>x.f>0);let g=kel.length?`${h.nom} xarid zonasida turibdi.`:'';if(b)g+=`${g?' Keyingi':h.nom+' uchun eng yaqin'} zona ${narxSoz(b.q.narx,h.$v)}, unga yetish uchun narx yana ${foiz((1-b.q.narx/h.it.pr)*100)} tushishi kerak.`;if(!g){const y=z.find(x=>x.q.yuqori);g=`${h.nom} ${narxSoz(y.q.narx,h.$v)}dan yuqoriga qaytishi kutilyapti.`}
    return J(g,[['Hozir',narxYoz(h)],...z.map(x=>[(x.q.yuqori?'Qaytish ':'Zona ')+num(x.q.narx),x.q.reja||''])],{och:h})}
  function aktiv(h,s){const it=h.it;oxirgi=h;
    if(/zona|qachon ol(ay|sam|ish)|xarid narx/.test(s))return zonaGap(h);
    if(/dividend|devidend|divident/.test(s)){const V=D.dividend;if(h.gi===0&&V){const q=V.har_dona[it.t],k=(V.kelgan||[]).filter(x=>x.t===it.t);if(!q&&!k.length)return J(`${h.nom} bo'yicha dividend ma'lumoti yo'q.`,[],{och:h});return J(`${h.nom} dividendi yiliga narxining taxminan ${foiz(q/it.pr*100)}iga teng.${k.length?' Shu yil sizga dividend tushgan, summasi ekranda.':' Lekin sizga hali dividend tushmagan.'}`,[['1 donaga',num(q)+" so'm/yil"],['Sizga yiliga',`≈ ${fmt(q*it.d)} so'm`],...k.map(x=>['Kelgan · '+x.vaqt,'+'+fmt(x.som)+" so'm"])],{och:h})}
      const d=it.hist&&it.hist.div;return J(d&&d.length?`${h.nom} oxirgi yilda ${butun(d.length)} marta dividend bergan.`:`${h.nom} oxirgi yilda dividend bermagan.`,d?d.slice(-4).map(x=>[new Date(x[0]*864e5).toLocaleDateString('ru'),'$'+x[1]+' / aksiya']):[],{och:h})}
    if(/qachon|necha marta|birinchi marta|olganman|sotib olgan/.test(s)&&(it.buys||[]).length){const b=it.buys,kun=[...new Set(b.map(x=>x.sana))].sort(),a=sana(kun[0]),z=sana(kun[kun.length-1]);return J(`${h.nom}ni birinchi marta ${tartib(a.soz)}da olgansiz${kun.length>1?`, oxirgi marta ${tartib(z.soz)}da. Jami ${butun(kun.length)} kun xarid bo'lgan`:''}.`,[...b].sort((x,y)=>x.sana<y.sana?1:-1).slice(0,5).map(x=>[sana(x.sana).yoz,`+${x.miqdor>=1?fmt(x.miqdor):x.miqdor} · ${h.$v?usd(x.narx):num(x.narx)+" so'm"}`]),{och:h})}
    if(/ulush/.test(s)){const g=h.som/totSom*100;return J(`${h.nom} butun portfelning ${foiz(g)}ini tashkil qiladi.`,[['Ulush',g.toFixed(1)+'%'],['Qiymati',qiymat(h)]],{och:h})}
    if(/foyda|zarar|yutuq|yutdim|yutqaz|daromad|qildim/.test(s)){const f=it.p==null?null:h.som-h.som/(1+it.p/100);return J(`${h.nom} ${foydaGap(h)}.`,[['Foyda',f==null?'—':`${sg(f)}${fmt(Math.abs(f))} so'm (${P(it.p)})`],['Qiymati',qiymat(h)]],{och:h})}
    if(/necha dona|nechta|qancha bor|miqdor|donam|necha gramm/.test(s))return J(`${h.nom} miqdori va qiymati ekranda.`,[['Miqdor',it.unit?it.d+' '+it.unit:(it.d<1?it.d:fmt(it.d)+' dona')],['Qiymati',qiymat(h)],...(it.goal?[['Maqsad',fmt(it.goal)+' dona ('+(it.d/it.goal*100).toFixed(1)+'%)']]:[])],{och:h});
    if(/tannarx|ortacha/.test(s)&&it.cost)return J(`${h.nom}ning o'rtacha tannarxi ${narxSoz(it.cost,h.$v)}, hozirgi narxi ${narxSoz(it.pr,h.$v)}.`,[['Tannarx',h.$v?usd(it.cost):num(it.cost)+" so'm"],['Narx',narxYoz(h)]],{och:h});
    if(/narx|necha som|necha son|necha pul|qancha turadi|qancha boldi|som|dollar/.test(s)&&!/foiz/.test(s))return J(`${h.nom} hozir ${it.t==='NBU'?'bir grammi ':''}${narxSoz(it.t==='NBU'?Math.round(it.pr/1000)*1000:it.pr,h.$v)}, ${kunGap(h)}.`,[['Narx',narxYoz(h)],['Bugun',it.kun==null?'—':P(it.kun)]],{och:h});
    if(/ozgar|osdi|osgan|tushdi|tushgan|bugun|foiz/.test(s))return J(`${h.nom} ${kunGap(h)}${it.p!=null?', '+foydaGap(h):''}.`,[['Narx',narxYoz(h)],['Bugun',it.kun==null?'—':P(it.kun)],['Foyda',it.p==null?'—':P(it.p)]],{och:h});
    return J(`${h.nom}. ${it.t==='USDC'?'Bu xarid uchun yig\'ilgan dollar, summasi ekranda.':`Narxi ${narxSoz(it.t==='NBU'?Math.round(it.pr/1000)*1000:it.pr,h.$v)}, ${kunGap(h)}${it.p!=null?', '+foydaGap(h):''}.`}`,[['Narx',narxYoz(h)],['Bugun',it.kun==null?'—':P(it.kun)],['Foyda',it.p==null?'—':P(it.p)],['Qiymati',qiymat(h)]],{och:h})}
  const maslahat=()=>J('Bunaqa savollarga javob berishim uchun Gemini kaliti kerak. Hozircha raqamlarni so\'rang: masalan, xarid zonasiga qaysi biri yaqin.',[],{erkin:true});
  const FIKR=/\bnega\b|nima uchun|sabab|fikr|maslahat|tavsiya|xavf|nima qil(ay|sam|ish)|oylaysan|solishtir|yaxshiroq|kelajak|arziydi|\bsot(sam|ay|aymi|ish|sang)|\bol(sam|ay|aymi|sammi|ish kerak)\b|qosh(sam|ay|aymi)|tahlil|strategiya/;
  // fikr so'ralgan savolda aniq raqam javobi zaxira bo'ladi, asosiy javobni Gemini beradi
  function javob(matn){const j=ichki(matn);if(!j.jim&&!j.tamom&&FIKR.test(sodda(matn))&&!/korsat/.test(sodda(matn)))j.erkin=true;return j}
  function ichki(matn){const s=sodda(matn),W=s.split(' ').filter(Boolean);if(!W.length)return J('Eshitmadim, qaytaring.',[]);
    if(kutish){const q=kutish;kutish=null;if(/^(ha|xa|shunday|togri|albatta|xop)\b/.test(s))return ichki(q);if(/^(yoq|yoʻq|emas)\b/.test(s)&&W.length<3)return J("Mayli, savolni qaytaring.",[],{tingla:true})}
    if(/^(jim|toxta|yetar|boldi|bas|yopil)/.test(s)&&W.length<4)return J('',[],{jim:true});
    if(/rahmat|raxmat|barakalla/.test(s))return J('Arzimaydi. Kerak bo\'lsam, chaqiring.',[],{tamom:true});
    const kor=/korsat|olib bor|ochib ber|\boch\b|\buch\b|uchir|otkaz/.test(s);
    if(/vaqt mashina|filmni|kinoni/.test(s))return J('Vaqt mashinasini ishga tushiryapman.',[],{och:'t',tamom:true});
    if(kor&&/dividend|devidend/.test(s)||/dividendlar sahifa/.test(s))return J('Mana, dividendlar.',[],{och:'v'});
    if(kor&&/tarix/.test(s))return J('Mana, portfel tarixi.',[],{och:'h'});
    if(/orqaga|bosh sahifa|koinotga qayt|chiqib ket/.test(s))return J('Koinotga qaytdik.',[],{och:'u'});
    const eng=/\beng\b|qaysi|qays|qanaqa aksiya|kop/.test(s),pf=top(W,['portfel','portfelim','portfelimda','portfilm']);let h=topAktiv(W,s);
    if(h&&h.yoq)return J(`${AYT[h.yoq]||h.yoq} portfelingizda yo'q.`,[]);
    if(!h&&!pf&&!eng&&oxirgi&&(W.length<=5&&/^(uning|oshani|oshaning|shuning|unda|buning|bunda|bu|u)( |$)/.test(s)||W.length<=2&&/^(narx|foydas|zonas|dividendi|ulushi|qachon ol)/.test(s)))h=oxirgi;
    if(!h&&!eng&&!pf&&W.some(w=>/^(osganim|oltim|oltining|altin|oltimin)/.test(w))&&bor('NBU')){kutish='oltin '+W.slice(1).join(' ');return J("Oltinni so'radingizmi?",[],{tingla:true})}
    if(h&&kor)return J(`Mana, ${h.nom}.`,[satr(h)],{och:h});
    if(h){const q=/sot(sam|ay|ish|sang)/.test(s)?aktiv(h,'foiz'):/ol(sam|ay|aymi)\b|olsammi/.test(s)?zonaGap(h):aktiv(h,s);if(/sot(sam|ay|ish|sang)/.test(s))q.gap+=' Sotish-sotmaslik bo\'yicha maslahatni erkin suhbat ulangach aytaman.';return q}
    if(/dollar/.test(s)&&/kurs|necha|qancha/.test(s))return J(`Bir dollar ${butun(USD)} so'm.`,[['1 $',fmt(USD)+" so'm"]]);
    const gi=savat(W);
    if(gi>=0){const g=G[gi];if(kor)return J(`Mana, ${g.name}.`,[],{och:'g'+gi});const I=H.filter(x=>x.gi===gi&&x.it.p!=null),f=I.reduce((a,x)=>a+x.som-x.som/(1+x.it.p/100),0),b=I.reduce((a,x)=>a+x.som,0),p=f/(b-f)*100;return J(`${g.name} savati olingan narxga nisbatan ${foiz(p)} ${p>=0?'foydada':'zararda'}${g.chp!=null?`, ${gi===0&&!bugunmi?'oxirgi savdo kunida':'bugun'} ${Math.abs(g.chp)<.05?"deyarli o'zgarmadi":foiz(g.chp)+' '+kat(g.chp)}`:''}.`,[['Qiymati',(g.cur==='$'?usd(g.tot)+' · '+fmt(g.tot*USD):fmt(g.tot))+" so'm"],['Foyda',`${sg(f)}${fmt(Math.abs(f))} so'm (${P(p)})`],['Ulush',Math.round(g.share*100)+'%']],{och:'g'+gi})}
    if(/zona|xaridga yaqin|nima ol(ay|sam)|arzonlash/.test(s)){const Z=[];H.forEach(x=>(x.it.zona||[]).filter(z=>!z.yuqori).forEach(z=>Z.push({x,z,f:(1-z.narx/x.it.pr)*100})));Z.sort((a,b)=>Math.max(0,a.f)-Math.max(0,b.f));if(!Z.length)return J("Kelishilgan xarid zonasi yo'q.",[]);const U=Z.filter((z,i)=>Z.findIndex(q=>q.x===z.x)===i),b=U[0];oxirgi=b.x;return J(b.f<=0?`${b.x.nom} kelishilgan xarid zonasida turibdi.`:`Zonaga eng yaqini ${b.x.nom}, yana ${foiz(b.f)} tushishi kerak.`,U.slice(0,4).map(z=>[z.x.it.t+' · zona '+num(z.z.narx),z.f<=0?'zonada':z.f.toFixed(1)+'% qoldi']),{och:b.x})}
    if(/dividend|devidend|divident/.test(s)&&D.dividend){const V=D.dividend,k=(V.kelgan||[]).reduce((a,x)=>a+x.som,0),y=G[0].items.reduce((a,i)=>a+(V.har_dona[i.t]||0)*i.d,0);return J(`Bu yil ${butun(new Set((V.kelgan||[]).map(x=>x.t)).size)} ta aksiyadan dividend tushgan. O'zbek aksiyalaringiz bo'yicha yillik dividend taxminan ${foiz(y/G[0].tot*100)}. Summalar ekranda.`,[['2026 da keldi',fmt(k)+" so'm"],['Yiliga taxminan',fmt(y)+" so'm"]],{och:'v'})}
    if(FIKR.test(s)&&!eng)return maslahat();
    const zar=/zarar|yutqaz/.test(s),foy=/foyda|yutuq|daromad/.test(s),tus=/tush|yomon|pasay/.test(s),osg=/os(di|gan|yap|ish)|kotaril|yaxshi/.test(s);
    if((zar||foy)&&eng){const S=H.filter(x=>x.it.p!=null).sort((a,b)=>zar?a.it.p-b.it.p:b.it.p-a.it.p),b=S[0];oxirgi=b;if(zar&&b.it.p>=0)return J('Hozir zararda turgan aktivingiz yo\'q.',S.slice(0,3).map(x=>[x.it.t,P(x.it.p)]));return J(`${zar?'Eng katta zarar':'Eng katta foyda'} ${b.nom}da, ${foiz(b.it.p)}.${S[1]?` Keyingisi ${S[1].nom}, ${foiz(S[1].it.p)}${zar&&S[1].it.p>=0?' foydada':''}.`:''}`,S.slice(0,4).map(x=>[x.it.t,P(x.it.p)]),{och:b})}
    if((tus||osg)&&(eng||!pf)){const S=[...K].sort((a,b)=>tus?a.it.kun-b.it.kun:b.it.kun-a.it.kun),b=S[0];oxirgi=b;if(tus&&b.it.kun>=0)return J("Bugun tushgan aktiv yo'q.",S.slice(0,3).map(satr));if(!tus&&b.it.kun<=0)return J("Bugun o'sgan aktiv yo'q.",S.slice(0,3).map(satr));return J(`Eng ko'p ${tus?'tushgani':"o'sgani"} ${b.nom}, ${foiz(b.it.kun)}.${S[1]&&(tus?S[1].it.kun<0:S[1].it.kun>0)?` Keyin ${S[1].nom}, ${foiz(S[1].it.kun)}.`:''}`,S.slice(0,4).map(satr),{och:b})}
    if(/maqsad/.test(s)&&D.maqsad_jami)return J(`Maqsadning ${foiz(Math.floor(totSom/D.maqsad_jami*100))}iga yetdingiz.`,[['Hozir',fmt(totSom)+" so'm"],['Maqsad',fmt(D.maqsad_jami)+" so'm"],['Qoldi',fmt(Math.max(0,D.maqsad_jami-totSom))+" so'm"]]);
    if(/ulush|katta aksiya|tarkib/.test(s)){const S=[...H].sort((a,b)=>b.som-a.som);return J(`Eng katta ulush ${S[0].nom}da, ${foiz(S[0].som/totSom*100)}. Keyin ${S[1].nom}, ${foiz(S[1].som/totSom*100)}.`,S.slice(0,5).map(x=>[x.it.t,(x.som/totSom*100).toFixed(1)+'%']))}
    if((zar||foy)&&!eng||pf&&/qancha foyda/.test(s)){const I=H.filter(x=>x.it.p!=null),f=I.reduce((a,x)=>a+x.som-x.som/(1+x.it.p/100),0),b=I.reduce((a,x)=>a+x.som,0),p=f/(b-f)*100;return J(`Umuman olganda portfelingiz ${foiz(p)} ${p>=0?'foydada':'zararda'}. Summasi ekranda.`,[['Foyda',`${sg(f)}${fmt(Math.abs(f))} so'm (${P(p)})`],['Jami',fmt(totSom)+" so'm"]])}
    if(FIKR.test(s))return maslahat();
    if(/nima qila olasan|yordam|qanday savol|nima bilasan/.test(s))return J('Narx, foyda, bugungi o\'zgarish, xarid zonasi va dividendlarni so\'rashingiz mumkin. Biror aksiyani ko\'rsat desangiz, o\'sha sayyoraga olib boraman.',[]);
    if(pf||/\bjami|umumiy|hammasi|hisobot|qanday ahvol|ahvol|nima gap|yangilik|qancha pul/.test(s)||/bugun/.test(s)&&W.length<5)return hisobot();
    if(/salom|assalom|chaqir|qalaysan|yaxshimisan/.test(s))return J('Assalomu alaykum. Eshitaman.',[],{tingla:true,salom:true});
    return J('Tushunmadim, boshqacha qilib so\'rang. Masalan: bugun qaysi aksiya o\'sdi?',[],{tingla:true,erkin:true})}
  // Gemini uchun qisqa holat: summa, dona va xaridlar kirmaydi
  function kontekst(){const q=v=>v==null?'?':sg(v)+Math.abs(v).toFixed(1)+'%';return`Ma'lumot vaqti: ${D.vaqt}. Portfel bugun: ${P(kunP)}.${D.maqsad_jami?` Maqsadning ${Math.floor(totSom/D.maqsad_jami*100)}% bajarilgan.`:''} Savatlar: ${G.map(g=>g.name+' '+Math.round(g.share*100)+'%').join(', ')}.\nAktivlar (nom | savat | narx | bugun | olgandan beri foyda | portfeldagi ulush | kelishilgan xarid zonalari):\n`+H.map(h=>`${h.nom} (${h.it.t}) | ${h.g.name} | ${narxYoz(h)} | ${q(h.it.kun)} | ${q(h.it.p)} | ${(h.som/totSom*100).toFixed(1)}% | ${(h.it.zona||[]).filter(z=>!z.yuqori).map(z=>num(z.narx)).join(', ')||'-'}`).join('\n')}
  return{javob,kontekst}}

/* ---------- Gemini: erkin suhbat va jonli ovoz ---------- */
const GURL='https://generativelanguage.googleapis.com/v1beta/',MATN=['gemini-3.8-flash','gemini-3.1-flash-lite'],TTS=['gemini-3.8-flash-tts','gemini-3.8-flash-lite-tts'];
const KIM={Nova:{ovoz:'Sulafat',zaxira:'Madina',jins:'qiz',ohang:'Young woman, playful, bold and quick-witted, warm smile in the voice, native Uzbek speaker from Tashkent, lively conversational pace',xar:"Sen Novasan, shaxsiy investitsiya yordamchisi: dadil, hazilkash, gapni cho'zmaydigan qiz. Ba'zan yengil hazil qilasan, lekin pul masalasida jiddiysan.",salom:["Salom! Nova shu yerda. Xo'sh, nimani ko'ramiz?","Voy, keldingizmi! Qani, so'rang.","Salom! Portfelni titkilaymizmi?"],tanish:"Salom! Men Novaman. Endi portfelingizga birga ko'z-quloq bo'lamiz."},
Mirrix:{ovoz:'Charon',zaxira:'Sardor',jins:'bola',ohang:'Calm, warm and confident man, measured and reassuring, native Uzbek speaker from Tashkent, natural conversational pace, slight smile',xar:"Sen Mirrixsan, shaxsiy investitsiya yordamchisi: xotirjam, vazmin, o'ylab gapiradigan yigit. Shoshiltirmaysan, asosini bir-ikki gapda aytasan.",salom:['Assalomu alaykum. Mirrix eshitadi.','Assalomu alaykum. Bemalol, so\'rang.','Salom. Nimadan boshlaymiz?'],tanish:'Assalomu alaykum. Men Mirrixman. Portfelingiz bo\'yicha yoningizdaman.'}};
// gap boshidagi ism: chaqirilgan yordamchini topadi va savoldan olib tashlaydi
function chaqir(t){const m=String(t).match(/^\s*(?:hey|ey|salom|assalomu alaykum)?[\s,]*(nova|novva|nowa|noba|mirrix|mirrih|mirix|mirih|mirrikh|mirriy|mirrig)(?:ni|ga|xon|jon)?(?![\p{L}])[\s,.!?]*/iu);if(!m)return{matn:t};return{kim:/^n/i.test(m[1])?'Nova':'Mirrix',matn:t.slice(m[0].length).trim()||'salom'}}
const QOIDA=` Suhbatdoshingga "siz" deb murojaat qil. Faqat o'zbek tilida, lotin yozuvida, og'zaki va samimiy javob ber: 2-4 ta qisqa gap. Ro'yxat, yulduzcha, emoji va belgi ishlatma, chunki javob ovoz chiqarib o'qiladi. Sonlarni so'z bilan yoz (masalan: olti butun o'ndan olti foiz).
Savol ovozdan tanilgan, so'zlar xato bo'lishi mumkin: ma'nosini toping.
Agar savol aniq raqam haqida bo'lsa (narx, foyda, bugungi o'zgarish, soni, xarid sanasi, zona, dividend) yoki biror aksiyani ko'rsatishni so'rasa, o'zing javob berma, faqat bitta qator yoz: SAVOL: <aksiyaning aniq nomi va savol>.
Quyidagi ma'lumotdan boshqa raqam, yangilik yoki prognozni o'ylab topma. Bilmasang, bilmasligingni ayt. Yangiliklarni ko'ra olmaysan.
Uslubi: uzoq muddatli investor, narx o'sishi va dividend uchun yig'adi, shoshilmaydi. Kelishilgan zonalarda oladi. NBU oltiniga boshqa qo'shmaydi. Vanguard fondi xorijiy savatning asosi. Bitta aksiyaga haddan tashqari ko'p pul tikmaydi. Kamchilik yoki xavfni ko'rsang, ochiq ayt. Foydani va'da qilma, oxirgi qaror o'zida.`;
class GXato extends Error{constructor(k,m){super(m);this.kod=k}}
async function gxato(r){let m='';try{const j=await r.json();m=(j.error&&(j.error.message||j.error.status))||''}catch(e){}return new GXato(r.status,m)}
const XGAP=e=>e.kod===429?'Gemini limiti hozircha tugadi.':e.kod===400&&/api.?key/i.test(e.message)||e.kod===401||e.kod===403?'Gemini kaliti qabul qilinmadi. ⋯ ichida kalitni tekshiring.':e.name==='AbortError'||e.kod==='vaqt'?'Gemini javobi kechikdi.':e.kod?`Gemini xatosi (${e.kod}).`:"Gemini'ga ulanib bo'lmadi.";
async function gemini(kalit,modellar,tana,signal,aniq){let ox;for(const model of modellar){const r=await fetch(GURL+'interactions',{method:'POST',signal,headers:{'x-goog-api-key':kalit,'Content-Type':'application/json'},body:JSON.stringify({model,store:false,...tana})});if(r.ok)return r;ox=await gxato(r);if(ox.kod===400&&!aniq&&!/api.?key/i.test(ox.message)){const o={...tana};if(!tana.stream)delete o.generation_config;const r2=await fetch(GURL+'interactions',{method:'POST',signal,headers:{'x-goog-api-key':kalit,'Content-Type':'application/json'},body:JSON.stringify({model,...o})});if(r2.ok)return r2}if(![404,429,500,503].includes(ox.kod))throw ox}throw ox}
const matnOl=j=>{const o=[];(j.steps||j.outputs||[]).forEach(x=>{if(x.type==='model_output'||x.type==='text'||!x.type)(x.content||[x]).forEach(c=>{if(typeof c.text==='string'&&(c.type==='text'||!c.type))o.push(c.text)})});return(o.join('')||j.output_text||'').replace(/[*#_`]/g,'').trim()};
async function suhbatlash(kalit,kim,kontekst,tarix,savol,signal){const kir=(tarix.length?"Oldingi suhbat:\n"+tarix.map(x=>`Savol: ${x[0]}\nJavobing: ${x[1]}`).join('\n')+'\n\n':'')+'Yangi savol: '+savol;
  const tana={system_instruction:KIM[kim].xar+' '+QOIDA+"\n\nHOZIRGI HOLAT\n"+kontekst,input:kir},ichki=new AbortController(),uz=()=>ichki.abort();if(signal.aborted)uz();signal.addEventListener('abort',uz);
  const bitta=async model=>{let ox;for(const d of['minimal','low'])try{const r=await gemini(kalit,[model],{...tana,generation_config:{thinking_level:d}},ichki.signal,true),t=matnOl(await r.json());if(!t)throw new GXato("bo'sh",'');return t}catch(e){ox=e;if(e.kod!==400||/api.?key/i.test(e.message))throw e}throw ox};
  // asosiy model 5 soniyada javob bermasa yoki xato qilsa, yengil model ham qo'shiladi; birinchi javob olinadi
  try{return await new Promise((ok,yoq)=>{let kut=2,x1=null,bosh=false;const ikki=()=>{if(bosh)return;bosh=true;clearTimeout(tm);bitta(MATN[1]).then(ok,xato)},xato=e=>{x1=x1||e;ikki();if(--kut===0)yoq(x1)},tm=setTimeout(ikki,5000);bitta(MATN[0]).then(t=>{clearTimeout(tm);ok(t)},xato)})}finally{signal.removeEventListener('abort',uz);uz()}}
// ovozni bo'laklab oladi: birinchi bo'lak kelishi bilan chala boshlaydi
async function ovozOl(kalit,kim,matn,signal,bolak){const r=await gemini(kalit,TTS,{input:[{type:'user_input',content:[{type:'text',text:matn,annotations:[{type:'speech_metadata',style:KIM[kim].ohang}]}]}],response_format:{type:'audio'},generation_config:{speech_config:[{voice:KIM[kim].ovoz}]},stream:true},signal);
  const rd=r.body.getReader(),td=new TextDecoder();let q='',n=0;const ber=l=>{if(!l.startsWith('data:'))return;const t=l.slice(5).trim();if(!t||t==='[DONE]')return;let j;try{j=JSON.parse(t)}catch(e){return}if(j.error)throw new GXato(j.error.code||'oqim',j.error.message||'');const d=j.delta;if(d&&d.type==='audio'&&d.data){n++;bolak(pcm(d.data))}};
  for(;;){const{done,value}=await rd.read();q+=value?td.decode(value,{stream:true}):'';const L=q.split(/\r?\n/);q=L.pop();L.forEach(ber);if(done){ber(q);break}}if(!n)throw new GXato("bo'sh",'')}
function pcm(b64){const s=atob(b64),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);let o=0;if(b.length>44&&b[0]===82&&b[1]===73&&b[2]===70&&b[3]===70)o=44;const n=(b.length-o)>>1,v=new DataView(b.buffer,o),f=new Float32Array(n);for(let i=0;i<n;i++)f[i]=v.getInt16(i*2,true)/32768;return f}

/* ---------- ekran va ovoz ---------- */
const CSS=`#jvB{position:fixed;z-index:13;top:12px;right:160px;height:48px;padding:0 18px;display:flex;align-items:center;gap:9px;background:rgba(6,20,40,.92);border:1px solid var(--c);color:#f4fbff;font:600 12px Orbitron,sans-serif;letter-spacing:.1em;cursor:pointer}
#jvB svg{width:20px;height:20px;fill:none;stroke:var(--c);stroke-width:2;stroke-linecap:round}#jvB.t{background:#a8321c;border-color:#ff9a7a}#jvB.t svg{stroke:#fff}#jvB:focus-visible,#jvP button:focus-visible,#jvP input:focus-visible{outline:2px solid #fff;outline-offset:2px}
body:has(#top.kn) #jvB,body:has(#top.kn) #jvP{display:none}
#jvP{position:fixed;z-index:13;bottom:20px;left:50%;transform:translateX(-50%);width:min(470px,calc(100% - 24px));max-height:calc(100% - 90px);overflow-y:auto;padding:16px 18px;background:rgba(4,10,22,.96);border:1px solid rgba(58,216,255,.5);color:#f4fbff;font:500 17px Rajdhani,sans-serif}#jvP.hide{display:none}
#jvH{color:var(--c);font:600 12px Orbitron,sans-serif;letter-spacing:.08em}#jvS{margin:8px 0 0;color:var(--mut);min-height:22px;overflow-wrap:anywhere}#jvJ{margin:6px 0 0;font-size:19px;line-height:1.3}#jvJ:empty,#jvS:empty{display:none}#jvP.q #jvN,#jvP.q #jvO,#jvP.q #jvK{display:none}#jvK{margin-top:14px;padding-top:12px;border-top:1px solid rgba(58,216,255,.25);font-size:15px;color:var(--mut)}#jvK label{display:block;color:#f4fbff;margin-bottom:6px}#jvK div{display:flex;gap:8px}#jvK input{flex:1;min-width:0;min-height:44px;padding:0 12px;background:#060f1f;border:1px solid rgba(58,216,255,.35);color:#f4fbff;font:500 16px Rajdhani,sans-serif}#jvK p{margin:8px 0 0}#jvZ[aria-expanded=true]{background:var(--c)!important;color:#02040a!important}#jvE{margin:10px 0 0;padding:0;list-style:none}#jvE li{display:flex;justify-content:space-between;gap:14px;padding:6px 0;border-top:1px solid rgba(58,216,255,.18)}#jvE b{text-align:right;font-weight:600}
#jvF{display:flex;gap:8px;margin-top:12px}#jvF input{flex:1;min-width:0;min-height:44px;padding:0 12px;background:#060f1f;border:1px solid rgba(58,216,255,.35);color:#f4fbff;font:500 17px Rajdhani,sans-serif}#jvP button{min-height:44px;padding:0 14px;background:rgba(58,216,255,.1);border:1px solid rgba(58,216,255,.5);color:#f4fbff;font:600 15px Rajdhani,sans-serif;cursor:pointer}
#jvN{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}#jvN button{color:var(--c)}#jvO{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px;color:var(--mut);font-size:15px}#jvO button[aria-pressed=true]{background:var(--c);color:#02040a}#jvX{position:absolute;top:8px;right:8px;border:0!important;background:none!important;font-size:22px!important;min-width:44px;padding:0!important}#jvM{margin:10px 0 0;color:#ffb08f}#jvM:empty{display:none}
@media (max-width:700px){#jvB{top:auto;bottom:auto;top:58px;right:12px;padding:0 13px}#jvB span{display:none}#jvP{top:112px;bottom:auto;max-height:calc(100% - 130px)}#jvJ{font-size:18px}}`;
function ulash(A){const d=document,$=i=>d.getElementById(i),M=Miya(A),SR=root.SpeechRecognition||root.webkitSpeechRecognition,SS=root.speechSynthesis;
  const st=d.createElement('style');st.textContent=CSS;d.head.append(st);const w=d.createElement('div');
  w.innerHTML=`<button id="jvB" type="button" aria-label="Yordamchiga savol berish"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg><span></span></button>
<section id="jvP" class="hide" role="dialog" aria-label="Yordamchi"><button id="jvX" type="button" aria-label="Yopish">×</button><div id="jvH" role="status"></div><p id="jvS"></p><p id="jvJ" aria-live="polite"></p><ul id="jvE"></ul><p id="jvM"></p>
<form id="jvF"><input id="jvI" autocomplete="off" placeholder="Yoki yozib so'rang" aria-label="Savolni yozing"><button type="submit">So'rash</button><button id="jvZ" type="button" aria-label="Namunalar va ovoz sozlamasi" aria-expanded="true">⋯</button></form><div id="jvN"></div><div id="jvO"></div><form id="jvK"></form></section>`;d.body.append(...w.childNodes);
  let r=null,V=null,gapda=false,ketma=0,seans=0;const xot=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
  let kalit=xot('jvGemini')||'',ism=(o=>KIM[o]?o:/Sulafat|Madina/.test(o)?'Nova':'Mirrix')(xot('jvOvoz')||''),tarix=[],bekor=null,ac=null,gDam=0;const SAQ=new Map();let suhbat=xot('jvSuhbat')!=='0';
  const holat=(t)=>{$('jvH').textContent=ism.toUpperCase()+' · '+t;const L=t==='TINGLAYAPMAN';$('jvB').classList.toggle('t',L);$('jvB').querySelector('span').textContent=L?'TINGLAYAPMAN':ism.toUpperCase();$('jvB').title=ism+'ga savol bering'};
  function ovozlar(){if(!SS)return;const U=SS.getVoices().filter(v=>/^uz/i.test(v.lang));V=U.find(v=>v.name.includes(KIM[ism].zaxira))||U[0]||null;panel(U)}
  function panel(U){const o=$('jvO');o.textContent='';const tug=(t,b,f)=>{const x=d.createElement('button');x.type='button';x.textContent=t;x.setAttribute('aria-pressed',b);x.onclick=f;o.append(x)};
    o.append('Yordamchi:');for(const k in KIM)tug(k,ism===k,()=>{toxta();almash(k);actx();gapir(KIM[k].tanish)});
    if(!U.length&&!kalit)o.append("Bu brauzerda o'zbekcha ovoz yo'q, javob yozuvda chiqadi. Edge'da gapiradi.");
    if(SR)tug('Suhbat davom etsin',suhbat,()=>{suhbat=!suhbat;xot('jvSuhbat',suhbat?'1':'0');panel(U)})}
  function almash(k){ism=k;xot('jvOvoz',k);ovozlar();holat('TAYYOR')}
  function gapir(t){$('jvS').textContent='';$('jvE').textContent='';$('jvJ').textContent=t;ayt(t)}
  function kalitOyna(x){const f=$('jvK');f.textContent='';const l=d.createElement('label'),q=d.createElement('div'),b=d.createElement('button'),p=d.createElement('p');p.setAttribute('role','status');
    if(kalit){l.textContent='Gemini ulangan: jonli ovoz va erkin suhbat ishlaydi.';b.type='button';b.textContent="Kalitni shu brauzerdan o'chirish";b.onclick=()=>{toxta();kalit='';try{localStorage.removeItem('jvGemini')}catch(e){}tarix=[];SAQ.clear();ovozlar();kalitOyna()};q.append(b);p.textContent=x||''}
    else{l.textContent='Gemini kaliti (jonli ovoz va erkin suhbat uchun)';l.htmlFor='jvKI';const i=d.createElement('input');i.id='jvKI';i.type='password';i.autocomplete='off';i.spellcheck=false;i.placeholder='Kalitni shu yerga qo\'ying';b.type='submit';b.textContent='Ulash';q.append(i,b);p.textContent=x||"Kalit faqat shu brauzerda saqlanadi. Google'ga aksiya nomlari, foizlar va savolingiz boradi, summalar bormaydi.";
      f.onsubmit=async e=>{e.preventDefault();const k=i.value.trim();if(!k)return;b.disabled=true;p.textContent='Tekshirilyapti…';try{const r=await fetch(GURL+'models?pageSize=1',{headers:{'x-goog-api-key':k}});if(!r.ok)throw await gxato(r);kalit=k;const ok=(()=>{try{localStorage.setItem('jvGemini',k);return true}catch(e){return false}})();actx();ovozlar();kalitOyna(ok?'':'Brauzer saqlashga ruxsat bermadi, keyingi safar kalitni qayta kiritasiz.');gapir(KIM[ism].tanish)}catch(e){b.disabled=false;p.textContent=e.kod===400||e.kod===401||e.kod===403?"Kalit noto'g'ri. To'liq nusxalanganini tekshiring.":XGAP(e)}}}
    f.append(l,q,p)}
  function actx(){const X=root.AudioContext||root.webkitAudioContext;if(!ac&&X)ac=new X();if(ac&&ac.state==='suspended')ac.resume();return ac}
  if(SS){SS.addEventListener&&SS.addEventListener('voiceschanged',ovozlar)}ovozlar();kalitOyna();setTimeout(ovozlar,1500);
  $('jvN').append(...["Bugun nima gap?","Qaysi aksiya ko'proq o'sdi?","Zonaga qaysi biri yaqin?","Bitkoinni ko'rsat"].map(t=>{const b=d.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{toxta();actx();savol(t)};return b}));
  let MAN=[];function toxta(){seans++;gapda=false;if(bekor){bekor.abort();bekor=null}MAN.forEach(x=>{try{x.stop()}catch(e){}});MAN=[];if(SS)SS.cancel();if(r){const q=r;r=null;try{q.abort()}catch(e){}}}
  function ayt(t,keyin){if(t&&kalit&&Date.now()>gDam&&actx())return aytG(t,keyin);aytB(t,keyin)}
  // Gemini ovozi; 9 soniyada boshlanmasa yoki xato bo'lsa, brauzer ovozi gapiradi
  async function aytG(t,keyin){const id=++seans,k=ism+'|'+t;let uch=0,n=0,B=[];gapda=true;holat('OVOZ TAYYORLANYAPTI');
    const chal=f=>{if(id!==seans||!f.length)return;const b=ac.createBuffer(1,f.length,24000);b.copyToChannel(f,0);const s=ac.createBufferSource();s.buffer=b;s.connect(ac.destination);uch=Math.max(uch,ac.currentTime+(n?.02:.08));s.start(uch);uch+=b.duration;MAN.push(s);if(!n++)holat('GAPIRYAPMAN')};
    const oxiri=()=>{setTimeout(()=>{if(id!==seans)return;gapda=false;MAN=[];holat('TAYYOR');keyin&&keyin()},Math.max(0,(uch-ac.currentTime)*1000+120))};
    if(SAQ.has(k)){SAQ.get(k).forEach(chal);oxiri();return}
    const c=bekor=new AbortController();let kech=false;const tm=setTimeout(()=>{if(!n){kech=true;c.abort()}},9000);
    try{await ovozOl(kalit,ism,t,c.signal,f=>{B.push(f);chal(f)});clearTimeout(tm);if(id!==seans)return;SAQ.set(k,B);if(SAQ.size>25)SAQ.delete(SAQ.keys().next().value);oxiri()}
    catch(e){clearTimeout(tm);if(id!==seans)return;if(n){oxiri();return}const x=kech?new GXato('vaqt',''):e;if(x.kod===429)gDam=Date.now()+60000;$('jvM').textContent=XGAP(x)+(V?' Hozircha zaxira ovozda gapiraman.':'');aytB(t,keyin)}}
  function aytB(t,keyin){const id=++seans;if(!t||!SS||!V){gapda=false;holat('TAYYOR');keyin&&V&&keyin();return}SS.cancel();gapda=true;holat('GAPIRYAPMAN');
    const L=t.match(/[^.?!]+[.?!]*/g)||[t];let qoldi=L.length;const tam=()=>{if(id!==seans)return;gapda=false;holat('TAYYOR');keyin&&keyin()};
    L.forEach(p=>{const u=new SpeechSynthesisUtterance(p.trim());u.voice=V;u.lang=V.lang;u.rate=1.05;u.onend=u.onerror=()=>{if(--qoldi===0)tam()};SS.speak(u)});
    setTimeout(()=>{if(id===seans&&gapda&&!SS.speaking&&!SS.pending)tam()},9000)}
  const XT={'not-allowed':'Mikrofonga ruxsat berilmagan. Manzil qatoridagi belgidan ruxsat bering.','service-not-allowed':"Bu brauzerda gapni tanish o'chirilgan. Yozib so'rang.",network:"Gapni tanish xizmatiga ulanib bo'lmadi. Yozib so'rang.",'audio-capture':'Mikrofon topilmadi.','language-not-supported':"Bu brauzer o'zbekchani tanimaydi. Edge'da oching."};
  function tingla(davom){if(!SR){$('jvM').textContent="Bu brauzer gapni taniy olmaydi. Yozib so'rang yoki Edge'da oching.";$('jvI').focus();return}toxta();const id=seans,q=new SR();r=q;q.lang='uz-UZ';q.interimResults=true;let m='',x='';if(!davom){$('jvM').textContent='';$('jvJ').textContent='';$('jvE').textContent='';ketma=0}$('jvS').textContent='Gapiring…';holat('TINGLAYAPMAN');
    q.onresult=e=>{m=[...e.results].map(z=>z[0].transcript).join(' ').trim();$('jvS').textContent='«'+m+'»'};q.onerror=e=>{x=e.error};
    q.onend=()=>{if(id!==seans)return;r=null;holat('TAYYOR');if(m){ketma=0;savol(m);return}$('jvS').textContent=davom?'':"Eshitilmadi. Tugmani bosib, qaytadan gapiring.";if(XT[x])$('jvM').textContent=XT[x]};
    try{q.start()}catch(e){r=null;holat('TAYYOR');$('jvM').textContent=e.message}}
  function och(o){if(!o)return;if(o==='u')A.goU();else if(o==='t')setTimeout(A.goT,1600);else if(o==='v'||o==='h'){if(A.holat()!=='u')A.goU();setTimeout(o==='v'?A.goV:A.goH,60)}else if(typeof o==='string')A.goG(+o[1]);else A.goP(o.gi,o.k)}
  async function savol(t){const asl=t,ch=chaqir(t);if(ch.kim){if(ch.kim!==ism)almash(ch.kim);t=ch.matn}$('jvM').textContent='';$('jvP').classList.remove('hide');$('jvS').textContent='«'+asl+'»';let j;try{j=M.javob(t)}catch(e){console.error(e);j={gap:"Hisoblashda xato chiqdi, boshqacha so'rab ko'ring.",ekran:[]}}
    if(j.jim){toxta();holat('TAYYOR');$('jvP').classList.add('hide');return}
    if(j.salom){const S=KIM[ism].salom;j.gap=S[Math.random()*S.length|0]}
    if(j.erkin&&kalit){const id=++seans,c=bekor=new AbortController(),tm=setTimeout(()=>c.abort(),45000);ix(true);$('jvJ').textContent='';$('jvE').textContent='';holat("O'YLAYAPMAN");
      try{let x=await suhbatlash(kalit,ism,M.kontekst(),tarix.slice(-4),t,c.signal);clearTimeout(tm);if(id!==seans)return;const q=x.match(/^\s*SAVOL:\s*(.+)/i);let k=null;if(q){k=M.javob(q[1]);if(k.jim||k.erkin&&!k.och)k=null}j=k||{gap:q?'Buni aniqlay olmadim, boshqacha so\'rang.':x.slice(0,900),ekran:[]}}
      catch(e){clearTimeout(tm);if(id!==seans)return;const g=XGAP(e);$('jvM').textContent=g+(e.message&&e.kod&&e.kod!==429?' '+String(e.message).slice(0,160):'');j={...j,tingla:false,tamom:true,gap:/Gemini kaliti kerak|^Tushunmadim/.test(j.gap)?g+' Aniq raqamlarni so\'rasangiz, javob beraman.':j.gap}}}
    else if(j.erkin&&/Gemini kaliti kerak/.test(j.gap)){j.tamom=true;j.kalitOch=true}
    if(j.gap&&!j.jim){tarix.push([t,j.gap]);if(tarix.length>8)tarix.shift()}
    ix(!j.kalitOch);$('jvJ').textContent=j.gap;$('jvE').textContent='';j.ekran.forEach(([a,b])=>{const l=d.createElement('li'),x=d.createElement('span'),y=d.createElement('b');x.textContent=a;y.textContent=b;l.append(x,y);$('jvE').append(l)});
    if(j.och&&(typeof j.och!=='object'||A.joyi()!==j.och.gi+','+j.och.k))och(j.och);if(j.och==='t')$('jvP').classList.add('hide');
    ayt(j.gap,()=>{if(ovozli&&!j.tamom&&(suhbat||j.tingla)&&ketma++<1)tingla(true)})}
  let ovozli=false;const ix=q=>{$('jvP').classList.toggle('q',q);$('jvZ').setAttribute('aria-expanded',!q)};$('jvZ').onclick=()=>ix(!$('jvP').classList.contains('q'));
  $('jvB').onclick=()=>{$('jvP').classList.remove('hide');if(r){toxta();holat('TAYYOR');$('jvS').textContent='';return}ovozli=true;actx();tingla(false)};
  $('jvX').onclick=()=>{toxta();holat('TAYYOR');$('jvP').classList.add('hide')};
  $('jvF').onsubmit=e=>{e.preventDefault();const t=$('jvI').value.trim();if(!t)return;$('jvI').value='';toxta();ovozli=false;actx();savol(t)};
  d.addEventListener('visibilitychange',()=>{if(d.hidden){toxta();holat('TAYYOR')}});holat('TAYYOR');
  return{savol,tingla}}
if(typeof module!=='undefined')module.exports={Miya,butun,kasr,foiz,matnOl,QOIDA,chaqir};else root.yordamchiUla=ulash;
})(typeof window!=='undefined'?window:globalThis);
