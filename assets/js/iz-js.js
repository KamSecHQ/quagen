(function(S){const v=`const __iz = (() => {
  const olay = [], yigin = [{ ad: "ana program", l: 1, b: 0, v: [] }]; let boyut = 0, cikti = "", kesildi = false, hata = null, sonL = 1, bitti = false, yolda = false;
  const asil = console.log.bind(console);
  class Dur extends Error {}
  const goster = (x, d = 0) => {
    let s;
    try {
      if (typeof x === "string") s = JSON.stringify(x);
      else if (typeof x === "function") s = /^class\\b/.test(Function.prototype.toString.call(x)) ? "class " + x.name : "fonksiyon";
      else if (typeof x === "bigint") s = x + "n";
      else if (x === null || typeof x !== "object") s = Object.is(x, -0) ? "-0" : String(x);
      else if (d > 2) s = Array.isArray(x) ? "[…]" : "{…}";
      else if (Array.isArray(x)) s = "[" + x.slice(0, 12).map((y) => goster(y, d + 1)).join(", ") + (x.length > 12 ? ", …" : "") + "]";
      else if (x instanceof Map) s = "Map {" + [...x].slice(0, 8).map(([k, v]) => goster(k, d + 1) + " → " + goster(v, d + 1)).join(", ") + "}";
      else if (x instanceof Set) s = "Set {" + [...x].slice(0, 8).map((y) => goster(y, d + 1)).join(", ") + "}";
      else if (x instanceof Error) s = x.name + ": " + x.message;
      else if (x instanceof Date) s = isNaN(x) ? "Invalid Date" : x.toISOString();
      else if (x instanceof Promise) s = "Promise";
      else if (x instanceof RegExp) s = String(x);
      else { const ad = x.constructor && x.constructor !== Object ? x.constructor.name + " " : ""; s = ad + "{" + Object.keys(x).slice(0, 8).map((k) => k + ": " + goster(x[k], d + 1)).join(", ") + "}"; }
    } catch (e) { s = "?"; }
    return s.length > 90 ? s.slice(0, 89) + "…" : s;
  };
  const durum = (v) => { const s = []; for (const [ad, al] of v) { let x; try { x = al(); } catch (e) { continue; } if (typeof x === "function" || (ad === "this" && (x === undefined || x === globalThis))) continue; s.push([ad, goster(x)]); } return s.slice(-14); };
  const ust = () => yigin[yigin.length - 1];
  const yaz = (o) => {
    if (kesildi) throw new Dur();
    if (yolda) return o;                        // değer gösterilirken çalışan getter kendini izlemesin
    yolda = true; const u = ust(); o.v = durum(u.v); yolda = false;
    o.y = yigin.map((x) => x.ad).slice(-8); o.o = cikti.length; olay.push(o);
    boyut += JSON.stringify(o).length; if (olay.length > 400 || boyut > 48000) { kesildi = true; throw new Dur(); }
    return o;
  };
  const metin = (a) => { if (typeof a[0] === "string" && /%[sdifoOc]/.test(a[0])) { const b = a.slice(1); return [a[0].replace(/%[sdifoOc]/g, (m) => (m === "%c" ? (b.shift(), "") : b.length ? String(b.shift()) : m)), ...b.map(tek)].join(" "); } return a.map(tek).join(" "); };
  const tek = (x) => (typeof x === "string" ? x : goster(x));
  const api = {
    s: (l, v, k) => { const u = ust(); u.l = sonL = l; u.v = v; return yaz({ t: "l", l, k }); },
    k: (o, deger) => { o.c = !!deger; return deger; },
    gir: (ad, v) => { if (yigin.length > 600) throw new RangeError("Maximum call stack size exceeded"); yigin.push({ ad, l: 0, b: ust().l, v, d: 0 }); },
    don: (deger) => { const u = ust(); u.d = 1; yaz({ t: "r", l: u.l, b: u.b, d: goster(deger) }); return deger; },
    cik: () => { const u = ust(); try { if (!u.d && !u.h && !kesildi) yaz({ t: "r", l: u.l, b: u.b, d: "undefined" }); } finally { yigin.pop(); } },
    at: () => { ust().h = 1; },
    her: function* (l, v, dizi) { for (const x of dizi) { api.s(l, v, "f").c = true; yield x; } api.s(l, v, "f").c = false; },
    adlar: (x) => { const s = []; for (const k in x) s.push(k); return s; },
    konsol: new Proxy(console, { get: (c, ad) => (["log", "info", "warn", "error", "debug"].includes(ad) ? (...a) => { if (cikti.length < 4000) cikti += metin(a) + "\\n"; } : ad === "table" ? (x) => { cikti += tek(x) + "\\n"; } : c[ad]) }),
    hata: (e) => { if (e instanceof Dur || kesildi) return; hata = { tur: (e && e.name) || "Error", mesaj: String((e && e.message) ?? e).slice(0, 300), satir: sonL }; },
    ana: () => { if (hata || kesildi) return; yigin.length = 1; ust().b = 0; yaz({ t: "r", l: sonL, b: 0, d: "undefined" }); ust().ad = "sonradan"; ust().l = 0; },
    bitir: (sonra) => { const f = () => { if (!bitti) { bitti = true; asil("@@IZ@@" + JSON.stringify({ olay: olay.slice(), cikti, hata, kesildi })); } }; sonra ? setTimeout(f, 700) : f(); },
  };
  return api;
})();`;function _(w,x){const d=w.packages,t=d.types;let g;try{g=d.parser.parse(String(x),{sourceType:"script",errorRecovery:!1})}catch(e){return{hata:{tur:"SyntaxError",mesaj:String(e.message).split(`
`)[0].replace(/\s*\(\d+:\d+\)\s*$/,""),satir:e.loc?e.loc.line:null}}}const E=e=>t.memberExpression(t.identifier("__iz"),t.identifier(e)),o=(e,...n)=>t.callExpression(E(e),n),k=e=>!e.async&&!e.generator,m=e=>{const n=[];let i=e.scope,c=!1,s=e.getFunctionParent();for(;i&&!(i.path.isProgram()&&c);i=i.parent)n.unshift(Object.values(i.bindings).filter(a=>!["hoisted","module","local"].includes(a.kind)).map(a=>a.identifier.name)),i.path.isFunction()&&(c=!0);const r=[...new Set(n.flat())].filter(a=>a!=="arguments");for(;s&&s.isArrowFunctionExpression();)s=s.getFunctionParent();const l=s&&(s.isClassMethod()||s.isObjectMethod());return t.arrayExpression([...l?[["this",t.thisExpression()]]:[],...r.map(a=>[a,t.identifier(a)])].map(([a,f])=>t.arrayExpression([t.stringLiteral(a),t.arrowFunctionExpression([],f)])))},z=e=>{const n=e.node,i=e.parent;return n.id?n.id.name:n.key?n.kind==="constructor"?"constructor":n.key.name||n.key.id&&"#"+n.key.id.name||String(n.key.value??"metot"):t.isVariableDeclarator(i)&&t.isIdentifier(i.id)?i.id.name:t.isAssignmentExpression(i)&&t.isIdentifier(i.left)?i.left.name:(t.isObjectProperty(i)||t.isClassProperty(i))&&t.isIdentifier(i.key)?i.key.name:"geri çağrı"},u=[];d.traverse.default(g,{Statement(e){const n=e.getFunctionParent();if(n&&!k(n.node))return;const i=e.node,c=i.loc.start.line;if(e.isBlockStatement()||e.isFunctionDeclaration()||e.isEmptyStatement()||e.isLabeledStatement()||e.isTryStatement()||e.key==="init"||e.key==="left")return;const s=m(e);if(e.isIfStatement())u.push(()=>{i.test=o("k",o("s",t.numericLiteral(c),s,t.stringLiteral("k")),i.test)});else if(e.isWhileStatement()||e.isDoWhileStatement()){const r=i.test.loc.start.line;u.push(()=>{i.test=o("k",o("s",t.numericLiteral(r),s,t.stringLiteral("k")),i.test)})}else if(e.isForStatement()){const r=m(e.get("body")),l=a=>t.numericLiteral(a.loc.start.line);u.push(()=>{i.test&&(i.test=o("k",o("s",l(i.test),r,t.stringLiteral("k")),i.test)),i.update&&(i.update=t.sequenceExpression([o("s",l(i.update),r,t.stringLiteral("g")),i.update]))}),i.init&&u.push(()=>y(e,c,s,"b"))}else if(e.isForOfStatement()||e.isForInStatement()){if(i.await)return;u.push(()=>{const r=e.isForInStatement()?o("adlar",i.right):i.right;i.right=o("her",t.numericLiteral(c),s,r),i.type==="ForInStatement"&&(i.type="ForOfStatement")})}else u.push(()=>y(e,c,s,e.isClassDeclaration()||t.isVariableDeclaration(i)&&i.declarations.every(r=>t.isFunction(r.init))?"d":e.isBreakStatement()?"br":e.isContinueStatement()?"co":"x"));e.isReturnStatement()&&u.push(()=>{i.argument=o("don",i.argument||t.identifier("undefined"))})},Function(e){const n=e.node;if(!k(n))return;const i=z(e),c=m(e.get("body")),s=!t.isBlockStatement(n.body),r=n.body.loc.start.line;u.push(()=>{const l=s?[t.expressionStatement(o("s",t.numericLiteral(r),c,t.stringLiteral("r"))),t.returnStatement(o("don",n.body))]:n.body.body,a=s?[]:n.body.directives;n.expression=!1,n.body=t.blockStatement([t.expressionStatement(o("gir",t.stringLiteral(i),t.cloneNode(c))),t.tryStatement(t.blockStatement(l),t.catchClause(t.identifier("__e"),t.blockStatement([t.expressionStatement(o("at")),t.throwStatement(t.identifier("__e"))])),t.blockStatement([t.expressionStatement(o("cik"))]))],a)})}});const h=new Map;function y(e,n,i,c){const s=t.expressionStatement(o("s",t.numericLiteral(n),i,...c?[t.stringLiteral(c)]:[])),r=e.node;if(e.listKey){const l=h.get(r)||[];l.push(s),h.set(r,l);const a=e.container,f=a.indexOf(r);f>=0&&a.splice(f,0,s)}else{const l=e.parent;l[e.key]===r&&(l[e.key]=t.blockStatement([s,r]))}}u.forEach(e=>e());const L=d.generator.default(g,{comments:!1}).code,b=/\b(setTimeout|setInterval|Promise|async|await|then|queueMicrotask)\b/.test(x);return{kod:`${v}
{ const console = __iz.konsol;
try {
(() => {
${L}
})();
__iz.ana();
} catch (__e) { __iz.hata(__e); }
__iz.bitir(${b}); }`,bekle:b?1e3:1}}const p={program:_,EN_COK:400};typeof module<"u"&&module.exports?module.exports=p:S.IZ_JS=p})(typeof window<"u"?window:globalThis);
