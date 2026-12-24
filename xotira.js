// Yordamchilar xotirasini qurilmalar orasida bir xil qilish: yopiq repo'dagi bitta shifrlangan fayl.
// Fayl har qurilmada ochilib, ikkalasi birlashtiriladi; GitHub faqat shifrlangan matnni ko'radi.
(root=>{
const b64=b=>{let s='';const u=new Uint8Array(b);for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)},un=s=>Uint8Array.from(atob(s.replace(/\s/g,'')),c=>c.charCodeAt(0));
const kalit=k=>crypto.subtle.importKey('raw',un(k),'AES-GCM',false,['encrypt','decrypt']);
async function yop(k,o){const iv=crypto.getRandomValues(new Uint8Array(12)),d=await crypto.subtle.encrypt({name:'AES-GCM',iv},await kalit(k),new TextEncoder().encode(JSON.stringify(o)));return JSON.stringify({v:1,iv:b64(iv),d:b64(d)})}
async function och(k,t){const o=JSON.parse(t);return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(o.iv)},await kalit(k),un(o.d))))}
// holat: {dars:{matn:vaqt}, esda:{"sana|matn":vaqt}, ochir:{kalit:vaqt}}. O'chirilgan narsa ikkinchi qurilmadan qaytib kelmaydi
const eng=(a,b)=>{const o={...a};for(const k in b||{})o[k]=Math.max(o[k]||0,+b[k]||0);return o};
function birlash(a,b){const O=eng(a.ochir||{},b.ochir),qol=(x,y,bel)=>{const o=eng(x||{},y);for(const k in o)if(O[bel+k]>=o[k])delete o[k];return o};return{dars:qol(a.dars,b.dars,'d:'),esda:qol(a.esda,b.esda,'e:'),ochir:O}}
const bir=o=>JSON.stringify([o.dars,o.esda,o.ochir].map(x=>Object.entries(x||{}).sort((a,b)=>a[0]<b[0]?-1:1)));
class X extends Error{constructor(k,m){super(m);this.kod=k}}
async function sora(token,S,usul,tana){const c=new AbortController(),tm=setTimeout(()=>c.abort(),15000);let r;try{r=await fetch(`https://api.github.com/repos/${S.joy}/contents/${S.fayl}`,{method:usul,cache:'no-store',signal:c.signal,headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json'},...(tana?{body:JSON.stringify(tana)}:{})})}catch(e){throw new X('tarmoq',"GitHub'ga ulanib bo'lmadi, internetni tekshiring.")}finally{clearTimeout(tm)}
  if(r.ok)return r.json();if(r.status===404&&usul==='GET')return null;if(r.status===409||r.status===422)throw new X('band','');
  throw new X(r.status,r.status===401?"Kalit noto'g'ri yoki muddati tugagan.":r.status===403?"Kalitga yozish ruxsati berilmagan (Contents: Read and write).":r.status===404?"Kalit xotira omborini ko'rmayapti. Kalitda aynan o'sha ombor tanlanganini tekshiring.":`GitHub xatosi (${r.status}).`)}
// mahalliy holatni oladi, birlashgan holatni qaytaradi
root.xotiraBirlash=async(token,S,mahalliy)=>{for(let n=0;;n++){const j=await sora(token,S,'GET');let u={};if(j)try{u=await och(S.kalit,new TextDecoder().decode(un(j.content)))}catch(e){throw new X('ochilmadi',"Umumiy xotira ochilmadi, unga tegmadim.")}
    const y=birlash(mahalliy,u);if(j&&bir(y)===bir(birlash(u,{})))return y;
    try{await sora(token,S,'PUT',{message:'xotira',content:b64(new TextEncoder().encode(await yop(S.kalit,y))),...(j?{sha:j.sha}:{})});return y}catch(e){if(e.kod!=='band'||n>3)throw e;await new Promise(r=>setTimeout(r,300+Math.random()*700))}}};
root.xotiraQosh=birlash;
})(window);
