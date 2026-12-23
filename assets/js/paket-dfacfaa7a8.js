/* assets/js/engine.js */
window.KD=window.KD||{},function(a){a.statik=!!window.QUAGEN_STATIK,a.bulut=!!window.QUAGEN_BULUT_HAZIR,a.adres=l=>l+(window.QUAGEN_SURUM?"?v="+window.QUAGEN_SURUM:""),a.hesapYok=a.statik&&!a.bulut,a.portfoyUrl=l=>a.statik?new URL("portfolyo.html?u="+encodeURIComponent(l),location.href).href:location.origin+"/p/"+encodeURIComponent(l),a.LANGS=[{id:"js",ad:"JavaScript",kisa:"JS",aciklama:"Web'in dili. Tarayıcıdan sunucuya, React'ten algoritmalara beş parkur.",key:"kd-nextgen-v1"},{id:"c",ad:"C",kisa:"C",aciklama:"Bilgisayarın nasıl çalıştığını öğreten dil: bellek, işaretçiler, derleyici.",key:"kd-nextgen-c"},{id:"py",ad:"Python",kisa:"Py",aciklama:"Okunaklı ve çok yönlü: otomasyon, veri işleme ve yapay zekânın dili. Tarayıcında gerçek Python 3.12.",key:"kd-nextgen-py"}],a.paths=[...a.LANGS,{id:"linux",ad:"Linux",kisa:">_",key:"kd-nextgen-linux",aciklama:"Terminal, dosyalar, Bash ve sistem yönetimi. Tüm dillerden bağımsız tek eğitim yolu."}];const h=a.LANGS.map(l=>l.id);let y=null;const v=h.includes(window.KD_FORCE_LANG)?window.KD_FORCE_LANG:null;try{y=v||new URLSearchParams(location.search).get("dil")}catch{}const c=!v&&y==="linux"&&/nextgen\.html$/.test(location.pathname);if(!h.includes(y))try{y=localStorage.getItem("kd-lang")}catch{}if(h.includes(y)||(y="js"),c&&(y="linux"),!v&&!c)try{localStorage.setItem("kd-lang",y)}catch{}a.lang=y,a.langInfo=(l=y)=>a.paths.find(m=>m.id===l);const k=l=>!!l&&typeof l=="object"&&!Array.isArray(l),g=l=>{try{const m=JSON.parse(localStorage.getItem(l)||"null");return k(m)?m:null}catch{return null}};a.readLangState=l=>{const m=a.langInfo(l).key;let i=null;try{i=localStorage.getItem(m)}catch{}return g(m)||(i?g(m+"-yedek"):null)},a.readProfile=()=>g("kd-profile")||{},a.kayitlariSil=()=>{for(const l of a.paths)for(const m of["","-yedek","-bozuk"])localStorage.removeItem(l.key+m)},a.kayitOnar=(l,m)=>{const i=Object.assign({},m,k(l)?l:{});for(const u of Object.keys(m)){const p=m[u];p!==null&&(Array.isArray(p)?!Array.isArray(i[u]):k(p)?!k(i[u]):typeof p=="number"?!Number.isFinite(i[u]):typeof i[u]!=typeof p)&&(i[u]=p)}return i.phases=Object.fromEntries(Object.entries(i.phases).filter(([,u])=>k(u)).map(([u,p])=>{const A=Object.assign({predict:null,viewed:!1},p);for(const j of["passed","attempts","hintsUsed","explain"])k(A[j])||(A[j]={});return[u,A]})),i.cards=Object.fromEntries(Object.entries(i.cards).filter(([,u])=>k(u))),i.daily=Object.fromEntries(Object.entries(i.daily).filter(([,u])=>Number.isFinite(u))),Number.isFinite(i.streak.count)||(i.streak=Object.assign({},i.streak,{count:0})),i}}(window.KD),function(a){const h=a.langInfo().key,y=["name","theme","font"],v=()=>({xp:0,streak:{count:0,last:null,best:0},phases:{},cards:{},code:{},mix:0,daily:{},stats:{reviews:0,hintless:0},badges:{},skills:{},calib:[],placed:{},placement:null,prefs:{name:"",goal:50,theme:"system",font:14,level:"",onboarded:!1}}),c=h+"-yedek",k=h+"-bozuk",g=n=>{try{return localStorage.getItem(n)}catch{return null}};let l,m="";{const n=g(h),o=a.readLangState(a.lang);let e=!n;try{const r=JSON.parse(n);e=e||!!r&&typeof r=="object"&&!Array.isArray(r)}catch{}if(l=a.kayitOnar(o,v()),e){if(l.updatedAt&&n!==g(c))try{localStorage.setItem(c,n)}catch{}}else{m=o?"yedekten":"sifirdan";try{localStorage.setItem(k,n)}catch{}}}const i=(n=new Date)=>n.toLocaleDateString("sv");function u(n){try{(!n?.sessiz||!l.updatedAt)&&(l.updatedAt=Date.now());const o=JSON.stringify(l);try{localStorage.setItem(h,o)}catch{localStorage.removeItem(k),localStorage.removeItem(c),localStorage.setItem(h,o)}a.kayitHatasi=!1;const e=a.readProfile();for(const r of y)e[r]=l.prefs[r];a.lang!=="linux"&&(e.lastLang=a.lang),localStorage.setItem("kd-profile",JSON.stringify(e))}catch{a.kayitHatasi||(a.kayitHatasi=!0,a.onKayitHatasi&&a.onKayitHatasi())}!(n&&n.sessiz)&&a.onSave&&a.onSave()}function p(n){return l.phases[n]||(l.phases[n]={predict:null,viewed:!1,passed:{},attempts:{},hintsUsed:{},explain:{}})}function A(){const n=i(),o=l.streak;if(o.last===n)return;const e=i(new Date(Date.now()-864e5)),r=new Date;r.setDate(r.getDate()-2);const s=l.prefs.protect&&o.last===i(r)&&o.count>=3&&(!o.used||Date.parse(n)-Date.parse(o.used)>=7*864e5);s&&(o.used=n),o.count=o.last===e||s?o.count+1:1,o.last=n,o.best=Math.max(o.best||0,o.count)}function j(n){l.xp+=n,A();const o=i();l.daily[o]=(l.daily[o]||0)+n,u(),a.emit&&a.emit("xp",n)}const t=v();for(const n of["daily","stats","badges","prefs","skills","placed"])l[n]=Object.assign({},t[n],l[n]||{});Array.isArray(l.calib)||(l.calib=[]);const S=a.readProfile();for(const n of y)S[n]!==void 0&&S[n]!==""&&(l.prefs[n]=S[n]);l.streak=Object.assign({best:0},l.streak),l.streak.best=Math.max(l.streak.best||0,l.streak.count||0),a.store={get state(){return l},onarim:m,save:u,phase:p,addXP:j,day:i,replace(n,o){l=a.kayitOnar(n,v());const e=a.readProfile();for(const r of y)e[r]!==void 0&&e[r]!==""&&(l.prefs[r]=e[r]);u(o)},reset(){try{localStorage.removeItem(c),localStorage.removeItem(k)}catch{}const n=l.prefs;l=v(),l.resetAt=Date.now(),l.prefs=n,u()}}}(window.KD),function(a){const h="kd-hesap-sahibi",y="kd-son-kullanici",v=function(e){try{if(!arguments.length){const r=JSON.parse(localStorage.getItem(y)||"null");return r&&r.id?r:null}e?localStorage.setItem(y,JSON.stringify(e)):localStorage.removeItem(y)}catch{}return null},c=e=>e.json().catch(()=>({})),k=(e,r="GET",s)=>fetch(e,{method:r,credentials:"same-origin",headers:s?{"Content-Type":"application/json"}:{},body:s?JSON.stringify(s):void 0});a.mergeLinux=function(r,s){if(!r?.linuxLab?.version)return s;if(!s?.linuxLab?.version)return r;const[d,f]=r.updatedAt>s.updatedAt?[s,r]:[r,s],b=d.linuxLab,w=f.linuxLab,_={...b,...w,repairs:{...b.repairs,...w.repairs},done:{...b.done,...w.done},earned:{...b.earned,...w.earned},mistakes:{...b.mistakes,...w.mistakes},review:{},reviewAt:{},resume:{},resetAt:{}};for(const E of new Set([...Object.keys(b.resume||{}),...Object.keys(w.resume||{})])){const N=b.resetAt?.[E]||0,M=w.resetAt?.[E]||0;(N||M)&&(_.resetAt[E]=Math.max(N,M)),_.resume[E]=_.done[E]?0:Math.max(N>=M&&b.resume?.[E]||0,M>=N&&w.resume?.[E]||0)}for(const E of new Set([...Object.keys(b.review||{}),...Object.keys(w.review||{}),...Object.keys(b.reviewAt||{}),...Object.keys(w.reviewAt||{})])){const N=b.reviewAt?.[E]||0,M=w.reviewAt?.[E]||0;(N||M)&&(_.reviewAt[E]=Math.max(N,M)),(N||M?(N>M?b:w).review?.[E]:b.review?.[E]||w.review?.[E])&&(_.review[E]=!0)}for(const E of["exam","previousExam"])(b[E]?.score??-1)>(w[E]?.score??-1)&&(_[E]=b[E]);(b.bestPrediction!=null||w.bestPrediction!=null)&&(_.bestPrediction=Math.max(b.bestPrediction||0,w.bestPrediction||0));const x={...d.daily,...f.daily};for(const E of Object.keys(x))x[E]=Math.max(d.daily?.[E]||0,f.daily?.[E]||0);const O=a.mergeLabs(d.lab,f.lab);return{...f,daily:x,lab:O,linuxLab:_,xp:5*Object.keys(_.earned).length}};const g=new Map;async function l(e,r){const s=t.kullanici.id+"/"+e,d=await k("/api/ilerleme/"+e,"PUT",{durum:r,base:g.get(s)});if(d.ok){const f=await c(d);f.guncelleme&&g.set(s,f.guncelleme)}return d}const m=e=>JSON.stringify(e,(r,s)=>s&&typeof s=="object"&&!Array.isArray(s)?Object.fromEntries(Object.entries(s).sort(([d],[f])=>d.localeCompare(f))):s),i=(e,r)=>Object.keys({...e,...r}),u=(e,r,s)=>Object.fromEntries(i(e,r).map(d=>[d,s(e?.[d],r?.[d],d)])),p=(e,r)=>Math.max(e||0,r||0);function A(e=[],r=[],s=500){return[...new Map([...e,...r].map(f=>[f.id||m(f),f])).values()].sort((f,b)=>String(f.date||"").localeCompare(String(b.date||""))||(f.at||0)-(b.at||0)||m(f).localeCompare(m(b))).slice(-s)}a.mergeLabs=(e,r)=>u(e,r,(s={},d={})=>{const f=(s.resetAt||0)>(d.resetAt||0)?s:d,b=(s.resetAt||0)===(d.resetAt||0);return{...f,adim:b?p(s.adim,d.adim):f.adim||0,bitti:!!(b?s.bitti||d.bitti:f.bitti),kazanildi:!!(s.kazanildi||d.kazanildi),...s.tarih||d.tarih?{tarih:[s.tarih,d.tarih].filter(Boolean).sort()[0]}:{}}}),a.mergeProgress=function(e,r){if(!e||!r)return e||r;if((e.updatedAt||0)>(r.updatedAt||0)&&([e,r]=[r,e]),(r.resetAt||0)!==(e.resetAt||0))return(r.resetAt||0)>(e.resetAt||0)?r:e;const s={...e,...r,xp:p(e.xp,r.xp),daily:u(e.daily,r.daily,p)};for(const d of["cards","badges","skills","code","placed"])(e[d]||r[d])&&(s[d]={...e[d],...r[d]});if(s.phases=u(e.phases,r.phases,(d={},f={})=>({...d,...f,viewed:!!(d.viewed||f.viewed),passed:{...d.passed,...f.passed},attempts:u(d.attempts,f.attempts,p),hintsUsed:{...d.hintsUsed,...f.hintsUsed},explain:{...d.explain,...f.explain}})),(e.lab||r.lab)&&(s.lab=a.mergeLabs(e.lab,r.lab)),e.study||r.study){const d=e.study||{},f=r.study||{},b=u(d.points,f.points,p),w=_=>Object.values(_||{}).reduce((x,O)=>x+O,0);s.xp=p((e.xp||0)-w(d.points),(r.xp||0)-w(f.points))+w(b),s.study={...d,...f,earned:{...d.earned,...f.earned},points:b,events:A(d.events,f.events),history:A(d.history,f.history,100)}}if(e.cFinal||r.cFinal){const d=e.cFinal||{},f=r.cFinal||{},b=s.cFinal={...d,...f,markAt:u(d.markAt,f.markAt,p),marks:u(d.marks,f.marks,(w,_,x)=>(d.markAt?.[x]||0)>(f.markAt?.[x]||0)?w:_??w),exams:u(d.exams,f.exams,(w,_)=>!w||!_?w||_:(w.started||0)!==(_.started||0)?(w.started||0)>(_.started||0)?w:_:w.finished?w:_.finished?_:{...w,..._,answers:{...w.answers,..._.answers}}),rounds:A(d.rounds,f.rounds,20),archive:A(d.archive,f.archive,30)};b.round&&b.rounds.some(w=>w.at===b.round.at)&&delete b.round,(d.lab||f.lab)&&(b.lab={...d.lab,...f.lab,...Object.fromEntries(["review","stars","notes","errors"].map(w=>[w,{...d.lab?.[w],...f.lab?.[w]}]))})}return s};const j=new Set,t={kullanici:null,portfoy:null,durum:"yerel",dinle(e){return j.add(e),()=>j.delete(e)},yay(){j.forEach(e=>{try{e(t)}catch{}})},cevrimdisi:!1,son:()=>{try{return a.bulut&&!localStorage.getItem("quagen-oturum")?null:v()||null}catch{return null}},async ben(){if(a.hesapYok)return t.kullanici=null,t.yay(),null;let e=!1;try{let r=0;const s=await Promise.race([k("/api/auth/ben"),new Promise((d,f)=>{r=setTimeout(()=>f(new Error("zaman aşımı")),6e3)})]).finally(()=>clearTimeout(r));if(s.ok){const d=await c(s);t.kullanici=d.kullanici,t.portfoy=d.portfoy||null}else t.kullanici=null,e=s.status===0||s.status>=500}catch{t.kullanici=null,e=!0}return t.kullanici?v(t.kullanici):e?t.kullanici=v():v(null),t.cevrimdisi=e&&!!t.kullanici,t.cevrimdisi&&(t.durum="cevrimdisi"),t.yay(),t.kullanici},async kayit(e){if(a.hesapYok)throw Object.assign(new Error("Bu demo sürümünde hesaplar kapalı. İlerlemen bu tarayıcıda saklanıyor."),{alanlar:{}});const r=await k("/api/auth/kayit","POST",e),s=await c(r);if(!r.ok)throw Object.assign(new Error(s.error||"Kayıt başarısız."),{alanlar:s.alanlar||{},status:r.status});return t.kullanici=s.kullanici,t.yay(),s.kullanici},async giris(e){if(a.hesapYok)throw Object.assign(new Error("Bu demo sürümünde hesaplar kapalı. İlerlemen bu tarayıcıda saklanıyor."),{alanlar:{}});const r=await k("/api/auth/giris","POST",e),s=await c(r);if(!r.ok)throw Object.assign(new Error(s.error||"Giriş başarısız."),{status:r.status});return t.kullanici=s.kullanici,t.yay(),s.kullanici},async cikis(){if(v(null),clearTimeout(t.zamanlayici),await t.esitle(),t.durum!=="esitlendi")return window.alert("İlerlemen henüz gönderilemedi. Kayıtların bu cihazda kaldı. Bağlantını kontrol edip çıkışı yeniden dene."),!1;try{if(!(await k("/api/auth/cikis","POST",{})).ok)throw new Error}catch{return window.alert("Çıkış yapılamadı. Tekrar dene."),!1}try{a.kayitlariSil(),localStorage.removeItem(h)}catch{}return t.kullanici=null,t.yay(),!0},async esitle(e=!0){if(!t.kullanici||t.cevrimdisi)return t.durum="cevrimdisi",!1;t.durum="esitleniyor",t.yay();let r=null;try{r=localStorage.getItem(h)}catch{}if(r&&r!==t.kullanici.id){a.store.replace({},{sessiz:!0});try{a.kayitlariSil()}catch{}}try{localStorage.setItem(h,t.kullanici.id)}catch{}try{const s=await k("/api/ilerleme");if(!s.ok)throw new Error;const d=(await c(s)).ilerleme||{};let f=!1;for(const b of a.paths){g.set(t.kullanici.id+"/"+b.id,d[b.id]?.guncelleme||0);const w=a.readLangState(b.id),_=d[b.id]&&d[b.id].durum;if(!w&&!_)continue;const x=b.id==="linux"?a.mergeLinux(w,_):a.mergeProgress(w,_);if(x&&(m(x)!==m(w)&&(b.id===a.lang?(a.store.replace(x,{sessiz:!0}),f=!0):localStorage.setItem(b.key,JSON.stringify(x))),m(x)!==m(_))){const O=await l(b.id,x);if(e&&O.status===409)return t.esitle(!1);if(!O.ok)throw new Error("Kayıt bekliyor")}}return t.durum="esitlendi",t.yay(),f}catch{return t.durum="hata",t.yay(),!1}},zamanlayici:null,planla(){t.kullanici&&(clearTimeout(t.zamanlayici),t.durum="esitleniyor",t.yay(),t.zamanlayici=setTimeout(()=>t.yukleSimdi().catch(()=>{t.durum="hata",t.yay()}),a.lang==="linux"?350:1500))},async yukleSimdi(){if(!t.kullanici||!a.store)return;clearTimeout(t.zamanlayici),t.zamanlayici=null;let e;if(!g.has(t.kullanici.id+"/"+a.lang))return a.store.save({sessiz:!0}),t.esitle();try{if(e=await l(a.lang,a.store.state),e.status===409)return t.esitle()}catch{e={ok:!1,status:0}}!e.ok&&(e.status===0||e.status>=500)&&typeof navigator<"u"&&navigator.onLine===!1?(t.cevrimdisi=!0,t.durum="cevrimdisi"):(t.cevrimdisi=!1,t.durum=e.ok?"esitlendi":"hata",e.status===409&&window.KD_APP?.toast("Başka cihazda değişiklik var. Hesap merkezinden eşitle.")),t.yay()},async portfoyKaydet(e){const r=await k("/api/portfoy","PUT",e),s=await c(r);if(!r.ok)throw new Error(s.error||"Portföy kaydedilemedi.");return t.portfoy=s.portfoy,t.yay(),s.portfoy},verim(){const e={};for(const r of a.paths){const s=a.store&&r.id===a.lang?a.store.state:a.readLangState(r.id);s&&(e[r.id]=s)}return{tur:"quagen-verim",surum:1,tarih:new Date().toISOString(),hesap:t.kullanici||null,portfoy:t.portfoy||null,profil:a.readProfile(),ilerleme:e}},verimiYukle(e){const r=f=>!!f&&typeof f=="object"&&!Array.isArray(f);if(!r(e))throw new Error("Dosya okunamadı.");const s=e.tur==="quagen-verim"?e.ilerleme:"phases"in e?{[a.lang]:e}:null,d=r(s)?a.paths.filter(f=>r(s[f.id])&&r(s[f.id].phases)):[];if(!d.length)throw new Error("Bu dosyada QUAGEN ilerlemesi yok.");for(const f of d){const b=Object.assign({},s[f.id],{updatedAt:Date.now()});f.id===a.lang?a.store.replace(b):localStorage.setItem(f.key,JSON.stringify(b))}return d.map(f=>f.id)},async hesapSil(e){const r=await k("/api/hesap","DELETE",{parola:e}),s=await c(r);if(!r.ok)throw new Error(s.error||"Hesap silinemedi.");clearTimeout(t.zamanlayici),t.zamanlayici=null,t.portfoy=null;try{a.kayitlariSil(),localStorage.removeItem(h);for(const d of Object.keys(localStorage))/^(kd-|quagen-)/.test(d)&&localStorage.removeItem(d)}catch{}v(null),t.kullanici=null,t.yay()}};a.hesap=t,a.onSave=()=>t.planla();const S=()=>{if(t.kullanici&&t.durum==="esitleniyor"&&a.store)try{clearTimeout(t.zamanlayici);const e=JSON.stringify({durum:a.store.state,base:g.get(t.kullanici.id+"/"+a.lang)??0});fetch("/api/ilerleme/"+a.lang,{method:"PUT",keepalive:(typeof TextEncoder=="function"?new TextEncoder().encode(e).length:e.length)<=6e4,credentials:"same-origin",headers:{"Content-Type":"application/json"},body:e}).then(async r=>{if(!r.ok)return;const s=await c(r);s.guncelleme&&t.kullanici&&g.set(t.kullanici.id+"/"+a.lang,s.guncelleme)}).catch(()=>{})}catch{}};let n=0;addEventListener("online",o);function o(){!t.kullanici||a.hesapYok||t.ben().then(e=>{if(e&&!t.cevrimdisi)return a.store.save({sessiz:!0}),t.esitle()}).catch(()=>{})}t.dinle(()=>{clearTimeout(n),t.cevrimdisi&&typeof navigator<"u"&&navigator.onLine&&(n=setTimeout(o,2e4),n&&n.unref&&n.unref())}),addEventListener("pagehide",S),addEventListener("visibilitychange",()=>{typeof document<"u"&&document.visibilityState==="hidden"&&S()})}(window.KD),function(a){const h=a.store,y=[.4872,1.4003,3.7145,13.8206,5.1618,1.2298,.8975,.031,1.6474,.1367,1.0461,2.1072,.0793,.3246,1.587,.2272,2.8755],v=-.5,c=19/81,k=.9,g=864e5,l=6e4,m={0:1,3:2,4:3,5:4},i=n=>Math.min(10,Math.max(1,n)),u=(n,o)=>Math.pow(1+c*n/o,v),p=n=>i(y[4]-(n-3)*y[5]),A=n=>Math.min(36500,Math.max(1,Math.round(n/c*(Math.pow(k,1/v)-1))));function j(n){if(!n||n.s!==void 0)return n;const o={s:null,d:null,last:null,due:n.due||Date.now(),reps:n.reps||0,lapses:0};return n.reps>0&&n.interval>0&&(o.s=n.interval,o.d=i(11-(n.ease-1.3)*5),o.last=o.due-n.interval*g),o}function t(n,o,e=Date.now()){const r=m[o]||3,s=Object.assign({},n);if(!s.s)s.s=y[r-1],s.d=p(r);else{const d=Math.max(0,(e-(s.last||e))/g),f=u(d,s.s);s.d=i(y[7]*p(3)+(1-y[7])*(s.d-y[6]*(r-3))),r===1?(s.s=Math.max(.1,y[11]*Math.pow(s.d,-y[12])*(Math.pow(s.s+1,y[13])-1)*Math.exp(y[14]*(1-f))),s.lapses=(s.lapses||0)+1):s.s=s.s*(Math.exp(y[8])*(11-s.d)*Math.pow(s.s,-y[9])*(Math.exp(y[10]*(1-f))-1)*(r===2?y[15]:1)*(r===4?y[16]:1)+1)}return s.reps=(s.reps||0)+1,s.last=e,s.due=r===1?e+10*l:e+A(s.s)*g,s}const S=n=>{const o=n/l;if(o<60)return Math.round(o)+" dk";const e=n/g;return e<30?Math.round(e)+" gün":e<365?Math.round(e/30)+" ay":(e/365).toFixed(1)+" yıl"};for(const n in h.state.cards)h.state.cards[n]=j(h.state.cards[n]);a.srs={enroll(n){let o=!1;n.forEach(e=>{h.state.cards[e]||(h.state.cards[e]={s:null,d:null,last:null,due:Date.now(),reps:0,lapses:0},o=!0)}),o&&h.save()},review(n,o){const e=t(j(h.state.cards[n])||{s:null,reps:0},o);return h.state.cards[n]=e,h.save(),e},preview(n){const o=j(h.state.cards[n])||{s:null},e=Date.now();return Object.fromEntries([0,3,4,5].map(r=>[r,S(t(o,r,e).due-e)]))},retrievability(n){const o=h.state.cards[n];return!o||!o.s||!o.last?null:u((Date.now()-o.last)/g,o.s)},due(n){const o=Date.now();return n.filter(e=>h.state.cards[e.id]&&h.state.cards[e.id].due<=o)},upcoming(n=7){const o=Array(n).fill(0),e=new Date;e.setHours(0,0,0,0);for(const r in h.state.cards){const s=Math.floor((h.state.cards[r].due-e)/g);s>=0&&s<n?o[s]++:s<0&&o[0]++}return o}}}(window.KD),function(a){const h=a.store,y={L0:.15,T:.12,S:.1,G:.2},v=c=>Math.min(.999,Math.max(.001,c));a.bkt={MASTERY:.95,get(c){const k=h.state.skills[c];return k??null},observe(c,k,g=1){let l=h.state.skills[c]==null?y.L0:v(h.state.skills[c]);const m=y.S,i=Math.min(.45,y.G+(1-g)*.25),u=k?l*(1-m)/(l*(1-m)+(1-l)*i):l*m/(l*m+(1-l)*(1-i));return l=u+(1-u)*y.T,h.state.skills[c]=v(Math.round(l*1e3)/1e3),h.save(),l},prior(c,k){h.state.skills[c]=Math.max(h.state.skills[c]||0,k),h.save()}},a.calib={record(c,k){h.state.calib.push({c,ok:!!k,t:Date.now()}),h.state.calib.length>400&&h.state.calib.shift(),h.save()},summary(){const c=h.state.calib;if(!c.length)return null;const k=c.reduce((i,u)=>i+Math.pow(u.c-(u.ok?1:0),2),0)/c.length,g=[.3,.6,.9].map(i=>{const u=c.filter(p=>p.c===i);return{c:i,n:u.length,rate:u.length?u.filter(p=>p.ok).length/u.length:null}}),l=c.reduce((i,u)=>i+u.c,0)/c.length,m=c.filter(i=>i.ok).length/c.length;return{n:c.length,brier:k,buckets:g,bias:l-m}}}}(window.KD),function(a){const h=`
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
};`;let y=null;a.run=function(v,c={}){return new Promise(k=>{y||(y=URL.createObjectURL(new Blob([h],{type:"text/javascript"})));const g=new Worker(y),l=[],m=c.timeout||3e3,i=setTimeout(()=>{g.terminate(),k({logs:l,timeout:!0,error:"Zaman aşımı: kod "+m/1e3+" saniyede bitmedi. Sonsuz döngü olabilir mi?"})},m);g.onmessage=u=>{const p=u.data;if(p.type==="log"){l.push(p),c.onLog&&c.onLog(p);return}clearTimeout(i),g.terminate(),k(Object.assign({logs:l},p))},g.onerror=u=>{u.preventDefault(),clearTimeout(i),g.terminate(),k({logs:l,error:u.message})},g.postMessage({code:v,fn:c.fn,tests:c.tests,wait:c.wait,mode:c.mode,setup:c.setup,db:c.db})})}}(window.KD),function(a){const h="body{margin:16px;font:15px/1.5 system-ui,-apple-system,sans-serif;color:#121110;background:#fff}",y=`{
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
  }`,v="https://unpkg.com/react@18.3.1/umd/react.development.js",c="https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js",k="https://unpkg.com/@babel/standalone@7.24.7/babel.min.js";let g=null;a.loadBabel=()=>g||(g=new Promise((n,o)=>{if(window.Babel)return n(window.Babel);const e=document.createElement("script");e.src=k,e.onload=()=>n(window.Babel),e.onerror=()=>{g=null,o(new Error("JSX derleyicisi yüklenemedi. İnternet bağlantını kontrol et."))},document.head.appendChild(e)})),a.compileJsx=async n=>{const o=await a.loadBabel(),e=n.replace(/^[ \t]*import\b[^\n]*$/gm,"").replace(/^([ \t]*)export\s+default\s+(?=(function|class)\b)/gm,"$1").replace(/^([ \t]*)export\s+default\s+[A-Za-z_$][\w$]*\s*;?[ \t]*$/gm,"").replace(/^([ \t]*)export\s+(?=(function|const|let|class)\b)/gm,"$1");try{return{code:o.transform(e,{presets:[["react",{runtime:"classic"}]],retainLines:!0,sourceType:"script",filename:"App.jsx"}).code}}catch(r){return{error:"SyntaxError: "+String(r.message||r).split(`
`)[0].replace(/^.*?App\.jsx:\s*/,"").replace(/\s*\(\d+:\d+\)\s*$/,""),line:r.loc?r.loc.line:null}}};const l=`<script>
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
</script>`,m=`<script>
try {
  var __r = document.getElementById("root");
  if (__r && !__r.hasChildNodes() && typeof App === "function") {
    var __root = ReactDOM.createRoot(__r);
    ReactDOM.flushSync(function () { __root.render(React.createElement(App)); });
  }
} catch (e) { window.__kdSend({ type: "error", error: (e && e.name ? e.name + ": " : "") + (e && e.message || e) }); }
</script>`,i="Zaman aşımı: döngü bitmiyor. Sonsuz döngü olabilir mi?",u='if(++window.__kdL>3e6)throw new Error("'+i+'");',p='(++window.__kdL>3e6&&(function(){throw new Error("'+i+'");})())',A=n=>String(n).replace(/\b(?:(?:for|while)\s*\(((?:[^()]|\([^()]*\))*)\)|do)\s*\{/g,o=>o+u).replace(/\bwhile\s*\(((?:[^()]|\([^()]*\))*)\)\s*(?!\{)/g,(o,e)=>`while((${p},(${e.trim()||"false"})))`).replace(/\bfor\s*\(([^;()]*);([^;()]*);((?:[^()]|\([^()]*\))*)\)\s*(?!\{)/g,(o,e,r,s)=>`for(${e};(${p},${r.trim()?"("+r+")":"true"});${s})`);a.guardLoop=A;const j=n=>String(n).replace(/<\/script/gi,"<\\/script");function t(n){return`<script>(function(){
var ID=${JSON.stringify(n)};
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
var DB=${y};
function FakeResponse(body,status,url){this.status=status;this.ok=status>=200&&status<300;this.statusText=status===200?"OK":"Not Found";this.url=url;this.headers={get:function(h){return /content-type/i.test(h)?"application/json":null;}};this._b=body;this.bodyUsed=false;}
FakeResponse.prototype.text=function(){this.bodyUsed=true;return Promise.resolve(this._b);};
FakeResponse.prototype.json=function(){this.bodyUsed=true;var b=this._b;return new Promise(function(ok,no){try{ok(JSON.parse(b));}catch(e){no(e);}});};
FakeResponse.prototype.clone=function(){return new FakeResponse(this._b,this.status,this.url);};
window.fetch=function(url){return new Promise(function(r){window.__kdWait(40).then(function(){var u=String(url).replace(/^https?:\\/\\/[^/]+/,"").split("?")[0];var hit=DB[u];r(new FakeResponse(JSON.stringify(hit!==undefined?hit:{hata:"Bulunamadı"}),hit!==undefined?200:404,String(url)));});});};
window.__kdL=0;window.__kdSend=send;window.__kdFmt=fmt;
})();</script>`}function S(n){return`<script>(async function(){
await window.__kdWait(80);
for(var son=performance.now()+2500;performance.now()<son&&!document.documentElement.offsetWidth;)await window.__kdWait(25);
var send=window.__kdSend,fmt=window.__kdFmt;
function eq(a,b){if(Object.is(a,b))return true;if(typeof a!=="object"||typeof b!=="object"||!a||!b)return false;if(Array.isArray(a)!==Array.isArray(b))return false;var ka=Object.keys(a),kb=Object.keys(b);return ka.length===kb.length&&ka.every(function(k){return eq(a[k],b[k]);});}
var tests=${j(JSON.stringify(n||null))};
if(!tests){await window.__kdWait(400);send({type:"done"});return;}
var results=[];
for(var i=0;i<tests.length;i++){var t=tests[i];
  try{var v=(0,eval)(t.check);v=await v;results.push({label:t.label,pass:eq(v,t.expected),got:fmt(v),expected:fmt(t.expected)});}
  catch(err){results.push({label:t.label,pass:false,got:(err&&err.name)+": "+(err&&err.message),expected:fmt(t.expected),error:true});}
}
send({type:"done",results:results});
})();</script>`}a.runWeb=async function(n){let o=null;if(n.lang==="jsx"){try{o=await a.compileJsx(n.code)}catch(e){o={error:e.message}}if(o.error){if(n.host){const e=document.createElement("pre");e.className="preview-error",e.textContent=o.error+(o.line?`
(`+o.line+". satır)":""),n.host.replaceChildren(e)}return{logs:[{level:"error",text:o.error}],error:o.error,line:o.line}}}return new Promise(e=>{const r=Math.random().toString(36).slice(2);let s=`<!doctype html><html lang="tr"><head><meta charset="utf-8"><style>${h}</style>`,d="",f=0;n.lang==="css"?(s+=`<style>${n.code}</style>`,d=n.scaffold||""):n.lang==="html"?d=n.code:n.lang==="jsx"?d=n.scaffold||'<div id="root"></div>':d=n.scaffold||"",n.lang==="jsx"&&(s+=`<script src="${v}"></script><script src="${c}"></script>`);let b=s+t(r)+(n.lang==="jsx"?l:"")+`</head><body>
`+d+`
`;(n.lang==="js"||n.lang==="jsx")&&(b+=`<script>
`,f=b.split(`
`).length,b+=j(A(o?o.code:n.code))+`
</script>
`,n.lang==="jsx"&&(b+=m)),b+=S(n.tests)+"</body></html>";let w=n.host;w||(w=document.getElementById("kd-offscreen")||Object.assign(document.body.appendChild(document.createElement("div")),{id:"kd-offscreen"}),w.style.cssText="position:fixed;left:-10000px;top:0;width:800px;height:600px;");const _=document.createElement("iframe");_.setAttribute("sandbox","allow-scripts allow-forms"),_.title="Önizleme",_.className="preview-frame",w.replaceChildren(_);const x=[];let O=null,E=null,N=!1;const M=T=>{N||(N=!0,clearTimeout(R),removeEventListener("message",L),e(Object.assign({logs:x,error:O,line:E},T)))},L=T=>{const z=T.data;if(!(T.source!==_.contentWindow||!z||z.kdRun!==r)){if(z.type==="log"){x.push(z);return}if(z.type==="error"){x.push({level:"error",text:z.error}),O||(O=z.error,(n.lang==="js"||n.lang==="jsx")&&z.line>=f&&(E=z.line-f+1));return}z.type==="done"&&M({results:z.results})}},R=setTimeout(()=>M({timeout:!0,error:O||"Zaman aşımı: sayfa yanıt vermedi. Sonsuz döngü olabilir mi?"}),n.lang==="jsx"?9e3:5e3);addEventListener("message",L),_.srcdoc=b})}}(window.KD),function(a){const h=['#line 1 "quagen_on.h"',"#include <stdio.h>","#include <stdlib.h>","#include <string.h>","#include <stdbool.h>","#include <stdint.h>","#include <math.h>","#include <ctype.h>","#include <stdarg.h>","static long kd_ayrilan = 0;","static inline const char *kd_yaz(const char *b, ...) { static char m[400]; va_list a; va_start(a, b); vsnprintf(m, sizeof m, b, a); va_end(a); return m; }","#ifdef KD_TARAYICI","#define KD_BAS 16","#define KD_CANLI 0x51A6E7u","#define KD_OLU 0xDEADF0u",'static void kd_dur(const char *tur, void *p) { fprintf(stderr, "QUAGEN bellek denetimi: %s (%p)\\n", tur, p); abort(); }',"static void kd_kontrol(void *p) { unsigned char *b = (unsigned char *)p - KD_BAS; unsigned m = *(unsigned *)(b + 8);",'  if (m == KD_OLU) kd_dur("double-free: ayni bellek iki kez free edildi", p);','  if (m != KD_CANLI) kd_dur("bad-free: malloc ile alinmamis bir adres", p);','  size_t n = *(size_t *)b; for (int i = 0; i < 8; i++) if (b[KD_BAS + n + i] != 0xFD) kd_dur("heap-buffer-overflow: ayrilan blogun sonundan tasildi", p); }',"static void *kd_malloc(size_t n) { unsigned char *b = malloc(KD_BAS + n + 8); if (!b) return NULL;","  *(size_t *)b = n; *(unsigned *)(b + 8) = KD_CANLI; memset(b + KD_BAS, 0xBE, n); memset(b + KD_BAS + n, 0xFD, 8); kd_ayrilan++; return b + KD_BAS; }","static void *kd_calloc(size_t a, size_t c) { if (c && a > (size_t)-1 / c) return NULL; void *p = kd_malloc(a * c); if (p) memset(p, 0, a * c); return p; }","static void kd_free(void *p) { if (!p) return; kd_kontrol(p); unsigned char *b = (unsigned char *)p - KD_BAS;","  *(unsigned *)(b + 8) = KD_OLU; memset(p, 0xDD, *(size_t *)b); kd_ayrilan--; }","static void *kd_realloc(void *p, size_t n) { if (!p) return kd_malloc(n); kd_kontrol(p); size_t eski = *(size_t *)((unsigned char *)p - KD_BAS);","  void *q = kd_malloc(n); if (!q) return NULL; memcpy(q, p, eski < n ? eski : n); kd_free(p); return q; }","#else","static inline void *kd_malloc(size_t n) { void *p = malloc(n); if (p) kd_ayrilan++; return p; }","static inline void *kd_calloc(size_t a, size_t b) { void *p = calloc(a, b); if (p) kd_ayrilan++; return p; }","static inline void *kd_realloc(void *p, size_t n) { void *q = realloc(p, n); if (!p && q) kd_ayrilan++; return q; }","static inline void kd_free(void *p) { if (p) kd_ayrilan--; free(p); }","#endif","#define malloc kd_malloc","#define calloc kd_calloc","#define realloc kd_realloc","#define free kd_free",'#line 1 "main.c"'].join(`
`)+`
`,y={int:t=>`printf("\\n@@KD%d@@%d\\n", __i, (int)(${t}));`,long:t=>`printf("\\n@@KD%d@@%ld\\n", __i, (long)(${t}));`,size:t=>`printf("\\n@@KD%d@@%zu\\n", __i, (size_t)(${t}));`,double:t=>`printf("\\n@@KD%d@@%.9g\\n", __i, (double)(${t}));`,char:t=>`printf("\\n@@KD%d@@%c\\n", __i, (char)(${t}));`,bool:t=>`printf("\\n@@KD%d@@%d\\n", __i, (${t}) ? 1 : 0);`,str:t=>`{ const char *kd_s = (${t}); printf("\\n@@KD%d@@%s\\n", __i, kd_s ? kd_s : "(null)"); }`};y.yaz=t=>y.str(`kd_yaz(${t})`);function v(t){return`
#line 1 "quagen_test.c"
int main(void) {
  setvbuf(stdout, NULL, _IONBF, 0);
${t.map((n,o)=>n.expr?`  { int __i = ${o}; ${n.setup||""}
    ${y[n.type||"int"](n.expr)} }`:"").join(`
`)}
  return 0;
}
`}const c=(t,S)=>S==="str"?JSON.stringify(t):S==="char"?"'"+t+"'":String(t),k=t=>String(t).replace(/\r/g,"").split(`
`).map(S=>S.replace(/\s+$/,"")).join(`
`).replace(/\n+$/,""),g=[[/heap-buffer-overflow/,"Ayrılan bellek bloğunun dışına erişildi: dizi sınırını aştın ya da metnin sonundaki '\\0' için yer ayırmadın."],[/stack-buffer-overflow/,"Yığındaki bir dizinin sınırı aşıldı: indeks 0 ile n − 1 arasında olmalı."],[/global-buffer-overflow/,"Global bir dizinin sınırı aşıldı."],[/heap-use-after-free/,"free edilmiş belleği kullandın. free'den sonra o işaretçiyle işin bitmiş olmalı."],[/double-free/,"Aynı bellek iki kez free edildi."],[/attempting free on address which was not malloc|bad-free/,"malloc ile alınmamış bir adres free edildi."],[/stack-overflow/,"Yığın taştı: özyinelemenin temel durumu eksik ya da hiç ulaşılmıyor."],[/SEGV|segmentation|null pointer|address 0x0+\b/i,"Geçersiz bir adrese erişildi: NULL ya da başlatılmamış bir işaretçi kullanılıyor olabilir."],[/signed integer overflow/,"İşaretli tam sayı taştı: sonuç türün sınırını aştı. Daha geniş bir tür (long) gerekebilir."],[/division by zero/,"Sıfıra bölme yapıldı."],[/index .* out of bounds/,"Dizi indeksi sınırların dışında."],[/shift exponent/,"Geçersiz bit kaydırma miktarı."],[/load of null pointer|member access within null pointer/,"NULL işaretçi üzerinden okuma yapıldı."],[/memory access out of bounds/,"Belleğin geçersiz bir yerine erişildi: dizi sınırı dışı, NULL ya da başlatılmamış bir işaretçi olabilir."],[/call stack|Maximum call stack|stack exhausted/i,"Yığın taştı: özyinelemenin temel durumu eksik ya da hiç ulaşılmıyor."],[/integer divide by zero|divide by zero/,"Sıfıra bölme yapıldı."],[/integer overflow/,"Tam sayı taşması (ya da INT_MIN / -1) oluştu."],[/\[wasm\] unreachable/,"Program tanımsız bir duruma ulaştı ve durduruldu: işaretli tam sayı taşması, dizi sınırı dışına erişim ya da abort() olabilir. Hata satırını bulmak için değişkenlerin değerlerini printf ile yazdır."]];function l(t){if(!t)return null;if(t.timedOut)return{text:"Program 4 saniyede bitmedi. Döngünün bitiş koşulunu ya da özyinelemenin temel durumunu kontrol et.",line:null};const S=t.stderr||"";if(!S&&t.exitCode===0)return null;const n=S.match(/main\.c:(\d+)/),o=n?Number(n[1]):null,e=g.find(([s])=>s.test(S)),r=(S.match(/SUMMARY: [^\n]+/)||S.match(/runtime error: [^\n]+/)||[""])[0];return e?{text:e[1]+(o?` (main.c, ${o}. satır)`:""),line:o,raw:r}:t.signal?{text:`Program ${t.signal} sinyaliyle sonlandı.`,line:o,raw:r}:t.exitCode!==0&&S?{text:"Program hata ile bitti.",line:o,raw:r||S.split(`
`)[0]}:null}a.explainCrash=l;function m(t){const S=String(t||"").split(`
`),n=S.find(r=>/main\.c:\d+:\d+: error/.test(r))||S.find(r=>/error/.test(r))||S[0]||"",o=n.match(/main\.c:(\d+):\d+: (?:fatal )?error: (.*)/),e=S.filter(r=>/main\.c:\d+:\d+: warning/.test(r));return{line:o?Number(o[1]):null,msg:o?o[2]:n,warnings:e}}a.cCompileInfo=m;let i=null;const u=()=>i||(i=fetch("/api/c/token",{cache:"no-store"}).then(t=>{if(!t.ok)throw new Error;return t.json()}).then(t=>t.token).catch(t=>{throw i=null,t})),p=(t,S)=>a.cTarayici?a.cTarayici.calistirHepsi(t,S):Promise.resolve({netError:"C derleyicisi yüklenemedi."});async function A(t,S){if(a.statik)return p(t,S);let n;try{n=await u()}catch{return p(t,S)}try{let o=await fetch("/api/c/run",{method:"POST",headers:{"Content-Type":"application/json","X-Kodera-Token":n},body:JSON.stringify({code:t,runs:S})});o.status===403&&(i=null,n=await u(),o=await fetch("/api/c/run",{method:"POST",headers:{"Content-Type":"application/json","X-Kodera-Token":n},body:JSON.stringify({code:t,runs:S})}));const e=await o.json();return o.ok?e:{netError:e.error||"C çalıştırıcı hata verdi ("+o.status+")."}}catch{return{netError:"C çalıştırıcıya ulaşılamadı. Sunucuyu node server.js ile başlattığından emin ol."}}}a.runC=async function(t,S={}){const n=S.mode||"fn",o=S.tests||null,e=[],r=/\bmain\s*\(/.test(t);let s,d;if(n==="stdout"||!o&&r)s=h+t,d=o?o.filter(x=>!x.codeMatch&&!x.codeNot).map(x=>({stdin:x.stdin||""})):[{stdin:S.stdin||""}];else{const x=o?o.filter(O=>O.expr):[];s=h+t+(o?v(x):`
int main(void) { return 0; }
`),d=[{stdin:""}]}const f=await A(s,d);if(f.netError)return{logs:e,error:f.netError};const b=m(f.compile&&f.compile.output);if(b.warnings.forEach(x=>e.push({level:"warn",text:x.replace(/^.*?main\.c:/,"main.c:")})),!f.compile.ok)return{logs:e,error:"Derleme hatası: "+b.msg,line:b.line,compileOutput:f.compile.output,compileError:!0};const w=x=>l(x);if(!o){const x=f.runs[0];x.stdout&&x.stdout.replace(/\n$/,"").split(`
`).forEach(E=>e.push({level:"log",text:E}));const O=w(x);return O?{logs:e,error:O.text+(O.raw?`
`+O.raw:""),line:O.line}:(!x.stdout&&!r&&e.push({level:"log",text:"Derleme başarılı"+(b.warnings.length?", uyarıları oku.":", uyarı yok.")+" Bu görevde main yok; kodunu testler çağırır."}),{logs:e})}const _=[];if(n==="stdout"){let x=0;for(const O of o){if(O.codeMatch||O.codeNot){_.push(j(O,t));continue}const E=f.runs[x++],N=w(E),M=k(E.stdout),L=k(O.stdout),R=!N&&(O.contains?M.includes(k(O.contains)):M===L);_.push({label:O.label,pass:R,got:N?N.text:JSON.stringify(M),expected:JSON.stringify(O.contains?"…"+k(O.contains)+"…":L),crash:N,line:N&&N.line})}}else{const x=f.runs[0],O={};String(x.stdout).replace(/@@KD(\d+)@@([^\n]*)/g,(L,R,T)=>(O[R]=T,L));const E=String(x.stdout).replace(/\n?@@KD\d+@@[^\n]*\n?/g,`
`).trim();E&&E.split(`
`).forEach(L=>e.push({level:"log",text:L}));const N=w(x);let M=0;for(const L of o){if(L.codeMatch||L.codeNot){_.push(j(L,t));continue}const R=String(M++);if(!(R in O)){_.push({label:L.label,pass:!1,got:N?N.text:"Bu teste gelinemedi.",expected:c(L.expected,L.type),crash:N,line:N&&N.line,error:!0});continue}const T=O[R];let z;L.type==="double"?z=Math.abs(parseFloat(T)-L.expected)<=1e-6*Math.max(1,Math.abs(L.expected)):L.type==="bool"?z=T===(L.expected?"1":"0"):z=T===String(L.expected);const C=L.type==="bool"?String(T==="1"):L.type==="str"?JSON.stringify(T):L.type==="char"?"'"+T+"'":T;_.push({label:L.label,pass:z,got:C,expected:c(L.expected,L.type)})}N&&e.push({level:"error",text:N.text+(N.raw?`
`+N.raw:"")})}return{logs:e,results:_,line:(_.find(x=>x.line)||{}).line}};function j(t,S){const n=S.replace(/\/\/.*$/gm,"").replace(/\/\*[\s\S]*?\*\//g,""),o=t.codeMatch?new RegExp(t.codeMatch).test(n):!new RegExp(t.codeNot).test(n);return{label:t.label,pass:o,got:o?"uygun":t.codeMatch?"bulunamadı":"kullanılmış",expected:t.codeHint||(t.codeMatch?"kodda olmalı":"kullanılmamalı")}}}(window.KD),function(a){let h=null;a.tutor={async available(){if(h!==null)return h;if(a.hesapYok)return h=!1;try{const y=await fetch("/api/health",{cache:"no-store"});h=y.ok?!!(await y.json()).ai:!1}catch{h=!1}return h},dersBaglami(y){const v=(window.KD_CURRICULUM||[]).filter(i=>(i.language||"js")===(y?y.language||"js":a.lang));if(!v.length)return null;const c=window.KD_APP,k=y||c&&c.mastery&&v.find(i=>c.mastery(i)<.66)||v[c&&c.mastery?v.length-1:0],g=[];let l=0;for(const i of v.filter(u=>u.no<k.no).sort((u,p)=>p.no-u.no)){const u=(i.concepts||[]).join(", ");if(l+u.length+3>1e3)break;g.unshift(u),l+=u.length+3}const m=((window.KAM_DERSLER||{})[k.id]||[]).filter(i=>i[0]==="kod").pop();return{baslik:`Ders ${k.no}: ${k.title}`,hedef:k.goal,kavramlar:(k.concepts||[]).join(", "),ogretilenler:g.join(" | "),ornek:y?String(m?m[1]:k.example&&k.example.code||"").slice(0,900):""}},diagnose(y,v){const c=[],k=y.error||"";if(y.timeout?c.push("Kodun bitmedi. Döngünün koşulu bir gün yanlış oluyor mu? Sayaç değişkenini artırıyor musun?"):/SyntaxError/.test(k)?c.push("Söz dizimi hatası"+(y.line?" ("+y.line+". satır civarı)":"")+": parantez, süslü parantez ve tırnakların eşleştiğini kontrol et. Mesaj: "+k):k&&c.push("Kod çalışırken hata oluştu: "+k),v&&v.lang==="c"&&y.compileError){const p=String(y.error),A=/undeclared identifier|use of undeclared/.test(p)?"Tanımlanmamış bir isim kullanıyorsun: yazımı ve değişkenin hangi blokta tanımlandığını kontrol et.":/implicit declaration of function/.test(p)?"Derleyici bu fonksiyonu tanımıyor: ilgili #include eksik olabilir ya da fonksiyonu kullanmadan önce tanımlamadın.":/expected ';'/.test(p)?"Bir ifadenin sonunda noktalı virgül eksik.":/redefinition of 'main'|redefinition/.test(p)?"Aynı isim iki kez tanımlanmış. Bu görevde main yazmana gerek yok; testler kendi main'ini ekler.":/incompatible (pointer|integer)/.test(p)?"Tür uyuşmazlığı: işaretçi ile değeri karıştırıyor olabilirsin (& ve * kullanımını kontrol et).":/expression is not assignable/.test(p)?"Atanamayan bir şeye değer atıyorsun. Karşılaştırma için == kullanılır.":/expected expression|expected '\)'|expected '}'/.test(p)?"Söz dizimi hatası: parantez ve süslü parantezlerin eşleştiğini kontrol et.":null;A&&c.splice(0,c.length,A+" Derleyici: "+p)}const g=(y.results||[]).find(p=>p.crash);if(g)return c.push(g.crash.text+(g.crash.raw?" Sanitizer raporu: "+g.crash.raw.replace(/^SUMMARY: /,""):"")),c;const l=y.results||[];if(!l.length)return c;const m=l.filter(p=>!p.pass);if(!m.length)return c;const i=m[0];/no such (table|column)/.test(i.got)?c.push("Veritabanında böyle bir tablo ya da sütun yok: "+i.got.replace(/^SQL hatası: /,"")+". Şemaya bak ve yazımı kontrol et."):/syntax error/.test(i.got)?c.push("SQL söz dizimi hatası: "+i.got.replace(/^SQL hatası: /,"")+". Anahtar kelimelerin sırası SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT olmalı."):i.slow?c.push("Sonucun doğru ama yavaş: "+i.ms+" ms. İç içe döngü, döngü içinde includes/indexOf ya da gereksiz sıralama var mı? Set, Map veya iki işaretçiyle tek geçişe indirmeyi dene."):/bulunamadı/.test(i.got)?c.push("Fonksiyon adı tam olarak `"+v.fn+"` olmalı. Büyük/küçük harf ve Türkçe karakterlere dikkat."):/is not defined/.test(i.got)?c.push("Tanımlanmamış bir isim kullanıyorsun: "+i.got.replace(/^ReferenceError: /,"")+". Yazım hatası olabilir mi?"):/is not a function/.test(i.got)?c.push("Fonksiyon olmayan bir şeyi çağırıyorsun: "+i.got+". Metot adını doğru yazdın mı?"):/Cannot read prop/.test(i.got)?c.push("undefined/null bir değerin özelliğine erişiliyor. Bu değişken o anda ne içeriyor? console.log ile bak."):v&&v.lang==="py"&&i.got==="None"&&i.expected!=="None"?c.push("Fonksiyonun None döndürüyor. `return` yazmayı unuttun mu? print() ekrana yazar, return değeri geri verir; ikisi aynı şey değildir."):v&&v.lang==="py"&&i.error?c.push(i.got):i.got==="undefined"&&i.expected!=="undefined"?c.push("Fonksiyonun hiçbir şey döndürmüyor (undefined). `return` yazmayı unuttun mu? console.log ile return aynı şey değildir."):i.got==="NaN"?c.push("Sonuç NaN: bir sayıya undefined ya da metin karışıyor olabilir. Döngü sınırlarını ve boş girdiyi kontrol et."):i.got==="Promise {…}"&&c.push("Sonuç bir Promise. Değerine ulaşmak için await kullanmalısın.");let u=null;if(v&&v.lang==="sql")try{const p=JSON.parse(i.expected),A=JSON.parse(i.got);if(Array.isArray(p)&&Array.isArray(A)){const j=p[0]?p[0].length:0,t=A[0]?A[0].length:0;A.length!==p.length?u="Satır sayısı tutmuyor: "+p.length+" satır bekleniyor, sorgun "+A.length+" satır döndürdü. "+(A.length>p.length?"Süzme koşulun (WHERE/HAVING) eksik ya da fazla geniş olabilir.":"Koşulun fazla dar ya da JOIN türü yanlış olabilir."):t!==j?u="Sütun sayısı tutmuyor: "+j+" sütun bekleniyor, sorgun "+t+" sütun döndürdü. SELECT listesini kontrol et.":JSON.stringify(p.slice().sort())===JSON.stringify(A.slice().sort())?u="Satırlar doğru ama sıraları farklı. ORDER BY'ı kontrol et.":u="Satır ve sütun sayısı doğru ama değerler farklı. Sonuç tablosunu Konsol sekmesinde beklenenle karşılaştır."}}catch{}return u&&(c.not=u),c.push(l.length-m.length+"/"+l.length+" test geçti. "+(u?"İlk başarısız test ("+i.label+"): "+u:"İlk başarısız test: "+i.label+" → beklenen "+i.expected+", senin sonucun "+i.got+".")),c},async ask(y){const v=await fetch("/api/tutor",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(y)});if(!v.ok)throw new Error("Mentor şu an yanıt veremiyor ("+v.status+")");return(await v.json()).reply}}}(window.KD),function(a){const h=g=>String(g).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");a.esc=h;const y=/(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|var|function|return|if|else|for|while|of|in|new|async|await|try|catch|finally|throw|typeof|instanceof)\b|\b(true|false|null|undefined|NaN)\b|\b(\d+(?:\.\d+)?)\b/g;a.hl=g=>h(g).replace(y,(l,m,i,u,p,A)=>m?'<i class="t-c">'+m+"</i>":i?'<i class="t-s">'+i+"</i>":u?'<i class="t-k">'+u+"</i>":p?'<i class="t-l">'+p+"</i>":'<i class="t-n">'+A+"</i>");const v=/(&lt;!--.*?--&gt;)|(&lt;\/?[a-zA-Z][\w-]*)|("[^"]*")|(\s[a-zA-Z_:@-]+)(?==)|(\/?&gt;)/g;a.hlHtml=g=>h(g).replace(v,(l,m,i,u,p,A)=>m?'<i class="t-c">'+m+"</i>":i?'<i class="t-k">'+i+"</i>":u?'<i class="t-s">'+u+"</i>":p?'<i class="t-l">'+p+"</i>":'<i class="t-k">'+A+"</i>"),a.hlCss=g=>h(g).replace(/(\/\*.*?\*\/)|([\w-]+)(?=\s*:)|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|fr|rem|em|%|s)?\b)/g,(l,m,i,u)=>m?'<i class="t-c">'+m+"</i>":i?'<i class="t-l">'+i+"</i>":'<i class="t-n">'+u+"</i>"),a.hlDoc=(g,l)=>{if(l==="css")return g.split(`
`).map(a.hlCss);if(l==="sql")return g.split(`
`).map(a.hlSql);if(l==="c")return g.split(`
`).map(a.hlC);if(l==="jsx")return g.split(`
`).map(i=>a.hl(i).replace(/(&lt;\/?)([A-Za-z][\w.]*)/g,'$1<i class="t-tag">$2</i>').replace(/\/?&gt;/g,'<i class="t-tag">$&</i>'));if(l!=="html")return g.split(`
`).map(a.hl);let m="html";return g.split(`
`).map(i=>m==="html"&&/<script\b/i.test(i)&&!/<\/script>/i.test(i)?(m="js",a.hlHtml(i)):m==="html"&&/<style\b/i.test(i)&&!/<\/style>/i.test(i)?(m="css",a.hlHtml(i)):m!=="html"&&/<\/(script|style)>/i.test(i)?(m="html",a.hlHtml(i)):m==="js"?a.hl(i):m==="css"?a.hlCss(i):a.hlHtml(i))};const c=/(--.*$)|('(?:[^']|'')*')|\b(SELECT|FROM|WHERE|AND|OR|NOT|NULL|IS|IN|AS|ON|JOIN|LEFT|INNER|OUTER|GROUP|BY|ORDER|HAVING|LIMIT|OFFSET|ASC|DESC|DISTINCT|COUNT|SUM|AVG|MIN|MAX|ROUND|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|INDEX|PRIMARY|KEY|REFERENCES|UNIQUE|CHECK|DEFAULT|BEGIN|COMMIT|ROLLBACK|TRANSACTION|BETWEEN|LIKE|CASE|WHEN|THEN|ELSE|END|EXPLAIN|QUERY|PLAN|INTEGER|TEXT|REAL|DROP|ALTER|ADD|COLUMN|IF|EXISTS)\b|\b(\d+(?:\.\d+)?)\b/gi;a.hlSql=g=>h(g).replace(c,(l,m,i,u,p)=>m?'<i class="t-c">'+m+"</i>":i?'<i class="t-s">'+i+"</i>":u?'<i class="t-k">'+u+"</i>":'<i class="t-n">'+p+"</i>");const k=/(\/\/.*$|\/\*.*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(^\s*#\s*\w+.*$)|\b(int|long|short|char|double|float|void|unsigned|signed|const|static|struct|typedef|enum|union|return|if|else|for|while|do|switch|case|default|break|continue|sizeof|size_t|bool|true|false|NULL)\b|\b(\d+(?:\.\d+)?[uUlLfF]*)\b/g;a.hlC=g=>h(g).replace(k,(l,m,i,u,p,A)=>m?'<i class="t-c">'+m+"</i>":i?'<i class="t-s">'+i+"</i>":u?'<i class="t-l">'+u+"</i>":p?'<i class="t-k">'+p+"</i>":'<i class="t-n">'+A+"</i>"),a.degerYaz=(g,l)=>{if(g===void 0)return"";if(l!=="py")return JSON.stringify(g);const m=i=>i===null?"None":i===!0?"True":i===!1?"False":Array.isArray(i)?"["+i.map(m).join(", ")+"]":typeof i=="object"?"{"+Object.entries(i).map(([u,p])=>JSON.stringify(u)+": "+m(p)).join(", ")+"}":JSON.stringify(i);return m(g)},a.md=g=>h(g).replace(/`` (.+?) ``/g,(l,m)=>"<code>"+m.replace(/`/g,"&#96;")+"</code>").replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/`([^`]+)`/g,"<code>$1</code>")}(window.KD);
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
(function(){const L=(t,l=document)=>l.querySelector(t),o=(t,l=document)=>[...l.querySelectorAll(t)],i=t=>String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),$=matchMedia("(prefers-reduced-motion: reduce)").matches,d=L("#pf"),f=(location.pathname.match(/^\/p\/([a-z0-9_-]{3,24})/)||[])[1]||new URLSearchParams(location.search).get("u"),S=t=>String(t||"K").trim().split(/\s+/).map(l=>l[0]).slice(0,2).join("").toLocaleUpperCase("tr");function D(t,l){const c=2*Math.PI*44;return`<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" class="ring-bg"/><circle cx="50" cy="50" r="44" class="ring-fg" stroke-dasharray="${c}" stroke-dashoffset="${c}" data-hedef="${c*(1-t)}" style="--d:${l*120}ms"/></svg>`}const A=t=>i(t).split("").map((l,n)=>l===" "?" ":`<span class="ch" style="--i:${n}">${l}</span>`).join("");function E(){document.title="Portföy — QUAGEN",d.innerHTML=`<section class="empty reveal in"><h1>Portföyün burada yayınlanır</h1><p>Geçtiğin görevlerden seçtiklerin, belgelerin ve beceri haritan tek sayfada toplanır. Hesabınla giriş yap, Profil sayfasından portföyünü aç; sana paylaşabileceğin bir adres verilir.</p><a class="btn" href="${KD.statik?"nextgen.html#profil":"/nextgen.html#profil"}">Profilime git</a></section>`}function k(t){document.title="Portföy bulunamadı — QUAGEN",d.innerHTML=`<section class="empty reveal in"><p class="big-404">404</p><h1>${i(t)}</h1><p>Kullanıcı adını kontrol et. Portföy sahibi onu gizlemiş de olabilir.</p><a class="btn" href="${KD.statik?"index.html":"/index.html"}">QUAGEN'e git</a></section>`}async function w(){if(!f)return E();let t;try{const a=await fetch("/api/portfoy/"+encodeURIComponent(f));if(!a.ok)return k("Bu portföy bulunamadı ya da gizli.");t=(await a.json()).portfoy}catch{return k("Portföy yüklenemedi.")}const l=t.ad||"@"+t.kullaniciAdi;document.title=`${l} — QUAGEN portföyü`;const n=t.ozet&&t.ozet.diller||[],c=n.reduce((a,e)=>a+(e.gecilen||0),0),M=n.reduce((a,e)=>a+(e.xp||0),0),P=Math.max(0,...n.map(a=>a.enUzunSeri||0)),u=n.flatMap(a=>(a.parkurlar||[]).filter(e=>e.toplam&&e.gecilen===e.toplam).map(e=>({dil:a.ad,ad:e.ad,alt:"tüm görevler testlerle doğrulandı"}))).concat((t.ozet&&t.ozet.yollar||[]).filter(a=>a.toplam&&a.gecilen===a.toplam).map(a=>({dil:"Lab",ad:a.ad,alt:Number(a.toplam)+" uygulamalı lab"}))),m=t.baglantilar||{},r=t.ozet&&t.ozet.hakkinda||{},g=a=>i(String(a||"").slice(0,120)),h=[r.okul,r.bolum,r.sinif].filter(Boolean).map(g).join(" · "),v=String(r.ilgi||"").split(",").map(a=>a.trim()).filter(Boolean).slice(0,8),H=[["GitHub",m.github],["LinkedIn",m.linkedin],["Web",m.web]].filter(a=>a[1]);d.innerHTML=`
      <section class="hero">
        <div class="hero-av" aria-hidden="true"><span>${i(S(t.ad||t.kullaniciAdi))}</span></div>
        <div class="hero-txt">
          <p class="handle">@${i(t.kullaniciAdi)}${t.konum?` · ${i(t.konum)}`:""}</p>
          <h1 class="name" aria-label="${i(l)}">${A(l)}</h1>
          ${t.baslik?`<p class="headline">${i(t.baslik)}</p>`:""}
          ${t.bio?`<p class="bio">${i(t.bio)}</p>`:""}
          ${h||r.durum||v.length?`<dl class="kimlik">${h?`<div><dt>Okul</dt><dd>${h}</dd></div>`:""}${r.durum?`<div><dt>Durum</dt><dd>${g(r.durum)}</dd></div>`:""}${v.length?`<div><dt>İlgi alanları</dt><dd class="ilgi">${v.map(a=>`<span>${g(a)}</span>`).join("")}</dd></div>`:""}</dl>`:""}
          <div class="links">${H.map(([a,e])=>`<a href="${i(e)}" target="_blank" rel="noopener nofollow">${a}</a>`).join("")}<span class="since">QUAGEN'de ${new Date(t.uyelik).toLocaleDateString("tr-TR",{month:"long",year:"numeric"})}'den beri</span></div>
        </div>
      </section>

      <section class="stats reveal">
        <div><b data-count="${c}">0</b><span>testli görev geçti</span></div>
        <div><b data-count="${n.length}">0</b><span>dil</span></div>
        <div><b data-count="${u.length}">0</b><span>sertifika</span></div>
        <div><b data-count="${M}">0</b><span>XP</span></div>
        <div><b data-count="${P}">0</b><span>gün en uzun seri</span></div>
      </section>

      ${n.length?`<section class="sec reveal"><h2>Diller ve parkurlar</h2>
        <div class="langs">${n.map((a,e)=>`
          <article class="lang">
            <div class="lang-ring">${D(a.toplam?a.gecilen/a.toplam:0,e)}<div class="lr-in"><b>${a.toplam?Math.round(a.gecilen/a.toplam*100):0}%</b><span>${i(a.ad)}</span></div></div>
            <ul class="tracks">${(a.parkurlar||[]).map(s=>`<li class="${s.toplam&&s.gecilen===s.toplam?"done":""}"><span>${i(s.ad)}</span><span class="tm"><i style="--w:${s.toplam?s.gecilen/s.toplam*100:0}%"></i></span><small>${s.gecilen}/${s.toplam}</small></li>`).join("")}</ul>
          </article>`).join("")}</div></section>`:""}

      ${u.length?`<section class="sec reveal"><h2>Sertifikalar</h2><div class="certs">${u.map(a=>`<div class="cert"><span class="seal" aria-hidden="true"></span><b>${i(a.ad)}</b><small>${i(a.dil)} · ${i(a.alt)}</small></div>`).join("")}</div></section>`:""}

      ${n.some(a=>(a.beceriler||[]).some(e=>e.v!=null))?`<section class="sec reveal"><h2>Beceri haritası</h2><p class="muted">Her kare bir konu. Renk, Bayesçi bilgi takibiyle tahmin edilen hâkimiyet düzeyi.</p>
        ${n.map(a=>`<div class="skills"><span class="sk-t">${i(a.ad)}</span><div class="sk-cells">${(a.beceriler||[]).map((e,s)=>`<span class="sk lv-${e.v==null?0:e.v<40?1:e.v<70?2:e.v<95?3:4}" style="--i:${s}" title="${i(e.ad)}${e.v==null?"":" · %"+e.v}">${e.no}</span>`).join("")}</div></div>`).join("")}
        <div class="sk-legend"><span><i class="lv-1"></i>Başlangıç</span><span><i class="lv-2"></i>Gelişiyor</span><span><i class="lv-3"></i>Yakın</span><span><i class="lv-4"></i>Hâkim</span></div></section>`:""}

      ${(t.projeler||[]).length?`<section class="sec reveal"><h2>Öne çıkan çözümler</h2><div class="projects">${t.projeler.map((a,e)=>`
        <article class="proj" style="--i:${e}">
          <div class="proj-top"><span class="tag">${i(a.dil==="c"?"C":a.dil==="py"?"Python":a.kodDili==="jsx"?"React":a.kodDili==="sql"?"SQL":a.kodDili==="html"?"HTML":a.kodDili==="css"?"CSS":"JavaScript")}</span><span class="ok">Testleri geçti</span></div>
          <h3>${i(a.baslik)}</h3>
          <p class="muted small">${i(a.faz)}</p>
          ${a.not?`<p class="note">${i(a.not)}</p>`:""}
          <button class="code-toggle" aria-expanded="false">Kodu göster</button>
          <div class="code-wrap"><pre class="code">${KD.hlDoc(a.kod,a.kodDili==="jsx"?"jsx":a.kodDili).map((s,p)=>`<span class="ln" style="--n:${p}"><i class="n">${p+1}</i>${s||" "}</span>`).join("")}</pre></div>
        </article>`).join("")}</div></section>`:""}`,o(".code-toggle").forEach(a=>a.addEventListener("click",()=>{const e=a.nextElementSibling,s=a.getAttribute("aria-expanded")==="true";a.setAttribute("aria-expanded",!s),a.textContent=s?"Kodu göster":"Kodu gizle",e.style.maxHeight=s?"0px":e.scrollHeight+"px",e.classList.toggle("open",!s)}));const b=a=>{const e=Number(a.dataset.count)||0;if($||!e){a.textContent=e.toLocaleString("tr-TR");return}const s=performance.now(),p=900,j=U=>{const z=Math.min(1,(U-s)/p);a.textContent=Math.round(e*(1-Math.pow(1-z,3))).toLocaleString("tr-TR"),z<1&&requestAnimationFrame(j)};requestAnimationFrame(j)},y=new IntersectionObserver(a=>a.forEach(e=>{e.isIntersecting&&(e.target.classList.add("in"),o("[data-count]",e.target).forEach(b),o(".ring-fg",e.target).forEach(s=>s.style.strokeDashoffset=s.dataset.hedef),y.unobserve(e.target))}),{threshold:.15});o(".reveal").forEach(a=>$?(a.classList.add("in"),o("[data-count]",a).forEach(b),o(".ring-fg",a).forEach(e=>e.style.strokeDashoffset=e.dataset.hedef)):y.observe(a)),requestAnimationFrame(()=>d.classList.add("ready"))}w()})();
;
/* assets/js/pwa.js */
(function(){"use strict";window.QUAGEN_STATIK&&"serviceWorker"in navigator&&window.isSecureContext&&addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").catch(()=>{})});let e=null;const n=()=>{if(!(e||!document.body)){if(!document.getElementById("kd-pwa-stil")){const t=document.createElement("style");t.id="kd-pwa-stil",t.textContent=".kd-cevrimdisi{position:fixed;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:10px;max-width:calc(100vw - 32px);padding:10px 16px;border-radius:980px;background:#0b1530;color:#f5f1e6;font:500 13px/1.35 -apple-system,BlinkMacSystemFont,'Inter',sans-serif;box-shadow:0 0 0 1px rgba(212,178,106,.35),0 18px 40px -18px rgba(0,0,0,.6)}.kd-cevrimdisi i{flex:none;width:8px;height:8px;border-radius:50%;background:#d4b26a}@media (prefers-reduced-motion:no-preference){.kd-cevrimdisi{animation:kd-cd-gir .25s ease-out}}@keyframes kd-cd-gir{from{opacity:0;transform:translate(-50%,8px)}}",document.head.appendChild(t)}e=document.createElement("div"),e.className="kd-cevrimdisi",e.setAttribute("role","status"),e.innerHTML='<i aria-hidden="true"></i><span>Çevrimdışısın. İlerlemen bu cihazda saklanıyor; bağlanınca eşitlenir.</span>',document.body.appendChild(e)}},a=()=>{e&&(e.remove(),e=null)};addEventListener("offline",n),addEventListener("online",a);const i=()=>{navigator.onLine===!1&&n()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i):i()})();
;