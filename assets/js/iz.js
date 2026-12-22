(function(S){const d="@@IZ@@",$=`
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
    print("${d}" + json.dumps({"olay": olay, "cikti": cikis.getvalue()[:4000], "hata": hata, "kesildi": kesildi}, ensure_ascii=False))
_izle()
`,j=c=>$.replace("__EN__",400).replace("__KOD__",()=>JSON.stringify(JSON.stringify(String(c))));function w(c,O){const y=String(O).split(`
`).find(e=>e.startsWith(d));if(!y)return null;const{olay:g,cikti:h,hata:m,kesildi:K}=JSON.parse(y.slice(d.length)),k=String(c).split(`
`),b=[],v=e=>/^\s*/.exec(k[e-1]||"")[0].length,x=(e,o)=>o>e&&v(o)>v(e),l=new Map;return g.forEach((e,o)=>{const D=e.t==="r"&&!e.b,t=g[o+1];if(D)return;const f=e.t==="r"?e.b:e.l,a=(k[f-1]||"").trim();if(e.t==="l"&&!a)return;const N=t||(m?null:e),s=N||e,T=s.y.length===e.y.length-(e.t==="r"?1:0),_=new Map(T?l.get(s.y.length)||(e.t==="l"?e.v:[]):[]),E=s.v.map(([n,r])=>[n,r,_.get(n)!==r]),u=E.filter(n=>n[2]);l.set(s.y.length,s.v);for(const n of[...l.keys()])n>s.y.length&&l.delete(n);const B=h.slice(e.o,s.o).replace(/\n$/,""),i=[];if(!N)i.push("Bu satırda hata çıktı.");else{const n=t&&t.t==="l"&&t.y.length>e.y.length;e.t==="r"&&i.push(`${e.y[e.y.length-1]} bitti, ${e.d} değeri geri geldi.`),n?i.push(`${t.y[t.y.length-1]} çağrıldı${t.v.length?": "+t.v.map(r=>r.join(" = ")).join(", "):""}.`):e.t==="l"&&t&&t.t==="r"&&t.b&&/^return\b/.test(a)?i.push(`${t.d} değerini geri gönderir.`):e.t==="l"&&t&&/^(if|elif|while)\b/.test(a)?i.push(x(f,t.l)?"Koşul doğru, içeri girer.":"Koşul yanlış, atlar."):e.t==="l"&&t&&/^for\b/.test(a)?i.push(x(f,t.l)?"Sıradaki eleman alındı.":"Eleman kalmadı, döngü bitti."):e.t==="l"&&/^(def|class)\b/.test(a)?i.push("Tanımı öğrenir, henüz çalıştırmaz."):e.t==="l"&&/^(break|continue)\b/.test(a)&&i.push(a.startsWith("break")?"Döngüden çıkar.":"Bu turu bırakır, sonrakine geçer."),!n&&u.length&&u.length<=3&&i.push(u.map(([r,z])=>_.has(r)?`${r}: ${_.get(r)} → ${z}`:`${r} = ${z}`).join(", ")),B&&i.push("Ekrana yazdı.")}b.push({satir:f,not:i.join(" ")||"Çalıştı.",degiskenler:E,yigin:s.y,cikti:h.slice(0,s.o)})}),{kareler:b,hata:m,kesildi:K}}const p={program:j,kareler:w,EN_COK:400};typeof module<"u"&&module.exports?module.exports=p:S.IZ=p})(typeof window<"u"?window:globalThis);
