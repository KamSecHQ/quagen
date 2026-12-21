window.KD=window.KD||{},function(i){i.statik=!!window.QUAGEN_STATIK,i.bulut=!!window.QUAGEN_BULUT_HAZIR,i.hesapYok=i.statik&&!i.bulut,i.portfoyUrl=e=>i.statik?new URL("portfolyo.html?u="+encodeURIComponent(e),location.href).href:location.origin+"/p/"+encodeURIComponent(e),i.LANGS=[{id:"js",ad:"JavaScript",kisa:"JS",aciklama:"Web'in dili. Tarayıcıdan sunucuya, React'ten algoritmalara beş parkur.",key:"kd-nextgen-v1"},{id:"c",ad:"C",kisa:"C",aciklama:"Bilgisayarın nasıl çalıştığını öğreten dil: bellek, işaretçiler, derleyici.",key:"kd-nextgen-c"},{id:"py",ad:"Python",kisa:"Py",aciklama:"Okunaklı ve çok yönlü: otomasyon, veri işleme ve yapay zekânın dili. Tarayıcında gerçek Python 3.12.",key:"kd-nextgen-py"}];const u=i.LANGS.map(e=>e.id);let d=null;const b=u.includes(window.KD_FORCE_LANG)?window.KD_FORCE_LANG:null;try{d=b||new URLSearchParams(location.search).get("dil")}catch{}if(!u.includes(d))try{d=localStorage.getItem("kd-lang")}catch{}if(u.includes(d)||(d="js"),!b)try{localStorage.setItem("kd-lang",d)}catch{}i.lang=d,i.langInfo=(e=d)=>i.LANGS.find(h=>h.id===e),i.readLangState=e=>{try{return JSON.parse(localStorage.getItem(i.langInfo(e).key)||"null")}catch{return null}},i.readProfile=()=>{try{return JSON.parse(localStorage.getItem("kd-profile")||"{}")}catch{return{}}}}(window.KD),function(i){const u=i.langInfo().key,d=["name","theme","font"],b=()=>({xp:0,streak:{count:0,last:null,best:0},phases:{},cards:{},code:{},mix:0,daily:{},stats:{reviews:0,hintless:0},badges:{},skills:{},calib:[],placed:{},placement:null,prefs:{name:"",goal:50,theme:"system",font:14,level:"",onboarded:!1}});let e;try{e=Object.assign(b(),JSON.parse(localStorage.getItem(u)||"{}"))}catch{e=b()}const h=(r=new Date)=>r.toLocaleDateString("sv");function f(r){try{e.updatedAt=Date.now(),localStorage.setItem(u,JSON.stringify(e));const o=i.readProfile();for(const a of d)o[a]=e.prefs[a];o.lastLang=i.lang,localStorage.setItem("kd-profile",JSON.stringify(o))}catch{}!(r&&r.sessiz)&&i.onSave&&i.onSave()}function g(r){return e.phases[r]||(e.phases[r]={predict:null,viewed:!1,passed:{},attempts:{},hintsUsed:{},explain:{}})}function y(){const r=h(),o=e.streak;if(o.last===r)return;const a=h(new Date(Date.now()-864e5)),p=new Date;p.setDate(p.getDate()-2);const t=e.prefs.protect&&o.last===h(p)&&o.count>=3&&(!o.used||Date.parse(r)-Date.parse(o.used)>=7*864e5);t&&(o.used=r),o.count=o.last===a||t?o.count+1:1,o.last=r,o.best=Math.max(o.best||0,o.count)}function l(r){e.xp+=r,y();const o=h();e.daily[o]=(e.daily[o]||0)+r,f(),i.emit&&i.emit("xp",r)}const n=b();for(const r of["daily","stats","badges","prefs","skills","placed"])e[r]=Object.assign({},n[r],e[r]||{});Array.isArray(e.calib)||(e.calib=[]);const m=i.readProfile();for(const r of d)m[r]!==void 0&&m[r]!==""&&(e.prefs[r]=m[r]);e.streak=Object.assign({best:0},e.streak),e.streak.best=Math.max(e.streak.best||0,e.streak.count||0),i.store={get state(){return e},save:f,phase:g,addXP:l,day:h,replace(r,o){e=Object.assign(b(),r);const a=i.readProfile();for(const p of d)a[p]!==void 0&&a[p]!==""&&(e.prefs[p]=a[p]);f(o)},reset(){const r=e.prefs;e=b(),e.prefs=r,f()}}}(window.KD),function(i){const u="kd-hesap-sahibi",d="kd-son-kullanici",b=function(r){try{if(!arguments.length){const o=JSON.parse(localStorage.getItem(d)||"null");return o&&o.id?o:null}r?localStorage.setItem(d,JSON.stringify(r)):localStorage.removeItem(d)}catch{}return null},e=r=>r.json().catch(()=>({})),h=(r,o="GET",a)=>fetch(r,{method:o,credentials:"same-origin",headers:a?{"Content-Type":"application/json"}:{},body:a?JSON.stringify(a):void 0}),f=new Map;async function g(r,o){const a=n.kullanici.id+"/"+r,p=await h("/api/ilerleme/"+r,"PUT",{durum:o,base:f.get(a)});if(p.ok&&!i.statik){const t=await e(p);t.guncelleme&&f.set(a,t.guncelleme)}return p}const y=r=>{if(!r||!r.phases)return 0;let o=0;for(const a in r.phases)o+=Object.keys((r.phases[a]||{}).passed||{}).length;return o*1e3+(r.xp||0)},l=new Set,n={kullanici:null,portfoy:null,durum:"yerel",dinle(r){return l.add(r),()=>l.delete(r)},yay(){l.forEach(r=>{try{r(n)}catch{}})},cevrimdisi:!1,async ben(){if(i.hesapYok)return n.kullanici=null,n.yay(),null;let r=!1;try{const o=await h("/api/auth/ben");if(o.ok){const a=await e(o);n.kullanici=a.kullanici,n.portfoy=a.portfoy||null}else n.kullanici=null,r=o.status===0||o.status>=500}catch{n.kullanici=null,r=!0}return n.kullanici?b(n.kullanici):r?n.kullanici=b():b(null),n.cevrimdisi=r&&!!n.kullanici,n.cevrimdisi&&(n.durum="cevrimdisi"),n.yay(),n.kullanici},async kayit(r){if(i.hesapYok)throw Object.assign(new Error("Bu demo sürümünde hesaplar kapalı. İlerlemen bu tarayıcıda saklanıyor."),{alanlar:{}});const o=await h("/api/auth/kayit","POST",r),a=await e(o);if(!o.ok)throw Object.assign(new Error(a.error||"Kayıt başarısız."),{alanlar:a.alanlar||{},status:o.status});return n.kullanici=a.kullanici,n.yay(),a.kullanici},async giris(r){if(i.hesapYok)throw Object.assign(new Error("Bu demo sürümünde hesaplar kapalı. İlerlemen bu tarayıcıda saklanıyor."),{alanlar:{}});const o=await h("/api/auth/giris","POST",r),a=await e(o);if(!o.ok)throw Object.assign(new Error(a.error||"Giriş başarısız."),{status:o.status});return n.kullanici=a.kullanici,n.yay(),a.kullanici},async cikis(){b(null);try{await n.yukleSimdi()}catch{}await h("/api/auth/cikis","POST",{});try{i.LANGS.forEach(r=>localStorage.removeItem(r.key)),localStorage.removeItem(u)}catch{}n.kullanici=null,n.yay()},async esitle(){if(!n.kullanici||n.cevrimdisi)return!1;n.durum="esitleniyor",n.yay();let r=null;try{r=localStorage.getItem(u)}catch{}if(r&&r!==n.kullanici.id)try{i.LANGS.forEach(o=>localStorage.removeItem(o.key))}catch{}try{localStorage.setItem(u,n.kullanici.id)}catch{}try{const o=await h("/api/ilerleme");if(!o.ok)throw new Error;const a=(await e(o)).ilerleme||{};let p=!1;for(const t of i.LANGS){i.statik||f.set(n.kullanici.id+"/"+t.id,a[t.id]?.guncelleme||0);const s=i.readLangState(t.id),c=a[t.id]&&a[t.id].durum,w=y(s),k=y(c);if(c&&(k>w||k===w&&(a[t.id].guncelleme||0)>(s&&s.updatedAt||0)))t.id===i.lang?(i.store.replace(c,{sessiz:!0}),p=!0):localStorage.setItem(t.key,JSON.stringify(c));else if(s&&(w>0||s.study)&&(!c||w>k||s.updatedAt>(a[t.id].guncelleme||0))&&!(await g(t.id,s)).ok)throw new Error("Eşitleme başarısız")}return n.durum="esitlendi",n.yay(),p}catch{return n.durum="hata",n.yay(),!1}},zamanlayici:null,planla(){n.kullanici&&(clearTimeout(n.zamanlayici),n.durum="esitleniyor",n.yay(),n.zamanlayici=setTimeout(()=>n.yukleSimdi().catch(()=>{n.durum="hata",n.yay()}),1500))},async yukleSimdi(){if(!n.kullanici||!i.store)return;clearTimeout(n.zamanlayici);let r;try{r=await g(i.lang,i.store.state)}catch{r={ok:!1,status:0}}!r.ok&&(r.status===0||r.status>=500)&&typeof navigator<"u"&&navigator.onLine===!1?(n.cevrimdisi=!0,n.durum="cevrimdisi"):(n.cevrimdisi=!1,n.durum=r.ok?"esitlendi":"hata",r.status===409&&window.KD_APP?.toast("Başka cihazda değişiklik var. Hesap merkezinden eşitle.")),n.yay()},async portfoyKaydet(r){const o=await h("/api/portfoy","PUT",r),a=await e(o);if(!o.ok)throw new Error(a.error||"Portföy kaydedilemedi.");return n.portfoy=a.portfoy,n.yay(),a.portfoy},async hesapSil(r){const o=await h("/api/hesap","DELETE",{parola:r}),a=await e(o);if(!o.ok)throw new Error(a.error||"Hesap silinemedi.");try{i.LANGS.forEach(p=>localStorage.removeItem(p.key)),localStorage.removeItem(u)}catch{}b(null),n.kullanici=null,n.yay()}};i.hesap=n,i.onSave=()=>n.planla();const m=()=>{if(n.kullanici&&n.durum==="esitleniyor"&&i.store)try{clearTimeout(n.zamanlayici);const r=JSON.stringify({durum:i.store.state,base:f.get(n.kullanici.id+"/"+i.lang)});fetch("/api/ilerleme/"+i.lang,{method:"PUT",keepalive:r.length<=6e4,credentials:"same-origin",headers:{"Content-Type":"application/json"},body:r}).catch(()=>{})}catch{}};addEventListener("online",()=>{!n.kullanici||i.hesapYok||n.ben().then(r=>{if(r&&!n.cevrimdisi)return n.yukleSimdi()}).catch(()=>{})}),addEventListener("pagehide",m),addEventListener("visibilitychange",()=>{typeof document<"u"&&document.visibilityState==="hidden"&&m()})}(window.KD),function(i){const u=i.store,d=[.4872,1.4003,3.7145,13.8206,5.1618,1.2298,.8975,.031,1.6474,.1367,1.0461,2.1072,.0793,.3246,1.587,.2272,2.8755],b=-.5,e=19/81,h=.9,f=864e5,g=6e4,y={0:1,3:2,4:3,5:4},l=t=>Math.min(10,Math.max(1,t)),n=(t,s)=>Math.pow(1+e*t/s,b),m=t=>l(d[4]-(t-3)*d[5]),r=t=>Math.min(36500,Math.max(1,Math.round(t/e*(Math.pow(h,1/b)-1))));function o(t){if(!t||t.s!==void 0)return t;const s={s:null,d:null,last:null,due:t.due||Date.now(),reps:t.reps||0,lapses:0};return t.reps>0&&t.interval>0&&(s.s=t.interval,s.d=l(11-(t.ease-1.3)*5),s.last=s.due-t.interval*f),s}function a(t,s,c=Date.now()){const w=y[s]||3,k=Object.assign({},t);if(!k.s)k.s=d[w-1],k.d=m(w);else{const A=Math.max(0,(c-(k.last||c))/f),x=n(A,k.s);k.d=l(d[7]*m(3)+(1-d[7])*(k.d-d[6]*(w-3))),w===1?(k.s=Math.max(.1,d[11]*Math.pow(k.d,-d[12])*(Math.pow(k.s+1,d[13])-1)*Math.exp(d[14]*(1-x))),k.lapses=(k.lapses||0)+1):k.s=k.s*(Math.exp(d[8])*(11-k.d)*Math.pow(k.s,-d[9])*(Math.exp(d[10]*(1-x))-1)*(w===2?d[15]:1)*(w===4?d[16]:1)+1)}return k.reps=(k.reps||0)+1,k.last=c,k.due=w===1?c+10*g:c+r(k.s)*f,k}const p=t=>{const s=t/g;if(s<60)return Math.round(s)+" dk";const c=t/f;return c<30?Math.round(c)+" gün":c<365?Math.round(c/30)+" ay":(c/365).toFixed(1)+" yıl"};for(const t in u.state.cards)u.state.cards[t]=o(u.state.cards[t]);i.srs={enroll(t){let s=!1;t.forEach(c=>{u.state.cards[c]||(u.state.cards[c]={s:null,d:null,last:null,due:Date.now(),reps:0,lapses:0},s=!0)}),s&&u.save()},review(t,s){const c=a(o(u.state.cards[t])||{s:null,reps:0},s);return u.state.cards[t]=c,u.save(),c},preview(t){const s=o(u.state.cards[t])||{s:null},c=Date.now();return Object.fromEntries([0,3,4,5].map(w=>[w,p(a(s,w,c).due-c)]))},retrievability(t){const s=u.state.cards[t];return!s||!s.s||!s.last?null:n((Date.now()-s.last)/f,s.s)},due(t){const s=Date.now();return t.filter(c=>u.state.cards[c.id]&&u.state.cards[c.id].due<=s)},upcoming(t=7){const s=Array(t).fill(0),c=new Date;c.setHours(0,0,0,0);for(const w in u.state.cards){const k=Math.floor((u.state.cards[w].due-c)/f);k>=0&&k<t?s[k]++:k<0&&s[0]++}return s}}}(window.KD),function(i){const u=i.store,d={L0:.15,T:.12,S:.1,G:.2},b=e=>Math.min(.999,Math.max(.001,e));i.bkt={MASTERY:.95,get(e){const h=u.state.skills[e];return h??null},observe(e,h,f=1){let g=u.state.skills[e]==null?d.L0:b(u.state.skills[e]);const y=d.S,l=Math.min(.45,d.G+(1-f)*.25),n=h?g*(1-y)/(g*(1-y)+(1-g)*l):g*y/(g*y+(1-g)*(1-l));return g=n+(1-n)*d.T,u.state.skills[e]=b(Math.round(g*1e3)/1e3),u.save(),g},prior(e,h){u.state.skills[e]=Math.max(u.state.skills[e]||0,h),u.save()}},i.calib={record(e,h){u.state.calib.push({c:e,ok:!!h,t:Date.now()}),u.state.calib.length>400&&u.state.calib.shift(),u.save()},summary(){const e=u.state.calib;if(!e.length)return null;const h=e.reduce((l,n)=>l+Math.pow(n.c-(n.ok?1:0),2),0)/e.length,f=[.3,.6,.9].map(l=>{const n=e.filter(m=>m.c===l);return{c:l,n:n.length,rate:n.length?n.filter(m=>m.ok).length/n.length:null}}),g=e.reduce((l,n)=>l+n.c,0)/e.length,y=e.filter(l=>l.ok).length/e.length;return{n:e.length,brier:h,buckets:f,bias:g-y}}}}(window.KD),function(i){const u=`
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
};`;let d=null;i.run=function(b,e={}){return new Promise(h=>{d||(d=URL.createObjectURL(new Blob([u],{type:"text/javascript"})));const f=new Worker(d),g=[],y=e.timeout||3e3,l=setTimeout(()=>{f.terminate(),h({logs:g,timeout:!0,error:"Zaman aşımı: kod "+y/1e3+" saniyede bitmedi. Sonsuz döngü olabilir mi?"})},y);f.onmessage=n=>{const m=n.data;if(m.type==="log"){g.push(m),e.onLog&&e.onLog(m);return}clearTimeout(l),f.terminate(),h(Object.assign({logs:g},m))},f.onerror=n=>{n.preventDefault(),clearTimeout(l),f.terminate(),h({logs:g,error:n.message})},f.postMessage({code:b,fn:e.fn,tests:e.tests,wait:e.wait,mode:e.mode,setup:e.setup,db:e.db})})}}(window.KD),function(i){const u="body{margin:16px;font:15px/1.5 system-ui,-apple-system,sans-serif;color:#121110;background:#fff}",d=`{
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
  }`,b="https://unpkg.com/react@18.3.1/umd/react.development.js",e="https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js",h="https://unpkg.com/@babel/standalone@7.24.7/babel.min.js";let f=null;i.loadBabel=()=>f||(f=new Promise((t,s)=>{if(window.Babel)return t(window.Babel);const c=document.createElement("script");c.src=h,c.onload=()=>t(window.Babel),c.onerror=()=>{f=null,s(new Error("JSX derleyicisi yüklenemedi. İnternet bağlantını kontrol et."))},document.head.appendChild(c)})),i.compileJsx=async t=>{const s=await i.loadBabel(),c=t.replace(/^[ \t]*import\b[^\n]*$/gm,"").replace(/^([ \t]*)export\s+default\s+(?=(function|class)\b)/gm,"$1").replace(/^([ \t]*)export\s+default\s+[A-Za-z_$][\w$]*\s*;?[ \t]*$/gm,"").replace(/^([ \t]*)export\s+(?=(function|const|let|class)\b)/gm,"$1");try{return{code:s.transform(c,{presets:[["react",{runtime:"classic"}]],retainLines:!0,sourceType:"script",filename:"App.jsx"}).code}}catch(w){return{error:"SyntaxError: "+String(w.message||w).split(`
`)[0].replace(/^.*?App\.jsx:\s*/,"").replace(/\s*\(\d+:\d+\)\s*$/,""),line:w.loc?w.loc.line:null}}};const g=`<script>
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
</script>`,y=`<script>
try {
  var __r = document.getElementById("root");
  if (__r && !__r.hasChildNodes() && typeof App === "function") {
    var __root = ReactDOM.createRoot(__r);
    ReactDOM.flushSync(function () { __root.render(React.createElement(App)); });
  }
} catch (e) { window.__kdSend({ type: "error", error: (e && e.name ? e.name + ": " : "") + (e && e.message || e) }); }
</script>`,l="Zaman aşımı: döngü bitmiyor. Sonsuz döngü olabilir mi?",n='if(++window.__kdL>3e6)throw new Error("'+l+'");',m='(++window.__kdL>3e6&&(function(){throw new Error("'+l+'");})())',r=t=>String(t).replace(/\b(?:(?:for|while)\s*\(((?:[^()]|\([^()]*\))*)\)|do)\s*\{/g,s=>s+n).replace(/\bwhile\s*\(((?:[^()]|\([^()]*\))*)\)\s*(?!\{)/g,(s,c)=>`while((${m},(${c.trim()||"false"})))`).replace(/\bfor\s*\(([^;()]*);([^;()]*);((?:[^()]|\([^()]*\))*)\)\s*(?!\{)/g,(s,c,w,k)=>`for(${c};(${m},${w.trim()?"("+w+")":"true"});${k})`);i.guardLoop=r;const o=t=>String(t).replace(/<\/script/gi,"<\\/script");function a(t){return`<script>(function(){
var ID=${JSON.stringify(t)};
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
var DB=${d};
function FakeResponse(body,status,url){this.status=status;this.ok=status>=200&&status<300;this.statusText=status===200?"OK":"Not Found";this.url=url;this.headers={get:function(h){return /content-type/i.test(h)?"application/json":null;}};this._b=body;this.bodyUsed=false;}
FakeResponse.prototype.text=function(){this.bodyUsed=true;return Promise.resolve(this._b);};
FakeResponse.prototype.json=function(){this.bodyUsed=true;var b=this._b;return new Promise(function(ok,no){try{ok(JSON.parse(b));}catch(e){no(e);}});};
FakeResponse.prototype.clone=function(){return new FakeResponse(this._b,this.status,this.url);};
window.fetch=function(url){return new Promise(function(r){window.__kdWait(40).then(function(){var u=String(url).replace(/^https?:\\/\\/[^/]+/,"").split("?")[0];var hit=DB[u];r(new FakeResponse(JSON.stringify(hit!==undefined?hit:{hata:"Bulunamadı"}),hit!==undefined?200:404,String(url)));});});};
window.__kdL=0;window.__kdSend=send;window.__kdFmt=fmt;
})();</script>`}function p(t){return`<script>(async function(){
await window.__kdWait(80);
var send=window.__kdSend,fmt=window.__kdFmt;
function eq(a,b){if(Object.is(a,b))return true;if(typeof a!=="object"||typeof b!=="object"||!a||!b)return false;if(Array.isArray(a)!==Array.isArray(b))return false;var ka=Object.keys(a),kb=Object.keys(b);return ka.length===kb.length&&ka.every(function(k){return eq(a[k],b[k]);});}
var tests=${o(JSON.stringify(t||null))};
if(!tests){await window.__kdWait(400);send({type:"done"});return;}
var results=[];
for(var i=0;i<tests.length;i++){var t=tests[i];
  try{var v=(0,eval)(t.check);v=await v;results.push({label:t.label,pass:eq(v,t.expected),got:fmt(v),expected:fmt(t.expected)});}
  catch(err){results.push({label:t.label,pass:false,got:(err&&err.name)+": "+(err&&err.message),expected:fmt(t.expected),error:true});}
}
send({type:"done",results:results});
})();</script>`}i.runWeb=async function(t){let s=null;if(t.lang==="jsx"){try{s=await i.compileJsx(t.code)}catch(c){s={error:c.message}}if(s.error){if(t.host){const c=document.createElement("pre");c.className="preview-error",c.textContent=s.error+(s.line?`
(`+s.line+". satır)":""),t.host.replaceChildren(c)}return{logs:[{level:"error",text:s.error}],error:s.error,line:s.line}}}return new Promise(c=>{const w=Math.random().toString(36).slice(2);let k=`<!doctype html><html lang="tr"><head><meta charset="utf-8"><style>${u}</style>`,A="",x=0;t.lang==="css"?(k+=`<style>${t.code}</style>`,A=t.scaffold||""):t.lang==="html"?A=t.code:t.lang==="jsx"?A=t.scaffold||'<div id="root"></div>':A=t.scaffold||"",t.lang==="jsx"&&(k+=`<script src="${b}"></script><script src="${e}"></script>`);let M=k+a(w)+(t.lang==="jsx"?g:"")+`</head><body>
`+A+`
`;(t.lang==="js"||t.lang==="jsx")&&(M+=`<script>
`,x=M.split(`
`).length,M+=o(r(s?s.code:t.code))+`
</script>
`,t.lang==="jsx"&&(M+=y)),M+=p(t.tests)+"</body></html>";let T=t.host;T||(T=document.getElementById("kd-offscreen")||Object.assign(document.body.appendChild(document.createElement("div")),{id:"kd-offscreen"}),T.style.cssText="position:fixed;left:-10000px;top:0;width:800px;height:600px;");const L=document.createElement("iframe");L.setAttribute("sandbox","allow-scripts allow-forms"),L.title="Önizleme",L.className="preview-frame",T.replaceChildren(L);const S=[];let _=null,R=null,E=!1;const z=O=>{E||(E=!0,clearTimeout(C),removeEventListener("message",v),c(Object.assign({logs:S,error:_,line:R},O)))},v=O=>{const N=O.data;if(!(O.source!==L.contentWindow||!N||N.kdRun!==w)){if(N.type==="log"){S.push(N);return}if(N.type==="error"){S.push({level:"error",text:N.error}),_||(_=N.error,(t.lang==="js"||t.lang==="jsx")&&N.line>=x&&(R=N.line-x+1));return}N.type==="done"&&z({results:N.results})}},C=setTimeout(()=>z({timeout:!0,error:_||"Zaman aşımı: sayfa yanıt vermedi. Sonsuz döngü olabilir mi?"}),t.lang==="jsx"?9e3:5e3);addEventListener("message",v),L.srcdoc=M})}}(window.KD),function(i){const u=['#line 1 "quagen_on.h"',"#include <stdio.h>","#include <stdlib.h>","#include <string.h>","#include <stdbool.h>","#include <stdint.h>","#include <math.h>","#include <ctype.h>","static long kd_ayrilan = 0;","#ifdef KD_TARAYICI","#define KD_BAS 16","#define KD_CANLI 0x51A6E7u","#define KD_OLU 0xDEADF0u",'static void kd_dur(const char *tur, void *p) { fprintf(stderr, "QUAGEN bellek denetimi: %s (%p)\\n", tur, p); abort(); }',"static void kd_kontrol(void *p) { unsigned char *b = (unsigned char *)p - KD_BAS; unsigned m = *(unsigned *)(b + 8);",'  if (m == KD_OLU) kd_dur("double-free: ayni bellek iki kez free edildi", p);','  if (m != KD_CANLI) kd_dur("bad-free: malloc ile alinmamis bir adres", p);','  size_t n = *(size_t *)b; for (int i = 0; i < 8; i++) if (b[KD_BAS + n + i] != 0xFD) kd_dur("heap-buffer-overflow: ayrilan blogun sonundan tasildi", p); }',"static void *kd_malloc(size_t n) { unsigned char *b = malloc(KD_BAS + n + 8); if (!b) return NULL;","  *(size_t *)b = n; *(unsigned *)(b + 8) = KD_CANLI; memset(b + KD_BAS, 0xBE, n); memset(b + KD_BAS + n, 0xFD, 8); kd_ayrilan++; return b + KD_BAS; }","static void *kd_calloc(size_t a, size_t c) { if (c && a > (size_t)-1 / c) return NULL; void *p = kd_malloc(a * c); if (p) memset(p, 0, a * c); return p; }","static void kd_free(void *p) { if (!p) return; kd_kontrol(p); unsigned char *b = (unsigned char *)p - KD_BAS;","  *(unsigned *)(b + 8) = KD_OLU; memset(p, 0xDD, *(size_t *)b); kd_ayrilan--; }","static void *kd_realloc(void *p, size_t n) { if (!p) return kd_malloc(n); kd_kontrol(p); size_t eski = *(size_t *)((unsigned char *)p - KD_BAS);","  void *q = kd_malloc(n); if (!q) return NULL; memcpy(q, p, eski < n ? eski : n); kd_free(p); return q; }","#else","static inline void *kd_malloc(size_t n) { void *p = malloc(n); if (p) kd_ayrilan++; return p; }","static inline void *kd_calloc(size_t a, size_t b) { void *p = calloc(a, b); if (p) kd_ayrilan++; return p; }","static inline void *kd_realloc(void *p, size_t n) { void *q = realloc(p, n); if (!p && q) kd_ayrilan++; return q; }","static inline void kd_free(void *p) { if (p) kd_ayrilan--; free(p); }","#endif","#define malloc kd_malloc","#define calloc kd_calloc","#define realloc kd_realloc","#define free kd_free",'#line 1 "main.c"'].join(`
`)+`
`,d={int:a=>`printf("\\n@@KD%d@@%d\\n", __i, (int)(${a}));`,long:a=>`printf("\\n@@KD%d@@%ld\\n", __i, (long)(${a}));`,size:a=>`printf("\\n@@KD%d@@%zu\\n", __i, (size_t)(${a}));`,double:a=>`printf("\\n@@KD%d@@%.9g\\n", __i, (double)(${a}));`,char:a=>`printf("\\n@@KD%d@@%c\\n", __i, (char)(${a}));`,bool:a=>`printf("\\n@@KD%d@@%d\\n", __i, (${a}) ? 1 : 0);`,str:a=>`{ const char *kd_s = (${a}); printf("\\n@@KD%d@@%s\\n", __i, kd_s ? kd_s : "(null)"); }`};function b(a){return`
#line 1 "quagen_test.c"
int main(void) {
  setvbuf(stdout, NULL, _IONBF, 0);
${a.map((t,s)=>t.expr?`  { int __i = ${s}; ${t.setup||""}
    ${d[t.type||"int"](t.expr)} }`:"").join(`
`)}
  return 0;
}
`}const e=(a,p)=>p==="str"?JSON.stringify(a):p==="char"?"'"+a+"'":String(a),h=a=>String(a).replace(/\r/g,"").split(`
`).map(p=>p.replace(/\s+$/,"")).join(`
`).replace(/\n+$/,""),f=[[/heap-buffer-overflow/,"Ayrılan bellek bloğunun dışına erişildi: dizi sınırını aştın ya da metnin sonundaki '\\0' için yer ayırmadın."],[/stack-buffer-overflow/,"Yığındaki bir dizinin sınırı aşıldı: indeks 0 ile n − 1 arasında olmalı."],[/global-buffer-overflow/,"Global bir dizinin sınırı aşıldı."],[/heap-use-after-free/,"free edilmiş belleği kullandın. free'den sonra o işaretçiyle işin bitmiş olmalı."],[/double-free/,"Aynı bellek iki kez free edildi."],[/attempting free on address which was not malloc|bad-free/,"malloc ile alınmamış bir adres free edildi."],[/stack-overflow/,"Yığın taştı: özyinelemenin temel durumu eksik ya da hiç ulaşılmıyor."],[/SEGV|segmentation|null pointer|address 0x0+\b/i,"Geçersiz bir adrese erişildi: NULL ya da başlatılmamış bir işaretçi kullanılıyor olabilir."],[/signed integer overflow/,"İşaretli tam sayı taştı: sonuç türün sınırını aştı. Daha geniş bir tür (long) gerekebilir."],[/division by zero/,"Sıfıra bölme yapıldı."],[/index .* out of bounds/,"Dizi indeksi sınırların dışında."],[/shift exponent/,"Geçersiz bit kaydırma miktarı."],[/load of null pointer|member access within null pointer/,"NULL işaretçi üzerinden okuma yapıldı."],[/memory access out of bounds/,"Belleğin geçersiz bir yerine erişildi: dizi sınırı dışı, NULL ya da başlatılmamış bir işaretçi olabilir."],[/call stack|Maximum call stack|stack exhausted/i,"Yığın taştı: özyinelemenin temel durumu eksik ya da hiç ulaşılmıyor."],[/integer divide by zero|divide by zero/,"Sıfıra bölme yapıldı."],[/integer overflow/,"Tam sayı taşması (ya da INT_MIN / -1) oluştu."],[/\[wasm\] unreachable/,"Program tanımsız bir duruma ulaştı ve durduruldu: işaretli tam sayı taşması, dizi sınırı dışına erişim ya da abort() olabilir. Hata satırını bulmak için değişkenlerin değerlerini printf ile yazdır."]];function g(a){if(!a)return null;if(a.timedOut)return{text:"Program 4 saniyede bitmedi. Döngünün bitiş koşulunu ya da özyinelemenin temel durumunu kontrol et.",line:null};const p=a.stderr||"";if(!p&&a.exitCode===0)return null;const t=p.match(/main\.c:(\d+)/),s=t?Number(t[1]):null,c=f.find(([k])=>k.test(p)),w=(p.match(/SUMMARY: [^\n]+/)||p.match(/runtime error: [^\n]+/)||[""])[0];return c?{text:c[1]+(s?` (main.c, ${s}. satır)`:""),line:s,raw:w}:a.signal?{text:`Program ${a.signal} sinyaliyle sonlandı.`,line:s,raw:w}:a.exitCode!==0&&p?{text:"Program hata ile bitti.",line:s,raw:w||p.split(`
`)[0]}:null}i.explainCrash=g;function y(a){const p=String(a||"").split(`
`),t=p.find(w=>/main\.c:\d+:\d+: error/.test(w))||p.find(w=>/error/.test(w))||p[0]||"",s=t.match(/main\.c:(\d+):\d+: (?:fatal )?error: (.*)/),c=p.filter(w=>/main\.c:\d+:\d+: warning/.test(w));return{line:s?Number(s[1]):null,msg:s?s[2]:t,warnings:c}}i.cCompileInfo=y;let l=null;const n=()=>l||(l=fetch("/api/c/token",{cache:"no-store"}).then(a=>{if(!a.ok)throw new Error;return a.json()}).then(a=>a.token).catch(a=>{throw l=null,a})),m=(a,p)=>i.cTarayici?i.cTarayici.calistirHepsi(a,p):Promise.resolve({netError:"C derleyicisi yüklenemedi."});async function r(a,p){if(i.statik)return m(a,p);let t;try{t=await n()}catch{return m(a,p)}try{let s=await fetch("/api/c/run",{method:"POST",headers:{"Content-Type":"application/json","X-Kodera-Token":t},body:JSON.stringify({code:a,runs:p})});s.status===403&&(l=null,t=await n(),s=await fetch("/api/c/run",{method:"POST",headers:{"Content-Type":"application/json","X-Kodera-Token":t},body:JSON.stringify({code:a,runs:p})}));const c=await s.json();return s.ok?c:{netError:c.error||"C çalıştırıcı hata verdi ("+s.status+")."}}catch{return{netError:"C çalıştırıcıya ulaşılamadı. Sunucuyu node server.js ile başlattığından emin ol."}}}i.runC=async function(a,p={}){const t=p.mode||"fn",s=p.tests||null,c=[],w=/\bmain\s*\(/.test(a);let k,A;if(t==="stdout"||!s&&w)k=u+a,A=s?s.filter(S=>!S.codeMatch&&!S.codeNot).map(S=>({stdin:S.stdin||""})):[{stdin:p.stdin||""}];else{const S=s?s.filter(_=>_.expr):[];k=u+a+(s?b(S):`
int main(void) { return 0; }
`),A=[{stdin:""}]}const x=await r(k,A);if(x.netError)return{logs:c,error:x.netError};const M=y(x.compile&&x.compile.output);if(M.warnings.forEach(S=>c.push({level:"warn",text:S.replace(/^.*?main\.c:/,"main.c:")})),!x.compile.ok)return{logs:c,error:"Derleme hatası: "+M.msg,line:M.line,compileOutput:x.compile.output,compileError:!0};const T=S=>g(S);if(!s){const S=x.runs[0];S.stdout&&S.stdout.replace(/\n$/,"").split(`
`).forEach(R=>c.push({level:"log",text:R}));const _=T(S);return _?{logs:c,error:_.text+(_.raw?`
`+_.raw:""),line:_.line}:(!S.stdout&&!w&&c.push({level:"log",text:"Derleme başarılı"+(M.warnings.length?", uyarıları oku.":", uyarı yok.")+" Bu görevde main yok; kodunu testler çağırır."}),{logs:c})}const L=[];if(t==="stdout"){let S=0;for(const _ of s){if(_.codeMatch||_.codeNot){L.push(o(_,a));continue}const R=x.runs[S++],E=T(R),z=h(R.stdout),v=h(_.stdout),C=!E&&(_.contains?z.includes(h(_.contains)):z===v);L.push({label:_.label,pass:C,got:E?E.text:JSON.stringify(z),expected:JSON.stringify(_.contains?"…"+h(_.contains)+"…":v),crash:E,line:E&&E.line})}}else{const S=x.runs[0],_={};String(S.stdout).replace(/@@KD(\d+)@@([^\n]*)/g,(v,C,O)=>(_[C]=O,v));const R=String(S.stdout).replace(/\n?@@KD\d+@@[^\n]*\n?/g,`
`).trim();R&&R.split(`
`).forEach(v=>c.push({level:"log",text:v}));const E=T(S);let z=0;for(const v of s){if(v.codeMatch||v.codeNot){L.push(o(v,a));continue}const C=String(z++);if(!(C in _)){L.push({label:v.label,pass:!1,got:E?E.text:"Bu teste gelinemedi.",expected:e(v.expected,v.type),crash:E,line:E&&E.line,error:!0});continue}const O=_[C];let N;v.type==="double"?N=Math.abs(parseFloat(O)-v.expected)<=1e-6*Math.max(1,Math.abs(v.expected)):v.type==="bool"?N=O===(v.expected?"1":"0"):N=O===String(v.expected);const j=v.type==="bool"?String(O==="1"):v.type==="str"?JSON.stringify(O):v.type==="char"?"'"+O+"'":O;L.push({label:v.label,pass:N,got:j,expected:e(v.expected,v.type)})}E&&c.push({level:"error",text:E.text+(E.raw?`
`+E.raw:"")})}return{logs:c,results:L,line:(L.find(S=>S.line)||{}).line}};function o(a,p){const t=p.replace(/\/\/.*$/gm,"").replace(/\/\*[\s\S]*?\*\//g,""),s=a.codeMatch?new RegExp(a.codeMatch).test(t):!new RegExp(a.codeNot).test(t);return{label:a.label,pass:s,got:s?"uygun":a.codeMatch?"bulunamadı":"kullanılmış",expected:a.codeHint||(a.codeMatch?"kodda olmalı":"kullanılmamalı")}}}(window.KD),function(i){let u=null;i.tutor={async available(){if(u!==null)return u;if(i.hesapYok)return u=!1;try{const d=await fetch("/api/health",{cache:"no-store"});u=d.ok?!!(await d.json()).ai:!1}catch{u=!1}return u},diagnose(d,b){const e=[],h=d.error||"";if(d.timeout?e.push("Kodun bitmedi. Döngünün koşulu bir gün yanlış oluyor mu? Sayaç değişkenini artırıyor musun?"):/SyntaxError/.test(h)?e.push("Söz dizimi hatası"+(d.line?" ("+d.line+". satır civarı)":"")+": parantez, süslü parantez ve tırnakların eşleştiğini kontrol et. Mesaj: "+h):h&&e.push("Kod çalışırken hata oluştu: "+h),b&&b.lang==="c"&&d.compileError){const m=String(d.error),r=/undeclared identifier|use of undeclared/.test(m)?"Tanımlanmamış bir isim kullanıyorsun: yazımı ve değişkenin hangi blokta tanımlandığını kontrol et.":/implicit declaration of function/.test(m)?"Derleyici bu fonksiyonu tanımıyor: ilgili #include eksik olabilir ya da fonksiyonu kullanmadan önce tanımlamadın.":/expected ';'/.test(m)?"Bir ifadenin sonunda noktalı virgül eksik.":/redefinition of 'main'|redefinition/.test(m)?"Aynı isim iki kez tanımlanmış. Bu görevde main yazmana gerek yok; testler kendi main'ini ekler.":/incompatible (pointer|integer)/.test(m)?"Tür uyuşmazlığı: işaretçi ile değeri karıştırıyor olabilirsin (& ve * kullanımını kontrol et).":/expression is not assignable/.test(m)?"Atanamayan bir şeye değer atıyorsun. Karşılaştırma için == kullanılır.":/expected expression|expected '\)'|expected '}'/.test(m)?"Söz dizimi hatası: parantez ve süslü parantezlerin eşleştiğini kontrol et.":null;r&&e.splice(0,e.length,r+" Derleyici: "+m)}const f=(d.results||[]).find(m=>m.crash);if(f)return e.push(f.crash.text+(f.crash.raw?" Sanitizer raporu: "+f.crash.raw.replace(/^SUMMARY: /,""):"")),e;const g=d.results||[];if(!g.length)return e;const y=g.filter(m=>!m.pass);if(!y.length)return e;const l=y[0];/no such (table|column)/.test(l.got)?e.push("Veritabanında böyle bir tablo ya da sütun yok: "+l.got.replace(/^SQL hatası: /,"")+". Şemaya bak ve yazımı kontrol et."):/syntax error/.test(l.got)?e.push("SQL söz dizimi hatası: "+l.got.replace(/^SQL hatası: /,"")+". Anahtar kelimelerin sırası SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT olmalı."):l.slow?e.push("Sonucun doğru ama yavaş: "+l.ms+" ms. İç içe döngü, döngü içinde includes/indexOf ya da gereksiz sıralama var mı? Set, Map veya iki işaretçiyle tek geçişe indirmeyi dene."):/bulunamadı/.test(l.got)?e.push("Fonksiyon adı tam olarak `"+b.fn+"` olmalı. Büyük/küçük harf ve Türkçe karakterlere dikkat."):/is not defined/.test(l.got)?e.push("Tanımlanmamış bir isim kullanıyorsun: "+l.got.replace(/^ReferenceError: /,"")+". Yazım hatası olabilir mi?"):/is not a function/.test(l.got)?e.push("Fonksiyon olmayan bir şeyi çağırıyorsun: "+l.got+". Metot adını doğru yazdın mı?"):/Cannot read prop/.test(l.got)?e.push("undefined/null bir değerin özelliğine erişiliyor. Bu değişken o anda ne içeriyor? console.log ile bak."):b&&b.lang==="py"&&l.got==="None"&&l.expected!=="None"?e.push("Fonksiyonun None döndürüyor. `return` yazmayı unuttun mu? print() ekrana yazar, return değeri geri verir; ikisi aynı şey değildir."):b&&b.lang==="py"&&l.error?e.push(l.got):l.got==="undefined"&&l.expected!=="undefined"?e.push("Fonksiyonun hiçbir şey döndürmüyor (undefined). `return` yazmayı unuttun mu? console.log ile return aynı şey değildir."):l.got==="NaN"?e.push("Sonuç NaN: bir sayıya undefined ya da metin karışıyor olabilir. Döngü sınırlarını ve boş girdiyi kontrol et."):l.got==="Promise {…}"&&e.push("Sonuç bir Promise. Değerine ulaşmak için await kullanmalısın.");let n=null;if(b&&b.lang==="sql")try{const m=JSON.parse(l.expected),r=JSON.parse(l.got);if(Array.isArray(m)&&Array.isArray(r)){const o=m[0]?m[0].length:0,a=r[0]?r[0].length:0;r.length!==m.length?n="Satır sayısı tutmuyor: "+m.length+" satır bekleniyor, sorgun "+r.length+" satır döndürdü. "+(r.length>m.length?"Süzme koşulun (WHERE/HAVING) eksik ya da fazla geniş olabilir.":"Koşulun fazla dar ya da JOIN türü yanlış olabilir."):a!==o?n="Sütun sayısı tutmuyor: "+o+" sütun bekleniyor, sorgun "+a+" sütun döndürdü. SELECT listesini kontrol et.":JSON.stringify(m.slice().sort())===JSON.stringify(r.slice().sort())?n="Satırlar doğru ama sıraları farklı. ORDER BY'ı kontrol et.":n="Satır ve sütun sayısı doğru ama değerler farklı. Sonuç tablosunu Konsol sekmesinde beklenenle karşılaştır."}}catch{}return e.push(g.length-y.length+"/"+g.length+" test geçti. "+(n?"İlk başarısız test ("+l.label+"): "+n:"İlk başarısız test: "+l.label+" → beklenen "+l.expected+", senin sonucun "+l.got+".")),e},async ask(d){const b=await fetch("/api/tutor",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)});if(!b.ok)throw new Error("Mentor şu an yanıt veremiyor ("+b.status+")");return(await b.json()).reply}}}(window.KD),function(i){const u=f=>String(f).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");i.esc=u;const d=/(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|var|function|return|if|else|for|while|of|in|new|async|await|try|catch|finally|throw|typeof|instanceof)\b|\b(true|false|null|undefined|NaN)\b|\b(\d+(?:\.\d+)?)\b/g;i.hl=f=>u(f).replace(d,(g,y,l,n,m,r)=>y?'<i class="t-c">'+y+"</i>":l?'<i class="t-s">'+l+"</i>":n?'<i class="t-k">'+n+"</i>":m?'<i class="t-l">'+m+"</i>":'<i class="t-n">'+r+"</i>");const b=/(&lt;!--.*?--&gt;)|(&lt;\/?[a-zA-Z][\w-]*)|("[^"]*")|(\s[a-zA-Z_:@-]+)(?==)|(\/?&gt;)/g;i.hlHtml=f=>u(f).replace(b,(g,y,l,n,m,r)=>y?'<i class="t-c">'+y+"</i>":l?'<i class="t-k">'+l+"</i>":n?'<i class="t-s">'+n+"</i>":m?'<i class="t-l">'+m+"</i>":'<i class="t-k">'+r+"</i>"),i.hlCss=f=>u(f).replace(/(\/\*.*?\*\/)|([\w-]+)(?=\s*:)|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|fr|rem|em|%|s)?\b)/g,(g,y,l,n)=>y?'<i class="t-c">'+y+"</i>":l?'<i class="t-l">'+l+"</i>":'<i class="t-n">'+n+"</i>"),i.hlDoc=(f,g)=>{if(g==="css")return f.split(`
`).map(i.hlCss);if(g==="sql")return f.split(`
`).map(i.hlSql);if(g==="c")return f.split(`
`).map(i.hlC);if(g==="jsx")return f.split(`
`).map(l=>i.hl(l).replace(/(&lt;\/?)([A-Za-z][\w.]*)/g,'$1<i class="t-tag">$2</i>').replace(/\/?&gt;/g,'<i class="t-tag">$&</i>'));if(g!=="html")return f.split(`
`).map(i.hl);let y="html";return f.split(`
`).map(l=>y==="html"&&/<script\b/i.test(l)&&!/<\/script>/i.test(l)?(y="js",i.hlHtml(l)):y==="html"&&/<style\b/i.test(l)&&!/<\/style>/i.test(l)?(y="css",i.hlHtml(l)):y!=="html"&&/<\/(script|style)>/i.test(l)?(y="html",i.hlHtml(l)):y==="js"?i.hl(l):y==="css"?i.hlCss(l):i.hlHtml(l))};const e=/(--.*$)|('(?:[^']|'')*')|\b(SELECT|FROM|WHERE|AND|OR|NOT|NULL|IS|IN|AS|ON|JOIN|LEFT|INNER|OUTER|GROUP|BY|ORDER|HAVING|LIMIT|OFFSET|ASC|DESC|DISTINCT|COUNT|SUM|AVG|MIN|MAX|ROUND|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|INDEX|PRIMARY|KEY|REFERENCES|UNIQUE|CHECK|DEFAULT|BEGIN|COMMIT|ROLLBACK|TRANSACTION|BETWEEN|LIKE|CASE|WHEN|THEN|ELSE|END|EXPLAIN|QUERY|PLAN|INTEGER|TEXT|REAL|DROP|ALTER|ADD|COLUMN|IF|EXISTS)\b|\b(\d+(?:\.\d+)?)\b/gi;i.hlSql=f=>u(f).replace(e,(g,y,l,n,m)=>y?'<i class="t-c">'+y+"</i>":l?'<i class="t-s">'+l+"</i>":n?'<i class="t-k">'+n+"</i>":'<i class="t-n">'+m+"</i>");const h=/(\/\/.*$|\/\*.*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(^\s*#\s*\w+.*$)|\b(int|long|short|char|double|float|void|unsigned|signed|const|static|struct|typedef|enum|union|return|if|else|for|while|do|switch|case|default|break|continue|sizeof|size_t|bool|true|false|NULL)\b|\b(\d+(?:\.\d+)?[uUlLfF]*)\b/g;i.hlC=f=>u(f).replace(h,(g,y,l,n,m,r)=>y?'<i class="t-c">'+y+"</i>":l?'<i class="t-s">'+l+"</i>":n?'<i class="t-l">'+n+"</i>":m?'<i class="t-k">'+m+"</i>":'<i class="t-n">'+r+"</i>"),i.md=f=>u(f).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/`([^`]+)`/g,"<code>$1</code>")}(window.KD);
