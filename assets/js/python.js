(function(c){const h="https://cdn.jsdelivr.net/pyodide/v"+"0.26.4"+"/full/",S=String.raw`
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
`,z=`
let pyP = null;
function hazir() {
  if (!pyP) {
    importScripts(${JSON.stringify(h)} + "pyodide.js");
    pyP = loadPyodide({ indexURL: ${JSON.stringify(h)} }).then((py) => { py.runPython(${JSON.stringify(S)}); return py; });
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
};`,N={NameError:e=>{const t=(e.match(/'([^']+)'/)||[])[1];return(t?"`"+t+"`":"Bu isim")+" tanımlı değil. Yazımı (büyük/küçük harf) kontrol et ya da kullanmadan önce tanımla."},UnboundLocalError:()=>"Fonksiyonun içinde bu değişkene değer atadığın için Python onu yerel sayıyor, ama atamadan önce okuyorsun.",TypeError:e=>/unsupported operand|can only concatenate|must be str/.test(e)?"Uyumsuz türleri birleştiriyorsun (ör. metin + sayı). Gerekirse str() ya da int() ile dönüştür.":/not callable/.test(e)?"Fonksiyon olmayan bir şeyi çağırıyorsun. Bir değişkene fonksiyonla aynı adı vermiş olabilir misin?":/argument/.test(e)?"Fonksiyonu yanlış sayıda ya da yanlış adlı argümanla çağırıyorsun.":/not subscriptable/.test(e)?"İndekslenemeyen bir değere [ ] ile erişiyorsun (ör. None ya da sayı).":/not iterable/.test(e)?"Üzerinde döngü kurulamayan bir değeri dolaşmaya çalışıyorsun.":"Bir işlem yanlış türde değerle yapılıyor.",ValueError:e=>/invalid literal for int/.test(e)?"int() sayıya çevrilemeyen bir metin aldı. Girdide boşluk ya da harf olabilir mi? strip() dene.":"Doğru türde ama geçersiz bir değer.",IndexError:()=>"Liste dışına çıktın. Geçerli indeksler 0 ile len(liste) − 1 arasındadır; boş liste olabilir mi?",KeyError:e=>"Sözlükte "+e+" anahtarı yok. `in` ile kontrol et ya da .get(anahtar, varsayılan) kullan.",ZeroDivisionError:()=>"Sıfıra bölme. Bölmeden önce paydanın 0 olup olmadığını kontrol et.",AttributeError:e=>/NoneType/.test(e)?"None değerinin bir özelliğine erişiyorsun. Bir fonksiyon return etmeyi unutmuş olabilir (ör. list.sort() None döndürür).":"Bu nesnede böyle bir özellik ya da metot yok. Adını ve türünü kontrol et.",IndentationError:()=>"Girinti hatası. Python'da bloklar girintiyle belirlenir: aynı bloktaki satırlar aynı miktarda (4 boşluk) içeride olmalı; iki noktadan (:) sonra girinti gelir.",TabError:()=>"Sekme ve boşluk karışmış. Girintide yalnızca boşluk kullan.",SyntaxError:e=>/expected ':'/.test(e)?"if, for, while, def ve class satırlarının sonunda iki nokta (:) olmalı.":/never closed|unterminated|EOF/.test(e)?"Açılan bir parantez ya da tırnak kapanmamış.":/invalid syntax. Maybe you meant '==' /.test(e)?"Karşılaştırma için == kullanılır; = atamadır.":"Söz dizimi hatası: parantezleri, tırnakları ve iki noktaları kontrol et.",RecursionError:()=>"Özyineleme durmuyor. Temel durumun var mı ve her çağrı ona yaklaşıyor mu?",EOFError:()=>"input() okuyacak girdi bulamadı. Programına girdi vermek için çıktı panelindeki Girdi kutusunu kullan.",ModuleNotFoundError:()=>"Bu modül tarayıcıdaki Python'da yok. Standart kütüphane modüllerini kullan.",AssertionError:()=>"Bir assert koşulu sağlanmadı.",StopIteration:()=>"Biten bir yineleyiciden next() ile değer istendi.",OverflowError:()=>"Sayı çok büyük (genellikle ondalıklı sayılarda).",MemoryError:()=>"Bellek yetmedi: çok büyük bir liste ya da sonsuz büyüyen bir yapı olabilir."};c.pyAcikla=e=>{if(!e)return"";const t=N[e.tur];return(t?t(e.mesaj||"")+" ":"")+"("+e.tur+(e.mesaj?": "+e.mesaj:"")+(e.satir?", "+e.satir+". satır":"")+")"};let f=!1,y=null,b=null,_=Promise.resolve();function P(){return b||(b=URL.createObjectURL(new Blob([z],{type:"text/javascript"}))),y=new Worker(b),y}const k=e=>String(e??"").replace(/\r/g,"").split(`
`).map(t=>t.replace(/\s+$/,"")).join(`
`).replace(/\n+$/,"");function x(e,t){const o=t.replace(/#.*$/gm,""),a=e.codeMatch?new RegExp(e.codeMatch).test(o):!new RegExp(e.codeNot).test(o);return{label:e.label,pass:a,got:a?"uygun":e.codeMatch?"bulunamadı":"kullanılmış",expected:e.codeHint||(e.codeMatch?"kodda olmalı":"kullanılmamalı")}}function w(e,t){return new Promise(o=>{const a=y||P();let m=setTimeout(()=>r({yuklemeZamanAsimi:!0}),9e4);const s=f?0:setTimeout(()=>{f=!0,window.KD_APP?.toast?.("Python aracı iniyor. İlk çalıştırma internetine göre yarım dakika sürebilir; sonrakiler hemen olur.","",7e3)},3e3);function r(l){clearTimeout(m),clearTimeout(s),a.onmessage=null,(l.zamanAsimi||l.yuklemeZamanAsimi)&&(a.terminate(),y===a&&(y=null)),o(l)}a.onmessage=l=>{if(l.data.tip==="basladi"){f=!0,clearTimeout(s),clearTimeout(m),m=setTimeout(()=>r({zamanAsimi:!0}),t);return}r(l.data)},a.onerror=l=>{l.preventDefault&&l.preventDefault(),a.terminate(),y===a&&(y=null),r({ic:l.message||"Python çalıştırıcı hatası"})},a.postMessage(e)})}c.pyHazirla=()=>{y||c.runPy("pass",{mode:"stdout"})},c.runPy=function(e,t={}){const o=_.then(()=>A(e,t));return _=o.catch(()=>{}),o};async function A(e,t){const o=t.mode||"fn",a=t.tests||null,m=a?a.filter(n=>!n.codeMatch&&!n.codeNot):null,s=[],r=await w({code:e,mode:o,tests:m,stdin:t.stdin||""},t.timeout||5e3);if(r.yukleme||r.yuklemeZamanAsimi)return{logs:s,error:"Python yüklenemedi. İnternet bağlantını kontrol et ve tekrar dene."};if(r.zamanAsimi)return{logs:s,timeout:!0,error:"Zaman aşımı: kod "+(t.timeout||5e3)/1e3+" saniyede bitmedi. Sonsuz döngü olabilir mi?"};if(r.ic)return{logs:s,error:"Python çalıştırıcı hatası: "+r.ic};if(r.derleme)return{logs:s,error:c.pyAcikla(r.derleme),line:r.derleme.satir,compileError:!0};const l=n=>k(n).split(`
`).filter((d,i,u)=>d||i<u.length-1);if(!a||o==="stdout"){if(!a){const i=r.kosular[0];return i.stdout&&l(i.stdout).forEach(u=>s.push({level:"log",text:u})),i.hata?{logs:s,error:c.pyAcikla(i.hata),line:i.hata.satir}:{logs:s}}const n=[];let d=0;for(const i of a){if(i.codeMatch||i.codeNot){n.push(x(i,e));continue}const u=r.kosular[d++],g=k(u.stdout),E=k(i.stdout),R=!u.hata&&(i.contains?g.includes(k(i.contains)):g===E);n.push({label:i.label,pass:R,got:u.hata?c.pyAcikla(u.hata):JSON.stringify(g),expected:JSON.stringify(i.contains?"…"+k(i.contains)+"…":E),error:!!u.hata,line:u.hata&&u.hata.satir})}return{logs:s,results:n,line:(n.find(i=>i.line)||{}).line}}r.cikti&&l(r.cikti).forEach(n=>s.push({level:"log",text:n}));const p=[];let O=0;for(const n of a){if(n.codeMatch||n.codeNot){p.push(x(n,e));continue}const d=r.sonuclar[O++];d.hata?p.push({label:d.label,pass:!1,got:c.pyAcikla(d.hata),expected:d.expected||"",error:!0,line:d.hata.satir}):p.push({label:d.label,pass:d.pass,got:d.got,expected:d.expected})}return{logs:s,results:p,line:(p.find(n=>n.line)||{}).line}}const j=/(#.*$)|("""[^]*?"""|'''[^]*?'''|[rbfRBF]?"(?:[^"\\]|\\.)*"|[rbfRBF]?'(?:[^'\\]|\\.)*')|(@[\w.]+)|\b(def|class|return|if|elif|else|for|while|in|not|and|or|is|None|True|False|import|from|as|try|except|finally|raise|with|lambda|yield|pass|break|continue|global|nonlocal|assert|del|async|await|match|case)\b|\b(print|len|range|int|str|float|list|dict|set|tuple|sum|min|max|sorted|enumerate|zip|map|filter|input|abs|round|isinstance|open|any|all|reversed|type|bool|self)\b|\b(\d+(?:\.\d+)?)\b/g,M=e=>String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");c.hlPy=e=>M(e).replace(j,(t,o,a,m,s,r,l)=>o?'<i class="t-c">'+o+"</i>":a?'<i class="t-s">'+a+"</i>":m?'<i class="t-l">'+m+"</i>":s?'<i class="t-k">'+s+"</i>":r?'<i class="t-l">'+r+"</i>":'<i class="t-n">'+l+"</i>");const v=c.hlDoc;v&&(c.hlDoc=(e,t)=>t==="py"?e.split(`
`).map(c.hlPy):v(e,t))})(window.KD);
