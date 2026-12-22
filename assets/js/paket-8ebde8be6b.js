/* assets/js/engine.js */
window.KD=window.KD||{},function(i){i.statik=!!window.QUAGEN_STATIK,i.bulut=!!window.QUAGEN_BULUT_HAZIR,i.hesapYok=i.statik&&!i.bulut,i.portfoyUrl=u=>i.statik?new URL("portfolyo.html?u="+encodeURIComponent(u),location.href).href:location.origin+"/p/"+encodeURIComponent(u),i.LANGS=[{id:"js",ad:"JavaScript",kisa:"JS",aciklama:"Web'in dili. Tarayıcıdan sunucuya, React'ten algoritmalara beş parkur.",key:"kd-nextgen-v1"},{id:"c",ad:"C",kisa:"C",aciklama:"Bilgisayarın nasıl çalıştığını öğreten dil: bellek, işaretçiler, derleyici.",key:"kd-nextgen-c"},{id:"py",ad:"Python",kisa:"Py",aciklama:"Okunaklı ve çok yönlü: otomasyon, veri işleme ve yapay zekânın dili. Tarayıcında gerçek Python 3.12.",key:"kd-nextgen-py"}],i.paths=[...i.LANGS,{id:"linux",ad:"Linux",kisa:">_",key:"kd-nextgen-linux",aciklama:"Terminal, dosyalar, Bash ve sistem yönetimi. Tüm dillerden bağımsız tek eğitim yolu."}];const p=i.LANGS.map(u=>u.id);let c=null;const w=p.includes(window.KD_FORCE_LANG)?window.KD_FORCE_LANG:null;try{c=w||new URLSearchParams(location.search).get("dil")}catch{}const a=!w&&c==="linux"&&/nextgen\.html$/.test(location.pathname);if(!p.includes(c))try{c=localStorage.getItem("kd-lang")}catch{}if(p.includes(c)||(c="js"),a&&(c="linux"),!w&&!a)try{localStorage.setItem("kd-lang",c)}catch{}i.lang=c,i.langInfo=(u=c)=>i.paths.find(d=>d.id===u),i.readLangState=u=>{try{return JSON.parse(localStorage.getItem(i.langInfo(u).key)||"null")}catch{return null}},i.readProfile=()=>{try{return JSON.parse(localStorage.getItem("kd-profile")||"{}")}catch{return{}}}}(window.KD),function(i){const p=i.langInfo().key,c=["name","theme","font"],w=()=>({xp:0,streak:{count:0,last:null,best:0},phases:{},cards:{},code:{},mix:0,daily:{},stats:{reviews:0,hintless:0},badges:{},skills:{},calib:[],placed:{},placement:null,prefs:{name:"",goal:50,theme:"system",font:14,level:"",onboarded:!1}});let a;try{a=Object.assign(w(),JSON.parse(localStorage.getItem(p)||"{}"))}catch{a=w()}const u=(h=new Date)=>h.toLocaleDateString("sv");function d(h){try{(!h?.sessiz||!a.updatedAt)&&(a.updatedAt=Date.now()),localStorage.setItem(p,JSON.stringify(a));const x=i.readProfile();for(const n of c)x[n]=a.prefs[n];i.lang!=="linux"&&(x.lastLang=i.lang),localStorage.setItem("kd-profile",JSON.stringify(x))}catch{}!(h&&h.sessiz)&&i.onSave&&i.onSave()}function v(h){return a.phases[h]||(a.phases[h]={predict:null,viewed:!1,passed:{},attempts:{},hintsUsed:{},explain:{}})}function g(){const h=u(),x=a.streak;if(x.last===h)return;const n=u(new Date(Date.now()-864e5)),S=new Date;S.setDate(S.getDate()-2);const e=a.prefs.protect&&x.last===u(S)&&x.count>=3&&(!x.used||Date.parse(h)-Date.parse(x.used)>=7*864e5);e&&(x.used=h),x.count=x.last===n||e?x.count+1:1,x.last=h,x.best=Math.max(x.best||0,x.count)}function o(h){a.xp+=h,g();const x=u();a.daily[x]=(a.daily[x]||0)+h,d(),i.emit&&i.emit("xp",h)}const f=w();for(const h of["daily","stats","badges","prefs","skills","placed"])a[h]=Object.assign({},f[h],a[h]||{});Array.isArray(a.calib)||(a.calib=[]);const m=i.readProfile();for(const h of c)m[h]!==void 0&&m[h]!==""&&(a.prefs[h]=m[h]);a.streak=Object.assign({best:0},a.streak),a.streak.best=Math.max(a.streak.best||0,a.streak.count||0),i.store={get state(){return a},save:d,phase:v,addXP:o,day:u,replace(h,x){a=Object.assign(w(),h);const n=i.readProfile();for(const S of c)n[S]!==void 0&&n[S]!==""&&(a.prefs[S]=n[S]);d(x)},reset(){const h=a.prefs;a=w(),a.resetAt=Date.now(),a.prefs=h,d()}}}(window.KD),function(i){const p="kd-hesap-sahibi",c="kd-son-kullanici",w=function(e){try{if(!arguments.length){const t=JSON.parse(localStorage.getItem(c)||"null");return t&&t.id?t:null}e?localStorage.setItem(c,JSON.stringify(e)):localStorage.removeItem(c)}catch{}return null},a=e=>e.json().catch(()=>({})),u=(e,t="GET",r)=>fetch(e,{method:t,credentials:"same-origin",headers:r?{"Content-Type":"application/json"}:{},body:r?JSON.stringify(r):void 0});i.mergeLinux=function(t,r){if(!t?.linuxLab?.version)return r;if(!r?.linuxLab?.version)return t;const[s,l]=t.updatedAt>r.updatedAt?[r,t]:[t,r],k=s.linuxLab,y=l.linuxLab,_={...k,...y,repairs:{...k.repairs,...y.repairs},done:{...k.done,...y.done},earned:{...k.earned,...y.earned},mistakes:{...k.mistakes,...y.mistakes},review:{},reviewAt:{},resume:{},resetAt:{}};for(const b of new Set([...Object.keys(k.resume||{}),...Object.keys(y.resume||{})])){const E=k.resetAt?.[b]||0,N=y.resetAt?.[b]||0;(E||N)&&(_.resetAt[b]=Math.max(E,N)),_.resume[b]=_.done[b]?0:Math.max(E>=N&&k.resume?.[b]||0,N>=E&&y.resume?.[b]||0)}for(const b of new Set([...Object.keys(k.review||{}),...Object.keys(y.review||{}),...Object.keys(k.reviewAt||{}),...Object.keys(y.reviewAt||{})])){const E=k.reviewAt?.[b]||0,N=y.reviewAt?.[b]||0;(E||N)&&(_.reviewAt[b]=Math.max(E,N)),(E||N?(E>N?k:y).review?.[b]:k.review?.[b]||y.review?.[b])&&(_.review[b]=!0)}for(const b of["exam","previousExam"])(k[b]?.score??-1)>(y[b]?.score??-1)&&(_[b]=k[b]);(k.bestPrediction!=null||y.bestPrediction!=null)&&(_.bestPrediction=Math.max(k.bestPrediction||0,y.bestPrediction||0));const L={...s.daily,...l.daily};for(const b of Object.keys(L))L[b]=Math.max(s.daily?.[b]||0,l.daily?.[b]||0);const O=i.mergeLabs(s.lab,l.lab);return{...l,daily:L,lab:O,linuxLab:_,xp:5*Object.keys(_.earned).length}};const d=new Map;async function v(e,t){const r=n.kullanici.id+"/"+e,s=await u("/api/ilerleme/"+e,"PUT",{durum:t,base:d.get(r)});if(s.ok){const l=await a(s);l.guncelleme&&d.set(r,l.guncelleme)}return s}const g=e=>JSON.stringify(e,(t,r)=>r&&typeof r=="object"&&!Array.isArray(r)?Object.fromEntries(Object.entries(r).sort(([s],[l])=>s.localeCompare(l))):r),o=(e,t)=>Object.keys({...e,...t}),f=(e,t,r)=>Object.fromEntries(o(e,t).map(s=>[s,r(e?.[s],t?.[s],s)])),m=(e,t)=>Math.max(e||0,t||0);function h(e=[],t=[],r=500){return[...new Map([...e,...t].map(l=>[l.id||g(l),l])).values()].sort((l,k)=>String(l.date||"").localeCompare(String(k.date||""))||(l.at||0)-(k.at||0)||g(l).localeCompare(g(k))).slice(-r)}i.mergeLabs=(e,t)=>f(e,t,(r={},s={})=>{const l=(r.resetAt||0)>(s.resetAt||0)?r:s,k=(r.resetAt||0)===(s.resetAt||0);return{...l,adim:k?m(r.adim,s.adim):l.adim||0,bitti:!!(k?r.bitti||s.bitti:l.bitti),kazanildi:!!(r.kazanildi||s.kazanildi)}}),i.mergeProgress=function(e,t){if(!e||!t)return e||t;if((e.updatedAt||0)>(t.updatedAt||0)&&([e,t]=[t,e]),(t.resetAt||0)!==(e.resetAt||0))return(t.resetAt||0)>(e.resetAt||0)?t:e;const r={...e,...t,xp:m(e.xp,t.xp),daily:f(e.daily,t.daily,m)};for(const s of["cards","badges","skills","code","placed"])(e[s]||t[s])&&(r[s]={...e[s],...t[s]});if(r.phases=f(e.phases,t.phases,(s={},l={})=>({...s,...l,viewed:!!(s.viewed||l.viewed),passed:{...s.passed,...l.passed},attempts:f(s.attempts,l.attempts,m),hintsUsed:{...s.hintsUsed,...l.hintsUsed},explain:{...s.explain,...l.explain}})),(e.lab||t.lab)&&(r.lab=i.mergeLabs(e.lab,t.lab)),e.study||t.study){const s=e.study||{},l=t.study||{},k=f(s.points,l.points,m),y=_=>Object.values(_||{}).reduce((L,O)=>L+O,0);r.xp=m((e.xp||0)-y(s.points),(t.xp||0)-y(l.points))+y(k),r.study={...s,...l,earned:{...s.earned,...l.earned},points:k,events:h(s.events,l.events),history:h(s.history,l.history,100)}}if(e.cFinal||t.cFinal){const s=e.cFinal||{},l=t.cFinal||{},k=r.cFinal={...s,...l,markAt:f(s.markAt,l.markAt,m),marks:f(s.marks,l.marks,(y,_,L)=>(s.markAt?.[L]||0)>(l.markAt?.[L]||0)?y:_??y),exams:f(s.exams,l.exams,(y,_)=>!y||!_?y||_:(y.started||0)!==(_.started||0)?(y.started||0)>(_.started||0)?y:_:y.finished?y:_.finished?_:{...y,..._,answers:{...y.answers,..._.answers}}),rounds:h(s.rounds,l.rounds,20),archive:h(s.archive,l.archive,30)};k.round&&k.rounds.some(y=>y.at===k.round.at)&&delete k.round,(s.lab||l.lab)&&(k.lab={...s.lab,...l.lab,...Object.fromEntries(["review","stars","notes","errors"].map(y=>[y,{...s.lab?.[y],...l.lab?.[y]}]))})}return r};const x=new Set,n={kullanici:null,portfoy:null,durum:"yerel",dinle(e){return x.add(e),()=>x.delete(e)},yay(){x.forEach(e=>{try{e(n)}catch{}})},cevrimdisi:!1,async ben(){if(i.hesapYok)return n.kullanici=null,n.yay(),null;let e=!1;try{const t=await u("/api/auth/ben");if(t.ok){const r=await a(t);n.kullanici=r.kullanici,n.portfoy=r.portfoy||null}else n.kullanici=null,e=t.status===0||t.status>=500}catch{n.kullanici=null,e=!0}return n.kullanici?w(n.kullanici):e?n.kullanici=w():w(null),n.cevrimdisi=e&&!!n.kullanici,n.cevrimdisi&&(n.durum="cevrimdisi"),n.yay(),n.kullanici},async kayit(e){if(i.hesapYok)throw Object.assign(new Error("Bu demo sürümünde hesaplar kapalı. İlerlemen bu tarayıcıda saklanıyor."),{alanlar:{}});const t=await u("/api/auth/kayit","POST",e),r=await a(t);if(!t.ok)throw Object.assign(new Error(r.error||"Kayıt başarısız."),{alanlar:r.alanlar||{},status:t.status});return n.kullanici=r.kullanici,n.yay(),r.kullanici},async giris(e){if(i.hesapYok)throw Object.assign(new Error("Bu demo sürümünde hesaplar kapalı. İlerlemen bu tarayıcıda saklanıyor."),{alanlar:{}});const t=await u("/api/auth/giris","POST",e),r=await a(t);if(!t.ok)throw Object.assign(new Error(r.error||"Giriş başarısız."),{status:t.status});return n.kullanici=r.kullanici,n.yay(),r.kullanici},async cikis(){if(w(null),clearTimeout(n.zamanlayici),await n.esitle(),n.durum!=="esitlendi")return window.alert("İlerlemen henüz gönderilemedi. Kayıtların bu cihazda kaldı. Bağlantını kontrol edip çıkışı yeniden dene."),!1;try{if(!(await u("/api/auth/cikis","POST",{})).ok)throw new Error}catch{return window.alert("Çıkış yapılamadı. Tekrar dene."),!1}try{i.paths.forEach(e=>localStorage.removeItem(e.key)),localStorage.removeItem(p)}catch{}return n.kullanici=null,n.yay(),!0},async esitle(e=!0){if(!n.kullanici||n.cevrimdisi)return n.durum="cevrimdisi",!1;n.durum="esitleniyor",n.yay();let t=null;try{t=localStorage.getItem(p)}catch{}if(t&&t!==n.kullanici.id){i.store.replace({},{sessiz:!0});try{i.paths.forEach(r=>localStorage.removeItem(r.key))}catch{}}try{localStorage.setItem(p,n.kullanici.id)}catch{}try{const r=await u("/api/ilerleme");if(!r.ok)throw new Error;const s=(await a(r)).ilerleme||{};let l=!1;for(const k of i.paths){d.set(n.kullanici.id+"/"+k.id,s[k.id]?.guncelleme||0);const y=i.readLangState(k.id),_=s[k.id]&&s[k.id].durum;if(!y&&!_)continue;const L=k.id==="linux"?i.mergeLinux(y,_):i.mergeProgress(y,_);if(L&&(g(L)!==g(y)&&(k.id===i.lang?(i.store.replace(L,{sessiz:!0}),l=!0):localStorage.setItem(k.key,JSON.stringify(L))),g(L)!==g(_))){const O=await v(k.id,L);if(e&&O.status===409)return n.esitle(!1);if(!O.ok)throw new Error("Kayıt bekliyor")}}return n.durum="esitlendi",n.yay(),l}catch{return n.durum="hata",n.yay(),!1}},zamanlayici:null,planla(){n.kullanici&&(clearTimeout(n.zamanlayici),n.durum="esitleniyor",n.yay(),n.zamanlayici=setTimeout(()=>n.yukleSimdi().catch(()=>{n.durum="hata",n.yay()}),i.lang==="linux"?350:1500))},async yukleSimdi(){if(!n.kullanici||!i.store)return;clearTimeout(n.zamanlayici),n.zamanlayici=null;let e;if(!d.has(n.kullanici.id+"/"+i.lang))return i.store.save({sessiz:!0}),n.esitle();try{if(e=await v(i.lang,i.store.state),e.status===409)return n.esitle()}catch{e={ok:!1,status:0}}!e.ok&&(e.status===0||e.status>=500)&&typeof navigator<"u"&&navigator.onLine===!1?(n.cevrimdisi=!0,n.durum="cevrimdisi"):(n.cevrimdisi=!1,n.durum=e.ok?"esitlendi":"hata",e.status===409&&window.KD_APP?.toast("Başka cihazda değişiklik var. Hesap merkezinden eşitle.")),n.yay()},async portfoyKaydet(e){const t=await u("/api/portfoy","PUT",e),r=await a(t);if(!t.ok)throw new Error(r.error||"Portföy kaydedilemedi.");return n.portfoy=r.portfoy,n.yay(),r.portfoy},async hesapSil(e){const t=await u("/api/hesap","DELETE",{parola:e}),r=await a(t);if(!t.ok)throw new Error(r.error||"Hesap silinemedi.");try{i.paths.forEach(s=>localStorage.removeItem(s.key)),localStorage.removeItem(p)}catch{}w(null),n.kullanici=null,n.yay()}};i.hesap=n,i.onSave=()=>n.planla();const S=()=>{if(n.kullanici&&n.durum==="esitleniyor"&&i.store)try{clearTimeout(n.zamanlayici);const e=JSON.stringify({durum:i.store.state,base:d.get(n.kullanici.id+"/"+i.lang)??0});fetch("/api/ilerleme/"+i.lang,{method:"PUT",keepalive:(typeof TextEncoder=="function"?new TextEncoder().encode(e).length:e.length)<=6e4,credentials:"same-origin",headers:{"Content-Type":"application/json"},body:e}).then(async t=>{if(!t.ok)return;const r=await a(t);r.guncelleme&&n.kullanici&&d.set(n.kullanici.id+"/"+i.lang,r.guncelleme)}).catch(()=>{})}catch{}};addEventListener("online",()=>{!n.kullanici||i.hesapYok||n.ben().then(e=>{if(e&&!n.cevrimdisi)return i.store.save({sessiz:!0}),n.esitle()}).catch(()=>{})}),addEventListener("pagehide",S),addEventListener("visibilitychange",()=>{typeof document<"u"&&document.visibilityState==="hidden"&&S()})}(window.KD),function(i){const p=i.store,c=[.4872,1.4003,3.7145,13.8206,5.1618,1.2298,.8975,.031,1.6474,.1367,1.0461,2.1072,.0793,.3246,1.587,.2272,2.8755],w=-.5,a=19/81,u=.9,d=864e5,v=6e4,g={0:1,3:2,4:3,5:4},o=e=>Math.min(10,Math.max(1,e)),f=(e,t)=>Math.pow(1+a*e/t,w),m=e=>o(c[4]-(e-3)*c[5]),h=e=>Math.min(36500,Math.max(1,Math.round(e/a*(Math.pow(u,1/w)-1))));function x(e){if(!e||e.s!==void 0)return e;const t={s:null,d:null,last:null,due:e.due||Date.now(),reps:e.reps||0,lapses:0};return e.reps>0&&e.interval>0&&(t.s=e.interval,t.d=o(11-(e.ease-1.3)*5),t.last=t.due-e.interval*d),t}function n(e,t,r=Date.now()){const s=g[t]||3,l=Object.assign({},e);if(!l.s)l.s=c[s-1],l.d=m(s);else{const k=Math.max(0,(r-(l.last||r))/d),y=f(k,l.s);l.d=o(c[7]*m(3)+(1-c[7])*(l.d-c[6]*(s-3))),s===1?(l.s=Math.max(.1,c[11]*Math.pow(l.d,-c[12])*(Math.pow(l.s+1,c[13])-1)*Math.exp(c[14]*(1-y))),l.lapses=(l.lapses||0)+1):l.s=l.s*(Math.exp(c[8])*(11-l.d)*Math.pow(l.s,-c[9])*(Math.exp(c[10]*(1-y))-1)*(s===2?c[15]:1)*(s===4?c[16]:1)+1)}return l.reps=(l.reps||0)+1,l.last=r,l.due=s===1?r+10*v:r+h(l.s)*d,l}const S=e=>{const t=e/v;if(t<60)return Math.round(t)+" dk";const r=e/d;return r<30?Math.round(r)+" gün":r<365?Math.round(r/30)+" ay":(r/365).toFixed(1)+" yıl"};for(const e in p.state.cards)p.state.cards[e]=x(p.state.cards[e]);i.srs={enroll(e){let t=!1;e.forEach(r=>{p.state.cards[r]||(p.state.cards[r]={s:null,d:null,last:null,due:Date.now(),reps:0,lapses:0},t=!0)}),t&&p.save()},review(e,t){const r=n(x(p.state.cards[e])||{s:null,reps:0},t);return p.state.cards[e]=r,p.save(),r},preview(e){const t=x(p.state.cards[e])||{s:null},r=Date.now();return Object.fromEntries([0,3,4,5].map(s=>[s,S(n(t,s,r).due-r)]))},retrievability(e){const t=p.state.cards[e];return!t||!t.s||!t.last?null:f((Date.now()-t.last)/d,t.s)},due(e){const t=Date.now();return e.filter(r=>p.state.cards[r.id]&&p.state.cards[r.id].due<=t)},upcoming(e=7){const t=Array(e).fill(0),r=new Date;r.setHours(0,0,0,0);for(const s in p.state.cards){const l=Math.floor((p.state.cards[s].due-r)/d);l>=0&&l<e?t[l]++:l<0&&t[0]++}return t}}}(window.KD),function(i){const p=i.store,c={L0:.15,T:.12,S:.1,G:.2},w=a=>Math.min(.999,Math.max(.001,a));i.bkt={MASTERY:.95,get(a){const u=p.state.skills[a];return u??null},observe(a,u,d=1){let v=p.state.skills[a]==null?c.L0:w(p.state.skills[a]);const g=c.S,o=Math.min(.45,c.G+(1-d)*.25),f=u?v*(1-g)/(v*(1-g)+(1-v)*o):v*g/(v*g+(1-v)*(1-o));return v=f+(1-f)*c.T,p.state.skills[a]=w(Math.round(v*1e3)/1e3),p.save(),v},prior(a,u){p.state.skills[a]=Math.max(p.state.skills[a]||0,u),p.save()}},i.calib={record(a,u){p.state.calib.push({c:a,ok:!!u,t:Date.now()}),p.state.calib.length>400&&p.state.calib.shift(),p.save()},summary(){const a=p.state.calib;if(!a.length)return null;const u=a.reduce((o,f)=>o+Math.pow(f.c-(f.ok?1:0),2),0)/a.length,d=[.3,.6,.9].map(o=>{const f=a.filter(m=>m.c===o);return{c:o,n:f.length,rate:f.length?f.filter(m=>m.ok).length/f.length:null}}),v=a.reduce((o,f)=>o+f.c,0)/a.length,g=a.filter(o=>o.ok).length/a.length;return{n:a.length,brier:u,buckets:d,bias:v-g}}}}(window.KD),function(i){const p=`
const fmt = (v) => {
  try {
    if (typeof v === "string") return JSON.stringify(v);
    if (typeof v === "function") return "[Function " + (v.name || "anonim") + "]";
    if (v === undefined) return "undefined";
    if (typeof v === "number" && isNaN(v)) return "NaN";
    if (v instanceof Promise) return "Promise {…}";
    if (v instanceof Error) return v.name + ": " + v.message;
    return JSON.stringify(v);
  } catch (e) { return String(v); }
};
const logFmt = (v) => typeof v === "string" ? v : fmt(v);
["log", "info", "warn", "error"].forEach((k) => {
  console[k] = (...a) => postMessage({ type: "log", level: k, text: a.map(logFmt).join(" ") });
});
function eq(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a), kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  return ka.every((k) => eq(a[k], b[k]));
}
const lineOf = (err) => {
  const m = String(err && err.stack || "").match(/<anonymous>:(\\d+):\\d+/);
  return m ? Math.max(1, Number(m[1]) - 2) : null;
};
const SQL_BASE = "https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/";
let SQLP = null;
function sqlReady() {
  if (!SQLP) { importScripts(SQL_BASE + "sql-wasm.js"); SQLP = initSqlJs({ locateFile: (f) => SQL_BASE + f }); }
  return SQLP;
}
const lastSet = (r) => (r && r.length ? r[r.length - 1] : { columns: [], values: [] });
const rowKey = (r) => JSON.stringify(r);
const byKey = (a, b) => (rowKey(a) < rowKey(b) ? -1 : rowKey(a) > rowKey(b) ? 1 : 0);
async function runSql(d) {
  let SQL;
  try { SQL = await sqlReady(); } catch (err) { postMessage({ type: "done", error: "SQLite yüklenemedi. İnternet bağlantını kontrol et." }); return; }
  const fresh = () => { const db = new SQL.Database(); if (d.setup) db.run(d.setup); return db; };
  let table = null;
  try { const db = fresh(); table = lastSet(db.exec(d.code)); db.close(); }
  catch (err) { postMessage({ type: "done", error: "SQL hatası: " + err.message }); return; }
  if (!d.tests) { postMessage({ type: "done", table }); return; }
  const results = [];
  for (const t of d.tests) {
    const label = t.label;
    try {
      if (t.codeMatch) { const ok = new RegExp(t.codeMatch, "i").test(d.code); results.push({ label, pass: ok, got: ok ? "var" : "yok", expected: t.codeHint || "kodda bulunmalı" }); continue; }
      const db = fresh();
      let set = lastSet(db.exec(d.code));
      if (t.fails) { let failed = false; try { db.exec(t.fails); } catch (e2) { failed = true; } db.close(); results.push({ label, pass: failed, got: failed ? "reddedildi" : "kabul edildi", expected: "veritabanı reddetmeli" }); continue; }
      if (t.verify) set = lastSet(db.exec(t.verify));
      db.close();
      const rows = set.values;
      if (t.contains) { const ok = JSON.stringify(rows).includes(t.contains); results.push({ label, pass: ok, got: fmt(rows), expected: "'" + t.contains + "' içermeli" }); continue; }
      const pass = t.unordered ? eq(rows.slice().sort(byKey), t.expected.slice().sort(byKey)) : eq(rows, t.expected);
      results.push({ label, pass, got: fmt(rows), expected: fmt(t.expected) });
    } catch (err) {
      results.push({ label, pass: false, got: "SQL hatası: " + err.message, expected: fmt(t.expected), error: true });
    }
  }
  postMessage({ type: "done", results, table });
}
onmessage = async (e) => {
  const { code, fn, tests, wait } = e.data;
  if (e.data.mode === "sql") return runSql(e.data);
  if (e.data.db) {
    try {
      const SQL = await sqlReady();
      const db = new SQL.Database(); db.run(e.data.db);
      self.db = db;
      self.sorgu = (q, p) => { const st = db.prepare(q); if (p) st.bind(p); const out = []; while (st.step()) out.push(st.getAsObject()); st.free(); return out; };
      self.calistir = (q, p) => { db.run(q, p); const degisen = db.getRowsModified(); return { degisen, sonId: self.sorgu("SELECT last_insert_rowid() AS id")[0].id }; };
    } catch (err) { postMessage({ type: "done", error: "SQLite yüklenemedi. İnternet bağlantını kontrol et." }); return; }
  }
  let scope;
  try {
    scope = new Function(code + "\\n;return function (__x) { return eval(__x); };")();
  } catch (err) {
    postMessage({ type: "done", error: err.name + ": " + err.message, line: lineOf(err) });
    return;
  }
  if (!tests) {
    await new Promise((r) => setTimeout(r, wait || 700));
    postMessage({ type: "done" });
    return;
  }
  const results = [];
  for (const t of tests) {
    const label = t.label || (fn + "(" + (t.args || []).map(fmt).join(", ") + ")");
    try {
      let val;
      if (t.setup) scope(t.setup);
      const t0 = performance.now();
      if (t.expr) val = scope(t.expr);
      else {
        const f = scope("typeof " + fn + " !== 'undefined' ? " + fn + " : undefined");
        if (typeof f !== "function") throw new ReferenceError("'" + fn + "' adında bir fonksiyon bulunamadı");
        val = f(...structuredClone(t.args || []));
      }
      val = await val;
      const ms = performance.now() - t0;
      if ("throws" in t) { results.push({ label, pass: false, got: fmt(val), expected: "hata fırlatmalı → " + t.throws }); continue; }
      const dogru = eq(val, t.expected);
      if (t.maxMs && dogru && ms > t.maxMs) { results.push({ label, pass: false, slow: true, ms: Math.round(ms), got: "doğru sonuç, ama " + Math.round(ms) + " ms sürdü", expected: "en fazla " + t.maxMs + " ms" }); continue; }
      results.push({ label, pass: dogru, got: fmt(val), expected: fmt(t.expected), ms: t.maxMs ? Math.round(ms) : undefined });
    } catch (err) {
      if ("throws" in t) {
        const ok = t.throws === true || (err && err.message === t.throws);
        results.push({ label, pass: ok, got: "Hata: " + (err && err.message), expected: "hata → " + t.throws });
      } else {
        results.push({ label, pass: false, got: (err && err.name) + ": " + (err && err.message), expected: fmt(t.expected), error: true, line: lineOf(err) });
      }
    }
  }
  postMessage({ type: "done", results });
};`;let c=null;i.run=function(w,a={}){return new Promise(u=>{c||(c=URL.createObjectURL(new Blob([p],{type:"text/javascript"})));const d=new Worker(c),v=[],g=a.timeout||3e3,o=setTimeout(()=>{d.terminate(),u({logs:v,timeout:!0,error:"Zaman aşımı: kod "+g/1e3+" saniyede bitmedi. Sonsuz döngü olabilir mi?"})},g);d.onmessage=f=>{const m=f.data;if(m.type==="log"){v.push(m),a.onLog&&a.onLog(m);return}clearTimeout(o),d.terminate(),u(Object.assign({logs:v},m))},d.onerror=f=>{f.preventDefault(),clearTimeout(o),d.terminate(),u({logs:v,error:f.message})},d.postMessage({code:w,fn:a.fn,tests:a.tests,wait:a.wait,mode:a.mode,setup:a.setup,db:a.db})})}}(window.KD),function(i){const p="body{margin:16px;font:15px/1.5 system-ui,-apple-system,sans-serif;color:#121110;background:#fff}",c=`{
    "/api/kurslar": [{ "id": 1, "ad": "JavaScript", "sure": 10 }, { "id": 2, "ad": "CSS", "sure": 6 }, { "id": 3, "ad": "React", "sure": 12 }],
    "/api/kullanici/1": { "id": 1, "ad": "Deniz", "rol": "öğrenci" },
    "/api/kullanici/2": { "id": 2, "ad": "Ece", "rol": "mentor" },
    "/api/katalog": [
      { "id": 1, "ad": "React", "sure": 12, "seviye": "orta" },
      { "id": 2, "ad": "CSS", "sure": 6, "seviye": "başlangıç" },
      { "id": 3, "ad": "Node.js", "sure": 14, "seviye": "orta" },
      { "id": 4, "ad": "HTML", "sure": 4, "seviye": "başlangıç" },
      { "id": 5, "ad": "TypeScript", "sure": 8, "seviye": "ileri" }
    ]
  }`,w="https://unpkg.com/react@18.3.1/umd/react.development.js",a="https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js",u="https://unpkg.com/@babel/standalone@7.24.7/babel.min.js";let d=null;i.loadBabel=()=>d||(d=new Promise((e,t)=>{if(window.Babel)return e(window.Babel);const r=document.createElement("script");r.src=u,r.onload=()=>e(window.Babel),r.onerror=()=>{d=null,t(new Error("JSX derleyicisi yüklenemedi. İnternet bağlantını kontrol et."))},document.head.appendChild(r)})),i.compileJsx=async e=>{const t=await i.loadBabel(),r=e.replace(/^[ \t]*import\b[^\n]*$/gm,"").replace(/^([ \t]*)export\s+default\s+(?=(function|class)\b)/gm,"$1").replace(/^([ \t]*)export\s+default\s+[A-Za-z_$][\w$]*\s*;?[ \t]*$/gm,"").replace(/^([ \t]*)export\s+(?=(function|const|let|class)\b)/gm,"$1");try{return{code:t.transform(r,{presets:[["react",{runtime:"classic"}]],retainLines:!0,sourceType:"script",filename:"App.jsx"}).code}}catch(s){return{error:"SyntaxError: "+String(s.message||s).split(`
`)[0].replace(/^.*?App\.jsx:\s*/,"").replace(/\s*\(\d+:\d+\)\s*$/,""),line:s.loc?s.loc.line:null}}};const v=`<script>
Object.assign(window, { useState: React.useState, useEffect: React.useEffect, useRef: React.useRef, useMemo: React.useMemo, useCallback: React.useCallback, useReducer: React.useReducer, useContext: React.useContext, createContext: React.createContext, Fragment: React.Fragment });
window.kd = {
  $: function (s) { return document.querySelector(s); },
  $$: function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); },
  text: function (s) { var e = document.querySelector(s); return e ? e.textContent : null; },
  tick: function (ms) { return window.__kdWait(ms == null ? 30 : ms); },
  click: function (s) { var e = typeof s === "string" ? document.querySelector(s) : s; if (!e) throw new Error("Öğe bulunamadı: " + s); e.click(); return kd.tick(); },
  type: function (s, v) {
    var e = typeof s === "string" ? document.querySelector(s) : s; if (!e) throw new Error("Öğe bulunamadı: " + s);
    var P = e.tagName === "TEXTAREA" ? HTMLTextAreaElement : e.tagName === "SELECT" ? HTMLSelectElement : HTMLInputElement;
    Object.getOwnPropertyDescriptor(P.prototype, "value").set.call(e, v);
    e.dispatchEvent(new Event(e.tagName === "SELECT" ? "change" : "input", { bubbles: true }));
    return kd.tick();
  },
  submit: function (s) { var f = document.querySelector(s); if (!f) throw new Error("Form bulunamadı: " + s); f.requestSubmit(); return kd.tick(); },
  mount: function (C, props) {
    var d = document.createElement("div"); d.className = "kd-test"; d.hidden = true; document.body.appendChild(d);
    var r = ReactDOM.createRoot(d);
    ReactDOM.flushSync(function () { r.render(React.createElement(C, props || {})); });
    d.rerender = function (p) { ReactDOM.flushSync(function () { r.render(React.createElement(C, p || {})); }); };
    return d;
  },
  hook: function (fn) { var out = {}; function H() { out.current = fn(); return null; } kd.mount(H); return out; },
  get errs() { return window.__kdLogs.filter(function (l) { return l.level === "error" || l.level === "warn"; }).map(function (l) { return l.text; }); }
};
</script>`,g=`<script>
try {
  var __r = document.getElementById("root");
  if (__r && !__r.hasChildNodes() && typeof App === "function") {
    var __root = ReactDOM.createRoot(__r);
    ReactDOM.flushSync(function () { __root.render(React.createElement(App)); });
  }
} catch (e) { window.__kdSend({ type: "error", error: (e && e.name ? e.name + ": " : "") + (e && e.message || e) }); }
</script>`,o="Zaman aşımı: döngü bitmiyor. Sonsuz döngü olabilir mi?",f='if(++window.__kdL>3e6)throw new Error("'+o+'");',m='(++window.__kdL>3e6&&(function(){throw new Error("'+o+'");})())',h=e=>String(e).replace(/\b(?:(?:for|while)\s*\(((?:[^()]|\([^()]*\))*)\)|do)\s*\{/g,t=>t+f).replace(/\bwhile\s*\(((?:[^()]|\([^()]*\))*)\)\s*(?!\{)/g,(t,r)=>`while((${m},(${r.trim()||"false"})))`).replace(/\bfor\s*\(([^;()]*);([^;()]*);((?:[^()]|\([^()]*\))*)\)\s*(?!\{)/g,(t,r,s,l)=>`for(${r};(${m},${s.trim()?"("+s+")":"true"});${l})`);i.guardLoop=h;const x=e=>String(e).replace(/<\/script/gi,"<\\/script");function n(e){return`<script>(function(){
var ID=${JSON.stringify(e)};
function send(m){m.kdRun=ID;parent.postMessage(m,"*");}
function fmt(v){try{if(typeof v==="string")return JSON.stringify(v);if(v===undefined)return"undefined";if(typeof v==="number"&&isNaN(v))return"NaN";if(typeof v==="function")return"[Function "+(v.name||"anonim")+"]";if(v instanceof Element)return"<"+v.tagName.toLowerCase()+">";if(v instanceof Promise)return"Promise {…}";if(v instanceof Error)return v.name+": "+v.message;return JSON.stringify(v);}catch(e){return String(v);}}
window.__kdLogs=[];
["log","info","warn","error"].forEach(function(k){console[k]=function(){var a=[].slice.call(arguments);if(typeof a[0]==="string"&&a[0].indexOf("%")>-1){var f=a.shift();f=f.replace(/%[sdoOc]/g,function(t){if(!a.length)return t;var v=a.shift();return t==="%c"?"":String(v);});a.unshift(f);}var text=a.map(function(x){return typeof x==="string"?x:fmt(x);}).join(" ");window.__kdLogs.push({level:k,text:text});send({type:"log",level:k,text:text});};});
addEventListener("error",function(e){send({type:"error",error:(e.error&&e.error.name?e.error.name+": ":"")+String(e.message).replace(/^Uncaught (\\w+: )?/,""),line:e.lineno});});
addEventListener("unhandledrejection",function(e){send({type:"log",level:"error",text:"Yakalanmamış Promise hatası: "+(e.reason&&e.reason.message||e.reason)});});
addEventListener("submit",function(e){if(!e.defaultPrevented){e.preventDefault();window.__kdNoPrevent=true;console.warn("Form gönderildi ve sayfa yenilenecekti! e.preventDefault() unuttun mu?");}});
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(a&&!e.defaultPrevented){e.preventDefault();}});
/* Zamanlayıcı kısıtlamasından (arka plan sekmesi) etkilenmeyen bekleme: MessageChannel ile olay döngüsüne yol ver */
var __mc=new MessageChannel(),__q=[];__mc.port1.onmessage=function(){var f=__q.shift();if(f)f();};
function __yield(){return new Promise(function(r){__q.push(r);__mc.port2.postMessage(0);});}
window.__kdWait=function(ms){var end=performance.now()+ms;function loop(){return performance.now()>=end?Promise.resolve():__yield().then(loop);}return loop();};
var DB=${c};
function FakeResponse(body,status,url){this.status=status;this.ok=status>=200&&status<300;this.statusText=status===200?"OK":"Not Found";this.url=url;this.headers={get:function(h){return /content-type/i.test(h)?"application/json":null;}};this._b=body;this.bodyUsed=false;}
FakeResponse.prototype.text=function(){this.bodyUsed=true;return Promise.resolve(this._b);};
FakeResponse.prototype.json=function(){this.bodyUsed=true;var b=this._b;return new Promise(function(ok,no){try{ok(JSON.parse(b));}catch(e){no(e);}});};
FakeResponse.prototype.clone=function(){return new FakeResponse(this._b,this.status,this.url);};
window.fetch=function(url){return new Promise(function(r){window.__kdWait(40).then(function(){var u=String(url).replace(/^https?:\\/\\/[^/]+/,"").split("?")[0];var hit=DB[u];r(new FakeResponse(JSON.stringify(hit!==undefined?hit:{hata:"Bulunamadı"}),hit!==undefined?200:404,String(url)));});});};
window.__kdL=0;window.__kdSend=send;window.__kdFmt=fmt;
})();</script>`}function S(e){return`<script>(async function(){
await window.__kdWait(80);
var send=window.__kdSend,fmt=window.__kdFmt;
function eq(a,b){if(Object.is(a,b))return true;if(typeof a!=="object"||typeof b!=="object"||!a||!b)return false;if(Array.isArray(a)!==Array.isArray(b))return false;var ka=Object.keys(a),kb=Object.keys(b);return ka.length===kb.length&&ka.every(function(k){return eq(a[k],b[k]);});}
var tests=${x(JSON.stringify(e||null))};
if(!tests){await window.__kdWait(400);send({type:"done"});return;}
var results=[];
for(var i=0;i<tests.length;i++){var t=tests[i];
  try{var v=(0,eval)(t.check);v=await v;results.push({label:t.label,pass:eq(v,t.expected),got:fmt(v),expected:fmt(t.expected)});}
  catch(err){results.push({label:t.label,pass:false,got:(err&&err.name)+": "+(err&&err.message),expected:fmt(t.expected),error:true});}
}
send({type:"done",results:results});
})();</script>`}i.runWeb=async function(e){let t=null;if(e.lang==="jsx"){try{t=await i.compileJsx(e.code)}catch(r){t={error:r.message}}if(t.error){if(e.host){const r=document.createElement("pre");r.className="preview-error",r.textContent=t.error+(t.line?`
(`+t.line+". satır)":""),e.host.replaceChildren(r)}return{logs:[{level:"error",text:t.error}],error:t.error,line:t.line}}}return new Promise(r=>{const s=Math.random().toString(36).slice(2);let l=`<!doctype html><html lang="tr"><head><meta charset="utf-8"><style>${p}</style>`,k="",y=0;e.lang==="css"?(l+=`<style>${e.code}</style>`,k=e.scaffold||""):e.lang==="html"?k=e.code:e.lang==="jsx"?k=e.scaffold||'<div id="root"></div>':k=e.scaffold||"",e.lang==="jsx"&&(l+=`<script src="${w}"></script><script src="${a}"></script>`);let _=l+n(s)+(e.lang==="jsx"?v:"")+`</head><body>
`+k+`
`;(e.lang==="js"||e.lang==="jsx")&&(_+=`<script>
`,y=_.split(`
`).length,_+=x(h(t?t.code:e.code))+`
</script>
`,e.lang==="jsx"&&(_+=g)),_+=S(e.tests)+"</body></html>";let L=e.host;L||(L=document.getElementById("kd-offscreen")||Object.assign(document.body.appendChild(document.createElement("div")),{id:"kd-offscreen"}),L.style.cssText="position:fixed;left:-10000px;top:0;width:800px;height:600px;");const O=document.createElement("iframe");O.setAttribute("sandbox","allow-scripts allow-forms"),O.title="Önizleme",O.className="preview-frame",L.replaceChildren(O);const b=[];let E=null,N=null,M=!1;const z=T=>{M||(M=!0,clearTimeout(j),removeEventListener("message",A),r(Object.assign({logs:b,error:E,line:N},T)))},A=T=>{const R=T.data;if(!(T.source!==O.contentWindow||!R||R.kdRun!==s)){if(R.type==="log"){b.push(R);return}if(R.type==="error"){b.push({level:"error",text:R.error}),E||(E=R.error,(e.lang==="js"||e.lang==="jsx")&&R.line>=y&&(N=R.line-y+1));return}R.type==="done"&&z({results:R.results})}},j=setTimeout(()=>z({timeout:!0,error:E||"Zaman aşımı: sayfa yanıt vermedi. Sonsuz döngü olabilir mi?"}),e.lang==="jsx"?9e3:5e3);addEventListener("message",A),O.srcdoc=_})}}(window.KD),function(i){const p=['#line 1 "quagen_on.h"',"#include <stdio.h>","#include <stdlib.h>","#include <string.h>","#include <stdbool.h>","#include <stdint.h>","#include <math.h>","#include <ctype.h>","static long kd_ayrilan = 0;","#ifdef KD_TARAYICI","#define KD_BAS 16","#define KD_CANLI 0x51A6E7u","#define KD_OLU 0xDEADF0u",'static void kd_dur(const char *tur, void *p) { fprintf(stderr, "QUAGEN bellek denetimi: %s (%p)\\n", tur, p); abort(); }',"static void kd_kontrol(void *p) { unsigned char *b = (unsigned char *)p - KD_BAS; unsigned m = *(unsigned *)(b + 8);",'  if (m == KD_OLU) kd_dur("double-free: ayni bellek iki kez free edildi", p);','  if (m != KD_CANLI) kd_dur("bad-free: malloc ile alinmamis bir adres", p);','  size_t n = *(size_t *)b; for (int i = 0; i < 8; i++) if (b[KD_BAS + n + i] != 0xFD) kd_dur("heap-buffer-overflow: ayrilan blogun sonundan tasildi", p); }',"static void *kd_malloc(size_t n) { unsigned char *b = malloc(KD_BAS + n + 8); if (!b) return NULL;","  *(size_t *)b = n; *(unsigned *)(b + 8) = KD_CANLI; memset(b + KD_BAS, 0xBE, n); memset(b + KD_BAS + n, 0xFD, 8); kd_ayrilan++; return b + KD_BAS; }","static void *kd_calloc(size_t a, size_t c) { if (c && a > (size_t)-1 / c) return NULL; void *p = kd_malloc(a * c); if (p) memset(p, 0, a * c); return p; }","static void kd_free(void *p) { if (!p) return; kd_kontrol(p); unsigned char *b = (unsigned char *)p - KD_BAS;","  *(unsigned *)(b + 8) = KD_OLU; memset(p, 0xDD, *(size_t *)b); kd_ayrilan--; }","static void *kd_realloc(void *p, size_t n) { if (!p) return kd_malloc(n); kd_kontrol(p); size_t eski = *(size_t *)((unsigned char *)p - KD_BAS);","  void *q = kd_malloc(n); if (!q) return NULL; memcpy(q, p, eski < n ? eski : n); kd_free(p); return q; }","#else","static inline void *kd_malloc(size_t n) { void *p = malloc(n); if (p) kd_ayrilan++; return p; }","static inline void *kd_calloc(size_t a, size_t b) { void *p = calloc(a, b); if (p) kd_ayrilan++; return p; }","static inline void *kd_realloc(void *p, size_t n) { void *q = realloc(p, n); if (!p && q) kd_ayrilan++; return q; }","static inline void kd_free(void *p) { if (p) kd_ayrilan--; free(p); }","#endif","#define malloc kd_malloc","#define calloc kd_calloc","#define realloc kd_realloc","#define free kd_free",'#line 1 "main.c"'].join(`
`)+`
`,c={int:n=>`printf("\\n@@KD%d@@%d\\n", __i, (int)(${n}));`,long:n=>`printf("\\n@@KD%d@@%ld\\n", __i, (long)(${n}));`,size:n=>`printf("\\n@@KD%d@@%zu\\n", __i, (size_t)(${n}));`,double:n=>`printf("\\n@@KD%d@@%.9g\\n", __i, (double)(${n}));`,char:n=>`printf("\\n@@KD%d@@%c\\n", __i, (char)(${n}));`,bool:n=>`printf("\\n@@KD%d@@%d\\n", __i, (${n}) ? 1 : 0);`,str:n=>`{ const char *kd_s = (${n}); printf("\\n@@KD%d@@%s\\n", __i, kd_s ? kd_s : "(null)"); }`};function w(n){return`
#line 1 "quagen_test.c"
int main(void) {
  setvbuf(stdout, NULL, _IONBF, 0);
${n.map((e,t)=>e.expr?`  { int __i = ${t}; ${e.setup||""}
    ${c[e.type||"int"](e.expr)} }`:"").join(`
`)}
  return 0;
}
`}const a=(n,S)=>S==="str"?JSON.stringify(n):S==="char"?"'"+n+"'":String(n),u=n=>String(n).replace(/\r/g,"").split(`
`).map(S=>S.replace(/\s+$/,"")).join(`
`).replace(/\n+$/,""),d=[[/heap-buffer-overflow/,"Ayrılan bellek bloğunun dışına erişildi: dizi sınırını aştın ya da metnin sonundaki '\\0' için yer ayırmadın."],[/stack-buffer-overflow/,"Yığındaki bir dizinin sınırı aşıldı: indeks 0 ile n − 1 arasında olmalı."],[/global-buffer-overflow/,"Global bir dizinin sınırı aşıldı."],[/heap-use-after-free/,"free edilmiş belleği kullandın. free'den sonra o işaretçiyle işin bitmiş olmalı."],[/double-free/,"Aynı bellek iki kez free edildi."],[/attempting free on address which was not malloc|bad-free/,"malloc ile alınmamış bir adres free edildi."],[/stack-overflow/,"Yığın taştı: özyinelemenin temel durumu eksik ya da hiç ulaşılmıyor."],[/SEGV|segmentation|null pointer|address 0x0+\b/i,"Geçersiz bir adrese erişildi: NULL ya da başlatılmamış bir işaretçi kullanılıyor olabilir."],[/signed integer overflow/,"İşaretli tam sayı taştı: sonuç türün sınırını aştı. Daha geniş bir tür (long) gerekebilir."],[/division by zero/,"Sıfıra bölme yapıldı."],[/index .* out of bounds/,"Dizi indeksi sınırların dışında."],[/shift exponent/,"Geçersiz bit kaydırma miktarı."],[/load of null pointer|member access within null pointer/,"NULL işaretçi üzerinden okuma yapıldı."],[/memory access out of bounds/,"Belleğin geçersiz bir yerine erişildi: dizi sınırı dışı, NULL ya da başlatılmamış bir işaretçi olabilir."],[/call stack|Maximum call stack|stack exhausted/i,"Yığın taştı: özyinelemenin temel durumu eksik ya da hiç ulaşılmıyor."],[/integer divide by zero|divide by zero/,"Sıfıra bölme yapıldı."],[/integer overflow/,"Tam sayı taşması (ya da INT_MIN / -1) oluştu."],[/\[wasm\] unreachable/,"Program tanımsız bir duruma ulaştı ve durduruldu: işaretli tam sayı taşması, dizi sınırı dışına erişim ya da abort() olabilir. Hata satırını bulmak için değişkenlerin değerlerini printf ile yazdır."]];function v(n){if(!n)return null;if(n.timedOut)return{text:"Program 4 saniyede bitmedi. Döngünün bitiş koşulunu ya da özyinelemenin temel durumunu kontrol et.",line:null};const S=n.stderr||"";if(!S&&n.exitCode===0)return null;const e=S.match(/main\.c:(\d+)/),t=e?Number(e[1]):null,r=d.find(([l])=>l.test(S)),s=(S.match(/SUMMARY: [^\n]+/)||S.match(/runtime error: [^\n]+/)||[""])[0];return r?{text:r[1]+(t?` (main.c, ${t}. satır)`:""),line:t,raw:s}:n.signal?{text:`Program ${n.signal} sinyaliyle sonlandı.`,line:t,raw:s}:n.exitCode!==0&&S?{text:"Program hata ile bitti.",line:t,raw:s||S.split(`
`)[0]}:null}i.explainCrash=v;function g(n){const S=String(n||"").split(`
`),e=S.find(s=>/main\.c:\d+:\d+: error/.test(s))||S.find(s=>/error/.test(s))||S[0]||"",t=e.match(/main\.c:(\d+):\d+: (?:fatal )?error: (.*)/),r=S.filter(s=>/main\.c:\d+:\d+: warning/.test(s));return{line:t?Number(t[1]):null,msg:t?t[2]:e,warnings:r}}i.cCompileInfo=g;let o=null;const f=()=>o||(o=fetch("/api/c/token",{cache:"no-store"}).then(n=>{if(!n.ok)throw new Error;return n.json()}).then(n=>n.token).catch(n=>{throw o=null,n})),m=(n,S)=>i.cTarayici?i.cTarayici.calistirHepsi(n,S):Promise.resolve({netError:"C derleyicisi yüklenemedi."});async function h(n,S){if(i.statik)return m(n,S);let e;try{e=await f()}catch{return m(n,S)}try{let t=await fetch("/api/c/run",{method:"POST",headers:{"Content-Type":"application/json","X-Kodera-Token":e},body:JSON.stringify({code:n,runs:S})});t.status===403&&(o=null,e=await f(),t=await fetch("/api/c/run",{method:"POST",headers:{"Content-Type":"application/json","X-Kodera-Token":e},body:JSON.stringify({code:n,runs:S})}));const r=await t.json();return t.ok?r:{netError:r.error||"C çalıştırıcı hata verdi ("+t.status+")."}}catch{return{netError:"C çalıştırıcıya ulaşılamadı. Sunucuyu node server.js ile başlattığından emin ol."}}}i.runC=async function(n,S={}){const e=S.mode||"fn",t=S.tests||null,r=[],s=/\bmain\s*\(/.test(n);let l,k;if(e==="stdout"||!t&&s)l=p+n,k=t?t.filter(b=>!b.codeMatch&&!b.codeNot).map(b=>({stdin:b.stdin||""})):[{stdin:S.stdin||""}];else{const b=t?t.filter(E=>E.expr):[];l=p+n+(t?w(b):`
int main(void) { return 0; }
`),k=[{stdin:""}]}const y=await h(l,k);if(y.netError)return{logs:r,error:y.netError};const _=g(y.compile&&y.compile.output);if(_.warnings.forEach(b=>r.push({level:"warn",text:b.replace(/^.*?main\.c:/,"main.c:")})),!y.compile.ok)return{logs:r,error:"Derleme hatası: "+_.msg,line:_.line,compileOutput:y.compile.output,compileError:!0};const L=b=>v(b);if(!t){const b=y.runs[0];b.stdout&&b.stdout.replace(/\n$/,"").split(`
`).forEach(N=>r.push({level:"log",text:N}));const E=L(b);return E?{logs:r,error:E.text+(E.raw?`
`+E.raw:""),line:E.line}:(!b.stdout&&!s&&r.push({level:"log",text:"Derleme başarılı"+(_.warnings.length?", uyarıları oku.":", uyarı yok.")+" Bu görevde main yok; kodunu testler çağırır."}),{logs:r})}const O=[];if(e==="stdout"){let b=0;for(const E of t){if(E.codeMatch||E.codeNot){O.push(x(E,n));continue}const N=y.runs[b++],M=L(N),z=u(N.stdout),A=u(E.stdout),j=!M&&(E.contains?z.includes(u(E.contains)):z===A);O.push({label:E.label,pass:j,got:M?M.text:JSON.stringify(z),expected:JSON.stringify(E.contains?"…"+u(E.contains)+"…":A),crash:M,line:M&&M.line})}}else{const b=y.runs[0],E={};String(b.stdout).replace(/@@KD(\d+)@@([^\n]*)/g,(A,j,T)=>(E[j]=T,A));const N=String(b.stdout).replace(/\n?@@KD\d+@@[^\n]*\n?/g,`
`).trim();N&&N.split(`
`).forEach(A=>r.push({level:"log",text:A}));const M=L(b);let z=0;for(const A of t){if(A.codeMatch||A.codeNot){O.push(x(A,n));continue}const j=String(z++);if(!(j in E)){O.push({label:A.label,pass:!1,got:M?M.text:"Bu teste gelinemedi.",expected:a(A.expected,A.type),crash:M,line:M&&M.line,error:!0});continue}const T=E[j];let R;A.type==="double"?R=Math.abs(parseFloat(T)-A.expected)<=1e-6*Math.max(1,Math.abs(A.expected)):A.type==="bool"?R=T===(A.expected?"1":"0"):R=T===String(A.expected);const C=A.type==="bool"?String(T==="1"):A.type==="str"?JSON.stringify(T):A.type==="char"?"'"+T+"'":T;O.push({label:A.label,pass:R,got:C,expected:a(A.expected,A.type)})}M&&r.push({level:"error",text:M.text+(M.raw?`
`+M.raw:"")})}return{logs:r,results:O,line:(O.find(b=>b.line)||{}).line}};function x(n,S){const e=S.replace(/\/\/.*$/gm,"").replace(/\/\*[\s\S]*?\*\//g,""),t=n.codeMatch?new RegExp(n.codeMatch).test(e):!new RegExp(n.codeNot).test(e);return{label:n.label,pass:t,got:t?"uygun":n.codeMatch?"bulunamadı":"kullanılmış",expected:n.codeHint||(n.codeMatch?"kodda olmalı":"kullanılmamalı")}}}(window.KD),function(i){let p=null;i.tutor={async available(){if(p!==null)return p;if(i.hesapYok)return p=!1;try{const c=await fetch("/api/health",{cache:"no-store"});p=c.ok?!!(await c.json()).ai:!1}catch{p=!1}return p},dersBaglami(c){const w=(window.KD_CURRICULUM||[]).filter(o=>(o.language||"js")===(c?c.language||"js":i.lang));if(!w.length)return null;const a=window.KD_APP,u=c||a&&a.mastery&&w.find(o=>a.mastery(o)<.66)||w[a&&a.mastery?w.length-1:0],d=[];let v=0;for(const o of w.filter(f=>f.no<u.no).sort((f,m)=>m.no-f.no)){const f=(o.concepts||[]).join(", ");if(v+f.length+3>1e3)break;d.unshift(f),v+=f.length+3}const g=((window.KAM_DERSLER||{})[u.id]||[]).filter(o=>o[0]==="kod").pop();return{baslik:`Ders ${u.no}: ${u.title}`,hedef:u.goal,kavramlar:(u.concepts||[]).join(", "),ogretilenler:d.join(" | "),ornek:c?String(g?g[1]:u.example&&u.example.code||"").slice(0,900):""}},diagnose(c,w){const a=[],u=c.error||"";if(c.timeout?a.push("Kodun bitmedi. Döngünün koşulu bir gün yanlış oluyor mu? Sayaç değişkenini artırıyor musun?"):/SyntaxError/.test(u)?a.push("Söz dizimi hatası"+(c.line?" ("+c.line+". satır civarı)":"")+": parantez, süslü parantez ve tırnakların eşleştiğini kontrol et. Mesaj: "+u):u&&a.push("Kod çalışırken hata oluştu: "+u),w&&w.lang==="c"&&c.compileError){const m=String(c.error),h=/undeclared identifier|use of undeclared/.test(m)?"Tanımlanmamış bir isim kullanıyorsun: yazımı ve değişkenin hangi blokta tanımlandığını kontrol et.":/implicit declaration of function/.test(m)?"Derleyici bu fonksiyonu tanımıyor: ilgili #include eksik olabilir ya da fonksiyonu kullanmadan önce tanımlamadın.":/expected ';'/.test(m)?"Bir ifadenin sonunda noktalı virgül eksik.":/redefinition of 'main'|redefinition/.test(m)?"Aynı isim iki kez tanımlanmış. Bu görevde main yazmana gerek yok; testler kendi main'ini ekler.":/incompatible (pointer|integer)/.test(m)?"Tür uyuşmazlığı: işaretçi ile değeri karıştırıyor olabilirsin (& ve * kullanımını kontrol et).":/expression is not assignable/.test(m)?"Atanamayan bir şeye değer atıyorsun. Karşılaştırma için == kullanılır.":/expected expression|expected '\)'|expected '}'/.test(m)?"Söz dizimi hatası: parantez ve süslü parantezlerin eşleştiğini kontrol et.":null;h&&a.splice(0,a.length,h+" Derleyici: "+m)}const d=(c.results||[]).find(m=>m.crash);if(d)return a.push(d.crash.text+(d.crash.raw?" Sanitizer raporu: "+d.crash.raw.replace(/^SUMMARY: /,""):"")),a;const v=c.results||[];if(!v.length)return a;const g=v.filter(m=>!m.pass);if(!g.length)return a;const o=g[0];/no such (table|column)/.test(o.got)?a.push("Veritabanında böyle bir tablo ya da sütun yok: "+o.got.replace(/^SQL hatası: /,"")+". Şemaya bak ve yazımı kontrol et."):/syntax error/.test(o.got)?a.push("SQL söz dizimi hatası: "+o.got.replace(/^SQL hatası: /,"")+". Anahtar kelimelerin sırası SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT olmalı."):o.slow?a.push("Sonucun doğru ama yavaş: "+o.ms+" ms. İç içe döngü, döngü içinde includes/indexOf ya da gereksiz sıralama var mı? Set, Map veya iki işaretçiyle tek geçişe indirmeyi dene."):/bulunamadı/.test(o.got)?a.push("Fonksiyon adı tam olarak `"+w.fn+"` olmalı. Büyük/küçük harf ve Türkçe karakterlere dikkat."):/is not defined/.test(o.got)?a.push("Tanımlanmamış bir isim kullanıyorsun: "+o.got.replace(/^ReferenceError: /,"")+". Yazım hatası olabilir mi?"):/is not a function/.test(o.got)?a.push("Fonksiyon olmayan bir şeyi çağırıyorsun: "+o.got+". Metot adını doğru yazdın mı?"):/Cannot read prop/.test(o.got)?a.push("undefined/null bir değerin özelliğine erişiliyor. Bu değişken o anda ne içeriyor? console.log ile bak."):w&&w.lang==="py"&&o.got==="None"&&o.expected!=="None"?a.push("Fonksiyonun None döndürüyor. `return` yazmayı unuttun mu? print() ekrana yazar, return değeri geri verir; ikisi aynı şey değildir."):w&&w.lang==="py"&&o.error?a.push(o.got):o.got==="undefined"&&o.expected!=="undefined"?a.push("Fonksiyonun hiçbir şey döndürmüyor (undefined). `return` yazmayı unuttun mu? console.log ile return aynı şey değildir."):o.got==="NaN"?a.push("Sonuç NaN: bir sayıya undefined ya da metin karışıyor olabilir. Döngü sınırlarını ve boş girdiyi kontrol et."):o.got==="Promise {…}"&&a.push("Sonuç bir Promise. Değerine ulaşmak için await kullanmalısın.");let f=null;if(w&&w.lang==="sql")try{const m=JSON.parse(o.expected),h=JSON.parse(o.got);if(Array.isArray(m)&&Array.isArray(h)){const x=m[0]?m[0].length:0,n=h[0]?h[0].length:0;h.length!==m.length?f="Satır sayısı tutmuyor: "+m.length+" satır bekleniyor, sorgun "+h.length+" satır döndürdü. "+(h.length>m.length?"Süzme koşulun (WHERE/HAVING) eksik ya da fazla geniş olabilir.":"Koşulun fazla dar ya da JOIN türü yanlış olabilir."):n!==x?f="Sütun sayısı tutmuyor: "+x+" sütun bekleniyor, sorgun "+n+" sütun döndürdü. SELECT listesini kontrol et.":JSON.stringify(m.slice().sort())===JSON.stringify(h.slice().sort())?f="Satırlar doğru ama sıraları farklı. ORDER BY'ı kontrol et.":f="Satır ve sütun sayısı doğru ama değerler farklı. Sonuç tablosunu Konsol sekmesinde beklenenle karşılaştır."}}catch{}return a.push(v.length-g.length+"/"+v.length+" test geçti. "+(f?"İlk başarısız test ("+o.label+"): "+f:"İlk başarısız test: "+o.label+" → beklenen "+o.expected+", senin sonucun "+o.got+".")),a},async ask(c){const w=await fetch("/api/tutor",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(c)});if(!w.ok)throw new Error("Mentor şu an yanıt veremiyor ("+w.status+")");return(await w.json()).reply}}}(window.KD),function(i){const p=d=>String(d).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");i.esc=p;const c=/(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|var|function|return|if|else|for|while|of|in|new|async|await|try|catch|finally|throw|typeof|instanceof)\b|\b(true|false|null|undefined|NaN)\b|\b(\d+(?:\.\d+)?)\b/g;i.hl=d=>p(d).replace(c,(v,g,o,f,m,h)=>g?'<i class="t-c">'+g+"</i>":o?'<i class="t-s">'+o+"</i>":f?'<i class="t-k">'+f+"</i>":m?'<i class="t-l">'+m+"</i>":'<i class="t-n">'+h+"</i>");const w=/(&lt;!--.*?--&gt;)|(&lt;\/?[a-zA-Z][\w-]*)|("[^"]*")|(\s[a-zA-Z_:@-]+)(?==)|(\/?&gt;)/g;i.hlHtml=d=>p(d).replace(w,(v,g,o,f,m,h)=>g?'<i class="t-c">'+g+"</i>":o?'<i class="t-k">'+o+"</i>":f?'<i class="t-s">'+f+"</i>":m?'<i class="t-l">'+m+"</i>":'<i class="t-k">'+h+"</i>"),i.hlCss=d=>p(d).replace(/(\/\*.*?\*\/)|([\w-]+)(?=\s*:)|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|fr|rem|em|%|s)?\b)/g,(v,g,o,f)=>g?'<i class="t-c">'+g+"</i>":o?'<i class="t-l">'+o+"</i>":'<i class="t-n">'+f+"</i>"),i.hlDoc=(d,v)=>{if(v==="css")return d.split(`
`).map(i.hlCss);if(v==="sql")return d.split(`
`).map(i.hlSql);if(v==="c")return d.split(`
`).map(i.hlC);if(v==="jsx")return d.split(`
`).map(o=>i.hl(o).replace(/(&lt;\/?)([A-Za-z][\w.]*)/g,'$1<i class="t-tag">$2</i>').replace(/\/?&gt;/g,'<i class="t-tag">$&</i>'));if(v!=="html")return d.split(`
`).map(i.hl);let g="html";return d.split(`
`).map(o=>g==="html"&&/<script\b/i.test(o)&&!/<\/script>/i.test(o)?(g="js",i.hlHtml(o)):g==="html"&&/<style\b/i.test(o)&&!/<\/style>/i.test(o)?(g="css",i.hlHtml(o)):g!=="html"&&/<\/(script|style)>/i.test(o)?(g="html",i.hlHtml(o)):g==="js"?i.hl(o):g==="css"?i.hlCss(o):i.hlHtml(o))};const a=/(--.*$)|('(?:[^']|'')*')|\b(SELECT|FROM|WHERE|AND|OR|NOT|NULL|IS|IN|AS|ON|JOIN|LEFT|INNER|OUTER|GROUP|BY|ORDER|HAVING|LIMIT|OFFSET|ASC|DESC|DISTINCT|COUNT|SUM|AVG|MIN|MAX|ROUND|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|INDEX|PRIMARY|KEY|REFERENCES|UNIQUE|CHECK|DEFAULT|BEGIN|COMMIT|ROLLBACK|TRANSACTION|BETWEEN|LIKE|CASE|WHEN|THEN|ELSE|END|EXPLAIN|QUERY|PLAN|INTEGER|TEXT|REAL|DROP|ALTER|ADD|COLUMN|IF|EXISTS)\b|\b(\d+(?:\.\d+)?)\b/gi;i.hlSql=d=>p(d).replace(a,(v,g,o,f,m)=>g?'<i class="t-c">'+g+"</i>":o?'<i class="t-s">'+o+"</i>":f?'<i class="t-k">'+f+"</i>":'<i class="t-n">'+m+"</i>");const u=/(\/\/.*$|\/\*.*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(^\s*#\s*\w+.*$)|\b(int|long|short|char|double|float|void|unsigned|signed|const|static|struct|typedef|enum|union|return|if|else|for|while|do|switch|case|default|break|continue|sizeof|size_t|bool|true|false|NULL)\b|\b(\d+(?:\.\d+)?[uUlLfF]*)\b/g;i.hlC=d=>p(d).replace(u,(v,g,o,f,m,h)=>g?'<i class="t-c">'+g+"</i>":o?'<i class="t-s">'+o+"</i>":f?'<i class="t-l">'+f+"</i>":m?'<i class="t-k">'+m+"</i>":'<i class="t-n">'+h+"</i>"),i.md=d=>p(d).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/`([^`]+)`/g,"<code>$1</code>")}(window.KD);
;
/* assets/js/python.js */
(function(d){const g="https://cdn.jsdelivr.net/pyodide/v"+"0.26.4"+"/full/",z=String.raw`
import sys, io, json, math, traceback

def _iz(e):
    satir = None
    if isinstance(e, SyntaxError) and getattr(e, "filename", None) == "main.py":
        satir = e.lineno
    for fr in traceback.extract_tb(e.__traceback__):
        if fr.filename == "main.py":
            satir = fr.lineno
    return {"tur": type(e).__name__, "mesaj": str(e), "satir": satir}

def _calis(stdin, f):
    eski_in, eski_out = sys.stdin, sys.stdout
    sys.stdin = io.StringIO(stdin)
    tampon = io.StringIO()
    sys.stdout = tampon
    deger, hata = None, None
    try:
        deger = f()
    except SystemExit:
        pass
    except BaseException as e:
        hata = _iz(e)
    finally:
        sys.stdin, sys.stdout = eski_in, eski_out
    return deger, tampon.getvalue()[:60000], hata

def _norm(v):
    if isinstance(v, (list, tuple)):
        return [_norm(x) for x in v]
    if isinstance(v, (set, frozenset)):
        xs = [_norm(x) for x in v]
        try:
            return sorted(xs)
        except TypeError:
            return xs
    if isinstance(v, dict):
        return {(k if isinstance(k, str) else str(k)): _norm(x) for k, x in v.items()}
    return v

def _sayi(x):
    return isinstance(x, (int, float)) and not isinstance(x, bool)

def _esit(a, b):
    if _sayi(a) and _sayi(b):
        return a == b or math.isclose(a, b, rel_tol=1e-9, abs_tol=1e-9)
    if isinstance(a, bool) or isinstance(b, bool):
        return type(a) is type(b) and a == b
    if isinstance(a, list) and isinstance(b, list):
        return len(a) == len(b) and all(_esit(x, y) for x, y in zip(a, b))
    if isinstance(a, dict) and isinstance(b, dict):
        return a.keys() == b.keys() and all(_esit(a[k], b[k]) for k in a)
    return type(a) is type(b) and a == b

def _goster(v):
    try:
        s = repr(v)
    except Exception:
        s = "<gösterilemedi>"
    return s if len(s) <= 400 else s[:400] + "…"

def kd_run(istek_json):
    istek = json.loads(istek_json)
    kod = istek.get("code", "")
    mod = istek.get("mode", "fn")
    testler = istek.get("tests")
    try:
        derl = compile(kod, "main.py", "exec")
    except SyntaxError as e:
        return json.dumps({"derleme": _iz(e)})
    sys.setrecursionlimit(1500)

    if not testler or mod == "stdout":
        girdiler = [t.get("stdin", "") for t in testler] if testler else [istek.get("stdin", "")]
        kosular = []
        for g in girdiler:
            ns = {"__name__": "__main__"}
            _, cikti, hata = _calis(g, lambda: exec(derl, ns))
            kosular.append({"stdout": cikti, "hata": hata})
        return json.dumps({"kosular": kosular})

    sonuclar, ilk_cikti = [], None
    for t in testler:
        etiket = t.get("label", t.get("expr", ""))
        ns = {"__name__": "kodera_test"}
        _, cikti, hata = _calis("", lambda: exec(derl, ns))
        if ilk_cikti is None:
            ilk_cikti = cikti
        if hata:
            sonuclar.append({"label": etiket, "pass": False, "hata": hata})
            continue
        if t.get("setup"):
            _, _, hata = _calis("", lambda: exec(compile(t["setup"], "test", "exec"), ns))
            if hata:
                sonuclar.append({"label": etiket, "pass": False, "hata": hata})
                continue
        ifade = compile(t["expr"], "test", "eval")
        deger, _, hata = _calis("", lambda: eval(ifade, ns))
        if "throws" in t:
            beklenen = t["throws"]
            ok = bool(hata) and (beklenen is True or hata["tur"] == beklenen)
            sonuclar.append({"label": etiket, "pass": ok,
                             "got": (hata["tur"] + ": " + hata["mesaj"]) if hata else "hata yok, sonuç " + _goster(deger),
                             "expected": (beklenen if isinstance(beklenen, str) else "bir hata") + " fırlatmalı"})
            continue
        if hata:
            sonuclar.append({"label": etiket, "pass": False, "hata": hata, "expected": _goster(t.get("expected"))})
            continue
        beklenen = t.get("expected")
        sonuclar.append({"label": etiket, "pass": _esit(_norm(deger), beklenen), "got": _goster(deger), "expected": _goster(beklenen)})
    return json.dumps({"sonuclar": sonuclar, "cikti": ilk_cikti or ""})
`,N=`
let pyP = null;
function hazir() {
  if (!pyP) {
    importScripts(${JSON.stringify(g)} + "pyodide.js");
    pyP = loadPyodide({ indexURL: ${JSON.stringify(g)} }).then((py) => { py.runPython(${JSON.stringify(z)}); return py; });
  }
  return pyP;
}
onmessage = async (e) => {
  let py;
  try { py = await hazir(); } catch (err) { postMessage({ tip: "bitti", yukleme: String(err && err.message || err) }); return; }
  postMessage({ tip: "basladi" });
  try {
    const f = py.globals.get("kd_run");
    const out = f(JSON.stringify(e.data));
    f.destroy();
    postMessage(Object.assign({ tip: "bitti" }, JSON.parse(out)));
  } catch (err) { postMessage({ tip: "bitti", ic: String(err && err.message || err) }); }
};`,w={NameError:e=>{const a=(e.match(/'([^']+)'/)||[])[1];return(a?"`"+a+"`":"Bu isim")+" tanımlı değil. Yazımı (büyük/küçük harf) kontrol et ya da kullanmadan önce tanımla."},UnboundLocalError:()=>"Fonksiyonun içinde bu değişkene değer atadığın için Python onu yerel sayıyor, ama atamadan önce okuyorsun.",TypeError:e=>/unsupported operand|can only concatenate|must be str/.test(e)?"Uyumsuz türleri birleştiriyorsun (ör. metin + sayı). Gerekirse str() ya da int() ile dönüştür.":/not callable/.test(e)?"Fonksiyon olmayan bir şeyi çağırıyorsun. Bir değişkene fonksiyonla aynı adı vermiş olabilir misin?":/argument/.test(e)?"Fonksiyonu yanlış sayıda ya da yanlış adlı argümanla çağırıyorsun.":/not subscriptable/.test(e)?"İndekslenemeyen bir değere [ ] ile erişiyorsun (ör. None ya da sayı).":/not iterable/.test(e)?"Üzerinde döngü kurulamayan bir değeri dolaşmaya çalışıyorsun.":"Bir işlem yanlış türde değerle yapılıyor.",ValueError:e=>/invalid literal for int/.test(e)?"int() sayıya çevrilemeyen bir metin aldı. Girdide boşluk ya da harf olabilir mi? strip() dene.":"Doğru türde ama geçersiz bir değer.",IndexError:()=>"Liste dışına çıktın. Geçerli indeksler 0 ile len(liste) − 1 arasındadır; boş liste olabilir mi?",KeyError:e=>"Sözlükte "+e+" anahtarı yok. `in` ile kontrol et ya da .get(anahtar, varsayılan) kullan.",ZeroDivisionError:()=>"Sıfıra bölme. Bölmeden önce paydanın 0 olup olmadığını kontrol et.",AttributeError:e=>/NoneType/.test(e)?"None değerinin bir özelliğine erişiyorsun. Bir fonksiyon return etmeyi unutmuş olabilir (ör. list.sort() None döndürür).":"Bu nesnede böyle bir özellik ya da metot yok. Adını ve türünü kontrol et.",IndentationError:()=>"Girinti hatası. Python'da bloklar girintiyle belirlenir: aynı bloktaki satırlar aynı miktarda (4 boşluk) içeride olmalı; iki noktadan (:) sonra girinti gelir.",TabError:()=>"Sekme ve boşluk karışmış. Girintide yalnızca boşluk kullan.",SyntaxError:e=>/expected ':'/.test(e)?"if, for, while, def ve class satırlarının sonunda iki nokta (:) olmalı.":/never closed|unterminated|EOF/.test(e)?"Açılan bir parantez ya da tırnak kapanmamış.":/invalid syntax. Maybe you meant '==' /.test(e)?"Karşılaştırma için == kullanılır; = atamadır.":"Söz dizimi hatası: parantezleri, tırnakları ve iki noktaları kontrol et.",RecursionError:()=>"Özyineleme durmuyor. Temel durumun var mı ve her çağrı ona yaklaşıyor mu?",EOFError:()=>"input() okuyacak girdi bulamadı. Programına girdi vermek için çıktı panelindeki Girdi kutusunu kullan.",ModuleNotFoundError:()=>"Bu modül tarayıcıdaki Python'da yok. Standart kütüphane modüllerini kullan.",AssertionError:()=>"Bir assert koşulu sağlanmadı.",StopIteration:()=>"Biten bir yineleyiciden next() ile değer istendi.",OverflowError:()=>"Sayı çok büyük (genellikle ondalıklı sayılarda).",MemoryError:()=>"Bellek yetmedi: çok büyük bir liste ya da sonsuz büyüyen bir yapı olabilir."};d.pyAcikla=e=>{if(!e)return"";const a=w[e.tur];return(a?a(e.mesaj||"")+" ":"")+"("+e.tur+(e.mesaj?": "+e.mesaj:"")+(e.satir?", "+e.satir+". satır":"")+")"};let u=null,f=null,h=Promise.resolve();function _(){return f||(f=URL.createObjectURL(new Blob([N],{type:"text/javascript"}))),u=new Worker(f),u}const m=e=>String(e??"").replace(/\r/g,"").split(`
`).map(a=>a.replace(/\s+$/,"")).join(`
`).replace(/\n+$/,"");function x(e,a){const l=a.replace(/#.*$/gm,""),n=e.codeMatch?new RegExp(e.codeMatch).test(l):!new RegExp(e.codeNot).test(l);return{label:e.label,pass:n,got:n?"uygun":e.codeMatch?"bulunamadı":"kullanılmış",expected:e.codeHint||(e.codeMatch?"kodda olmalı":"kullanılmamalı")}}function v(e,a){return new Promise(l=>{const n=u||_();let y=setTimeout(()=>r({yuklemeZamanAsimi:!0}),9e4);function r(t){clearTimeout(y),n.onmessage=null,(t.zamanAsimi||t.yuklemeZamanAsimi)&&(n.terminate(),u===n&&(u=null)),l(t)}n.onmessage=t=>{if(t.data.tip==="basladi"){clearTimeout(y),y=setTimeout(()=>r({zamanAsimi:!0}),a);return}r(t.data)},n.onerror=t=>{t.preventDefault&&t.preventDefault(),n.terminate(),u===n&&(u=null),r({ic:t.message||"Python çalıştırıcı hatası"})},n.postMessage(e)})}d.pyHazirla=()=>{u||(_(),v({code:"pass",mode:"stdout",tests:null},5e3))},d.runPy=function(e,a={}){const l=h.then(()=>P(e,a));return h=l.catch(()=>{}),l};async function P(e,a){const l=a.mode||"fn",n=a.tests||null,y=n?n.filter(s=>!s.codeMatch&&!s.codeNot):null,r=[],t=await v({code:e,mode:l,tests:y,stdin:a.stdin||""},a.timeout||5e3);if(t.yukleme||t.yuklemeZamanAsimi)return{logs:r,error:"Python yüklenemedi. İnternet bağlantını kontrol et ve tekrar dene."};if(t.zamanAsimi)return{logs:r,timeout:!0,error:"Zaman aşımı: kod "+(a.timeout||5e3)/1e3+" saniyede bitmedi. Sonsuz döngü olabilir mi?"};if(t.ic)return{logs:r,error:"Python çalıştırıcı hatası: "+t.ic};if(t.derleme)return{logs:r,error:d.pyAcikla(t.derleme),line:t.derleme.satir,compileError:!0};const p=s=>m(s).split(`
`).filter((o,i,c)=>o||i<c.length-1);if(!n||l==="stdout"){if(!n){const i=t.kosular[0];return i.stdout&&p(i.stdout).forEach(c=>r.push({level:"log",text:c})),i.hata?{logs:r,error:d.pyAcikla(i.hata),line:i.hata.satir}:{logs:r}}const s=[];let o=0;for(const i of n){if(i.codeMatch||i.codeNot){s.push(x(i,e));continue}const c=t.kosular[o++],b=m(c.stdout),S=m(i.stdout),O=!c.hata&&(i.contains?b.includes(m(i.contains)):b===S);s.push({label:i.label,pass:O,got:c.hata?d.pyAcikla(c.hata):JSON.stringify(b),expected:JSON.stringify(i.contains?"…"+m(i.contains)+"…":S),error:!!c.hata,line:c.hata&&c.hata.satir})}return{logs:r,results:s,line:(s.find(i=>i.line)||{}).line}}t.cikti&&p(t.cikti).forEach(s=>r.push({level:"log",text:s}));const k=[];let M=0;for(const s of n){if(s.codeMatch||s.codeNot){k.push(x(s,e));continue}const o=t.sonuclar[M++];o.hata?k.push({label:o.label,pass:!1,got:d.pyAcikla(o.hata),expected:o.expected||"",error:!0,line:o.hata.satir}):k.push({label:o.label,pass:o.pass,got:o.got,expected:o.expected})}return{logs:r,results:k,line:(k.find(s=>s.line)||{}).line}}const j=/(#.*$)|("""[^]*?"""|'''[^]*?'''|[rbfRBF]?"(?:[^"\\]|\\.)*"|[rbfRBF]?'(?:[^'\\]|\\.)*')|(@[\w.]+)|\b(def|class|return|if|elif|else|for|while|in|not|and|or|is|None|True|False|import|from|as|try|except|finally|raise|with|lambda|yield|pass|break|continue|global|nonlocal|assert|del|async|await|match|case)\b|\b(print|len|range|int|str|float|list|dict|set|tuple|sum|min|max|sorted|enumerate|zip|map|filter|input|abs|round|isinstance|open|any|all|reversed|type|bool|self)\b|\b(\d+(?:\.\d+)?)\b/g,A=e=>String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");d.hlPy=e=>A(e).replace(j,(a,l,n,y,r,t,p)=>l?'<i class="t-c">'+l+"</i>":n?'<i class="t-s">'+n+"</i>":y?'<i class="t-l">'+y+"</i>":r?'<i class="t-k">'+r+"</i>":t?'<i class="t-l">'+t+"</i>":'<i class="t-n">'+p+"</i>");const E=d.hlDoc;E&&(d.hlDoc=(e,a)=>a==="py"?e.split(`
`).map(d.hlPy):E(e,a))})(window.KD);
;
/* assets/js/portfolyo.js */
(function(){const b=(s,n=document)=>n.querySelector(s),o=(s,n=document)=>[...n.querySelectorAll(s)],i=s=>String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),g=matchMedia("(prefers-reduced-motion: reduce)").matches,d=b("#pf"),h=(location.pathname.match(/^\/p\/([a-z0-9_-]{3,24})/)||[])[1]||new URLSearchParams(location.search).get("u"),y=s=>String(s||"K").trim().split(/\s+/).map(n=>n[0]).slice(0,2).join("").toLocaleUpperCase("tr");function j(s,n){const r=2*Math.PI*44;return`<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" class="ring-bg"/><circle cx="50" cy="50" r="44" class="ring-fg" stroke-dasharray="${r}" stroke-dashoffset="${r}" data-hedef="${r*(1-s)}" style="--d:${n*120}ms"/></svg>`}const L=s=>i(s).split("").map((n,l)=>n===" "?" ":`<span class="ch" style="--i:${l}">${n}</span>`).join("");function p(s){document.title="Portföy bulunamadı — QUAGEN",d.innerHTML=`<section class="empty reveal in"><p class="big-404">404</p><h1>${i(s)}</h1><p>Kullanıcı adını kontrol et. Portföy sahibi onu gizlemiş de olabilir.</p><a class="btn" href="${KD.statik?"index.html":"/index.html"}">QUAGEN'e git</a></section>`}async function S(){if(!h)return p("Bu portföy bulunamadı.");let s;try{const a=await fetch("/api/portfoy/"+encodeURIComponent(h));if(!a.ok)return p("Bu portföy bulunamadı ya da gizli.");s=(await a.json()).portfoy}catch{return p("Portföy yüklenemedi.")}const n=s.ad||"@"+s.kullaniciAdi;document.title=`${n} — QUAGEN portföyü`;const l=s.ozet&&s.ozet.diller||[],r=l.reduce((a,e)=>a+(e.gecilen||0),0),D=l.reduce((a,e)=>a+(e.xp||0),0),w=Math.max(0,...l.map(a=>a.enUzunSeri||0)),u=l.flatMap(a=>(a.parkurlar||[]).filter(e=>e.toplam&&e.gecilen===e.toplam).map(e=>({dil:a.ad,ad:e.ad}))),m=s.baglantilar||{},A=[["GitHub",m.github],["LinkedIn",m.linkedin],["Web",m.web]].filter(a=>a[1]);d.innerHTML=`
      <section class="hero">
        <div class="hero-av" aria-hidden="true"><span>${i(y(s.ad||s.kullaniciAdi))}</span></div>
        <div class="hero-txt">
          <p class="handle">@${i(s.kullaniciAdi)}${s.konum?` · ${i(s.konum)}`:""}</p>
          <h1 class="name" aria-label="${i(n)}">${L(n)}</h1>
          ${s.baslik?`<p class="headline">${i(s.baslik)}</p>`:""}
          ${s.bio?`<p class="bio">${i(s.bio)}</p>`:""}
          <div class="links">${A.map(([a,e])=>`<a href="${i(e)}" target="_blank" rel="noopener nofollow">${a}</a>`).join("")}<span class="since">QUAGEN'de ${new Date(s.uyelik).toLocaleDateString("tr-TR",{month:"long",year:"numeric"})}'den beri</span></div>
        </div>
      </section>

      <section class="stats reveal">
        <div><b data-count="${r}">0</b><span>testli görev geçti</span></div>
        <div><b data-count="${l.length}">0</b><span>dil</span></div>
        <div><b data-count="${u.length}">0</b><span>sertifika</span></div>
        <div><b data-count="${D}">0</b><span>XP</span></div>
        <div><b data-count="${w}">0</b><span>gün en uzun seri</span></div>
      </section>

      ${l.length?`<section class="sec reveal"><h2>Diller ve parkurlar</h2>
        <div class="langs">${l.map((a,e)=>`
          <article class="lang">
            <div class="lang-ring">${j(a.toplam?a.gecilen/a.toplam:0,e)}<div class="lr-in"><b>${a.toplam?Math.round(a.gecilen/a.toplam*100):0}%</b><span>${i(a.ad)}</span></div></div>
            <ul class="tracks">${(a.parkurlar||[]).map(t=>`<li class="${t.toplam&&t.gecilen===t.toplam?"done":""}"><span>${i(t.ad)}</span><span class="tm"><i style="--w:${t.toplam?t.gecilen/t.toplam*100:0}%"></i></span><small>${t.gecilen}/${t.toplam}</small></li>`).join("")}</ul>
          </article>`).join("")}</div></section>`:""}

      ${u.length?`<section class="sec reveal"><h2>Sertifikalar</h2><div class="certs">${u.map(a=>`<div class="cert"><span class="seal" aria-hidden="true"></span><b>${i(a.ad)}</b><small>${i(a.dil)} · tüm görevler testlerle doğrulandı</small></div>`).join("")}</div></section>`:""}

      ${l.some(a=>(a.beceriler||[]).some(e=>e.v!=null))?`<section class="sec reveal"><h2>Beceri haritası</h2><p class="muted">Her kare bir konu. Renk, Bayesçi bilgi takibiyle tahmin edilen hâkimiyet düzeyi.</p>
        ${l.map(a=>`<div class="skills"><span class="sk-t">${i(a.ad)}</span><div class="sk-cells">${(a.beceriler||[]).map((e,t)=>`<span class="sk lv-${e.v==null?0:e.v<40?1:e.v<70?2:e.v<95?3:4}" style="--i:${t}" title="${i(e.ad)}${e.v==null?"":" · %"+e.v}">${e.no}</span>`).join("")}</div></div>`).join("")}
        <div class="sk-legend"><span><i class="lv-1"></i>Başlangıç</span><span><i class="lv-2"></i>Gelişiyor</span><span><i class="lv-3"></i>Yakın</span><span><i class="lv-4"></i>Hâkim</span></div></section>`:""}

      ${(s.projeler||[]).length?`<section class="sec reveal"><h2>Öne çıkan çözümler</h2><div class="projects">${s.projeler.map((a,e)=>`
        <article class="proj" style="--i:${e}">
          <div class="proj-top"><span class="tag">${i(a.dil==="c"?"C":a.dil==="py"?"Python":a.kodDili==="jsx"?"React":a.kodDili==="sql"?"SQL":a.kodDili==="html"?"HTML":a.kodDili==="css"?"CSS":"JavaScript")}</span><span class="ok">Testleri geçti</span></div>
          <h3>${i(a.baslik)}</h3>
          <p class="muted small">${i(a.faz)}</p>
          ${a.not?`<p class="note">${i(a.not)}</p>`:""}
          <button class="code-toggle" aria-expanded="false">Kodu göster</button>
          <div class="code-wrap"><pre class="code">${KD.hlDoc(a.kod,a.kodDili==="jsx"?"jsx":a.kodDili).map((t,c)=>`<span class="ln" style="--n:${c}"><i class="n">${c+1}</i>${t||" "}</span>`).join("")}</pre></div>
        </article>`).join("")}</div></section>`:""}`,o(".code-toggle").forEach(a=>a.addEventListener("click",()=>{const e=a.nextElementSibling,t=a.getAttribute("aria-expanded")==="true";a.setAttribute("aria-expanded",!t),a.textContent=t?"Kodu göster":"Kodu gizle",e.style.maxHeight=t?"0px":e.scrollHeight+"px",e.classList.toggle("open",!t)}));const v=a=>{const e=Number(a.dataset.count)||0;if(g||!e){a.textContent=e.toLocaleString("tr-TR");return}const t=performance.now(),c=900,k=E=>{const f=Math.min(1,(E-t)/c);a.textContent=Math.round(e*(1-Math.pow(1-f,3))).toLocaleString("tr-TR"),f<1&&requestAnimationFrame(k)};requestAnimationFrame(k)},$=new IntersectionObserver(a=>a.forEach(e=>{e.isIntersecting&&(e.target.classList.add("in"),o("[data-count]",e.target).forEach(v),o(".ring-fg",e.target).forEach(t=>t.style.strokeDashoffset=t.dataset.hedef),$.unobserve(e.target))}),{threshold:.15});o(".reveal").forEach(a=>g?(a.classList.add("in"),o("[data-count]",a).forEach(v),o(".ring-fg",a).forEach(e=>e.style.strokeDashoffset=e.dataset.hedef)):$.observe(a)),requestAnimationFrame(()=>d.classList.add("ready"))}S()})();
;
/* assets/js/pwa.js */
(function(){"use strict";window.QUAGEN_STATIK&&"serviceWorker"in navigator&&window.isSecureContext&&addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").catch(()=>{})});let e=null;const n=()=>{if(!(e||!document.body)){if(!document.getElementById("kd-pwa-stil")){const t=document.createElement("style");t.id="kd-pwa-stil",t.textContent=".kd-cevrimdisi{position:fixed;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:10px;max-width:calc(100vw - 32px);padding:10px 16px;border-radius:980px;background:#0b1530;color:#f5f1e6;font:500 13px/1.35 -apple-system,BlinkMacSystemFont,'Inter',sans-serif;box-shadow:0 0 0 1px rgba(212,178,106,.35),0 18px 40px -18px rgba(0,0,0,.6)}.kd-cevrimdisi i{flex:none;width:8px;height:8px;border-radius:50%;background:#d4b26a}@media (prefers-reduced-motion:no-preference){.kd-cevrimdisi{animation:kd-cd-gir .25s ease-out}}@keyframes kd-cd-gir{from{opacity:0;transform:translate(-50%,8px)}}",document.head.appendChild(t)}e=document.createElement("div"),e.className="kd-cevrimdisi",e.setAttribute("role","status"),e.innerHTML='<i aria-hidden="true"></i><span>Çevrimdışısın. İlerlemen bu cihazda saklanıyor; bağlanınca eşitlenir.</span>',document.body.appendChild(e)}},a=()=>{e&&(e.remove(),e=null)};addEventListener("offline",n),addEventListener("online",a);const i=()=>{navigator.onLine===!1&&n()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i):i()})();
;