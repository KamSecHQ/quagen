(function(x){const h="https://cdn.jsdelivr.net/npm/@yowasp/clang@22.0.0-git20542-10/gen/bundle.js",v=["-std=c11","-O0","-Wall","-Wextra","-Wno-unused-parameter","-fno-color-diagnostics","-fsanitize=undefined","-fsanitize-trap=undefined","-DKD_TARAYICI=1","-Wl,-z,stack-size=1048576","-lm"],_=`
import { runClang } from ${JSON.stringify(h)};
onmessage = async (e) => {
  const { id, kod, bayraklar } = e.data;
  const dec = new TextDecoder();
  let cikti = "";
  const yaz = (b) => { if (b) cikti += dec.decode(b, { stream: true }); };
  const ilerleme = (x) => postMessage({ id, tip: "ilerleme", done: x.doneLength, total: x.totalLength });
  try {
    const out = await runClang(["clang", ...bayraklar, "main.c", "-o", "program"], { "main.c": kod }, { stdout: yaz, stderr: yaz, fetchProgress: ilerleme });
    const wasm = out.program.slice();
    postMessage({ id, tip: "bitti", ok: true, cikti, wasm }, [wasm.buffer]);
  } catch (err) {
    if (err && typeof err.code === "number") postMessage({ id, tip: "bitti", ok: false, cikti });
    else postMessage({ id, tip: "bitti", hata: String((err && err.message) || err) });
  }
};`,U=`
onmessage = async (e) => {
  const { wasm, stdin, maxCikti } = e.data;
  const enc = new TextEncoder(), dec = new TextDecoder();
  const girdi = enc.encode(stdin || "");
  let gp = 0, out = "", err = "", kesildi = false, mem = null;
  const v = () => new DataView(mem.buffer), u8 = () => new Uint8Array(mem.buffer);
  class Cikis { constructor(c) { this.c = c; } }
  const W = {
    args_sizes_get(c, s) { v().setUint32(c, 1, true); v().setUint32(s, 8, true); return 0; },
    args_get(a, b) { v().setUint32(a, b, true); u8().set(enc.encode("program\\0"), b); return 0; },
    environ_sizes_get(c, s) { v().setUint32(c, 0, true); v().setUint32(s, 0, true); return 0; },
    environ_get() { return 0; },
    fd_write(fd, iovs, n, yazilan) {
      let t = 0; const d = v();
      for (let i = 0; i < n; i++) {
        const p = d.getUint32(iovs + i * 8, true), l = d.getUint32(iovs + i * 8 + 4, true);
        const s = dec.decode(u8().slice(p, p + l));
        if (fd === 1) out += s; else if (fd === 2) err += s; else return 8;
        t += l;
      }
      if (out.length + err.length > maxCikti) { kesildi = true; throw new Cikis(0); }
      d.setUint32(yazilan, t, true); return 0;
    },
    fd_read(fd, iovs, n, okunan) {
      if (fd !== 0) return 8;
      let t = 0; const d = v();
      for (let i = 0; i < n; i++) {
        const p = d.getUint32(iovs + i * 8, true), l = d.getUint32(iovs + i * 8 + 4, true);
        const k = Math.min(l, girdi.length - gp);
        u8().set(girdi.subarray(gp, gp + k), p); gp += k; t += k;
        if (k < l) break;
      }
      d.setUint32(okunan, t, true); return 0;
    },
    fd_fdstat_get(fd, st) {
      if (fd > 2) return 8;
      const d = v(); d.setUint8(st, 2); d.setUint16(st + 2, 0, true);
      d.setBigUint64(st + 8, 0xffffffffffffffffn, true); d.setBigUint64(st + 16, 0xffffffffffffffffn, true); return 0;
    },
    fd_fdstat_set_flags() { return 0; }, fd_close() { return 0; }, fd_seek() { return 70; }, fd_sync() { return 0; },
    fd_prestat_get() { return 8; }, fd_prestat_dir_name() { return 8; }, fd_filestat_get() { return 8; },
    path_open() { return 44; }, sched_yield() { return 0; }, poll_oneoff() { return 52; },
    proc_exit(c) { throw new Cikis(c); },
    clock_time_get(id, _p, t) { v().setBigUint64(t, BigInt(Math.round((id === 0 ? Date.now() : performance.now()) * 1e6)), true); return 0; },
    clock_res_get(_id, r) { v().setBigUint64(r, 1000n, true); return 0; },
    random_get(b, l) { const a = new Uint8Array(l); crypto.getRandomValues(a); u8().set(a, b); return 0; }
  };
  let kod = 0;
  try {
    const mod = await WebAssembly.compile(wasm);
    const imports = {};
    for (const imp of WebAssembly.Module.imports(mod)) {
      if (imp.kind !== "function") continue;
      imports[imp.module] = imports[imp.module] || {};
      imports[imp.module][imp.name] = (imp.module === "wasi_snapshot_preview1" && W[imp.name]) || (() => 52);
    }
    const inst = await WebAssembly.instantiate(mod, imports);
    mem = inst.exports.memory;
    try { inst.exports._start(); } catch (x) { if (x instanceof Cikis) kod = x.c; else throw x; }
    postMessage({ stdout: out, stderr: err, exitCode: kod, truncated: kesildi });
  } catch (x) {
    postMessage({ stdout: out, stderr: err + (err && !err.endsWith("\\n") ? "\\n" : "") + "[wasm] " + ((x && x.message) || x), exitCode: 134, trap: String((x && x.message) || x) });
  }
};`;let s=null,f=null,m=null,C=0;const d=new Map,u=new Set,l={yuklendi:!1,done:0,total:0},p=()=>u.forEach(e=>{try{e(l)}catch{}});function g(){return s||(f=f||URL.createObjectURL(new Blob([_],{type:"text/javascript"})),s=new Worker(f,{type:"module"}),s.onmessage=e=>{const r=e.data,t=d.get(r.id);if(r.tip==="ilerleme"){l.done=r.done,l.total=r.total,p();return}l.yuklendi||(l.yuklendi=!0,p()),t&&(d.delete(r.id),t(r))},s.onerror=e=>{e.preventDefault&&e.preventDefault();for(const[r,t]of d)d.delete(r),t({hata:"C derleyicisi yüklenemedi ("+(e.message||"ağ hatası")+"). İnternet bağlantını kontrol edip tekrar dene."});s.terminate(),s=null},s)}function y(e){return new Promise(r=>{const t=++C,a=setTimeout(()=>{d.has(t)&&(d.delete(t),r({hata:"C derleyicisi zamanında yanıt vermedi. Bağlantı yavaşsa birkaç saniye sonra tekrar dene."}))},l.yuklendi?3e4:24e4);d.set(t,i=>{clearTimeout(a),r(i)}),g().postMessage({id:t,kod:e,bayraklar:v})})}function k(e,r,t=4e3){return new Promise(a=>{m=m||URL.createObjectURL(new Blob([U],{type:"text/javascript"}));const i=new Worker(m),c=o=>{clearTimeout(M),i.terminate(),a(o)},M=setTimeout(()=>c({stdout:"",stderr:"",exitCode:null,timedOut:!0}),t);i.onmessage=o=>c(o.data),i.onerror=o=>{o.preventDefault&&o.preventDefault(),c({stdout:"",stderr:"[wasm] "+(o.message||"çalıştırma hatası"),exitCode:134,trap:o.message})};const w=e.slice();i.postMessage({wasm:w,stdin:r,maxCikti:64e3},[w.buffer])})}function b(e){return String(e).split(/("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|\/\*[\s\S]*?\*\/|\/\/[^\n]*)/).map((t,a)=>a%2===1?t[0]==='"'?t.replace(/%([-+ #0]*\d*(?:\.\d+)?)l(?!l)([diouxX])/g,"%$1ll$2"):t:t.replace(/\b(long\s+long|long\s+double)\b|\blong\b/g,(i,c)=>c?i:"long long")).join("")}async function z(e,r){const t=await y(b(e));if(t.hata)return{netError:t.hata};if(!t.ok)return{ok:!1,compile:{ok:!1,output:t.cikti.trim()}};const a=[];for(const i of r)a.push(await k(t.wasm,i.stdin||""));return{ok:!0,compile:{ok:!0,output:t.cikti.trim()},runs:a,tarayici:!0}}let n=null;u.add(e=>{if(!(typeof document>"u")){if(e.yuklendi){n&&(n.style.opacity="0",setTimeout(()=>n&&n.remove(),400),n=null);return}e.total&&(n||(n=document.createElement("div"),n.setAttribute("role","status"),n.style.cssText="position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;padding:12px 16px;border-radius:14px;background:var(--surface,#fff);color:var(--ink,#13213a);border:1px solid var(--rule,#dfe3ea);box-shadow:0 12px 32px rgba(0,0,0,.18);font:600 14px/1.4 var(--sans,system-ui);min-width:280px;transition:opacity .3s",n.innerHTML='<div>C derleyicisi hazırlanıyor <span style="font-weight:500;opacity:.7">· yalnızca ilk sefer</span></div><div style="margin-top:8px;height:6px;border-radius:9px;background:var(--sunken,#eceff3);overflow:hidden"><i style="display:block;height:100%;width:0;background:var(--pass,#11805b);transition:width .2s"></i></div>',document.body.append(n)),n.querySelector("i").style.width=Math.round(e.done/e.total*100)+"%")}}),x.cTarayici={derle:y,calistir:k,calistirHepsi:z,lp64:b,durum:l,dinle(e){return u.add(e),()=>u.delete(e)},hazirla(){g()}}})(window.KD);
