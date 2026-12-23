(function(a){a.KD_GORUNUM={p11:[{k:`<_____>Kurslar</_____>
<p>Yazarak öğren.</p>`,s:["h1","h3","p","a"],n:["`h3` üçüncü düzey başlıktır; yazı daha küçük çıkar. Sayfanın ana başlığı `h1`'dir.","`p` düz paragraftır; yazı ne büyür ne kalınlaşır.","`a` bağlantı içindir. `href` de yazılmadığı için düz yazı gibi görünür."]},{k:"<p>Kod yazmayı <_____>yazarak</_____> öğren.</p>",s:["strong","em","h2","br"],n:["`em` vurguyu eğik yazıyla gösterir. Kalın yazı `strong` ile olur.","`h2` bir başlıktır; cümlenin ortasında kullanılınca satırı böler.","`br` alt satıra geçirir. İçine yazı almaz, kalınlaştırmaz."]},{k:'<img src="yok.png" _____="Ekranda bir döngü">',s:["alt","href","id","class"],n:["`href` bağlantının gideceği adrestir; `img` onu kullanmaz. Resim açılmazsa yerine yazılan metin `alt`'tır.","`id` öğeye ad verir, ekranda görünmez.","`class` stil için kullanılır, ekranda görünmez."]}],p12:[{k:`<_____>
  <li>HTML</li>
  <li>CSS</li>
</_____>`,s:["ol","ul","table","p"],n:["`ul` sırasız listedir; başında numara değil nokta çıkar.","`table` tablo içindir; `li` satırları orada numara almaz.","`p` paragraftır, liste değil; maddelerin başında numara çıkmaz."]},{k:`<label>Yaş</label>
<input type="_____" value="12">`,s:["text","checkbox","range","password"],n:["`checkbox` işaretlenen küçük bir kutudur; yazı yazılmaz.","`range` kaydırılan bir çubuktur; sayı yazı olarak görünmez.","`password` yazılanı gizler; `12` yerine noktalar görünür."]},{k:`<table>
  <tr><_____>Ad</_____><_____>Puan</_____></tr>
  <tr><td>Ece</td><td>90</td></tr>
</table>`,s:["th","td","tr","li"],n:["`td` sıradan hücredir; yazı kalın ve ortalı olmaz. Başlık hücresi `th`'dir.","`tr` satırdır, hücre değil. Hücresiz kalan yazıları tarayıcı tablonun dışına atar; “AdPuan” bitişik çıkar.","`li` liste maddesidir. Tablonun içinde yeri yoktur; tarayıcı onu tablonun dışına atar."]}],p13:[{k:`<style>
  .kutu {
    background: #f3dfae;
    _____: 20px;
  }
</style>
<div class="kutu">Merhaba</div>`,s:["padding","margin","font-size","width"],n:["`margin` kutunun **dışında** boşluk açar; renkli alan büyümez, kenarlardan uzaklaşır.","`font-size` boşluğu değil yazının boyunu değiştirir.","`width` kutuyu 20 piksele daraltır; yazı kutudan taşar."]},{k:`<style>
  _____ { color: crimson; }
</style>
<p class="not">Birinci</p>
<p id="son">İkinci</p>`,s:[".not","#son","p","not"],n:["`#son`, `id` değeri `son` olanı seçer; o ikinci paragraftır.","`p` bütün paragrafları seçer; ikisi de kırmızı olur.","Noktasız `not`, `<not>` adlı bir etiket arar. Sınıf seçmek için başına nokta konur."]},{k:`<style>
  .kutu {
    width: 120px;
    border: _____ #a07c34;
  }
</style>
<div class="kutu">Not</div>`,s:["4px solid","1px solid","4px dashed","4px"],n:["`1px` çizgiyi incecik yapar.","`dashed` kesik kesik çizgi çizer. Düz çizgi `solid`'dir.","Çizginin türü yazılmazsa tür “yok” sayılır ve kenarlık hiç görünmez."]}],p14:[{k:`<style>
  .sira { display: flex; justify-content: _____; }
  .sira b { background: #f3dfae; padding: 8px; }
</style>
<div class="sira"><b>A</b><b>B</b><b>C</b></div>`,s:["space-between","center","flex-end","space-evenly"],n:["`center` kutuları ortada bitişik toplar.","`flex-end` kutuları sona, sağa yaslar.","`space-evenly` kenarlarda da boşluk bırakır. `space-between`'de ilk kutu en solda, son kutu en sağdadır."]},{k:`<style>
  .sira { display: flex; flex-direction: _____; gap: 6px; }
  .sira b { background: #f3dfae; padding: 6px; }
</style>
<div class="sira"><b>A</b><b>B</b><b>C</b></div>`,s:["column","row","column-reverse","row-reverse"],n:["`row` kutuları yan yana dizer.","`column-reverse` alt alta dizer ama sırayı ters çevirir: C üstte kalır.","`row-reverse` yan yana ve sağdan sola dizer."]},{k:`<style>
  .sira { display: flex; height: 90px; align-items: _____; background: #efe8d8; }
  .sira b { background: #f3dfae; padding: 6px; }
</style>
<div class="sira"><b>A</b><b>B</b></div>`,s:["center","flex-start","flex-end","stretch"],n:["`flex-start` kutuları üst kenara yaslar.","`flex-end` kutuları alt kenara yaslar.","`stretch` kutuları yukarıdan aşağıya uzatır; bütün yüksekliği kaplarlar."]}],p15:[{k:`<style>
  .izgara { display: grid; gap: 6px; grid-template-columns: _____; }
  .izgara b { background: #f3dfae; padding: 8px; }
</style>
<div class="izgara"><b>1</b><b>2</b><b>3</b><b>4</b></div>`,s:["1fr 1fr","1fr","1fr 2fr","repeat(4, 1fr)"],n:["Tek `1fr` tek sütun demektir; kutular alt alta dizilir.","`1fr 2fr` ikinci sütunu birincinin iki katı yapar. Eşit sütun için paylar eşit yazılır.","`repeat(4, 1fr)` dört eşit sütun açar; hepsi tek satıra sığar."]},{k:`<style>
  .izgara { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
  .izgara b { background: #f3dfae; padding: 8px; }
  .ust { _____; }
</style>
<div class="izgara"><b class="ust">Üst</b><b>Sol</b><b>Sağ</b></div>`,s:["grid-column: span 2","grid-row: span 2","grid-column: 2","width: 50%"],n:["`grid-row` satırları birleştirir; kutu yana değil aşağı uzar.","`grid-column: 2` kutuyu ikinci sütuna koyar, genişletmez.","`width: 50%` kutuyu kendi sütununun yarısına daraltır."]}],p16:[{k:`<h2 id="baslik">Merhaba</h2>
<p class="not">Not</p>
<script>
  document.querySelector("_____").textContent = "Değişti";
</script>`,s:["#baslik",".not","baslik",".baslik"],n:["`.not` sınıfı `not` olan paragrafı bulur; başlık değil o değişir.","İşaretsiz `baslik`, `<baslik>` etiketini arar, bulamaz. Kod hata verir ve hiçbir şey değişmez.","Nokta sınıf arar. `baslik` burada `id` olduğu için `#` gerekir; öğe bulunmaz, kod hata verir."],g:[`<h2 id="baslik">Değişti</h2>
<p class="not">Not</p>`,`<h2 id="baslik">Merhaba</h2>
<p class="not">Değişti</p>`,`<h2 id="baslik">Merhaba</h2>
<p class="not">Not</p>`,`<h2 id="baslik">Merhaba</h2>
<p class="not">Not</p>`]},{k:`<ul id="liste"><li>Bir</li></ul>
<script>
  const li = document.createElement("li");
  li.textContent = "İki";
  document.querySelector("#liste")._____(li);
</script>`,s:["append","prepend","after","replaceChildren"],n:["`prepend` yeni maddeyi listenin **başına** koyar.","`after` maddeyi listenin içine değil arkasına koyar.","`replaceChildren` eskileri siler; yalnızca yeni madde kalır."],g:['<ul id="liste"><li>Bir</li><li>İki</li></ul>','<ul id="liste"><li>İki</li><li>Bir</li></ul>','<ul id="liste"><li>Bir</li></ul><li>İki</li>','<ul id="liste"><li>İki</li></ul>']},{k:`<p id="p">Merhaba</p>
<script>
  document.querySelector("#p")._____ = "<b>Selam</b>";
</script>`,s:["textContent","innerHTML","title","className"],n:["`innerHTML` yazıyı HTML olarak okur; `<b>` görünmez, Selam kalın çıkar.","`title` ipucu yazısını değiştirir; paragrafın içi aynı kalır.","`className` sınıfını değiştirir; yazı aynı kalır."],g:['<p id="p">&lt;b&gt;Selam&lt;/b&gt;</p>','<p id="p"><b>Selam</b></p>','<p id="p" title="&lt;b&gt;Selam&lt;/b&gt;">Merhaba</p>','<p id="p" class="&lt;b&gt;Selam&lt;/b&gt;">Merhaba</p>']}],p17:[{k:`<button>Artır</button> <b>0</b>
<script>
  let sayi = 0;
  document.querySelector("button").addEventListener("click", () => {
    _____;
    document.querySelector("b").textContent = sayi;
  });
</script>`,s:["sayi++","sayi--","sayi = 1","sayi + 1"],n:["`sayi--` her basışta bir azaltır; iki basıştan sonra -2 olur.","`sayi = 1` her basışta aynı değeri koyar; kaç kez basılsa da 1 kalır.","`sayi + 1` hesaplanır ama hiçbir yere yazılmaz; `sayi` 0 kalır."],soru:"Düğmeye iki kez basıldı. Boşluğa ne gelirse sayfa böyle görünür?",g:["<button>Artır</button> <b>2</b>","<button>Artır</button> <b>-2</b>","<button>Artır</button> <b>1</b>","<button>Artır</button> <b>0</b>"]},{k:`<ul><li>Bir</li><li>İki</li></ul>
<script>
  document.querySelector("ul").addEventListener("click", (e) => {
    e._____.style.color = "crimson";
  });
</script>`,s:["target","currentTarget","target.parentNode.firstChild","target.nextSibling"],n:["`currentTarget` dinleyicinin bağlı olduğu öğedir, yani bütün liste; iki madde de kırmızı olur.","Bu, listenin ilk maddesini bulur; tıklanan değil “Bir” kırmızı olur.","`nextSibling` tıklananın arkasındaki öğedir. “İki” son madde olduğu için arkasında bir şey yok; kod hata verir, renk değişmez."],soru:"“İki” maddesine tıklandı. Boşluğa ne gelirse sayfa böyle görünür?",g:['<ul><li>Bir</li><li style="color: crimson;">İki</li></ul>','<ul style="color: crimson;"><li>Bir</li><li>İki</li></ul>','<ul><li style="color: crimson;">Bir</li><li>İki</li></ul>',"<ul><li>Bir</li><li>İki</li></ul>"]}],p18:[{k:`<form>
  <input id="ad"> <button>Gönder</button>
  <p></p>
</form>
<script>
  document.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    const ad = document.querySelector("#ad").value.trim();
    document.querySelector("p").textContent = _____ ? "Adını yaz." : "Teşekkürler";
  });
</script>`,s:['ad === ""',"ad","ad.length > 0","p"],n:["`ad` tek başına “dolu mu?” diye sorar. Kutu boş olduğu için cevap hayır olur ve “Teşekkürler” yazılır.","`ad.length > 0` doluysa doğrudur; boş kutuda “Teşekkürler” yazılır.","`p` adında bir değişken yok; kod hata verir ve hiçbir şey yazılmaz."],soru:"Kutu boşken “Gönder”e basıldı. Boşluğa ne gelirse sayfa böyle görünür?",g:[`<form>
  <input id="ad"> <button>Gönder</button>
  <p>Adını yaz.</p>
</form>`,`<form>
  <input id="ad"> <button>Gönder</button>
  <p>Teşekkürler</p>
</form>`,`<form>
  <input id="ad"> <button>Gönder</button>
  <p>Teşekkürler</p>
</form>`,`<form>
  <input id="ad"> <button>Gönder</button>
  <p></p>
</form>`]}],p19:[{k:`<p>Yükleniyor…</p>
<script>
  const p = document.querySelector("p");
  fetch("/api/yok").then((res) => {
    if (_____) throw new Error("HTTP " + res.status);
    p.textContent = "Tamam";
  }).catch((e) => {
    p.textContent = e.message;
  });
</script>`,s:["!res.ok","res.ok","!res","res.status === 200"],n:["`res.ok` yalnızca cevap iyiyse doğrudur. Cevap 404 olduğu için hata atılmaz ve “Tamam” yazılır.","Cevap geldi, yani `res` boş değil. `fetch` 404'ü kendiliğinden hata saymaz; `res.ok`'a senin bakman gerekir.","Bu, işler yolundayken hata atar. Cevap 404 olduğu için koşul tutmaz ve “Tamam” yazılır."],soru:"Sunucu “404, bulunamadı” cevabı verdi. Boşluğa ne gelirse sayfa böyle görünür?",g:["<p>HTTP 404</p>","<p>Tamam</p>","<p>Tamam</p>","<p>Tamam</p>"]},{k:`<p>Yükleniyor…</p>
<script>
  async function yukle() {
    const res = await fetch("/api/kullanici/1");
    const k = await res.json();
    document.querySelector("p").textContent = "Merhaba " + _____;
  }
  yukle();
</script>`,s:["k.ad","k","res.ad",'"k.ad"'],n:["`k` bütün nesnedir. Yazıya eklenince içi değil `[object Object]` görünür.","`res` zarftır, veri onun içindedir. `res.ad` diye bir şey yok; `undefined` yazılır.","Tırnak içindeki `k.ad` düz yazıdır; değeri okunmaz."],soru:'Sunucu { "ad": "Ece" } gönderdi. Boşluğa ne gelirse sayfa böyle görünür?',g:["<p>Merhaba Ece</p>","<p>Merhaba [object Object]</p>","<p>Merhaba undefined</p>","<p>Merhaba k.ad</p>"]}],p20:[{k:`<button>Ekle</button>
<ul></ul>
<script>
  const isler = ["Oku"];
  function render() {
    document.querySelector("ul").innerHTML = isler.map((x) => \`<li>\${x}</li>\`).join("");
  }
  document.querySelector("button").onclick = () => { _____ };
  render();
</script>`,s:['isler.push("Yaz"); render();','isler.push("Yaz");','render(); isler.push("Yaz");',"isler.pop(); render();"],n:["Liste değişir ama ekran yeniden çizilmez; `render()` çağrılmadığı için “Yaz” görünmez.","Önce çizip sonra eklersen ekranda eski liste kalır. “Yaz” ancak bir sonraki çizimde görünür.","`pop` son elemanı siler; liste boş kalır."],soru:"Düğmeye bir kez basıldı. Boşluğa ne gelirse sayfa böyle görünür?",g:[`<button>Ekle</button>
<ul><li>Oku</li><li>Yaz</li></ul>`,`<button>Ekle</button>
<ul><li>Oku</li></ul>`,`<button>Ekle</button>
<ul><li>Oku</li></ul>`,`<button>Ekle</button>
<ul></ul>`]}],p21:[{k:`function App() {
  const ad = "Ece";
  return <h2>Merhaba _____</h2>;
}`,s:["{ad}","ad",'"{ad}"',"{ad.length}"],n:["Süslü parantez yoksa `ad` düz yazıdır; ekranda “ad” sözcüğü çıkar.","Tırnaklar da ekrana yazılır. JSX içindeki yazıda tırnak kullanılmaz.","`ad.length` adın kendisini değil harf sayısını, yani 3'ü verir."],g:["<h2>Merhaba Ece</h2>","<h2>Merhaba ad</h2>",'<h2>Merhaba "Ece"</h2>',"<h2>Merhaba 3</h2>"]},{k:`function App() {
  const seviye = 3;
  return <p>XP: _____</p>;
}`,s:["{seviye * 10}","seviye * 10","{seviye} * 10","{seviye + 10}"],n:["Süslü parantez olmadan hesap yapılmaz; ekrana “seviye * 10” yazılır.","Yalnızca `seviye` parantezin içinde; “* 10” düz yazı olarak kalır.","Toplama yapılır: 3 + 10 = 13. İstenen 30, yani çarpma."],g:["<p>XP: 30</p>","<p>XP: seviye * 10</p>","<p>XP: 3 * 10</p>","<p>XP: 13</p>"]}],p22:[{k:`function Rozet({ metin = "Yeni" }) {
  return <b>[{metin}] </b>;
}
function App() {
  return <p><Rozet metin="CSS" /><Rozet _____ /></p>;
}`,s:['metin="JS"',"metin={2}",'yazi="JS"','metin=""'],n:["Süslü parantezle 2 sayısı verilir; rozette “JS” değil 2 yazar.","Bileşen `yazi` diye bir şey beklemiyor. `metin` verilmemiş sayılır ve “Yeni” yazılır.","Boş yazı da bir değerdir; varsayılan devreye girmez, köşeli parantezin içi boş kalır."],g:["<p><b>[CSS] </b><b>[JS] </b></p>","<p><b>[CSS] </b><b>[2] </b></p>","<p><b>[CSS] </b><b>[Yeni] </b></p>","<p><b>[CSS] </b><b>[] </b></p>"]},{k:`function Kart({ baslik, children }) {
  return <div style={{ border: "1px solid #a07c34", padding: 8 }}><b>{baslik}</b>{_____}</div>;
}
function App() {
  return <Kart baslik="Not"><p>Merhaba</p></Kart>;
}`,s:["children","baslik","null","children.length"],n:["`baslik` ikinci kez yazılır; içerideki paragraf hiç görünmez.","`null` hiçbir şey çizmez; kartın içi kaybolur.","`children` burada tek bir öğedir, `length` değeri yoktur; hiçbir şey çizilmez."],g:['<div style="border: 1px solid rgb(160, 124, 52); padding: 8px;"><b>Not</b><p>Merhaba</p></div>','<div style="border: 1px solid rgb(160, 124, 52); padding: 8px;"><b>Not</b>Not</div>','<div style="border: 1px solid rgb(160, 124, 52); padding: 8px;"><b>Not</b></div>','<div style="border: 1px solid rgb(160, 124, 52); padding: 8px;"><b>Not</b></div>']}],p23:[{k:`function App() {
  const [sayi, setSayi] = useState(0);
  return <button onClick={() => _____}>Sayı: {sayi}</button>;
}`,s:["setSayi(sayi + 1)","setSayi(1)","sayi + 1","setSayi(sayi - 1)"],n:["Her basışta aynı değer konur; kaç kez basılsa da 1 görünür.","Toplam hesaplanır ama React'e haber verilmez; ekranda 0 kalır.","Her basışta bir azalır; iki basıştan sonra -2 olur."],soru:"Düğmeye iki kez basıldı. Boşluğa ne gelirse sayfa böyle görünür?",g:["<button>Sayı: 2</button>","<button>Sayı: 1</button>","<button>Sayı: 0</button>","<button>Sayı: -2</button>"]}],p24:[{k:`const L = [{ id: 1, ad: "Ece", puan: 92 }, { id: 2, ad: "Can", puan: 48 }];
function App() {
  return <ul>{L._____.map((o) => <li key={o.id}>{o.ad}</li>)}</ul>;
}`,s:["filter((o) => o.puan >= 50)","filter((o) => o.puan < 50)","slice(1)","filter((o) => o.ad)"],n:["Koşul ters: 50'den **düşük** olanlar kalır, yani Can.","`slice(1)` ilk elemanı atlar; Ece gider, Can kalır.","Herkesin adı dolu olduğu için kimse elenmez; iki ad da görünür."],g:["<ul><li>Ece</li></ul>","<ul><li>Can</li></ul>","<ul><li>Can</li></ul>","<ul><li>Ece</li><li>Can</li></ul>"]},{k:`function App() {
  const mesaj = 0;
  return <p>Gelen kutusu {_____}</p>;
}`,s:['mesaj > 0 ? "dolu" : "boş"','mesaj && "dolu"','mesaj > 0 && "dolu"','mesaj >= 0 ? "dolu" : "boş"'],n:["`0 && …` sonucu 0'dır ve React sıfırı ekrana yazar. Bu, React'te sık yapılan bir hatadır.","Koşul tutmaz; `false` ekrana yazılmaz, cümlenin sonu boş kalır.","`>=` sıfırı da kabul eder; hiç mesaj yokken “dolu” yazar."],g:["<p>Gelen kutusu boş</p>","<p>Gelen kutusu 0</p>","<p>Gelen kutusu </p>","<p>Gelen kutusu dolu</p>"]}],p25:[{k:`function App() {
  const [ad, setAd] = useState("");
  return <div><input value={ad} onChange={(e) => setAd(_____)} /><p>Merhaba {ad}</p></div>;
}`,s:["e.target.value","ad",'"e"',"e.target.value.length"],n:["`ad` eski değerdir, yani boş yazı. Her tuşta yine boş konur; kutu yazdığını kabul etmiyor gibi görünür.","Tırnaklı `e` düz yazıdır; ne yazarsan yaz kutuda “e” kalır.","`length` harf sayısını verir; kutuda “ece” değil 3 görünür."],soru:"Kutuya “ece” yazıldı. Boşluğa ne gelirse sayfa böyle görünür?",g:['<div><input value="ece"><p>Merhaba ece</p></div>','<div><input value=""><p>Merhaba </p></div>','<div><input value="e"><p>Merhaba e</p></div>','<div><input value="3"><p>Merhaba 3</p></div>']},{k:`function App() {
  const [email, setEmail] = useState("");
  return (
    <div>
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      {_____ && <p>@ işareti eksik</p>}
    </div>
  );
}`,s:['email && !email.includes("@")','email.includes("@")',"!email","email.length > 5"],n:["Koşul ters: uyarı ancak `@` **varken** çıkar. “ece” içinde yok, o yüzden bir şey görünmez.","`!email` kutu boşken doğrudur. Kutuya yazıldığı için uyarı çıkmaz.","Yalnızca uzunluğa bakar, `@` aramaz. “ece” 3 harf olduğu için uyarı çıkmaz."],soru:"Kutuya “ece” yazıldı. Boşluğa ne gelirse sayfa böyle görünür?",g:['<div><input value="ece"><p>@ işareti eksik</p></div>','<div><input value="ece"></div>','<div><input value="ece"></div>','<div><input value="ece"></div>']}],p26:[{k:`function App() {
  const [k, setK] = useState(null);
  useEffect(() => {
    fetch("/api/bekle").then((r) => r.json()).then(setK);
  }, []);
  if (_____) return <p>Yükleniyor…</p>;
  return <h2>Merhaba {k ? k.ad : "?"}</h2>;
}`,s:["!k","k","k === undefined","k.ad"],n:["Koşul ters: veri **gelince** “Yükleniyor…” yazar. Şimdi `k` boş olduğu için alttaki başlık çizilir.","`k` başta `undefined` değil `null`; ikisi `===` ile eşit sayılmaz.","`k` daha `null`. Olmayan şeyin `ad`'ını okumak hata verir ve React sayfayı boş bırakır."],soru:"Sunucu henüz cevap vermedi. Boşluğa ne gelirse sayfa böyle görünür?",g:["<p>Yükleniyor…</p>","<h2>Merhaba ?</h2>","<h2>Merhaba ?</h2>",""]},{k:`function App() {
  const [n, setN] = useState(0);
  const [not, setNot] = useState("");
  useEffect(() => { setNot("Sayı " + n); }, _____);
  return <button onClick={() => setN(n + 1)}>{n} · {not}</button>;
}`,s:["[n]","[]","[not]","[n > 0]"],n:["Boş dizi “yalnızca ilk açılışta çalış” demektir. Sayı artsa da not “Sayı 0” kalır.","Yalnızca `not` değişince çalışır. Sayı artınca `not` değişmediği için not eski kalır.","`n > 0` ilk basışta doğru olur ve bir daha değişmez; not “Sayı 1”de kalır."],soru:"Düğmeye iki kez basıldı. Boşluğa ne gelirse sayfa böyle görünür?",g:["<button>2 · Sayı 2</button>","<button>2 · Sayı 0</button>","<button>2 · Sayı 0</button>","<button>2 · Sayı 1</button>"]}],p27:[{k:`function Secici({ onSec }) {
  return ["React", "Vue"].map((x) => <button key={x} onClick={() => _____}>{x}</button>);
}
function App() {
  const [secili, setSecili] = useState("React");
  return <div><Secici onSec={setSecili} /><p>Seçimin: {secili}</p></div>;
}`,s:["onSec(x)","onSec",'onSec("x")',"setSecili(x)"],n:["Parantez yoksa fonksiyonun yalnızca adı yazılmış olur, çağrılmaz; seçim değişmez.","Tırnaklı `x` düz yazıdır; düğmenin adı değil “x” harfi seçilir.","`setSecili` üst bileşenin içindedir, `Secici` onu göremez. Kod hata verir ve seçim değişmez."],soru:"“Vue” düğmesine basıldı. Boşluğa ne gelirse sayfa böyle görünür?",g:["<div><button>React</button><button>Vue</button><p>Seçimin: Vue</p></div>","<div><button>React</button><button>Vue</button><p>Seçimin: React</p></div>","<div><button>React</button><button>Vue</button><p>Seçimin: x</p></div>","<div><button>React</button><button>Vue</button><p>Seçimin: React</p></div>"]}],p28:[{k:`function reducer(state, action) {
  if (action.type === "arttir") return _____;
  return state;
}
function App() {
  const [s, gonder] = useReducer(reducer, { ad: "Ece", sayi: 0 });
  return <button onClick={() => gonder({ type: "arttir" })}>{s.ad}: {s.sayi}</button>;
}`,s:["{ ...state, sayi: state.sayi + 1 }","{ sayi: state.sayi + 1 }","state","{ ...state, sayi: 1 }"],n:["`...state` olmadan yeni nesnede yalnızca `sayi` kalır; ad kaybolur.","Aynı nesne geri verilir; React değişiklik görmez, sayı 0 kalır.","Her basışta aynı değer yazılır; kaç kez basılsa da 1 görünür."],soru:"Düğmeye iki kez basıldı. Boşluğa ne gelirse sayfa böyle görünür?",g:["<button>Ece: 2</button>","<button>: 2</button>","<button>Ece: 0</button>","<button>Ece: 1</button>"]}],p29:[{k:`const Dil = createContext("tr");
function Dugme() {
  const dil = useContext(Dil);
  return <button>Dil: {dil}</button>;
}
function App() {
  return _____;
}`,s:['<Dil.Provider value="en"><Dugme /></Dil.Provider>',"<Dugme />",'<div><Dil.Provider value="en" /><Dugme /></div>','<Dugme dil="en" />'],n:["Üstünde `Provider` yoksa `createContext` içindeki ilk değer kullanılır: `tr`.","`Dugme`, `Provider`'ın içinde değil yanında duruyor; değeri alamaz ve `tr` görünür.","`Dugme` dışarıdan `dil` beklemiyor, değeri context'ten okuyor; verdiğin `dil` kullanılmaz."],g:["<button>Dil: en</button>","<button>Dil: tr</button>","<div><button>Dil: tr</button></div>","<button>Dil: tr</button>"]}],p30:[{k:`const VERI = [{ ad: "CSS", sure: 6 }, { ad: "React", sure: 12 }, { ad: "HTML", sure: 4 }];
function App() {
  const liste = [...VERI].sort((a, b) => _____);
  return <ul>{liste.map((k) => <li key={k.ad}>{k.ad} · {k.sure} saat</li>)}</ul>;
}`,s:["a.sure - b.sure","b.sure - a.sure","a.sure > b.sure","a.ad.length - b.ad.length"],n:["`b - a` tersine dizer: en uzun kurs başa gelir.","`>` yalnızca doğru ya da yanlış verir. `sort` ise eksi, sıfır ya da artı bir sayı bekler; liste sıralanmadan kalır.","Süreye değil adın harf sayısına göre dizer: CSS 3, HTML 4, React 5 harf."],g:["<ul><li>HTML · 4 saat</li><li>CSS · 6 saat</li><li>React · 12 saat</li></ul>","<ul><li>React · 12 saat</li><li>CSS · 6 saat</li><li>HTML · 4 saat</li></ul>","<ul><li>CSS · 6 saat</li><li>React · 12 saat</li><li>HTML · 4 saat</li></ul>","<ul><li>CSS · 6 saat</li><li>HTML · 4 saat</li><li>React · 12 saat</li></ul>"]},{k:`const VERI = ["React", "CSS", "HTML"];
function App() {
  const [arama, setArama] = useState("");
  const liste = VERI.filter((ad) => ad.toLowerCase().includes(_____));
  return <div><input value={arama} onChange={(e) => setArama(e.target.value)} /><ul>{liste.map((ad) => <li key={ad}>{ad}</li>)}</ul></div>;
}`,s:["arama.toLowerCase()","arama",'""',"arama.toUpperCase()"],n:["Kurs adları küçük harfe çevrildi, aranan “RE” büyük kaldı. “react” içinde “RE” bulunmaz, liste boşalır.","Boş yazı her yazının içinde vardır; hiçbir kurs elenmez.","Aranan yazı büyük harf olur ama kurs adları küçük harf; eşleşme çıkmaz."],soru:"Kutuya “RE” yazıldı. Boşluğa ne gelirse sayfa böyle görünür?",g:['<div><input value="RE"><ul><li>React</li></ul></div>','<div><input value="RE"><ul></ul></div>','<div><input value="RE"><ul><li>React</li><li>CSS</li><li>HTML</li></ul></div>','<div><input value="RE"><ul></ul></div>']}]},typeof module<"u"&&module.exports&&(module.exports=a.KD_GORUNUM)})(typeof window<"u"?window:globalThis);
