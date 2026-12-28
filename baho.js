// Kompaniya bali: 8 jihat, har biri 1-10. Xom raqamlar pasportdan keladi, narxga bog'liqlari hozirgi narxdan hisoblanadi
(root=>{
const cl=x=>Math.max(1,Math.min(10,x)),yx=x=>Math.round((x+1e-9)*10)/10,vg=(x,n=1)=>String(+(+x).toFixed(n)).replace('.',','),
  son=x=>String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g,' '),bor=(...A)=>A.every(x=>typeof x==='number'&&isFinite(x)),orta=A=>A.reduce((a,b)=>a+b,0)/A.length;
// b: pasportdagi "ball" bo'limi, p: pasport (foyda_dona, kapital_dona), narx: hozirgi narx. Raqami yo'q jihatga ball qo'yilmaydi
root.Baho=(b,p,narx)=>{if(!b||!bor(narx,b.stavka)||narx<=0)return null;const S=b.stavka,J=[],q=(k,n,v,i)=>J.push({k,n,v:v==null?null:yx(cl(v)),i});
  // yarmi: bank krediti, keyin pul majburiyatga yetadimi, oxirida kapital ulushi
  bor(b.kredit_kapital,b.qoplash,b.kapital_ulush)?q('mustahkam','Mustahkamlik',.45*cl(10*(1-b.kredit_kapital/100))+.4*cl(7+(b.qoplash-100)*.3)+.15*cl(b.kapital_ulush/2),`${b.kredit_kapital?`Bank krediti kapitalning ${vg(b.kredit_kapital)} foizi`:"Bank krediti yo'q"}, puli majburiyatlarining ${vg(b.qoplash,0)} foiziga yetadi, o'z kapitali balansning ${vg(b.kapital_ulush)} foizi`):q('mustahkam','Mustahkamlik',null);
  if(bor(p.foyda_dona,p.kapital_dona)){const r=p.foyda_dona/p.kapital_dona*100;q('rentabel','Rentabellik',r<S?5*r/S:5+(r-S)*5/(2*S),`100 so'm kapitalga yiliga ${son(r)} so'm foyda`)}else q('rentabel','Rentabellik',null);
  bor(b.xarajat)?q('samara','Samaradorlik',10-(b.xarajat-30)/6,`100 so'm tushumdan ${son(b.xarajat)} so'm xarajatga ketgan${bor(b.xarajat_oldin)?`, bir yil oldin ${son(b.xarajat_oldin)} edi`:''}`):q('samara','Samaradorlik',null);
  bor(b.osish_yil,b.osish_joriy,b.inflyatsiya)?q('osish',"O'sish",5+(orta([b.osish_yil,b.osish_joriy])-b.inflyatsiya)/5,`Foyda o'tgan yili ${vg(b.osish_yil)} foiz, bu yil ${vg(b.osish_joriy)} foiz o'sgan`):q('osish',"O'sish",null);
  bor(b.kutilma)?q('kutilma','Kutilma',b.kutilma,b.kutilma_izoh):q('kutilma','Kutilma',null);
  bor(p.foyda_dona)?q('narxi','Baholanish',p.foyda_dona/narx*100/(2*S)*10,`Narxi yillik foydaning ${vg(narx/p.foyda_dona)} barobari`):q('narxi','Baholanish',null);
  if(bor(b.dividend,b.dividend_yil)){const d=b.dividend/narx*100;q('dividend','Dividend',orta([Math.min(10,d/S*10),Math.min(10,b.dividend_yil)]),`Hozirgi narxda yiliga ${vg(d)} foiz, ${b.dividend_yil} yildan beri uzluksiz. Markaziy bank stavkasi ${vg(S)} foiz`)}else q('dividend','Dividend',null);
  bor(b.raqobat)?q('raqobat','Raqobat',b.raqobat,b.raqobat_izoh):q('raqobat','Raqobat',null);
  const T=J.filter(x=>x.v!=null);if(T.length<4)return null;const s=[...T].sort((x,y)=>y.v-x.v);
  return{umumiy:yx(orta(T.map(x=>x.v))),past:s[s.length-1],J,soni:T.length,sana:b.sana,davr:b.davr,kuchli:s.filter(x=>x.v>=7).slice(0,3),zaif:s.filter(x=>x.v<7).reverse().slice(0,3)}};
root.bahoRang=v=>v>=7?'#45f0a8':v>=5?'#ffc94a':'#ff7a5c';
// 8 qirrali diagramma
root.bahoSvg=B=>{const R=92,X=205,Y=136,n=(a,r)=>(X+r*Math.sin(a)).toFixed(1)+' '+(Y-r*Math.cos(a)).toFixed(1);let o='';for(const k of[.25,.5,.75,1])o+=`<circle cx="${X}" cy="${Y}" r="${R*k}" fill="none" stroke="rgba(58,216,255,${k===1?.4:.14})"/>`;
  B.J.forEach((x,i)=>{const a=i*Math.PI/4,h=Math.PI/8-.025,r=x.v==null?R:R*x.v/10,yol=`M${X} ${Y}L${n(a-h,r)}A${r} ${r} 0 0 1 ${n(a+h,r)}Z`,c=root.bahoRang(x.v),s=Math.sin(a),t=n(a,R+14).split(' ');
    o+=x.v==null?`<path d="${yol}" fill="none" stroke="rgba(157,178,204,.5)" stroke-dasharray="3 5"/>`:`<path class="bq" style="animation-delay:${i*90}ms;filter:drop-shadow(0 0 5px ${c})" d="${yol}" fill="${c}" fill-opacity=".62" stroke="${c}"/>`;
    o+=`<text x="${t[0]}" y="${+t[1]+4}" text-anchor="${s>.3?'start':s<-.3?'end':'middle'}">${x.n}</text>`});
  return`<svg viewBox="0 0 410 272" role="img" aria-label="${B.J.map(x=>x.n+' '+(x.v==null?"ma'lumot yo'q":vg(x.v))).join(', ')}">${o}</svg>`};
root.bahoSon=v=>v.toFixed(1).replace('.',',');
})(typeof window==='undefined'?globalThis:window);
