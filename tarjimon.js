// Jonli tarjimon oynasi. Nomi va ko'rsatmasi shifrlangan ma'lumotdan keladi, bu yerda faqat oyna va aloqa
(root=>{
const TIL={ru:['Ruscha','ruscha','Ruscha','ru'],en:['Inglizcha','inglizcha','Inglizcha','en']};
const ASBOB=[{name:'maslahat',description:"Egaga ekranda ko'rinadigan qisqa o'zbekcha maslahat. Ovoz chiqarib aytilmaydi.",parameters:{type:'object',properties:{matn:{type:'string',description:"Bir-ikki qisqa gap, o'zbekcha"}},required:['matn']}}];
const xot=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch(e){return null}};
const INGL=/\b(the|is|are|you|your|it|to|of|and|for|we|my|what|how|this|that|can|please|yes|no|hello|thank|thanks|much|do|have|with|in|on)\b/gi,UZB=/\b(va|bu|men|siz|sen|biz|uchun|bilan|yo'q|ha|qancha|kerak|bor|emas|nima|rahmat|salom|edi|ham|mumkin|qanday)\b|[og]'|(?:ning|lar|dan|ga|ni|man|siz|dim|di)\b/gi;
const tilTop=(t,til)=>{if(/[а-яё]/i.test(t))return'ru';if(til==='ru')return'uz';t=t.replace(/[‘’ʻʼ`´]/g,"'");return(t.match(INGL)||[]).length>(t.match(UZB)||[]).length?'en':'uz'};
const CSS=`#tjB{grid-column:1/-1;margin-top:0;min-height:42px;background:rgba(255,226,170,.1);border:1px solid rgba(255,226,170,.6);color:#ffe9c2;font:600 12px Orbitron,sans-serif}
#tjP{position:fixed;inset:0;z-index:40;display:flex;flex-direction:column;gap:12px;padding:max(14px,env(safe-area-inset-top)) max(16px,calc(50% - 380px)) max(16px,env(safe-area-inset-bottom));background:radial-gradient(ellipse at 50% 100%,#2a1c10 0,#0b0a12 55%,#05060c);color:#fff6e6;font:500 18px Rajdhani,sans-serif}#tjP.hide{display:none}
#tjP button{min-height:46px;padding:0 16px;background:rgba(255,226,170,.08);border:1px solid rgba(255,226,170,.4);color:#fff6e6;font:600 16px Rajdhani,sans-serif;cursor:pointer}#tjP button:focus-visible,#tjP input:focus-visible{outline:2px solid #fff;outline-offset:2px}
#tjH{display:flex;align-items:center;gap:10px}#tjH h2{margin:0;flex:1;font:600 17px Orbitron,sans-serif;color:#ffe2aa}#tjT{display:flex}#tjT button+button{border-left:0}#tjT [aria-pressed=true]{background:#ffe2aa;color:#1a1208}#tjX{border:0!important;background:none!important;font-size:26px!important;padding:0!important;width:46px}
#tjP input{width:100%;box-sizing:border-box;min-height:48px;padding:0 14px;background:rgba(0,0,0,.35);border:1px solid rgba(255,226,170,.35);color:#fff6e6;font:500 17px Rajdhani,sans-serif}#tjP input::placeholder{color:#c9b99c}
#tjL{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:12px;overscroll-behavior:contain}#tjL:empty::before{content:attr(data-b);margin:auto;max-width:30ch;text-align:center;color:#d9c9ab;line-height:1.35}
#tjL p{margin:0;max-width:88%;line-height:1.28;overflow-wrap:anywhere}#tjL .e{color:#d2c4a9;font-size:17px}#tjL .t{font-size:25px;font-weight:600}#tjL .chet{align-self:flex-start}#tjL .uz{align-self:flex-end;text-align:right}#tjL .t.chet{color:#ffe2aa}
#tjL .m{align-self:stretch;max-width:none;padding:10px 14px;background:rgba(120,220,170,.12);border:1px solid rgba(120,220,170,.45);color:#d6ffe9;font-size:18px}#tjL .m b{display:block;font-size:14px;color:#8fe5bb}
#tjS{text-align:center;min-height:22px;color:#e4d3b3;font-size:16px}#tjF{display:flex;gap:10px;align-items:center}#tjF input{flex:1;min-width:0}#tjG{position:relative;flex:none;width:74px;height:74px;padding:0!important;border-radius:50%;background:#ffe2aa!important;border:0!important;box-shadow:0 0 calc(12px + var(--k,0)*46px) rgba(255,214,140,calc(.35 + var(--k,0)*.6))}#tjG svg{width:30px;height:30px;fill:none;stroke:#1a1208;stroke-width:2;stroke-linecap:round}#tjG.t{background:#d6452a!important}#tjG.t svg{stroke:#fff}
@media (max-width:700px){#tjL .t{font-size:23px}}`;
root.tarjimonUla=S=>{if(!S||!S.qoida||!root.jonliBoshla)return;const d=document,$=i=>d.getElementById(i),q=d.querySelector('.btn2');if(!q||$('tjB'))return;
  const s=d.createElement('style');s.textContent=CSS;d.head.append(s);const b=d.createElement('button');b.id='tjB';b.type='button';b.textContent=(S.nom?S.nom+' · ':'')+'TARJIMON';q.append(b);
  const P=d.createElement('section');P.id='tjP';P.className='hide';P.setAttribute('role','dialog');P.setAttribute('aria-label','Tarjimon');
  P.innerHTML=`<div id="tjH"><h2></h2><div id="tjT">${Object.keys(TIL).map(k=>`<button type="button" data-til="${k}">${TIL[k][0]}</button>`).join('')}</div><button id="tjX" type="button" aria-label="Yopish">×</button></div><input id="tjM" autocomplete="off" maxlength="300" aria-label="Suhbat maqsadi" placeholder="Maqsadingiz, masalan: arzonroq mehmonxona topish"><div id="tjL" aria-live="polite" data-b="Pastdagi tugmani bosing va o'zbekcha gapiring. Suhbatdoshingiz o'z tilida javob beradi."></div><div id="tjS" role="status"></div><form id="tjF"><input id="tjI" autocomplete="off" aria-label="Yozib tarjima qildirish" placeholder="Yoki o'zbekcha yozing"><button id="tjG" type="button" aria-label="Suhbatni boshlash"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button></form>`;d.body.append(P);
  $('tjH').firstChild.textContent=S.nom||'TARJIMON';let til=TIL[xot('tjTil')]?xot('tjTil'):'ru',jon=null,bosh='',raf=0,oxir={},navbat=[];
  const ayt=t=>{$('tjS').textContent=t},past=()=>{const l=$('tjL');l.scrollTop=l.scrollHeight};
  const belgi=()=>{P.querySelectorAll('[data-til]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.til===til));$('tjG').classList.toggle('t',!!jon);$('tjG').setAttribute('aria-label',jon?"Suhbatni to'xtatish":'Suhbatni boshlash')};
  const qator=(k,t,yangi)=>{let x=oxir[k];if(yangi||!x){x=oxir[k]={p:d.createElement('p'),t:''};$('tjL').append(x.p)}x.t+=t;x.p.textContent=x.t.trim();const u=tilTop(x.t,til);x.p.className=(k==='siz'?'e ':'t ')+(u==='uz'?'uz':'chet');x.p.lang=u;past()};
  const maslahat=t=>{const p=d.createElement('p'),h=d.createElement('b');p.className='m';h.textContent='Faqat sizga';p.append(h,String(t||'').slice(0,400));$('tjL').append(p);past()};
  const jonla=()=>{if(!jon)return;$('tjG').style.setProperty('--k',jon.kuch()[0].toFixed(2));raf=requestAnimationFrame(jonla)};
  const toxta=()=>{const j=jon;jon=null;bosh='';navbat=[];cancelAnimationFrame(raf);$('tjG').style.removeProperty('--k');if(j)j.toxta();belgi()};
  function boshla(){const kalit=xot('jvGemini');if(!kalit){ayt("Avval yordamchi oynasida ⋯ ichiga Gemini kalitini ulang.");return}toxta();oxir={};const T=TIL[til],mq=$('tjM').value.trim();bosh=til+'|'+mq;let men=null;
    const qoida=S.qoida.replace(/\{TIL\}/g,T[1]).replace(/\{TILDA\}/g,T[2]).replace(/\{MAQSAD\}/g,()=>mq||"aytilmagan, gapdan o'zing tushun");
    const H={ULANYAPMAN:'Ulanyapman',ESHITYAPMAN:'Eshityapman',GAPIRYAPMAN:'Tarjima qilyapman',QARAYAPMAN:"O'ylayapman",'QAYTA ULANYAPMAN':'Qayta ulanyapman'};
    men=jon=root.jonliBoshla({kalit,model:xot('jvModel5')||'1',tilsiz:true,ovoz:S.ovoz||'Sulafat',tillar:['uz',T[3]],pauza:1300,sukut:300000,qoida,lugat:[],asboblar:ASBOB,salom:'',chaqir:async(n,a)=>{if(n==='maslahat'){if(jon===men)maslahat(a.matn);return{natija:"Ekranda ko'rsatildi. Ovoz chiqarib aytma, jim tur."}}return{xato:"Bunday asbob yo'q"}},
      holat:h=>{if(jon===men||!men)ayt(H[h.split(' · ')[0]]||'')},matn:(k,t,y)=>{if(jon===men)qator(k,t,y)},toxtaymi:()=>P.classList.contains('hide'),tayyor:()=>{const N=navbat;navbat=[];N.forEach(t=>men.matn(t))},
      tugadi:x=>{if(jon!==men)return;jon=null;cancelAnimationFrame(raf);$('tjG').style.removeProperty('--k');belgi();ayt(x.xabar||"Suhbat to'xtadi.")}});belgi();jonla()}
  const yop=()=>{toxta();P.classList.add('hide');b.focus()};
  b.onclick=()=>{const X=$('jvX');if(X&&!$('jvP').classList.contains('hide'))X.click();P.classList.remove('hide');ayt('');belgi();$('tjG').focus()};
  $('tjX').onclick=yop;P.addEventListener('click',e=>e.stopPropagation());P.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')yop()});
  $('tjT').onclick=e=>{const t=e.target.dataset.til;if(!t||t===til)return;til=t;xot('tjTil',t);const y=!!jon;belgi();if(y)boshla()};
  $('tjM').onchange=()=>{if(jon&&bosh!==til+'|'+$('tjM').value.trim())boshla()};
  $('tjG').onclick=()=>{if(jon){toxta();ayt("Suhbat to'xtadi.")}else boshla()};
  $('tjF').onsubmit=e=>{e.preventDefault();const t=$('tjI').value.trim();if(!t)return;$('tjI').value='';let yangi=!jon;if(yangi)boshla();if(!jon)return;oxir={};qator('siz',t,true);oxir={};if(yangi)navbat.push(t);else jon.matn(t)};
  belgi()};
root.tarjimonTil=tilTop;
})(window);
