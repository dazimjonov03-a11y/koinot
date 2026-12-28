// Kompaniya bali: 8 jihat, har biri 1-10. Xom raqamlar pasportdan keladi, narxga bog'liqlari hozirgi narxdan hisoblanadi
(root=>{
const cl=x=>Math.max(1,Math.min(10,x)),yx=x=>Math.round((x+1e-9)*10)/10,vg=(x,n=1)=>String(+(+x).toFixed(n)).replace('.',','),
  son=x=>String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g,' '),bor=(...A)=>A.every(x=>typeof x==='number'&&isFinite(x)),orta=A=>A.reduce((a,b)=>a+b,0)/A.length;
// b: pasportdagi "ball" bo'limi, p: pasport (foyda_dona, kapital_dona), narx: hozirgi narx. Raqami yo'q jihatga ball qo'yilmaydi
// Tur (korxona, bank, sug'urta, fond) qaysi raqamlar borligidan bilinadi. S: shu davlatning asosiy stavkasi, hamma jihat shunga solishtiriladi
root.Baho=(b,p,narx)=>{if(!b||!bor(narx,b.stavka)||narx<=0)return null;const S=b.stavka,J=[],Y=b.yoq||{},Z=b.izoh||{},pul=b.pul||"so'm",
  q=(k,n,v,i)=>J.push({k,n,v:v==null?null:yx(cl(v)),i:v==null?Y[k]:[i,Z[k]].filter(Boolean).join('. ')}),stavkaga=r=>r<S?5*r/S:5+(r-S)*5/(2*S);
  // Mustahkamlik: har turning o'z o'lchovi
  if(bor(b.kapital_aktiv,b.npl))q('mustahkam','Mustahkamlik',.5*cl(b.kapital_aktiv/2)+.5*cl(10-1.25*b.npl),`O'z kapitali aktivlarining ${vg(b.kapital_aktiv)} foizi, muammoli kreditlari ${vg(b.npl)} foiz. Barcha banklarda o'rtacha ${vg(b.npl_orta)} foiz`);
  else if(bor(b.sugurta_kapital))q('mustahkam','Mustahkamlik',b.sugurta_kapital/4,`O'z kapitali aktivlarining ${vg(b.sugurta_kapital)} foizi`);
  else if(bor(b.pul_yetadi))q('mustahkam','Mustahkamlik',b.pul_yetadi*3,`Puli qarzidan ko'p, lekin tez sarflayapti: hozirgi sur'atda ${vg(b.pul_yetadi)} yilga yetadi`);
  else if(bor(b.qarz_ebitda))q('mustahkam','Mustahkamlik',Math.min(b.mustahkam_chegara||10,10-b.qarz_ebitda*5/3),b.qarz_matn||(b.qarz_ebitda<=0?"Puli qarzidan ko'p":`Qarzi yillik daromad kuchining (EBITDA) ${vg(b.qarz_ebitda)} barobari`));
  else if(bor(b.fond_qarz))q('mustahkam','Mustahkamlik',b.fond_qarz?5:8,"Qarzi yo'q, lekin aktivlarining ko'pi birjada sotilmaydi, bahosini baholovchi qo'yadi. Shuning uchun 8 dan oshirilmadi");
  // yarmi: bank krediti, keyin pul majburiyatga yetadimi, oxirida kapital ulushi
  else if(bor(b.kredit_kapital,b.qoplash,b.kapital_ulush))q('mustahkam','Mustahkamlik',.45*cl(10*(1-b.kredit_kapital/100))+.4*cl(7+(b.qoplash-100)*.3)+.15*cl(b.kapital_ulush/2),`${b.kredit_kapital?`Bank krediti kapitalning ${vg(b.kredit_kapital)} foizi`:"Bank krediti yo'q"}, puli majburiyatlarining ${vg(b.qoplash,0)} foiziga yetadi, o'z kapitali balansning ${vg(b.kapital_ulush)} foizi`);
  else q('mustahkam','Mustahkamlik',null);
  const roe=bor(b.roe)?b.roe:!b.zarar&&bor(p.foyda_dona,p.kapital_dona)?p.foyda_dona/p.kapital_dona*100:null;
  if(b.zarar)q('rentabel','Rentabellik',1,b.zarar);else roe==null?q('rentabel','Rentabellik',null):q('rentabel','Rentabellik',stavkaga(roe),`100 ${pul} kapitalga yiliga ${son(roe)} ${pul} foyda`);
  if(bor(b.xarajat_daromad,b.roa))q('samara','Samaradorlik',orta([cl(10-(b.xarajat_daromad-30)/5),cl(b.roa*2)]),`100 so'm daromaddan ${son(b.xarajat_daromad)} so'm xarajatga ketadi, aktivlari yiliga ${vg(b.roa)} foiz foyda beradi`);
  else if(bor(b.kombinat))q('samara','Samaradorlik',5-(b.kombinat-100)*.3,`100 so'm sug'urta pulidan ${son(b.kombinat)} so'm to'lov va xarajatga ketadi, foydasi qo'yilmalaridan keladi`);
  else if(bor(b.roce))q('samara','Samaradorlik',stavkaga(b.roce),`Ishga qo'yilgan 100 so'm yiliga ${vg(b.roce)} so'm operatsion foyda beradi`);
  else if(bor(b.fond_xarajat))q('samara','Samaradorlik',10-4*b.fond_xarajat,`Xarajatlari yiliga sof aktivlarining ${vg(b.fond_xarajat)} foizini oladi`);
  else bor(b.xarajat)?q('samara','Samaradorlik',10-(b.xarajat-30)/6,`100 ${pul} tushumdan ${son(b.xarajat)} ${pul} xarajatga ketgan${bor(b.xarajat_oldin)?`, bir yil oldin ${son(b.xarajat_oldin)} edi`:''}`):q('samara','Samaradorlik',null);
  // O'sish: har yilgi sur'at 50 foizdan ortig'i hisobga olinmaydi, osish_chegara past bazadan sakrash uchun
  if(bor(b.aktiv_osish,b.inflyatsiya))q('osish',"O'sish",5+(b.aktiv_osish-b.inflyatsiya)/5,`Sof aktivlari yillik sur'atda ${vg(b.aktiv_osish)} foiz o'sgan, inflyatsiya ${vg(b.inflyatsiya)} foiz`);
  else if(bor(b.osish_yil,b.osish_joriy,b.inflyatsiya)){const o=x=>x>=100?`${vg(x/100+1)} barobarga chiqqan`:x>=0?`${vg(x)} foiz o'sgan`:`${vg(-x)} foiz tushgan`;q('osish',"O'sish",Math.min(b.osish_chegara||10,5+(orta([Math.min(50,b.osish_yil),Math.min(50,b.osish_joriy)])-b.inflyatsiya)/5),b.osish_matn||`Foyda o'tgan yili ${o(b.osish_yil)}, bu yil ${o(b.osish_joriy)}`)}
  else q('osish',"O'sish",null);
  bor(b.kutilma)?q('kutilma','Kutilma',b.kutilma,b.kutilma_izoh):q('kutilma','Kutilma',null);
  if(b.narxsiz)q('narxi','Baholanish',null);else if(b.zarar)q('narxi','Baholanish',1,"Yillik foydasi yo'q, narxi kelajakdagi umidga qo'yilgan");else if(bor(b.sof_aktiv))q('narxi','Baholanish',6+(1-narx/b.sof_aktiv)*20,`Narxi 1 aksiyaga to'g'ri keladigan sof aktivdan ${vg(Math.abs(narx/b.sof_aktiv-1)*100)} foiz ${narx>b.sof_aktiv?'qimmat':'arzon'}`);
  else bor(p.foyda_dona)?q('narxi','Baholanish',p.foyda_dona/narx*100/(2*S)*10,`Narxi yillik foydaning ${vg(narx/p.foyda_dona)} barobari`):q('narxi','Baholanish',null);
  if(b.dividend===0)q('dividend','Dividend',1,"Dividend to'lamaydi");else if(bor(b.dividend,b.dividend_yil)){const d=b.dividend/narx*100;q('dividend','Dividend',orta([Math.min(10,d/S*10),Math.min(10,b.dividend_yil)]),`Hozirgi narxda yiliga ${vg(d)} foiz, ${b.dividend_yil>1?b.dividend_yil+' yildan beri uzluksiz':"yaqinda to'lay boshlagan"}. ${pul==='dollar'?'AQSh':'Markaziy bank'} stavkasi ${vg(S,2)} foiz`)}else q('dividend','Dividend',null);
  bor(b.raqobat)?q('raqobat','Raqobat',b.raqobat,b.raqobat_izoh):q('raqobat','Raqobat',null);
  const T=J.filter(x=>x.v!=null);if(T.length<4)return null;const s=[...T].sort((x,y)=>y.v-x.v);
  return{umumiy:yx(orta(T.map(x=>x.v))),past:s[s.length-1],J,soni:T.length,sana:b.sana,davr:b.davr,kuchli:s.filter(x=>x.v>=7).slice(0,3),zaif:s.filter(x=>x.v<7).reverse().slice(0,3)}};
// PAS: hamma pasport. Imtiyozli aksiya asosiy kompaniyaning raqamlarini oladi, dividend va narxi o'ziniki
root.BahoOl=(PAS,t,narx)=>{const p=PAS&&PAS[t];if(!p)return null;const a=PAS[p.asosi]||{};if(!p.ball&&!a.ball)return null;return root.Baho({...(a.ball||{}),...(p.ball||{})},{foyda_dona:p.foyda_dona||a.foyda_dona,kapital_dona:p.kapital_dona||a.kapital_dona},narx)};
root.bahoRang=v=>v>=7?'#45f0a8':v>=5?'#ffc94a':'#ff7a5c';
// 8 qirrali diagramma
root.bahoSvg=B=>{const R=92,X=205,Y=136,n=(a,r)=>(X+r*Math.sin(a)).toFixed(1)+' '+(Y-r*Math.cos(a)).toFixed(1);let o='';for(const k of[.25,.5,.75,1])o+=`<circle cx="${X}" cy="${Y}" r="${R*k}" fill="none" stroke="rgba(58,216,255,${k===1?.4:.14})"/>`;
  B.J.forEach((x,i)=>{const a=i*Math.PI/4,h=Math.PI/8-.025,r=x.v==null?R:R*x.v/10,yol=`M${X} ${Y}L${n(a-h,r)}A${r} ${r} 0 0 1 ${n(a+h,r)}Z`,c=root.bahoRang(x.v),s=Math.sin(a),t=n(a,R+14).split(' ');
    o+=x.v==null?`<path d="${yol}" fill="none" stroke="rgba(157,178,204,.5)" stroke-dasharray="3 5"/>`:`<path class="bq" style="animation-delay:${i*90}ms;filter:drop-shadow(0 0 5px ${c})" d="${yol}" fill="${c}" fill-opacity=".62" stroke="${c}"/>`;
    o+=`<text x="${t[0]}" y="${+t[1]+4}" text-anchor="${s>.3?'start':s<-.3?'end':'middle'}">${x.n}</text>`});
  return`<svg viewBox="0 0 410 272" role="img" aria-label="${B.J.map(x=>x.n+' '+(x.v==null?"ma'lumot yo'q":vg(x.v))).join(', ')}">${o}</svg>`};
root.bahoSon=v=>v.toFixed(1).replace('.',',');
})(typeof window==='undefined'?globalThis:window);
