(function(j){const p=e=>String(e).replace(/\r/g,"").split(`
`);function d(){const e=[],t=[];return{ekle(s,r,f){e.push(s),t.push(r?{ad:r,satir:f}:null)},bitir:s=>({kod:e.join(`
`),konum:r=>t[r-1]||null,...s})}}const $=(e,t,s)=>({kod:"",konum:()=>null,hata:`${e}, ${t}. satır: “${s}” adında bir dosya projede yok. Dosya adını kontrol et.`});function h(e){const t=d();for(const s of[...e.slice(1),e[0]])p(s.text).forEach((r,f)=>t.ekle(r,s.name,f+1));return t.bitir()}function O(e){const t=d(),s=new Set,r=new Set,f=/^\s*#\s*include\s*"([^"]+)"/,a=n=>e.find(o=>o.name===n.replace(/^\.\//,""));for(const n of e)for(const o of p(n.text)){const m=o.match(f);m&&r.add(m[1].replace(/^\.\//,""))}let i=null;function c(n){i||s.has(n.name)||(s.add(n.name),p(n.text).forEach((o,m)=>{const l=o.match(f);if(!l)return t.ekle(o,n.name,m+1);const u=a(l[1]);if(!u){i=i||$(n.name,m+1,l[1]);return}c(u)}))}for(const n of e.slice(1))/\.c$/.test(n.name)&&!r.has(n.name)&&c(n);return c(e[0]),i||t.bitir()}const b=e=>e.name.replace(/\.\w+$/,"");function A(e){const t=e.slice(1).map(b);if(!e.some(i=>p(i.text).some(c=>{const n=c.match(/^\s*(?:from\s+([\w.]+)\s+import\b|import\s+(.+))/);return n?(n[1]?[n[1]]:n[2].split("#")[0].split(",").map(o=>o.trim().split(/\s+/)[0])).some(o=>t.includes(o.split(".")[0])):!1})))return h(e);const r=Object.fromEntries(e.slice(1).map(i=>[b(i),i.text])),f=`
import sys, types, traceback
from importlib.machinery import ModuleSpec
K = _j.loads(${JSON.stringify(JSON.stringify(r))})
class B:
    _quagen = True
    def find_spec(self, ad, yol=None, hedef=None):
        return ModuleSpec(ad, self, origin=ad + ".py") if ad in K else None
    def create_module(self, spec): return None
    def exec_module(self, m):
        ad = m.__name__ + ".py"
        try: exec(compile(K[m.__name__], ad, "exec"), m.__dict__)
        except BaseException as e:
            n = e.lineno if isinstance(e, SyntaxError) else next((f.lineno for f in reversed(traceback.extract_tb(e.__traceback__)) if f.filename == ad), None)
            if n and not getattr(e, "_yer", None):
                print(ad + " · " + str(n) + ". satır")
                try: e._yer = ad
                except Exception: pass
            raise
sys._quagen_eski = {a: sys.modules.pop(a, None) for a in K}
sys.meta_path.insert(0, B())
`,a=d();return a.ekle(`import json as _j; exec(compile(${JSON.stringify(f)}, "modul", "exec"), {"_j": _j}); del _j`),p(e[0].text).forEach((i,c)=>a.ekle(i,e[0].name,c+1)),a.bitir({temizlik:`import sys
sys.meta_path[:] = [x for x in sys.meta_path if not getattr(x, "_quagen", False)]
for a, m in getattr(sys, "_quagen_eski", {}).items():
    sys.modules.pop(a, None)
    if m is not None: sys.modules[a] = m
sys._quagen_eski = {}`})}const E=/^([ \t]*)import\s+(?:([\w$]+)\s*,?\s*)?(?:\*\s*as\s+([\w$]+)\s*|\{([^}]*)\}\s*)?(?:from\s*)?(["'])([^"'\n]+)\5[ \t]*;?/gm,x=(e,t)=>e.split(",").map(s=>s.trim()).filter(Boolean).map(s=>{const[r,f]=s.split(/\s+as\s+/);return t(r.trim(),(f||r).trim())});function J(e){if(!e.some(a=>/^[ \t]*(import\s*["'{*\w]|export\s)/m.test(a.text)))return h(e);const t=d();let s=null;const r=a=>{const i=a.replace(/^\.\//,"");return e.find(c=>c.name===i||c.name===i+".js")};function f(a){const i=[];let c=String(a.text).replace(/\r/g,"").replace(E,(n,o,m,l,u,K,S,T)=>{const k=r(S),D=a.text.slice(0,T).split(`
`).length;if(!k)return s=s||$(a.name,D,S),n;const g=`__al(${JSON.stringify(k.name)})`,y=[];return m&&y.push(`const ${m} = ${g}.default;`),l&&y.push(`const ${l} = ${g};`),u!==void 0&&y.push(`const { ${x(u,(_,w)=>_===w?_:`${_}: ${w}`).join(", ")} } = __sec(${g}, ${JSON.stringify(x(u,_=>_))}, ${JSON.stringify(k.name)});`),o+(y.join(" ")||g+";")+`
`.repeat(n.split(`
`).length-1)});return c=c.replace(/^([ \t]*)export\s+default\s+((?:async\s+)?function\s*\*?|class)\s+([\w$]+)/gm,(n,o,m,l)=>(i.push(["default",l]),`${o}${m} ${l}`)).replace(/^([ \t]*)export\s+default\s+/gm,(n,o)=>(i.push(["default","__varsayilan"]),o+"const __varsayilan = ")).replace(/^([ \t]*)export\s+((?:async\s+)?function\s*\*?|class|const|let|var)\s+([\w$]+)/gm,(n,o,m,l)=>(i.push([l,l]),`${o}${m} ${l}`)).replace(/^([ \t]*)export\s*\{([^}]*)\}[ \t]*;?/gm,(n,o,m)=>(x(m,(l,u)=>i.push([u,l])),o+`
`.repeat(n.split(`
`).length-1))),{s:c,disari:i}}t.ekle('const __mod = {}, __cik = {}; function __al(ad) { if (!__cik[ad]) { __cik[ad] = {}; __mod[ad](__cik[ad]); } return __cik[ad]; } function __sec(m, adlar, dosya) { for (const a of adlar) if (!(a in m)) throw new SyntaxError(dosya + " dosyası “" + a + "” adını dışarı vermiyor. Başına export yazdın mı?"); return m; }');for(const a of e.slice(1)){const{s:i,disari:c}=f(a);t.ekle(`__mod[${JSON.stringify(a.name)}] = function (__disari) { Object.defineProperties(__disari, { ${c.map(([n,o])=>`${JSON.stringify(n)}: { enumerable: true, get: () => ${o} }`).join(", ")} });`),p(i).forEach((n,o)=>t.ekle(n,a.name,o+1)),t.ekle("};")}return p(f(e[0]).s).forEach((a,i)=>t.ekle(a,e[0].name,i+1)),s||t.bitir()}const v=(e,t)=>e.length<2&&t!=="c"?h(e):t==="c"?O(e):t==="py"?A(e):J(e),q=/^[\w.-]{1,42}$/;function z(e){const s=btoa(Array.from(new TextEncoder().encode(JSON.stringify(e)),r=>String.fromCharCode(r)).join("")).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"");return s.length>1e4?null:s}function B(e){try{if(!/^[A-Za-z0-9_-]{1,10000}$/.test(e))return null;const t=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(e.replaceAll("-","+").replaceAll("_","/")),r=>r.charCodeAt(0)))),s=t.files;return!Array.isArray(s)||!s.length||s.length>10||!s.every(r=>r&&typeof r.name=="string"&&q.test(r.name)&&typeof r.text=="string")?null:{name:typeof t.name=="string"&&t.name.trim()?t.name.trim().slice(0,48):"Paylaşılan proje",files:s.map(r=>({name:r.name,text:r.text}))}}catch{return null}}const N={birlestir:v,kodla:z,coz:B};typeof module<"u"&&module.exports?module.exports=N:j.MODUL=N})(typeof window<"u"?window:globalThis);
