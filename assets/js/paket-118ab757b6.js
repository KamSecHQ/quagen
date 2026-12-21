/* assets/js/engine.js */
window.KD=window.KD||{},function(s){s.statik=!!window.QUAGEN_STATIK,s.bulut=!!window.QUAGEN_BULUT_HAZIR,s.hesapYok=s.statik&&!s.bulut,s.portfoyUrl=p=>s.statik?new URL("portfolyo.html?u="+encodeURIComponent(p),location.href).href:location.origin+"/p/"+encodeURIComponent(p),s.LANGS=[{id:"js",ad:"JavaScript",kisa:"JS",aciklama:"Web'in dili. Tarayıcıdan sunucuya, React'ten algoritmalara beş parkur.",key:"kd-nextgen-v1"},{id:"c",ad:"C",kisa:"C",aciklama:"Bilgisayarın nasıl çalıştığını öğreten dil: bellek, işaretçiler, derleyici.",key:"kd-nextgen-c"},{id:"py",ad:"Python",kisa:"Py",aciklama:"Okunaklı ve çok yönlü: otomasyon, veri işleme ve yapay zekânın dili. Tarayıcında gerçek Python 3.12.",key:"kd-nextgen-py"}],s.paths=[...s.LANGS,{id:"linux",ad:"Linux",kisa:">_",key:"kd-nextgen-linux",aciklama:"Terminal, dosyalar, Bash ve sistem yönetimi. Tüm dillerden bağımsız tek eğitim yolu."}];const d=s.LANGS.map(p=>p.id);let u=null;const w=d.includes(window.KD_FORCE_LANG)?window.KD_FORCE_LANG:null;try{u=w||new URLSearchParams(location.search).get("dil")}catch{}const i=!w&&u==="linux"&&/nextgen\.html$/.test(location.pathname);if(!d.includes(u))try{u=localStorage.getItem("kd-lang")}catch{}if(d.includes(u)||(u="js"),i&&(u="linux"),!w&&!i)try{localStorage.setItem("kd-lang",u)}catch{}s.lang=u,s.langInfo=(p=u)=>s.paths.find(f=>f.id===p),s.readLangState=p=>{try{return JSON.parse(localStorage.getItem(s.langInfo(p).key)||"null")}catch{return null}},s.readProfile=()=>{try{return JSON.parse(localStorage.getItem("kd-profile")||"{}")}catch{return{}}}}(window.KD),function(s){const d=s.langInfo().key,u=["name","theme","font"],w=()=>({xp:0,streak:{count:0,last:null,best:0},phases:{},cards:{},code:{},mix:0,daily:{},stats:{reviews:0,hintless:0},badges:{},skills:{},calib:[],placed:{},placement:null,prefs:{name:"",goal:50,theme:"system",font:14,level:"",onboarded:!1}});let i;try{i=Object.assign(w(),JSON.parse(localStorage.getItem(d)||"{}"))}catch{i=w()}const p=(a=new Date)=>a.toLocaleDateString("sv");function f(a){try{i.updatedAt=Date.now(),localStorage.setItem(d,JSON.stringify(i));const c=s.readProfile();for(const t of u)c[t]=i.prefs[t];s.lang!=="linux"&&(c.lastLang=s.lang),localStorage.setItem("kd-profile",JSON.stringify(c))}catch{}!(a&&a.sessiz)&&s.onSave&&s.onSave()}function b(a){return i.phases[a]||(i.phases[a]={predict:null,viewed:!1,passed:{},attempts:{},hintsUsed:{},explain:{}})}function g(){const a=p(),c=i.streak;if(c.last===a)return;const t=p(new Date(Date.now()-864e5)),m=new Date;m.setDate(m.getDate()-2);const e=i.prefs.protect&&c.last===p(m)&&c.count>=3&&(!c.used||Date.parse(a)-Date.parse(c.used)>=7*864e5);e&&(c.used=a),c.count=c.last===t||e?c.count+1:1,c.last=a,c.best=Math.max(c.best||0,c.count)}function l(a){i.xp+=a,g();const c=p();i.daily[c]=(i.daily[c]||0)+a,f(),s.emit&&s.emit("xp",a)}const r=w();for(const a of["daily","stats","badges","prefs","skills","placed"])i[a]=Object.assign({},r[a],i[a]||{});Array.isArray(i.calib)||(i.calib=[]);const y=s.readProfile();for(const a of u)y[a]!==void 0&&y[a]!==""&&(i.prefs[a]=y[a]);i.streak=Object.assign({best:0},i.streak),i.streak.best=Math.max(i.streak.best||0,i.streak.count||0),s.store={get state(){return i},save:f,phase:b,addXP:l,day:p,replace(a,c){i=Object.assign(w(),a);const t=s.readProfile();for(const m of u)t[m]!==void 0&&t[m]!==""&&(i.prefs[m]=t[m]);f(c)},reset(){const a=i.prefs;i=w(),i.prefs=a,f()}}}(window.KD),function(s){const d="kd-hesap-sahibi",u="kd-son-kullanici",w=function(a){try{if(!arguments.length){const c=JSON.parse(localStorage.getItem(u)||"null");return c&&c.id?c:null}a?localStorage.setItem(u,JSON.stringify(a)):localStorage.removeItem(u)}catch{}return null},i=a=>a.json().catch(()=>({})),p=(a,c="GET",t)=>fetch(a,{method:c,credentials:"same-origin",headers:t?{"Content-Type":"application/json"}:{},body:t?JSON.stringify(t):void 0});s.mergeLinux=function(c,t){if(!c?.linuxLab?.version)return t;if(!t?.linuxLab?.version)return c;const[m,e]=c.updatedAt>t.updatedAt?[t,c]:[c,t],n=m.linuxLab,o=e.linuxLab,h={...n,...o,done:{...n.done,...o.done},earned:{...n.earned,...o.earned},mistakes:{...n.mistakes,...o.mistakes},review:{},reviewAt:{},resume:{},resetAt:{}};for(const v of new Set([...Object.keys(n.resume||{}),...Object.keys(o.resume||{})])){const S=n.resetAt?.[v]||0,L=o.resetAt?.[v]||0;(S||L)&&(h.resetAt[v]=Math.max(S,L)),h.resume[v]=h.done[v]?0:Math.max(S>=L&&n.resume?.[v]||0,L>=S&&o.resume?.[v]||0)}for(const v of new Set([...Object.keys(n.review||{}),...Object.keys(o.review||{}),...Object.keys(n.reviewAt||{}),...Object.keys(o.reviewAt||{})])){const S=n.reviewAt?.[v]||0,L=o.reviewAt?.[v]||0;(S||L)&&(h.reviewAt[v]=Math.max(S,L)),(S||L?(S>L?n:o).review?.[v]:n.review?.[v]||o.review?.[v])&&(h.review[v]=!0)}for(const v of["exam","previousExam"])(n[v]?.score??-1)>(o[v]?.score??-1)&&(h[v]=n[v]);(n.bestPrediction!=null||o.bestPrediction!=null)&&(h.bestPrediction=Math.max(n.bestPrediction||0,o.bestPrediction||0));const k={...m.daily,...e.daily};for(const v of Object.keys(k))k[v]=Math.max(m.daily?.[v]||0,e.daily?.[v]||0);return{...e,daily:k,linuxLab:h,xp:5*Object.keys(h.earned).length}};const f=new Map;async function b(a,c){const t=r.kullanici.id+"/"+a,m=await p("/api/ilerleme/"+a,"PUT",{durum:c,base:f.get(t)});if(m.ok){const e=await i(m);e.guncelleme&&f.set(t,e.guncelleme)}return m}const g=a=>{if(!a||!a.phases)return 0;let c=0;for(const t in a.phases)c+=Object.keys((a.phases[t]||{}).passed||{}).length;return c*1e3+(a.xp||0)},l=new Set,r={kullanici:null,portfoy:null,durum:"yerel",dinle(a){return l.add(a),()=>l.delete(a)},yay(){l.forEach(a=>{try{a(r)}catch{}})},cevrimdisi:!1,async ben(){if(s.hesapYok)return r.kullanici=null,r.yay(),null;let a=!1;try{const c=await p("/api/auth/ben");if(c.ok){const t=await i(c);r.kullanici=t.kullanici,r.portfoy=t.portfoy||null}else r.kullanici=null,a=c.status===0||c.status>=500}catch{r.kullanici=null,a=!0}return r.kullanici?w(r.kullanici):a?r.kullanici=w():w(null),r.cevrimdisi=a&&!!r.kullanici,r.cevrimdisi&&(r.durum="cevrimdisi"),r.yay(),r.kullanici},async kayit(a){if(s.hesapYok)throw Object.assign(new Error("Bu demo sürümünde hesaplar kapalı. İlerlemen bu tarayıcıda saklanıyor."),{alanlar:{}});const c=await p("/api/auth/kayit","POST",a),t=await i(c);if(!c.ok)throw Object.assign(new Error(t.error||"Kayıt başarısız."),{alanlar:t.alanlar||{},status:c.status});return r.kullanici=t.kullanici,r.yay(),t.kullanici},async giris(a){if(s.hesapYok)throw Object.assign(new Error("Bu demo sürümünde hesaplar kapalı. İlerlemen bu tarayıcıda saklanıyor."),{alanlar:{}});const c=await p("/api/auth/giris","POST",a),t=await i(c);if(!c.ok)throw Object.assign(new Error(t.error||"Giriş başarısız."),{status:c.status});return r.kullanici=t.kullanici,r.yay(),t.kullanici},async cikis(){w(null);try{await r.yukleSimdi()}catch{}await p("/api/auth/cikis","POST",{});try{s.paths.forEach(a=>localStorage.removeItem(a.key)),localStorage.removeItem(d)}catch{}r.kullanici=null,r.yay()},async esitle(){if(!r.kullanici||r.cevrimdisi)return!1;r.durum="esitleniyor",r.yay();let a=null;try{a=localStorage.getItem(d)}catch{}if(a&&a!==r.kullanici.id){s.store.replace({},{sessiz:!0});try{s.paths.forEach(c=>localStorage.removeItem(c.key))}catch{}}try{localStorage.setItem(d,r.kullanici.id)}catch{}try{const c=await p("/api/ilerleme");if(!c.ok)throw new Error;const t=(await i(c)).ilerleme||{};let m=!1;for(const e of s.paths){f.set(r.kullanici.id+"/"+e.id,t[e.id]?.guncelleme||0);const n=s.readLangState(e.id),o=t[e.id]&&t[e.id].durum;if(e.id==="linux"&&n?.linuxLab&&o?.linuxLab){const S=s.mergeLinux(n,o),L=O=>JSON.stringify(O,(_,x)=>x&&typeof x=="object"&&!Array.isArray(x)?Object.fromEntries(Object.entries(x).sort(([R],[N])=>R.localeCompare(N))):x),T=O=>L(S.linuxLab)!==L(O.linuxLab)||S.xp!==O.xp;if(T(n)&&(e.id===s.lang?(s.store.replace(S,{sessiz:!0}),m=!0):localStorage.setItem(e.key,JSON.stringify(S))),T(o)&&!(await b(e.id,S)).ok)throw new Error("Linux eşitlemesi başarısız");continue}const h=g(n),k=g(o);if(o&&(k>h||k===h&&(t[e.id].guncelleme||0)>(n&&n.updatedAt||0)))e.id===s.lang?(s.store.replace(o,{sessiz:!0}),m=!0):localStorage.setItem(e.key,JSON.stringify(o));else if(n&&(h>0||n.study||n.linuxLab)&&(!o||h>k||n.updatedAt>(t[e.id].guncelleme||0))&&!(await b(e.id,n)).ok)throw new Error("Eşitleme başarısız")}return r.durum="esitlendi",r.yay(),m}catch{return r.durum="hata",r.yay(),!1}},zamanlayici:null,planla(){r.kullanici&&(clearTimeout(r.zamanlayici),r.durum="esitleniyor",r.yay(),r.zamanlayici=setTimeout(()=>r.yukleSimdi().catch(()=>{r.durum="hata",r.yay()}),s.lang==="linux"?350:1500))},async yukleSimdi(){if(!r.kullanici||!s.store)return;clearTimeout(r.zamanlayici);let a;try{a=await b(s.lang,s.store.state)}catch{a={ok:!1,status:0}}!a.ok&&(a.status===0||a.status>=500)&&typeof navigator<"u"&&navigator.onLine===!1?(r.cevrimdisi=!0,r.durum="cevrimdisi"):(r.cevrimdisi=!1,r.durum=a.ok?"esitlendi":"hata",a.status===409&&window.KD_APP?.toast("Başka cihazda değişiklik var. Hesap merkezinden eşitle.")),r.yay()},async portfoyKaydet(a){const c=await p("/api/portfoy","PUT",a),t=await i(c);if(!c.ok)throw new Error(t.error||"Portföy kaydedilemedi.");return r.portfoy=t.portfoy,r.yay(),t.portfoy},async hesapSil(a){const c=await p("/api/hesap","DELETE",{parola:a}),t=await i(c);if(!c.ok)throw new Error(t.error||"Hesap silinemedi.");try{s.paths.forEach(m=>localStorage.removeItem(m.key)),localStorage.removeItem(d)}catch{}w(null),r.kullanici=null,r.yay()}};s.hesap=r,s.onSave=()=>r.planla();const y=()=>{if(r.kullanici&&r.durum==="esitleniyor"&&s.store)try{clearTimeout(r.zamanlayici);const a=JSON.stringify({durum:s.store.state,base:f.get(r.kullanici.id+"/"+s.lang)});fetch("/api/ilerleme/"+s.lang,{method:"PUT",keepalive:a.length<=6e4,credentials:"same-origin",headers:{"Content-Type":"application/json"},body:a}).catch(()=>{})}catch{}};addEventListener("online",()=>{!r.kullanici||s.hesapYok||r.ben().then(a=>{if(a&&!r.cevrimdisi)return r.yukleSimdi()}).catch(()=>{})}),addEventListener("pagehide",y),addEventListener("visibilitychange",()=>{typeof document<"u"&&document.visibilityState==="hidden"&&y()})}(window.KD),function(s){const d=s.store,u=[.4872,1.4003,3.7145,13.8206,5.1618,1.2298,.8975,.031,1.6474,.1367,1.0461,2.1072,.0793,.3246,1.587,.2272,2.8755],w=-.5,i=19/81,p=.9,f=864e5,b=6e4,g={0:1,3:2,4:3,5:4},l=e=>Math.min(10,Math.max(1,e)),r=(e,n)=>Math.pow(1+i*e/n,w),y=e=>l(u[4]-(e-3)*u[5]),a=e=>Math.min(36500,Math.max(1,Math.round(e/i*(Math.pow(p,1/w)-1))));function c(e){if(!e||e.s!==void 0)return e;const n={s:null,d:null,last:null,due:e.due||Date.now(),reps:e.reps||0,lapses:0};return e.reps>0&&e.interval>0&&(n.s=e.interval,n.d=l(11-(e.ease-1.3)*5),n.last=n.due-e.interval*f),n}function t(e,n,o=Date.now()){const h=g[n]||3,k=Object.assign({},e);if(!k.s)k.s=u[h-1],k.d=y(h);else{const v=Math.max(0,(o-(k.last||o))/f),S=r(v,k.s);k.d=l(u[7]*y(3)+(1-u[7])*(k.d-u[6]*(h-3))),h===1?(k.s=Math.max(.1,u[11]*Math.pow(k.d,-u[12])*(Math.pow(k.s+1,u[13])-1)*Math.exp(u[14]*(1-S))),k.lapses=(k.lapses||0)+1):k.s=k.s*(Math.exp(u[8])*(11-k.d)*Math.pow(k.s,-u[9])*(Math.exp(u[10]*(1-S))-1)*(h===2?u[15]:1)*(h===4?u[16]:1)+1)}return k.reps=(k.reps||0)+1,k.last=o,k.due=h===1?o+10*b:o+a(k.s)*f,k}const m=e=>{const n=e/b;if(n<60)return Math.round(n)+" dk";const o=e/f;return o<30?Math.round(o)+" gün":o<365?Math.round(o/30)+" ay":(o/365).toFixed(1)+" yıl"};for(const e in d.state.cards)d.state.cards[e]=c(d.state.cards[e]);s.srs={enroll(e){let n=!1;e.forEach(o=>{d.state.cards[o]||(d.state.cards[o]={s:null,d:null,last:null,due:Date.now(),reps:0,lapses:0},n=!0)}),n&&d.save()},review(e,n){const o=t(c(d.state.cards[e])||{s:null,reps:0},n);return d.state.cards[e]=o,d.save(),o},preview(e){const n=c(d.state.cards[e])||{s:null},o=Date.now();return Object.fromEntries([0,3,4,5].map(h=>[h,m(t(n,h,o).due-o)]))},retrievability(e){const n=d.state.cards[e];return!n||!n.s||!n.last?null:r((Date.now()-n.last)/f,n.s)},due(e){const n=Date.now();return e.filter(o=>d.state.cards[o.id]&&d.state.cards[o.id].due<=n)},upcoming(e=7){const n=Array(e).fill(0),o=new Date;o.setHours(0,0,0,0);for(const h in d.state.cards){const k=Math.floor((d.state.cards[h].due-o)/f);k>=0&&k<e?n[k]++:k<0&&n[0]++}return n}}}(window.KD),function(s){const d=s.store,u={L0:.15,T:.12,S:.1,G:.2},w=i=>Math.min(.999,Math.max(.001,i));s.bkt={MASTERY:.95,get(i){const p=d.state.skills[i];return p??null},observe(i,p,f=1){let b=d.state.skills[i]==null?u.L0:w(d.state.skills[i]);const g=u.S,l=Math.min(.45,u.G+(1-f)*.25),r=p?b*(1-g)/(b*(1-g)+(1-b)*l):b*g/(b*g+(1-b)*(1-l));return b=r+(1-r)*u.T,d.state.skills[i]=w(Math.round(b*1e3)/1e3),d.save(),b},prior(i,p){d.state.skills[i]=Math.max(d.state.skills[i]||0,p),d.save()}},s.calib={record(i,p){d.state.calib.push({c:i,ok:!!p,t:Date.now()}),d.state.calib.length>400&&d.state.calib.shift(),d.save()},summary(){const i=d.state.calib;if(!i.length)return null;const p=i.reduce((l,r)=>l+Math.pow(r.c-(r.ok?1:0),2),0)/i.length,f=[.3,.6,.9].map(l=>{const r=i.filter(y=>y.c===l);return{c:l,n:r.length,rate:r.length?r.filter(y=>y.ok).length/r.length:null}}),b=i.reduce((l,r)=>l+r.c,0)/i.length,g=i.filter(l=>l.ok).length/i.length;return{n:i.length,brier:p,buckets:f,bias:b-g}}}}(window.KD),function(s){const d=`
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
};`;let u=null;s.run=function(w,i={}){return new Promise(p=>{u||(u=URL.createObjectURL(new Blob([d],{type:"text/javascript"})));const f=new Worker(u),b=[],g=i.timeout||3e3,l=setTimeout(()=>{f.terminate(),p({logs:b,timeout:!0,error:"Zaman aşımı: kod "+g/1e3+" saniyede bitmedi. Sonsuz döngü olabilir mi?"})},g);f.onmessage=r=>{const y=r.data;if(y.type==="log"){b.push(y),i.onLog&&i.onLog(y);return}clearTimeout(l),f.terminate(),p(Object.assign({logs:b},y))},f.onerror=r=>{r.preventDefault(),clearTimeout(l),f.terminate(),p({logs:b,error:r.message})},f.postMessage({code:w,fn:i.fn,tests:i.tests,wait:i.wait,mode:i.mode,setup:i.setup,db:i.db})})}}(window.KD),function(s){const d="body{margin:16px;font:15px/1.5 system-ui,-apple-system,sans-serif;color:#121110;background:#fff}",u=`{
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
  }`,w="https://unpkg.com/react@18.3.1/umd/react.development.js",i="https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js",p="https://unpkg.com/@babel/standalone@7.24.7/babel.min.js";let f=null;s.loadBabel=()=>f||(f=new Promise((e,n)=>{if(window.Babel)return e(window.Babel);const o=document.createElement("script");o.src=p,o.onload=()=>e(window.Babel),o.onerror=()=>{f=null,n(new Error("JSX derleyicisi yüklenemedi. İnternet bağlantını kontrol et."))},document.head.appendChild(o)})),s.compileJsx=async e=>{const n=await s.loadBabel(),o=e.replace(/^[ \t]*import\b[^\n]*$/gm,"").replace(/^([ \t]*)export\s+default\s+(?=(function|class)\b)/gm,"$1").replace(/^([ \t]*)export\s+default\s+[A-Za-z_$][\w$]*\s*;?[ \t]*$/gm,"").replace(/^([ \t]*)export\s+(?=(function|const|let|class)\b)/gm,"$1");try{return{code:n.transform(o,{presets:[["react",{runtime:"classic"}]],retainLines:!0,sourceType:"script",filename:"App.jsx"}).code}}catch(h){return{error:"SyntaxError: "+String(h.message||h).split(`
`)[0].replace(/^.*?App\.jsx:\s*/,"").replace(/\s*\(\d+:\d+\)\s*$/,""),line:h.loc?h.loc.line:null}}};const b=`<script>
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
</script>`,l="Zaman aşımı: döngü bitmiyor. Sonsuz döngü olabilir mi?",r='if(++window.__kdL>3e6)throw new Error("'+l+'");',y='(++window.__kdL>3e6&&(function(){throw new Error("'+l+'");})())',a=e=>String(e).replace(/\b(?:(?:for|while)\s*\(((?:[^()]|\([^()]*\))*)\)|do)\s*\{/g,n=>n+r).replace(/\bwhile\s*\(((?:[^()]|\([^()]*\))*)\)\s*(?!\{)/g,(n,o)=>`while((${y},(${o.trim()||"false"})))`).replace(/\bfor\s*\(([^;()]*);([^;()]*);((?:[^()]|\([^()]*\))*)\)\s*(?!\{)/g,(n,o,h,k)=>`for(${o};(${y},${h.trim()?"("+h+")":"true"});${k})`);s.guardLoop=a;const c=e=>String(e).replace(/<\/script/gi,"<\\/script");function t(e){return`<script>(function(){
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
var DB=${u};
function FakeResponse(body,status,url){this.status=status;this.ok=status>=200&&status<300;this.statusText=status===200?"OK":"Not Found";this.url=url;this.headers={get:function(h){return /content-type/i.test(h)?"application/json":null;}};this._b=body;this.bodyUsed=false;}
FakeResponse.prototype.text=function(){this.bodyUsed=true;return Promise.resolve(this._b);};
FakeResponse.prototype.json=function(){this.bodyUsed=true;var b=this._b;return new Promise(function(ok,no){try{ok(JSON.parse(b));}catch(e){no(e);}});};
FakeResponse.prototype.clone=function(){return new FakeResponse(this._b,this.status,this.url);};
window.fetch=function(url){return new Promise(function(r){window.__kdWait(40).then(function(){var u=String(url).replace(/^https?:\\/\\/[^/]+/,"").split("?")[0];var hit=DB[u];r(new FakeResponse(JSON.stringify(hit!==undefined?hit:{hata:"Bulunamadı"}),hit!==undefined?200:404,String(url)));});});};
window.__kdL=0;window.__kdSend=send;window.__kdFmt=fmt;
})();</script>`}function m(e){return`<script>(async function(){
await window.__kdWait(80);
var send=window.__kdSend,fmt=window.__kdFmt;
function eq(a,b){if(Object.is(a,b))return true;if(typeof a!=="object"||typeof b!=="object"||!a||!b)return false;if(Array.isArray(a)!==Array.isArray(b))return false;var ka=Object.keys(a),kb=Object.keys(b);return ka.length===kb.length&&ka.every(function(k){return eq(a[k],b[k]);});}
var tests=${c(JSON.stringify(e||null))};
if(!tests){await window.__kdWait(400);send({type:"done"});return;}
var results=[];
for(var i=0;i<tests.length;i++){var t=tests[i];
  try{var v=(0,eval)(t.check);v=await v;results.push({label:t.label,pass:eq(v,t.expected),got:fmt(v),expected:fmt(t.expected)});}
  catch(err){results.push({label:t.label,pass:false,got:(err&&err.name)+": "+(err&&err.message),expected:fmt(t.expected),error:true});}
}
send({type:"done",results:results});
})();</script>`}s.runWeb=async function(e){let n=null;if(e.lang==="jsx"){try{n=await s.compileJsx(e.code)}catch(o){n={error:o.message}}if(n.error){if(e.host){const o=document.createElement("pre");o.className="preview-error",o.textContent=n.error+(n.line?`
(`+n.line+". satır)":""),e.host.replaceChildren(o)}return{logs:[{level:"error",text:n.error}],error:n.error,line:n.line}}}return new Promise(o=>{const h=Math.random().toString(36).slice(2);let k=`<!doctype html><html lang="tr"><head><meta charset="utf-8"><style>${d}</style>`,v="",S=0;e.lang==="css"?(k+=`<style>${e.code}</style>`,v=e.scaffold||""):e.lang==="html"?v=e.code:e.lang==="jsx"?v=e.scaffold||'<div id="root"></div>':v=e.scaffold||"",e.lang==="jsx"&&(k+=`<script src="${w}"></script><script src="${i}"></script>`);let L=k+t(h)+(e.lang==="jsx"?b:"")+`</head><body>
`+v+`
`;(e.lang==="js"||e.lang==="jsx")&&(L+=`<script>
`,S=L.split(`
`).length,L+=c(a(n?n.code:e.code))+`
</script>
`,e.lang==="jsx"&&(L+=g)),L+=m(e.tests)+"</body></html>";let T=e.host;T||(T=document.getElementById("kd-offscreen")||Object.assign(document.body.appendChild(document.createElement("div")),{id:"kd-offscreen"}),T.style.cssText="position:fixed;left:-10000px;top:0;width:800px;height:600px;");const O=document.createElement("iframe");O.setAttribute("sandbox","allow-scripts allow-forms"),O.title="Önizleme",O.className="preview-frame",T.replaceChildren(O);const _=[];let x=null,R=null,N=!1;const z=M=>{N||(N=!0,clearTimeout(j),removeEventListener("message",E),o(Object.assign({logs:_,error:x,line:R},M)))},E=M=>{const A=M.data;if(!(M.source!==O.contentWindow||!A||A.kdRun!==h)){if(A.type==="log"){_.push(A);return}if(A.type==="error"){_.push({level:"error",text:A.error}),x||(x=A.error,(e.lang==="js"||e.lang==="jsx")&&A.line>=S&&(R=A.line-S+1));return}A.type==="done"&&z({results:A.results})}},j=setTimeout(()=>z({timeout:!0,error:x||"Zaman aşımı: sayfa yanıt vermedi. Sonsuz döngü olabilir mi?"}),e.lang==="jsx"?9e3:5e3);addEventListener("message",E),O.srcdoc=L})}}(window.KD),function(s){const d=['#line 1 "quagen_on.h"',"#include <stdio.h>","#include <stdlib.h>","#include <string.h>","#include <stdbool.h>","#include <stdint.h>","#include <math.h>","#include <ctype.h>","static long kd_ayrilan = 0;","#ifdef KD_TARAYICI","#define KD_BAS 16","#define KD_CANLI 0x51A6E7u","#define KD_OLU 0xDEADF0u",'static void kd_dur(const char *tur, void *p) { fprintf(stderr, "QUAGEN bellek denetimi: %s (%p)\\n", tur, p); abort(); }',"static void kd_kontrol(void *p) { unsigned char *b = (unsigned char *)p - KD_BAS; unsigned m = *(unsigned *)(b + 8);",'  if (m == KD_OLU) kd_dur("double-free: ayni bellek iki kez free edildi", p);','  if (m != KD_CANLI) kd_dur("bad-free: malloc ile alinmamis bir adres", p);','  size_t n = *(size_t *)b; for (int i = 0; i < 8; i++) if (b[KD_BAS + n + i] != 0xFD) kd_dur("heap-buffer-overflow: ayrilan blogun sonundan tasildi", p); }',"static void *kd_malloc(size_t n) { unsigned char *b = malloc(KD_BAS + n + 8); if (!b) return NULL;","  *(size_t *)b = n; *(unsigned *)(b + 8) = KD_CANLI; memset(b + KD_BAS, 0xBE, n); memset(b + KD_BAS + n, 0xFD, 8); kd_ayrilan++; return b + KD_BAS; }","static void *kd_calloc(size_t a, size_t c) { if (c && a > (size_t)-1 / c) return NULL; void *p = kd_malloc(a * c); if (p) memset(p, 0, a * c); return p; }","static void kd_free(void *p) { if (!p) return; kd_kontrol(p); unsigned char *b = (unsigned char *)p - KD_BAS;","  *(unsigned *)(b + 8) = KD_OLU; memset(p, 0xDD, *(size_t *)b); kd_ayrilan--; }","static void *kd_realloc(void *p, size_t n) { if (!p) return kd_malloc(n); kd_kontrol(p); size_t eski = *(size_t *)((unsigned char *)p - KD_BAS);","  void *q = kd_malloc(n); if (!q) return NULL; memcpy(q, p, eski < n ? eski : n); kd_free(p); return q; }","#else","static inline void *kd_malloc(size_t n) { void *p = malloc(n); if (p) kd_ayrilan++; return p; }","static inline void *kd_calloc(size_t a, size_t b) { void *p = calloc(a, b); if (p) kd_ayrilan++; return p; }","static inline void *kd_realloc(void *p, size_t n) { void *q = realloc(p, n); if (!p && q) kd_ayrilan++; return q; }","static inline void kd_free(void *p) { if (p) kd_ayrilan--; free(p); }","#endif","#define malloc kd_malloc","#define calloc kd_calloc","#define realloc kd_realloc","#define free kd_free",'#line 1 "main.c"'].join(`
`)+`
`,u={int:t=>`printf("\\n@@KD%d@@%d\\n", __i, (int)(${t}));`,long:t=>`printf("\\n@@KD%d@@%ld\\n", __i, (long)(${t}));`,size:t=>`printf("\\n@@KD%d@@%zu\\n", __i, (size_t)(${t}));`,double:t=>`printf("\\n@@KD%d@@%.9g\\n", __i, (double)(${t}));`,char:t=>`printf("\\n@@KD%d@@%c\\n", __i, (char)(${t}));`,bool:t=>`printf("\\n@@KD%d@@%d\\n", __i, (${t}) ? 1 : 0);`,str:t=>`{ const char *kd_s = (${t}); printf("\\n@@KD%d@@%s\\n", __i, kd_s ? kd_s : "(null)"); }`};function w(t){return`
#line 1 "quagen_test.c"
int main(void) {
  setvbuf(stdout, NULL, _IONBF, 0);
${t.map((e,n)=>e.expr?`  { int __i = ${n}; ${e.setup||""}
    ${u[e.type||"int"](e.expr)} }`:"").join(`
`)}
  return 0;
}
`}const i=(t,m)=>m==="str"?JSON.stringify(t):m==="char"?"'"+t+"'":String(t),p=t=>String(t).replace(/\r/g,"").split(`
`).map(m=>m.replace(/\s+$/,"")).join(`
`).replace(/\n+$/,""),f=[[/heap-buffer-overflow/,"Ayrılan bellek bloğunun dışına erişildi: dizi sınırını aştın ya da metnin sonundaki '\\0' için yer ayırmadın."],[/stack-buffer-overflow/,"Yığındaki bir dizinin sınırı aşıldı: indeks 0 ile n − 1 arasında olmalı."],[/global-buffer-overflow/,"Global bir dizinin sınırı aşıldı."],[/heap-use-after-free/,"free edilmiş belleği kullandın. free'den sonra o işaretçiyle işin bitmiş olmalı."],[/double-free/,"Aynı bellek iki kez free edildi."],[/attempting free on address which was not malloc|bad-free/,"malloc ile alınmamış bir adres free edildi."],[/stack-overflow/,"Yığın taştı: özyinelemenin temel durumu eksik ya da hiç ulaşılmıyor."],[/SEGV|segmentation|null pointer|address 0x0+\b/i,"Geçersiz bir adrese erişildi: NULL ya da başlatılmamış bir işaretçi kullanılıyor olabilir."],[/signed integer overflow/,"İşaretli tam sayı taştı: sonuç türün sınırını aştı. Daha geniş bir tür (long) gerekebilir."],[/division by zero/,"Sıfıra bölme yapıldı."],[/index .* out of bounds/,"Dizi indeksi sınırların dışında."],[/shift exponent/,"Geçersiz bit kaydırma miktarı."],[/load of null pointer|member access within null pointer/,"NULL işaretçi üzerinden okuma yapıldı."],[/memory access out of bounds/,"Belleğin geçersiz bir yerine erişildi: dizi sınırı dışı, NULL ya da başlatılmamış bir işaretçi olabilir."],[/call stack|Maximum call stack|stack exhausted/i,"Yığın taştı: özyinelemenin temel durumu eksik ya da hiç ulaşılmıyor."],[/integer divide by zero|divide by zero/,"Sıfıra bölme yapıldı."],[/integer overflow/,"Tam sayı taşması (ya da INT_MIN / -1) oluştu."],[/\[wasm\] unreachable/,"Program tanımsız bir duruma ulaştı ve durduruldu: işaretli tam sayı taşması, dizi sınırı dışına erişim ya da abort() olabilir. Hata satırını bulmak için değişkenlerin değerlerini printf ile yazdır."]];function b(t){if(!t)return null;if(t.timedOut)return{text:"Program 4 saniyede bitmedi. Döngünün bitiş koşulunu ya da özyinelemenin temel durumunu kontrol et.",line:null};const m=t.stderr||"";if(!m&&t.exitCode===0)return null;const e=m.match(/main\.c:(\d+)/),n=e?Number(e[1]):null,o=f.find(([k])=>k.test(m)),h=(m.match(/SUMMARY: [^\n]+/)||m.match(/runtime error: [^\n]+/)||[""])[0];return o?{text:o[1]+(n?` (main.c, ${n}. satır)`:""),line:n,raw:h}:t.signal?{text:`Program ${t.signal} sinyaliyle sonlandı.`,line:n,raw:h}:t.exitCode!==0&&m?{text:"Program hata ile bitti.",line:n,raw:h||m.split(`
`)[0]}:null}s.explainCrash=b;function g(t){const m=String(t||"").split(`
`),e=m.find(h=>/main\.c:\d+:\d+: error/.test(h))||m.find(h=>/error/.test(h))||m[0]||"",n=e.match(/main\.c:(\d+):\d+: (?:fatal )?error: (.*)/),o=m.filter(h=>/main\.c:\d+:\d+: warning/.test(h));return{line:n?Number(n[1]):null,msg:n?n[2]:e,warnings:o}}s.cCompileInfo=g;let l=null;const r=()=>l||(l=fetch("/api/c/token",{cache:"no-store"}).then(t=>{if(!t.ok)throw new Error;return t.json()}).then(t=>t.token).catch(t=>{throw l=null,t})),y=(t,m)=>s.cTarayici?s.cTarayici.calistirHepsi(t,m):Promise.resolve({netError:"C derleyicisi yüklenemedi."});async function a(t,m){if(s.statik)return y(t,m);let e;try{e=await r()}catch{return y(t,m)}try{let n=await fetch("/api/c/run",{method:"POST",headers:{"Content-Type":"application/json","X-Kodera-Token":e},body:JSON.stringify({code:t,runs:m})});n.status===403&&(l=null,e=await r(),n=await fetch("/api/c/run",{method:"POST",headers:{"Content-Type":"application/json","X-Kodera-Token":e},body:JSON.stringify({code:t,runs:m})}));const o=await n.json();return n.ok?o:{netError:o.error||"C çalıştırıcı hata verdi ("+n.status+")."}}catch{return{netError:"C çalıştırıcıya ulaşılamadı. Sunucuyu node server.js ile başlattığından emin ol."}}}s.runC=async function(t,m={}){const e=m.mode||"fn",n=m.tests||null,o=[],h=/\bmain\s*\(/.test(t);let k,v;if(e==="stdout"||!n&&h)k=d+t,v=n?n.filter(_=>!_.codeMatch&&!_.codeNot).map(_=>({stdin:_.stdin||""})):[{stdin:m.stdin||""}];else{const _=n?n.filter(x=>x.expr):[];k=d+t+(n?w(_):`
int main(void) { return 0; }
`),v=[{stdin:""}]}const S=await a(k,v);if(S.netError)return{logs:o,error:S.netError};const L=g(S.compile&&S.compile.output);if(L.warnings.forEach(_=>o.push({level:"warn",text:_.replace(/^.*?main\.c:/,"main.c:")})),!S.compile.ok)return{logs:o,error:"Derleme hatası: "+L.msg,line:L.line,compileOutput:S.compile.output,compileError:!0};const T=_=>b(_);if(!n){const _=S.runs[0];_.stdout&&_.stdout.replace(/\n$/,"").split(`
`).forEach(R=>o.push({level:"log",text:R}));const x=T(_);return x?{logs:o,error:x.text+(x.raw?`
`+x.raw:""),line:x.line}:(!_.stdout&&!h&&o.push({level:"log",text:"Derleme başarılı"+(L.warnings.length?", uyarıları oku.":", uyarı yok.")+" Bu görevde main yok; kodunu testler çağırır."}),{logs:o})}const O=[];if(e==="stdout"){let _=0;for(const x of n){if(x.codeMatch||x.codeNot){O.push(c(x,t));continue}const R=S.runs[_++],N=T(R),z=p(R.stdout),E=p(x.stdout),j=!N&&(x.contains?z.includes(p(x.contains)):z===E);O.push({label:x.label,pass:j,got:N?N.text:JSON.stringify(z),expected:JSON.stringify(x.contains?"…"+p(x.contains)+"…":E),crash:N,line:N&&N.line})}}else{const _=S.runs[0],x={};String(_.stdout).replace(/@@KD(\d+)@@([^\n]*)/g,(E,j,M)=>(x[j]=M,E));const R=String(_.stdout).replace(/\n?@@KD\d+@@[^\n]*\n?/g,`
`).trim();R&&R.split(`
`).forEach(E=>o.push({level:"log",text:E}));const N=T(_);let z=0;for(const E of n){if(E.codeMatch||E.codeNot){O.push(c(E,t));continue}const j=String(z++);if(!(j in x)){O.push({label:E.label,pass:!1,got:N?N.text:"Bu teste gelinemedi.",expected:i(E.expected,E.type),crash:N,line:N&&N.line,error:!0});continue}const M=x[j];let A;E.type==="double"?A=Math.abs(parseFloat(M)-E.expected)<=1e-6*Math.max(1,Math.abs(E.expected)):E.type==="bool"?A=M===(E.expected?"1":"0"):A=M===String(E.expected);const C=E.type==="bool"?String(M==="1"):E.type==="str"?JSON.stringify(M):E.type==="char"?"'"+M+"'":M;O.push({label:E.label,pass:A,got:C,expected:i(E.expected,E.type)})}N&&o.push({level:"error",text:N.text+(N.raw?`
`+N.raw:"")})}return{logs:o,results:O,line:(O.find(_=>_.line)||{}).line}};function c(t,m){const e=m.replace(/\/\/.*$/gm,"").replace(/\/\*[\s\S]*?\*\//g,""),n=t.codeMatch?new RegExp(t.codeMatch).test(e):!new RegExp(t.codeNot).test(e);return{label:t.label,pass:n,got:n?"uygun":t.codeMatch?"bulunamadı":"kullanılmış",expected:t.codeHint||(t.codeMatch?"kodda olmalı":"kullanılmamalı")}}}(window.KD),function(s){let d=null;s.tutor={async available(){if(d!==null)return d;if(s.hesapYok)return d=!1;try{const u=await fetch("/api/health",{cache:"no-store"});d=u.ok?!!(await u.json()).ai:!1}catch{d=!1}return d},diagnose(u,w){const i=[],p=u.error||"";if(u.timeout?i.push("Kodun bitmedi. Döngünün koşulu bir gün yanlış oluyor mu? Sayaç değişkenini artırıyor musun?"):/SyntaxError/.test(p)?i.push("Söz dizimi hatası"+(u.line?" ("+u.line+". satır civarı)":"")+": parantez, süslü parantez ve tırnakların eşleştiğini kontrol et. Mesaj: "+p):p&&i.push("Kod çalışırken hata oluştu: "+p),w&&w.lang==="c"&&u.compileError){const y=String(u.error),a=/undeclared identifier|use of undeclared/.test(y)?"Tanımlanmamış bir isim kullanıyorsun: yazımı ve değişkenin hangi blokta tanımlandığını kontrol et.":/implicit declaration of function/.test(y)?"Derleyici bu fonksiyonu tanımıyor: ilgili #include eksik olabilir ya da fonksiyonu kullanmadan önce tanımlamadın.":/expected ';'/.test(y)?"Bir ifadenin sonunda noktalı virgül eksik.":/redefinition of 'main'|redefinition/.test(y)?"Aynı isim iki kez tanımlanmış. Bu görevde main yazmana gerek yok; testler kendi main'ini ekler.":/incompatible (pointer|integer)/.test(y)?"Tür uyuşmazlığı: işaretçi ile değeri karıştırıyor olabilirsin (& ve * kullanımını kontrol et).":/expression is not assignable/.test(y)?"Atanamayan bir şeye değer atıyorsun. Karşılaştırma için == kullanılır.":/expected expression|expected '\)'|expected '}'/.test(y)?"Söz dizimi hatası: parantez ve süslü parantezlerin eşleştiğini kontrol et.":null;a&&i.splice(0,i.length,a+" Derleyici: "+y)}const f=(u.results||[]).find(y=>y.crash);if(f)return i.push(f.crash.text+(f.crash.raw?" Sanitizer raporu: "+f.crash.raw.replace(/^SUMMARY: /,""):"")),i;const b=u.results||[];if(!b.length)return i;const g=b.filter(y=>!y.pass);if(!g.length)return i;const l=g[0];/no such (table|column)/.test(l.got)?i.push("Veritabanında böyle bir tablo ya da sütun yok: "+l.got.replace(/^SQL hatası: /,"")+". Şemaya bak ve yazımı kontrol et."):/syntax error/.test(l.got)?i.push("SQL söz dizimi hatası: "+l.got.replace(/^SQL hatası: /,"")+". Anahtar kelimelerin sırası SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT olmalı."):l.slow?i.push("Sonucun doğru ama yavaş: "+l.ms+" ms. İç içe döngü, döngü içinde includes/indexOf ya da gereksiz sıralama var mı? Set, Map veya iki işaretçiyle tek geçişe indirmeyi dene."):/bulunamadı/.test(l.got)?i.push("Fonksiyon adı tam olarak `"+w.fn+"` olmalı. Büyük/küçük harf ve Türkçe karakterlere dikkat."):/is not defined/.test(l.got)?i.push("Tanımlanmamış bir isim kullanıyorsun: "+l.got.replace(/^ReferenceError: /,"")+". Yazım hatası olabilir mi?"):/is not a function/.test(l.got)?i.push("Fonksiyon olmayan bir şeyi çağırıyorsun: "+l.got+". Metot adını doğru yazdın mı?"):/Cannot read prop/.test(l.got)?i.push("undefined/null bir değerin özelliğine erişiliyor. Bu değişken o anda ne içeriyor? console.log ile bak."):w&&w.lang==="py"&&l.got==="None"&&l.expected!=="None"?i.push("Fonksiyonun None döndürüyor. `return` yazmayı unuttun mu? print() ekrana yazar, return değeri geri verir; ikisi aynı şey değildir."):w&&w.lang==="py"&&l.error?i.push(l.got):l.got==="undefined"&&l.expected!=="undefined"?i.push("Fonksiyonun hiçbir şey döndürmüyor (undefined). `return` yazmayı unuttun mu? console.log ile return aynı şey değildir."):l.got==="NaN"?i.push("Sonuç NaN: bir sayıya undefined ya da metin karışıyor olabilir. Döngü sınırlarını ve boş girdiyi kontrol et."):l.got==="Promise {…}"&&i.push("Sonuç bir Promise. Değerine ulaşmak için await kullanmalısın.");let r=null;if(w&&w.lang==="sql")try{const y=JSON.parse(l.expected),a=JSON.parse(l.got);if(Array.isArray(y)&&Array.isArray(a)){const c=y[0]?y[0].length:0,t=a[0]?a[0].length:0;a.length!==y.length?r="Satır sayısı tutmuyor: "+y.length+" satır bekleniyor, sorgun "+a.length+" satır döndürdü. "+(a.length>y.length?"Süzme koşulun (WHERE/HAVING) eksik ya da fazla geniş olabilir.":"Koşulun fazla dar ya da JOIN türü yanlış olabilir."):t!==c?r="Sütun sayısı tutmuyor: "+c+" sütun bekleniyor, sorgun "+t+" sütun döndürdü. SELECT listesini kontrol et.":JSON.stringify(y.slice().sort())===JSON.stringify(a.slice().sort())?r="Satırlar doğru ama sıraları farklı. ORDER BY'ı kontrol et.":r="Satır ve sütun sayısı doğru ama değerler farklı. Sonuç tablosunu Konsol sekmesinde beklenenle karşılaştır."}}catch{}return i.push(b.length-g.length+"/"+b.length+" test geçti. "+(r?"İlk başarısız test ("+l.label+"): "+r:"İlk başarısız test: "+l.label+" → beklenen "+l.expected+", senin sonucun "+l.got+".")),i},async ask(u){const w=await fetch("/api/tutor",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(u)});if(!w.ok)throw new Error("Mentor şu an yanıt veremiyor ("+w.status+")");return(await w.json()).reply}}}(window.KD),function(s){const d=f=>String(f).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");s.esc=d;const u=/(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|var|function|return|if|else|for|while|of|in|new|async|await|try|catch|finally|throw|typeof|instanceof)\b|\b(true|false|null|undefined|NaN)\b|\b(\d+(?:\.\d+)?)\b/g;s.hl=f=>d(f).replace(u,(b,g,l,r,y,a)=>g?'<i class="t-c">'+g+"</i>":l?'<i class="t-s">'+l+"</i>":r?'<i class="t-k">'+r+"</i>":y?'<i class="t-l">'+y+"</i>":'<i class="t-n">'+a+"</i>");const w=/(&lt;!--.*?--&gt;)|(&lt;\/?[a-zA-Z][\w-]*)|("[^"]*")|(\s[a-zA-Z_:@-]+)(?==)|(\/?&gt;)/g;s.hlHtml=f=>d(f).replace(w,(b,g,l,r,y,a)=>g?'<i class="t-c">'+g+"</i>":l?'<i class="t-k">'+l+"</i>":r?'<i class="t-s">'+r+"</i>":y?'<i class="t-l">'+y+"</i>":'<i class="t-k">'+a+"</i>"),s.hlCss=f=>d(f).replace(/(\/\*.*?\*\/)|([\w-]+)(?=\s*:)|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|fr|rem|em|%|s)?\b)/g,(b,g,l,r)=>g?'<i class="t-c">'+g+"</i>":l?'<i class="t-l">'+l+"</i>":'<i class="t-n">'+r+"</i>"),s.hlDoc=(f,b)=>{if(b==="css")return f.split(`
`).map(s.hlCss);if(b==="sql")return f.split(`
`).map(s.hlSql);if(b==="c")return f.split(`
`).map(s.hlC);if(b==="jsx")return f.split(`
`).map(l=>s.hl(l).replace(/(&lt;\/?)([A-Za-z][\w.]*)/g,'$1<i class="t-tag">$2</i>').replace(/\/?&gt;/g,'<i class="t-tag">$&</i>'));if(b!=="html")return f.split(`
`).map(s.hl);let g="html";return f.split(`
`).map(l=>g==="html"&&/<script\b/i.test(l)&&!/<\/script>/i.test(l)?(g="js",s.hlHtml(l)):g==="html"&&/<style\b/i.test(l)&&!/<\/style>/i.test(l)?(g="css",s.hlHtml(l)):g!=="html"&&/<\/(script|style)>/i.test(l)?(g="html",s.hlHtml(l)):g==="js"?s.hl(l):g==="css"?s.hlCss(l):s.hlHtml(l))};const i=/(--.*$)|('(?:[^']|'')*')|\b(SELECT|FROM|WHERE|AND|OR|NOT|NULL|IS|IN|AS|ON|JOIN|LEFT|INNER|OUTER|GROUP|BY|ORDER|HAVING|LIMIT|OFFSET|ASC|DESC|DISTINCT|COUNT|SUM|AVG|MIN|MAX|ROUND|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|INDEX|PRIMARY|KEY|REFERENCES|UNIQUE|CHECK|DEFAULT|BEGIN|COMMIT|ROLLBACK|TRANSACTION|BETWEEN|LIKE|CASE|WHEN|THEN|ELSE|END|EXPLAIN|QUERY|PLAN|INTEGER|TEXT|REAL|DROP|ALTER|ADD|COLUMN|IF|EXISTS)\b|\b(\d+(?:\.\d+)?)\b/gi;s.hlSql=f=>d(f).replace(i,(b,g,l,r,y)=>g?'<i class="t-c">'+g+"</i>":l?'<i class="t-s">'+l+"</i>":r?'<i class="t-k">'+r+"</i>":'<i class="t-n">'+y+"</i>");const p=/(\/\/.*$|\/\*.*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(^\s*#\s*\w+.*$)|\b(int|long|short|char|double|float|void|unsigned|signed|const|static|struct|typedef|enum|union|return|if|else|for|while|do|switch|case|default|break|continue|sizeof|size_t|bool|true|false|NULL)\b|\b(\d+(?:\.\d+)?[uUlLfF]*)\b/g;s.hlC=f=>d(f).replace(p,(b,g,l,r,y,a)=>g?'<i class="t-c">'+g+"</i>":l?'<i class="t-s">'+l+"</i>":r?'<i class="t-l">'+r+"</i>":y?'<i class="t-k">'+y+"</i>":'<i class="t-n">'+a+"</i>"),s.md=f=>d(f).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/`([^`]+)`/g,"<code>$1</code>")}(window.KD);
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