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
</form>`]}],p20:[{k:`<button>Ekle</button>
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
}`,s:['mesaj > 0 ? "dolu" : "boş"','mesaj && "dolu"','mesaj > 0 && "dolu"','mesaj >= 0 ? "dolu" : "boş"'],n:["`0 && …` sonucu 0'dır ve React sıfırı ekrana yazar. Bu, React'te sık yapılan bir hatadır.","Koşul tutmaz; `false` ekrana yazılmaz, cümlenin sonu boş kalır.","`>=` sıfırı da kabul eder; hiç mesaj yokken “dolu” yazar."],g:["<p>Gelen kutusu boş</p>","<p>Gelen kutusu 0</p>","<p>Gelen kutusu </p>","<p>Gelen kutusu dolu</p>"]}]},typeof module<"u"&&module.exports&&(module.exports=a.KD_GORUNUM)})(typeof window<"u"?window:globalThis);
