(function($){const c="@@IZ@@",j=`
import sys, io, json, types
_KOD = json.loads(__KOD__)
def _izle():
    olay, boyut, cikis = [], [0], io.StringIO()
    class _Dur(BaseException): pass
    def goster(v, derin=0):
        try:
            d = getattr(v, "__dict__", None)
            if type(v).__repr__ is object.__repr__ and isinstance(d, dict) and derin < 2:
                s = type(v).__name__ + "(" + ", ".join(k + "=" + goster(x, derin + 1) for k, x in list(d.items())[:6]) + ")"
            else:
                s = repr(v)
        except Exception:
            s = "?"
        return s if len(s) <= 90 else s[:89] + "…"
    def durum(f):
        return [[k, goster(v)] for k, v in list(f.f_locals.items()) if not k.startswith("__") and not isinstance(v, (types.ModuleType, types.FunctionType, types.BuiltinFunctionType, type))][:14]
    def benim(f):
        return f.f_code.co_filename == "iz.py"
    def yigin(f):
        s = []
        while f and benim(f):
            ad = f.f_code.co_name
            s.append("ana program" if ad == "<module>" else ad)
            f = f.f_back
        return s[::-1][-8:]
    def ekle(o):
        olay.append(o)
        boyut[0] += len(json.dumps(o, ensure_ascii=False))
        if len(olay) > __EN__ or boyut[0] > 48000:
            raise _Dur()
    def iz(f, tur, deger):
        ad = f.f_code.co_name
        if not benim(f) or (ad.startswith("<") and ad != "<module>"):
            return None
        if tur in ("line", "return"):
            o = {"t": tur[0], "l": f.f_lineno, "v": durum(f), "y": yigin(f), "o": len(cikis.getvalue())}
            if tur == "return":
                o["d"] = goster(deger)
                o["b"] = f.f_back.f_lineno if ad != "<module>" and f.f_back and benim(f.f_back) else 0
            ekle(o)
        return iz
    hata, kesildi = None, False
    asil = sys.stdout
    sys.stdout = cikis
    try:
        derl = compile(_KOD, "iz.py", "exec")
        sys.settrace(iz)
        exec(derl, {"__name__": "__main__"})
    except _Dur:
        kesildi = True
    except SystemExit:
        pass
    except BaseException as e:
        sys.settrace(None)
        satir, tb = getattr(e, "lineno", None) if isinstance(e, SyntaxError) else None, e.__traceback__
        while tb:
            if tb.tb_frame.f_code.co_filename == "iz.py": satir = tb.tb_lineno
            tb = tb.tb_next
        hata = {"tur": type(e).__name__, "mesaj": str(e)[:300], "satir": satir}
    finally:
        sys.settrace(None)
        sys.stdout = asil
    print("${c}" + json.dumps({"olay": olay, "cikti": cikis.getvalue()[:4000], "hata": hata, "kesildi": kesildi}, ensure_ascii=False))
_izle()
`,w=u=>j.replace("__EN__",400).replace("__KOD__",()=>JSON.stringify(JSON.stringify(String(u))));function K(u,O){const g=String(O).split(`
`).find(e=>e.startsWith(c));if(!g)return null;const{olay:k,cikti:h,hata:m,kesildi:D}=JSON.parse(g.slice(c.length)),b=String(u).split(`
`),v=[],x=e=>/^\s*/.exec(b[e-1]||"")[0].length,N=(e,d)=>d>e&&x(d)>x(e),o=new Map;return k.forEach((e,d)=>{const T=e.t==="r"&&!e.b,t=k[d+1];if(T)return;const f=e.t==="r"?e.b:e.l,a=(b[f-1]||"").trim();if(e.t==="l"&&!a)return;const z=t||(m?null:e),s=z||e,B=s.y.length===e.y.length-(e.t==="r"?1:0),_=new Map(B?o.get(s.y.length)||(e.t==="l"?e.v:[]):[]),E=s.v.map(([n,l])=>[n,l,_.get(n)!==l]),p=E.filter(n=>n[2]);o.set(s.y.length,s.v);for(const n of[...o.keys()])n>s.y.length&&o.delete(n);const F=h.slice(e.o,s.o).replace(/\n$/,""),i=[];if(!z)i.push("Bu satırda hata çıktı.");else{const n=t&&t.t==="l"&&t.y.length>e.y.length-(e.t==="r"?1:0),l=r=>r==="None"||r==="undefined";e.t==="r"&&i.push(`${e.y[e.y.length-1]} bitti${l(e.d)?"":`, ${e.d} değeri geri geldi`}.`),n?i.push(`${t.y[t.y.length-1]} çağrıldı${t.v.length?": "+t.v.map(r=>r.join(" = ")).join(", "):""}.`):e.k==="k"?i.push(e.c?"Koşul doğru, içeri girer.":"Koşul yanlış, atlar."):e.k==="f"?i.push(e.c?"Sıradaki eleman alındı.":"Eleman kalmadı, döngü bitti."):e.k==="d"?i.push("Tanımı öğrenir, henüz çalıştırmaz."):e.t==="l"&&t&&t.t==="r"&&t.b&&(/^return\b/.test(a)||t.l===e.l&&!l(t.d))?i.push(`${t.d} değerini geri gönderir.`):e.t==="l"&&!e.k&&t&&/^(if|elif|while)\b/.test(a)?i.push(N(f,t.l)?"Koşul doğru, içeri girer.":"Koşul yanlış, atlar."):e.t==="l"&&!e.k&&t&&/^for\b/.test(a)?i.push(N(f,t.l)?"Sıradaki eleman alındı.":"Eleman kalmadı, döngü bitti."):e.t==="l"&&!e.k&&/^(def|class)\b/.test(a)?i.push("Tanımı öğrenir, henüz çalıştırmaz."):(e.k==="br"||e.k==="co"||e.t==="l"&&!e.k&&/^(break|continue)\b/.test(a))&&i.push(e.k==="br"||!e.k&&a.startsWith("break")?"Döngüden çıkar.":"Bu turu bırakır, sonrakine geçer."),!n&&p.length&&p.length<=3&&i.push(p.map(([r,S])=>_.has(r)?`${r}: ${_.get(r)} → ${S}`:`${r} = ${S}`).join(", ")),F&&i.push("Ekrana yazdı.")}v.push({satir:f,not:i.map(n=>n.replace(/^geri çağrı/,"Geri çağrı")).join(" ")||"Çalıştı.",degiskenler:E,yigin:s.y,cikti:h.slice(0,s.o)})}),{kareler:v,hata:m,kesildi:D}}const y={program:w,kareler:K,EN_COK:400};typeof module<"u"&&module.exports?module.exports=y:$.IZ=y})(typeof window<"u"?window:globalThis);
