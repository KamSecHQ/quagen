(function(e){"use strict";const i=e.KD_KART=e.KD_KART||{},a=String.raw;Object.assign(i,{p1:[["`const` “bu ad hep aynı şeyi göstersin” demektir; yanlışlıkla değiştirirsen program seni uyarır. Puan gibi değişecek şeylere `let`, ad gibi sabit kalanlara `const` yaz.",a`let puan = 10;
puan = 20;
console.log(puan);`,"20"],['Tırnaklı `"5"` sayı değil, yazıdır. Yazıyla toplama yapılamaz, o yüzden `+` ikisini yan yana yapıştırır. Toplamak istiyorsan önce `Number` ile sayıya çevir.',a`console.log(5 + "5");
console.log(5 + Number("5"));`,`55
10`],["Ters tırnak içindeki `${…}` bir boşluk gibidir: program oraya değişkenin değerini koyar. Böylece artılarla ve tırnaklarla uğraşmazsın.",'const isim = "Ece";\nconsole.log(`Merhaba ${isim}!`);',"Merhaba Ece!"]],p2:[["`==` iki tarafı birbirine benzetmeye çalışır: yazı olan 5 ile sayı olan 5'i eşit sayar. `===` hem değere hem türe bakar, sürpriz çıkarmaz.",a`console.log(5 == "5");
console.log(5 === "5");`,`true
false`],['Falsy, `if` içine konunca “hayır” sayılan değer demektir. Ortak yanları boş ya da yok olmalarıdır. Dikkat: `"0"` boş değildir, içinde bir karakter vardır; “evet” sayılır.',a`console.log(Boolean(""));
console.log(Boolean("0"));`,`false
true`],["Bilgisayar soruları sırayla sorar ve ilk “evet”te durur. Bu yüzden 90'ı önce sormalısın: önce 50'yi sorarsan 95 alan da orada kalır.",a`const not = 95;
if (not >= 90) console.log("pekiyi");
else if (not >= 50) console.log("geçti");`,"pekiyi"]],p3:[["Merdiven çıkmak gibi: hangi basamaktan başlıyorum, nereye kadar çıkıyorum, her seferinde kaç basamak atlıyorum? Üç parça bu üç soruyu cevaplar.",a`for (let i = 0; i < 3; i++) console.log(i);`,`0
1
2`],["Üç elemanlı listenin sıraları 0, 1, 2'dir; 3 yoktur. `<=` yazınca döngü bir tur fazla döner ve olmayan elemanı ister.",a`const d = ["a", "b", "c"];
for (let i = 0; i <= d.length; i++) console.log(d[i]);`,`a
b
c
undefined`],["Başlangıç değeri sonucu bozmamalı. Bir sayıya 0 eklemek ya da onu 1 ile çarpmak hiçbir şeyi değiştirmez. Çarpıma 0'dan başlarsan sonuç hep 0 kalır.",a`let toplam = 0, carpim = 1;
for (const n of [2, 3, 4]) { toplam += n; carpim *= n; }
console.log(toplam, carpim);`,"9 24"]],p4:[["İçerideki fonksiyonu, yanında çantası olan biri gibi düşün. Dıştaki fonksiyon bitse de gereken değişken çantada kalır ve her çağrıda oradan okunur.",a`function sayac() {
  let n = 0;
  return () => ++n;
}
const say = sayac();
say();
console.log(say());`,"2"],["`console.log` sonucu yalnızca **gösterir**, `return` ise **eline verir**. Eline verilen değeri saklayabilir, başka işlemde kullanabilirsin. `return` yoksa eline `undefined` gelir.",a`const topla = (a, b) => { a + b; };
const topla2 = (a, b) => { return a + b; };
console.log(topla(2, 3), topla2(2, 3));`,"undefined 5"],["Okun sağında tek bir işlem varsa “sonucu geri ver” demeye gerek kalmaz. Süslü parantez açtığın an birden çok satır yazabilirsin; o zaman hangisinin sonuç olduğunu `return` ile söylersin.",a`const iki = x => x * 2;
console.log(iki(4));`,"8"]],p5:[["Saymaya 0'dan başlandığı için son elemanın sırası, eleman sayısından bir eksiktir. Üç elemanda son sıra 2'dir.",a`const d = ["a", "b", "c"];
console.log(d.length, d[d.length - 1]);`,"3 c"],["`const` kutunun üstündeki etiketi sabitler, kutunun içini değil. İçine eleman koyabilirsin; ama aynı adı başka bir listeye veremezsin.",a`const d = [1];
d.push(2);
console.log(d);`,"[ 1, 2 ]"],["`of` “listenin içindekiler”, `in` ise “sıra numaraları” demektir. Çoğu zaman numarayı değil elemanın kendisini istersin.",a`for (const x of ["a", "b"]) console.log(x);
for (const i in ["a", "b"]) console.log(i);`,`a
b
0
1`]],p6:[["Noktadan sonra yazdığın ad harfi harfine aranır: `kisi.alan`, “alan” adlı bilgiyi ister. Köşeli parantez ise önce değişkenin içine bakar.",a`const kisi = { ad: "Ada" };
const alan = "ad";
console.log(kisi.alan, kisi[alan]);`,"undefined Ada"],["`b = a` yeni bir nesne yapmaz, aynı nesneye ikinci bir ad takar. Bir evin iki anahtarı gibi: hangisiyle girersen gir, aynı eşyayı değiştirirsin.",a`const a = { x: 1 };
const b = a;
b.x = 9;
console.log(a.x);`,"9"],["Nesnenin kendisi sırayla gezilen bir liste değildir. `Object.keys` adları listeye koyar; ondan sonra döngü kurabilir ya da sayabilirsin.",a`const kisi = { ad: "Ada", yas: 36 };
console.log(Object.keys(kisi));
console.log(Object.values(kisi));`,`[ 'ad', 'yas' ]
[ 'Ada', 36 ]`]],p7:[["`map` her eleman için bir sonuç üretir; ne atlar ne ekler. Üç girerse üç çıkar. Bazılarını atmak istiyorsan aradığın `filter`'dır.",a`console.log([1, 2, 3].map(n => n * 10));`,"[ 10, 20, 30 ]"],["`filter` her elemana “kalsın mı?” diye sorar. Cevap evetse eleman yeni listeye olduğu gibi girer; değiştirilmez.",a`console.log([4, 9, 2].filter(n => n > 3));`,"[ 4, 9 ]"],["Başlangıç değeri, boş kasaya önce ne koyacağındır. Vermezsen ilk eleman başlangıç sayılır; liste boşsa ortada başlangıç kalmaz ve hata çıkar.",a`console.log([].reduce((t, n) => t + n, 0));`,"0"]],p8:[["Metnin harfini yerinde değiştiremezsin; elindeki hep aynı kalır. `toUpperCase` gibi işler yeni bir metin verir, onu bir ada koymazsan kaybolur.",a`const s = "kod";
s.toUpperCase();
console.log(s, s.toUpperCase());`,"kod KOD"],["Hemen kod yazmak, adresi bilmeden yola çıkmaya benzer. Önce ne verilip ne istendiğini yaz, işi küçük parçalara böl. Sonunda boş liste, tek eleman gibi garip durumları da dene.",a`function enBuyuk(liste) {
  if (liste.length === 0) return null;   // garip durum: boş liste
  let en = liste[0];
  for (const s of liste) if (s > en) en = s;
  return en;
}
console.log(enBuyuk([3, 9, 4]), enBuyuk([7]), enBuyuk([]));`,"9 7 null"],["`split` metni verdiğin işaretin olduğu yerlerden keser, işaretin kendisini atar. `join` tersini yapar: parçaları araya işaret koyarak yapıştırır.",a`const p = "a b".split(" ");
console.log(p);
console.log(p.join("-"));`,`[ 'a', 'b' ]
a-b`]],p9:[["`finally`, işin nasıl bittiğine bakmadan yapılacak toparlamadır: “yükleniyor” yazısını kaldırmak, dosyayı kapatmak gibi.",a`try { JSON.parse("{bozuk"); }
catch { console.log("okunamadı"); }
finally { console.log("bitti"); }`,`okunamadı
bitti`],["`NaN` “bu bir sayı değil” demektir. Çoğu zaman adını yanlış yazdığın ya da hiç doldurmadığın bir değerle hesap yapmışsındır. Bulmak için hesaba giren değerleri tek tek yazdır.",a`const urun = { fiyat: 50 };
console.log(urun.fyat * 2);`,"NaN"],["Mesaj sana ne olduğunu, satır numarası da nerede olduğunu söyler. Rastgele değiştirmeye başlamadan önce ikisini oku. Sonra hatayı en küçük örnekle yeniden çıkar; küçük örnekte neden daha kolay görünür.",a`function ilkHarf(ad) { return ad[0].toUpperCase(); }
try {
  ilkHarf(undefined);        // hatayı çıkaran en küçük örnek
} catch (e) {
  console.log(e.name);       // tür: olmayan bir değerin içine bakılmış
}
console.log(ilkHarf("ece")); // ad doluyken sorun yok`,`TypeError
E`]],p10:[["Fırından ekmek beklemek gibi: `await` “hazır olunca devam et” der. Beklerken sayfa donmaz, yalnızca bu fonksiyon durur.",a`const bekle = () => new Promise(r => setTimeout(() => r("hazır"), 10));
(async () => {
  console.log(await bekle());
})();`,"hazır"],["Süre 0 olsa da iş sıraya girer. JavaScript önce elindeki kodu bitirir, sonra sıradakine bakar.",a`setTimeout(() => console.log("sonra"), 0);
console.log("önce");`,`önce
sonra`],["`Promise.all` “hepsi gelsin” demektir. Biri bile gelmezse “hepsi” artık mümkün değildir, o yüzden ötekileri beklemeden hata verir. Hepsinin sonucunu tek tek görmek için `Promise.allSettled` kullanılır.",a`Promise.all([Promise.resolve(1), Promise.reject("koptu")])
  .catch(h => console.log(h));`,"koptu"]],p11:[["`div` “bir kutu” der, `nav` “burası menü” der. Gözünle bakınca fark yoktur; ama ekran okuyucu kullanan biri menüye doğrudan atlayabilir.",a`<nav><a href="/dersler">Dersler</a></nav>
<main><h1>Döngüler</h1></main>`],["Başlıklar kitabın içindekiler sayfası gibidir: bir kitap adı, altında bölümler, onların altında konular. Yazıyı büyütmek için başlık seçme; boyutu CSS ayarlar.",a`<h1>Döngüler</h1>
<h2>for döngüsü</h2>
<h3>Adım değeri</h3>`],['Telefonda birine resmi tarif ettiğini düşün: `alt` o cümledir. “resim1” hiçbir şey anlatmaz. Yalnızca süs olan görselde `alt=""` bırakılır, okuyucu onu atlar.',a`<img src="kopek.jpg" alt="Sahilde koşan sarı köpek">`]],p12:[["Bağlı olunca yazıya tıklamak da kutuyu seçer; telefonda parmakla basmak kolaylaşır. Ekran okuyucu da kutunun ne istediğini bu bağdan öğrenir.",a`<label for="posta">E-posta</label>
<input id="posta" type="email">`],["Soru şu: sırayı değiştirirsem anlam bozulur mu? Yemek tarifinde bozulur, `ol` kullan. Alışveriş listesinde bozulmaz, `ul` yeter.",a`<ol><li>Suyu kaynat</li><li>Çayı ekle</li></ol>`],["`th` “bu hücre ötekilerin ne olduğunu söylüyor” demektir. Ekran okuyucu 36'yı okurken yanında “Yaş” der; `td` ile yazılmış başlıkta bunu yapamaz.",a`<tr><th>Ad</th><th>Yaş</th></tr>
<tr><td>Ada</td><td>36</td></tr>`]],p13:[["İki kural aynı şeyi boyamak isterse daha **özel** olan kazanır. “Bütün paragraflar” genel, “şu kimlikli paragraf” çok özeldir. Bir kuralın çalışmıyorsa çoğu zaman daha özel biri onu eziyordur.",a`p { color: gray; }
.uyari { color: red; }`],["Normalde iç boşluk ve kenarlık genişliğin üstüne eklenir: 200 yazarsın, kutu 244 olur. `border-box` ile 200 yazınca toplam 200 kalır, içerideki yer daralır.",a`.kutu { box-sizing: border-box; width: 200px; padding: 20px; border: 2px solid; }`],["Kutuyu çerçeveli bir resim gibi düşün: `padding` resimle çerçeve arasındaki boşluk, `margin` çerçeveyle yandaki resmin arası.",a`.kart { padding: 16px; margin: 24px; }`]],p14:[["Önce öğelerin hangi yöne dizildiğine bak. `justify-content` o yönde yer dağıtır, `align-items` ötekinde. Yön `column` olursa ikisinin işi yer değiştirir.",a`.menu { display: flex; justify-content: space-between; align-items: center; }`],["Üç cümle gibi oku: “yer kalırsa büyü, yer yetmezse küçül, 200 pikselden başla.” Kartlar böylece ekrana göre kendini ayarlar.",a`.kart { flex: 1 1 200px; }`],["Biri yatayda, öteki dikeyde ortalar. Dikey ortalama için kapsayıcının içerikten yüksek olması gerekir; yüksekliği yoksa ortalanacak boşluk da yoktur.",a`.sahne { display: flex; justify-content: center; align-items: center; min-height: 300px; }`]],p15:[["Bir sıra dizmek istiyorsan (menü, düğmeler) Flexbox. Hem satır hem sütun hizalı dursun istiyorsan (takvim, sayfa iskeleti) Grid. İkisini iç içe kullanabilirsin.",a`.takvim { display: grid; grid-template-columns: repeat(7, 1fr); }`],["Pastayı paylara bölmek gibi: `1fr 2fr` üç pay demektir; birinci bir, ikinci iki pay alır. Sabit genişlikler önce ayrılır, kalan paylaşılır.",a`.sayfa { display: grid; grid-template-columns: 200px 1fr 2fr; }`],["Küçük ekranda tek sütun yeter, kural azdır. Yer açıldıkça ekleme yaparsın. Tersinde büyük ekran için yazdıklarını telefonda tek tek geri alman gerekir.",a`.liste { display: grid; }
@media (min-width: 700px) { .liste { grid-template-columns: 1fr 1fr; } }`]],p16:[["`textContent` yazıyı yazı olarak koyar. `innerHTML` ise içindeki etiketleri çalışır hâle getirir; başkasının yazdığı metinde istemediğin bir kod varsa o da sayfana girer.",a`yorum.textContent = kullanicininYazdigi;`],["Biri tek öğe, öteki bir liste verir. Listeye doğrudan `textContent` yazamazsın; içinde gezip her birine ayrı yazmalısın.",a`document.querySelectorAll(".fiyat").forEach(f => {
  f.textContent = "0 TL";
});`],["`createElement` öğeyi yalnızca bellekte kurar; ekranda bir şey görünmez. Sayfaya takan adım `append`'dir. Yeni öğe görünmüyorsa önce ona bak.",a`const li = document.createElement("li");
li.textContent = "Süt";
liste.append(li);`]],p17:[["Suya atılan taş gibi: tıklama düğmede başlar, dışarı doğru yayılır. Düğme bir kartın içindeyse kartın tıklama işi de çalışır. İstemiyorsan `e.stopPropagation()` durdurur.",a`kart.onclick = () => console.log("kart");
dugme.onclick = () => console.log("düğme");
// düğmeye basınca: düğme, kart`],["Her masaya bir görevli koymak yerine kapıya bir kişi koyarsın. Tıklama yukarı yayıldığı için listeye konan tek dinleyici yeter; `e.target` hangi satıra basıldığını söyler.",a`liste.addEventListener("click", e => {
  const satir = e.target.closest("li");
  if (satir) satir.remove();
});`],["Parantez “şimdi yap” demektir. Sen ise “tıklanınca yaparsın” demek istiyorsun; o yüzden yalnızca fonksiyonun adını verirsin.",a`dugme.addEventListener("click", kaydet);`]],p18:[["Tarayıcı formu görünce kendi bildiğini yapar: veriyi gönderir ve sayfayı yeniler, yazdıkların gider. Bu satır “dur, ben ilgileneceğim” demektir.",a`form.addEventListener("submit", e => {
  e.preventDefault();
  kaydet();
});`],["Birçok kişi formu düğmeye basmadan, Enter ile gönderir. Yalnızca düğmenin tıklamasını dinlersen boş ya da hatalı alan uyarılarını da kaçırabilirsin.",a`form.addEventListener("submit", gonder);`],["Tarayıcıdaki kod kullanıcının bilgisayarında çalışır; orada her şey değiştirilebilir. Oradaki denetim hatayı erken göstermek içindir, son sözü sunucu söylemelidir.",a`// sunucudaki denetim: formdan geçmiş olsa bile yeniden bakar
function kaydet(istek) {
  const yas = Number(istek.yas);
  if (!Number.isInteger(yas) || yas < 0) return "400 yaş geçersiz";
  return "201 kaydedildi";
}
console.log(kaydet({ yas: "21" }));
console.log(kaydet({ yas: "-5" }));`,`201 kaydedildi
400 yaş geçersiz`]],p19:[["Sunucu “bulamadım” diyorsa da **cevap vermiştir**; `fetch` için iş tamamdır. Cevabın iyi olup olmadığına sen bakarsın.",a`const res = await fetch("/api/ders/99");
if (!res.ok) throw new Error("Ders bulunamadı: " + res.status);`],["`fetch` bitince elinde yalnızca zarf vardır; mektup hâlâ geliyordur. `res.json()` mektubun gelmesini bekler ve okur. İki `await` bu yüzden gerekir.",a`const res = await fetch("/api/ders/1");
const ders = await res.json();`],["Yalnızca “veri geldi” hâlini çizersen, bağlantı yavaşken boş ekran görünür ve kullanıcı bozuldu sanır. Liste boşsa da “henüz kayıt yok” demek gerekir.",a`function ekran(d) {
  if (d.yukleniyor) return "Yükleniyor...";
  if (d.hata) return "Bağlantı kurulamadı. Yeniden dene.";
  if (d.liste.length === 0) return "Henüz kayıt yok.";
  return d.liste.join(", ");
}
console.log(ekran({ yukleniyor: true }));
console.log(ekran({ hata: true }));
console.log(ekran({ liste: [] }));
console.log(ekran({ liste: ["Süt", "Ekmek"] }));`,`Yükleniyor...
Bağlantı kurulamadı. Yeniden dene.
Henüz kayıt yok.
Süt, Ekmek`]],p20:[["Aynı bilgiyi iki yere yazarsan biri er geç eski kalır. Listeyi bir yerde tut, ekranı her seferinde ondan çiz; ekrandaki yazıyı okuyup hesap yapma.",a`let isler = ["Süt al"];
isler.push("Ders çalış");
render(isler);`],["Değişkeni değiştirmek ekrana dokunmaz; ekran eski çizim olarak kalır. Bu yüzden her değişiklikten sonra çizimi yeniden çağırırsın.",a`isler = isler.filter(i => i !== silinen);
render();`],["Önce hangi bilgiyi saklayacağını bilmezsen neyi çizeceğini de bilemezsin. Veri belli olunca çizim, çizim olunca düğmeler kolaylaşır. Boş girdi gibi durumlar en sonda denenir.",a`let isler = [];                                   // 1. veri
const ciz = () => console.log(isler.join(" | ") || "liste boş"); // 2. çizim
function ekle(yazi) {                             // 3. olay
  if (yazi.trim() === "") return;                 // 4. boş girdi
  isler.push(yazi);
  ciz();
}
ciz();
ekle("Süt al");
ekle("   ");
ekle("Ders çalış");`,`liste boş
Süt al
Süt al | Ders çalış`]],p21:[["React küçük harfli adı HTML etiketi sanar. `<kart />` yazarsan tarayıcıda olmayan bir “kart” etiketi arar; `<Kart />` senin fonksiyonunu çağırır.",a`function Kart() { return <p>Merhaba</p>; }
// kullanımı: <Kart />`],["JSX aslında JavaScript'e çevrilir. Bir fonksiyon tek şey döndürebildiği için tek kök gerekir. `class` ise JavaScript'te başka bir işin sözcüğüdür, o yüzden `className` denir.",a`return (
  <>
    <h1 className="baslik">Dersler</h1>
    <img src="a.png" alt="" />
  </>
);`],["Süslü parantez “burası yazı değil, hesapla” demektir. İçine sonuç veren bir şey yazılır; `if` ya da `for` gibi sonuç vermeyen satırlar yazılamaz.",a`<p>{kullanici.ad}, {liste.length} ders bitirdi</p>`]],p22:[["Props, bileşene dışarıdan verilen sipariş fişidir. Aşçı fişi değiştirmez, ona göre pişirir. Değişmesi gereken bir şey varsa onu state olarak tutan bileşen değiştirir.",a`function Selam({ ad }) { return <p>Merhaba {ad}</p>; }
<Selam ad="Ece" />`],["`children`, kutunun içine ne koyduysan odur. Çerçeveyi bir kez yazarsın, içini her seferinde başka doldurursun.",a`function Kart({ children }) { return <div className="kart">{children}</div>; }
<Kart><p>İçerik</p></Kart>`],["İki ayrı iş var: dıştaki “JavaScript yazıyorum”, içteki “bu bir nesne” demek. Nesneyi önce bir ada koyarsan tek süslü parantez kalır.",a`const stil = { color: "red" };
<p style={stil}>Uyarı</p>`]],p23:[["React ekranı ne zaman yeniden çizeceğini bilemez; `setSayi` ona haber verir. Sıradan değişkeni değiştirirsen değer değişir ama kimse ekrana söylemez.",a`const [sayi, setSayi] = useState(0);
<button onClick={() => setSayi(sayi + 1)}>{sayi}</button>`],["Aynı tıklamada `sayi` hep eski değerdir. İki kez `setSayi(sayi + 1)` yazarsan ikisi de 0 + 1 der, sonuç 1 olur. `s => s + 1` ise en son değeri alır, sonuç 2 olur.",a`setSayi(s => s + 1);
setSayi(s => s + 1);`],["Parantez, “tıklanınca” değil “şimdi, ekranı çizerken” çalıştırır. Düğmeye basılmadan kayıt yapılmış olur. Değer göndereceksen işi ok fonksiyonuyla sar.",a`<button onClick={() => sil(ders.id)}>Sil</button>`]],p24:[["`key` her satırın yaka kartıdır. Kart olarak sıra numarası verirsen ilk satır silinince herkesin numarası kayar; ikinci satıra yazılan yazı yanlış satırda kalabilir.",a`{dersler.map(d => <li key={d.id}>{d.ad}</li>)}`],["`&&` soldaki “hayır” sayılıyorsa onu olduğu gibi verir. Boş listede o değer 0'dır ve React 0'ı ekrana yazar. `> 0` ekleyince değer `false` olur, `false` ise çizilmez.",a`{liste.length > 0 && <Liste veri={liste} />}`],["Kullanıcı bomboş bir ekrana bakınca bozuldu mu, bekliyor mu, yoksa kayıt mı yok bilemez. Her durum için bir cümle yaz.",a`if (yukleniyor) return <p>Yükleniyor…</p>;
if (liste.length === 0) return <p>Henüz ders yok.</p>;`]],p25:[["Kutuda ne yazacağına React karar verir: harf basılır, state değişir, kutu yeni değerle çizilir. `value` verip `onChange` yazmazsan kutuya hiçbir şey yazılamaz.",a`<input value={ad} onChange={e => setAd(e.target.value)} />`],["React “aynı liste mi, yeni liste mi?” diye bakar. `push` aynı listenin içini doldurur, liste aynı göründüğü için ekran değişmez. Üç nokta eskileri yeni bir listeye taşır.",a`setEtiketler([...etiketler, yeni]);`],["Toplamı ayrı saklarsan listeyi değiştirip toplamı unutabilirsin. Her çizimde listeden hesaplarsan ikisi hiçbir zaman ayrı düşmez.",a`const toplam = sepet.reduce((t, u) => t + u.fiyat, 0);`]],p26:[["Dizi “şunlar değişirse yeniden yap” listesidir. Boş liste: değişecek bir şey yok, bir kez yap. Liste hiç yoksa: her çizimden sonra yap.",a`useEffect(() => { dersiGetir(id); }, [id]);`],["Gövde her çizimde baştan çalışır. Veri gelir, state değişir, ekran yeniden çizilir, yeniden istek gider… Bu halka hiç bitmez. `useEffect` isteği yalnızca söylediğin zaman yapar.",a`useEffect(() => {
  fetch("/api/dersler").then(r => r.json()).then(setDersler);
}, []);`],["Odadan çıkarken ışığı kapatmak gibi. Zamanlayıcıyı durdurmazsan bileşen ekrandan gitse de çalışmayı sürdürür; her açılışta bir tane daha eklenir.",a`useEffect(() => {
  const z = setInterval(ilerlet, 1000);
  return () => clearInterval(z);
}, []);`]],p27:[["Yan yana iki bileşen birbirinin içini göremez. Ortak bilgiyi ikisinin de bağlı olduğu üst bileşende tutarsan ikisi de aynı değeri alır.",a`function Sayfa() {
  const [secili, setSecili] = useState(null);
  return <><Liste onSec={setSecili} /><Detay id={secili} /></>;
}`],["Çocuk, ebeveynin kutusunu kendisi açamaz; ama ebeveyn ona bir zil verebilir. Çocuk zili çalar (`onSec(id)`), değişikliği ebeveyn yapar.",a`function Satir({ id, onSec }) {
  return <button onClick={() => onSec(id)}>Seç</button>;
}`],["Veri hep yukarıdan geldiği için yanlış bir değer gördüğünde nereye bakacağın bellidir: bir üst bileşene. İki yönlü olsaydı değeri kimin değiştirdiğini aramak gerekirdi.",a`function Ust() {
  const [sayi, setSayi] = useState(0);
  return <Dugme deger={sayi} artir={() => setSayi(sayi + 1)} />;
}
function Dugme({ deger, artir }) {          // değer yukarıdan geldi
  return <button onClick={artir}>{deger}</button>; // olay yukarı gidiyor
}`]],p28:[["Sepette ekle, çıkar, boşalt, indirim uygula… Her biri birkaç bilgiyi birlikte değiştiriyorsa kurallar koda dağılır. Reducer hepsini tek yerde toplar; bileşen yalnızca “ne oldu” der.",a`dispatch({ type: "ekle", urun });`],["Saf demek hesap makinesi gibi demek: aynı tuşlara basınca hep aynı sonuç. React onu iki kez çağırabilir; içinde istek göndermek ya da listeyi değiştirmek bu yüzden sorun çıkarır.",a`const azalt = (s, a) => a.type === "ekle" ? s + 1 : s;
console.log(azalt(1, { type: "ekle" }), azalt(1, { type: "ekle" }));`,"2 2"],["Üç nokta eski bilgilerin hepsini yeni nesneye döker, sonra yazılan `adet` eskisinin üstüne geçer. Sıra önemli: üç nokta sonda olsaydı eski adet geri gelirdi.",a`const u = { ad: "Kalem", adet: 1 };
console.log({ ...u, adet: u.adet + 1 });
console.log(u.adet);`,`{ ad: 'Kalem', adet: 2 }
1`]],p29:[["Üst kattan alt kata bir mektubu herkesin elinden geçirerek indirmek gibi. Aradakiler mektubu okumaz, yalnızca taşır. Context, mektubu ilan panosuna asar; isteyen okur.",a`const Tema = createContext("açık");
<Tema.Provider value="koyu"><Sayfa /></Tema.Provider>
// içeride: const tema = useContext(Tema);`],["Aynı tarifle iki kişi kek yaparsa iki ayrı kek olur. Custom hook tariftir: kullanan her bileşenin kendi değeri vardır.",a`const [menuAcik, menuDegis] = useAcKapa();
const [pencereAcik, pencereDegis] = useAcKapa(); // ayrı değer`],["React hook'ları adlarıyla değil çağrılma **sırasıyla** tanır. `if` içine koyarsan bir çizimde atlanır, sonrakilerin sırası kayar ve değerler karışır.",a`const [ad, setAd] = useState("");
if (!acik) return null; // koşul, hook'lardan sonra`]],p30:[["`sort` yeni liste vermez, elindeki listeyi karıştırır. React'in tuttuğu listeyi habersiz değiştirmiş olursun. Önce üç noktayla kopyala, kopyayı sırala.",a`const a = [3, 1, 2];
const b = [...a].sort((x, y) => x - y);
console.log(a, b);`,"[ 3, 1, 2 ] [ 1, 2, 3 ]"],["Sakladığın iki şey yeter: bütün kurslar ve arama kutusundaki yazı. Süzülmüş liste bu ikisinden her zaman yeniden çıkar; saklarsan eskime tehlikesi doğar.",a`const gorunen = kurslar.filter(k => k.ad.includes(arama));`],["Bu dört soru seni gereksiz state'ten korur. Çoğu özellikte asıl saklanacak bilgi tek bir şeydir: seçili numara, yazılan metin ya da açık mı kapalı mı.",a`// Sekmeler: saklanacak tek bilgi, seçili sekmenin numarası
const [secili, setSecili] = useState(0);
const icerik = sekmeler[secili].icerik;     // hesaplanır, saklanmaz
<button onClick={() => setSecili(1)}>İkinci sekme</button>`]],p31:[["Sınıftaki herkesin herkesle tokalaşması gibi. 10 kişide yaklaşık 100, 100 kişide 10 000 adım. Liste büyüdükçe iş, listeden çok daha hızlı büyür.",a`let adim = 0;
for (let i = 0; i < 10; i++)
  for (let j = 0; j < 10; j++) adim++;
console.log(adim);`,"100"],["`includes` aradığını bulana kadar listeye baştan bakar. `Set` ise dizinli bir dolap gibidir; nerede olduğunu hesaplar ve doğrudan oraya gider.",a`const s = new Set([5, 8, 13]);
console.log(s.has(8));`,"true"],["Notlarını önceden fişlere yazarsan masada yer kaplar ama ararken zaman kazanırsın. Bellek harcayıp süre kazanmak budur.",a`const sayilar = [4, 7, 2, 7];
const gorulen = new Set();      // ek yer kaplıyor
for (const s of sayilar) {
  if (gorulen.has(s)) console.log("tekrar eden:", s); // tek bakışta
  gorulen.add(s);
}`,"tekrar eden: 7"]],p32:[['Düz nesnede bütün anahtarlar yazıya çevrilir: 1 ile `"1"` aynı olur. `Map` ikisini ayrı tutar, kaç kayıt olduğunu da `size` ile hemen söyler.',a`const m = new Map([[1, "sayı"], ["1", "yazı"]]);
console.log(m.size, m.get(1));`,"2 sayı"],["Her harf için bir çizik atmak gibi. `|| 0` ilk karşılaşmada devreye girer: henüz çizik yoksa 0'dan başla.",a`const sayim = new Map();
for (const h of "kek") sayim.set(h, (sayim.get(h) || 0) + 1);
console.log(sayim.get("k"));`,"2"],["Aynı gruba girecekler için aynı çıkan bir etiket ara. “kasa” ile “saka” aynı harflerden oluşur; harflerini sıralarsan ikisi de aynı etiketi alır.",a`const imza = s => [...s].sort().join("");
console.log(imza("kasa"), imza("saka"));`,"aaks aaks"]],p33:[["Bir kitaplığın iki ucundan başlayıp ortaya yürüyen iki kişi düşün. Her adımda birinin ilerlemesi yeter; her kitabı her kitapla karşılaştırmazsın.",a`const s = "kayak";
let i = 0, j = s.length - 1;
while (i < j && s[i] === s[j]) { i++; j--; }
console.log(i >= j);`,"true"],["Sayılar küçükten büyüğe dizili. Sağdaki zaten kalanların en büyüğü, onu oynatmak toplamı küçültür. Toplamı büyütmek için soldakini bir büyüğüne taşırsın.",a`const d = [1, 3, 5, 8, 11], hedef = 13;
let sol = 0, sag = d.length - 1;
while (sol < sag) {
  const t = d[sol] + d[sag];
  console.log(d[sol], "+", d[sag], "=", t);
  if (t === hedef) break;
  if (t < hedef) sol++; else sag--;
}`,`1 + 11 = 12
3 + 11 = 14
3 + 8 = 11
5 + 8 = 13`],["Sıralı iki deste kartı birleştirirken yalnızca üstteki ikisine bakar, küçüğünü alırsın. Her kart bir kez alınır; toplam iş iki destenin kart sayısı kadardır.",a`const a = [1, 4, 9], b = [2, 3, 10], c = [];
let i = 0, j = 0;
while (i < a.length || j < b.length) {
  if (j === b.length || a[i] <= b[j]) c.push(a[i++]);
  else c.push(b[j++]);
}
console.log(c.join(" "));`,"1 2 3 4 9 10"]],p34:[["Soruda “yan yana”, “arka arkaya” gibi bir söz ve “en uzun” ya da “en büyük” varsa bunu dene. Bakılan parça bir pencere gibi kayar; her seferinde baştan toplanmaz.",a`// yan yana 3 günün en yüksek toplamı
const satis = [2, 5, 1, 8, 3];
let pencere = 2 + 5 + 1, en = pencere;
for (let i = 3; i < satis.length; i++) {
  pencere += satis[i] - satis[i - 3];  // yeni gün girer, eski gün çıkar
  en = Math.max(en, pencere);
}
console.log(en);`,"14"],["Üç kişilik bankta biri kalkıp biri otururken herkesi yeniden tartmazsın: oturanı ekler, kalkanı düşersin.",a`const d = [2, 5, 1, 8], k = 3;
let t = d[0] + d[1] + d[2];
t += d[3] - d[0];
console.log(t);`,"14"],["İç içe döngü görünce n² sanma. İki uç da geri dönmez; her biri listeyi en fazla bir kez geçer. Toplam adım en çok 2n olur.",a`// toplamı 7'yi geçmeyen en uzun parça
const d = [3, 1, 2, 5, 1, 1];
let sol = 0, toplam = 0, en = 0, adim = 0;
for (let sag = 0; sag < d.length; sag++) {
  toplam += d[sag]; adim++;
  while (toplam > 7) { toplam -= d[sol++]; adim++; }
  en = Math.max(en, sag - sol + 1);
}
console.log("en uzun:", en, "adım:", adim, "eleman:", d.length);`,"en uzun: 3 adım: 9 eleman: 6"]],p35:[["Yığın üst üste konan tabaklardır: en son koyduğunu ilk alırsın. Kuyruk ekmek sırasıdır: ilk gelen ilk çıkar.",a`const d = [1, 2, 3];
console.log(d.pop(), d.shift());`,"3 1"],["Sıradan ilk kişi çıkınca arkadaki herkes bir adım kayar. On kişide fark etmez, yüz binde her çıkarma yavaşlar.",a`const kuyruk = ["Ece", "Can", "Ali"];
let bas = 0;
console.log(kuyruk[bas++]); // kimse kaymadı, yalnızca numara ilerledi
console.log(kuyruk[bas++]);
console.log("bekleyen:", kuyruk.length - bas);`,`Ece
Can
bekleyen: 1`],["Boy sırasında, önünde kendinden uzunu bekleyenler birikir. Uzun biri gelince beklediğini bulanlar yığından çıkar. Herkes bir kez girip bir kez çıktığı için iş n kadar olur.",a`const d = [2, 1, 5], sonuc = [-1, -1, -1], y = [];
d.forEach((x, i) => {
  while (y.length && d[y.at(-1)] < x) sonuc[y.pop()] = x;
  y.push(i);
});
console.log(sonuc);`,"[ 5, 5, -1 ]"]],p36:[["İç içe geçen kutuları açmak gibi: her seferinde daha küçük bir kutu açarsın ve en küçükte durursun. Durma satırı yoksa ya da kutu küçülmüyorsa program çöker.",a`const f = n => n <= 1 ? 1 : n * f(n - 1);
console.log(f(4));`,"24"],["Bulduğun cevabı deftere yazarsın; aynı soru gelince hesaplamaz, deftere bakarsın. Fonksiyonun cevabı hep aynı olmalı, yoksa defterdeki bilgi yanlış kalır.",a`const defter = {};
const fib = n => n < 2 ? n : defter[n] ??= fib(n - 1) + fib(n - 2);
console.log(fib(50));`,"12586269025"],["`fib(5)`, `fib(3)`'ü iki kez, `fib(2)`'yi üç kez baştan hesaplar. Sayı büyüdükçe tekrarlar katlanır.",a`let cagri = 0;
const fib = n => { cagri++; return n < 2 ? n : fib(n - 1) + fib(n - 2); };
fib(20);
console.log(cagri);`,"21891"]],p37:[["Sözlükte ortayı açıp sözcüğün hangi yarıda olduğuna bakmak gibi. Sözlük karışıksa yarısını atamazsın. Her bakışta yarısı gittiği için bir milyon kayıtta yaklaşık 20 adım yeter.",a`console.log(Math.ceil(Math.log2(1000000)));`,"20"],["Listede üç tane 5 varsa ortadakine denk gelebilirsin. İlkini istiyorsan “buldum ama solda bir tane daha olabilir” deyip sol yarıya bakmayı sürdürürsün.",a`const d = [1, 5, 5, 5, 9];
let sol = 0, sag = d.length - 1, ilk = -1;
while (sol <= sag) {
  const o = (sol + sag) >> 1;
  if (d[o] >= 5) { if (d[o] === 5) ilk = o; sag = o - 1; } else sol = o + 1;
}
console.log(ilk);`,"1"],["“En az kaç kamyon yeter?” sorusunda 5 yetiyorsa 6 da yeter. Cevaplar bir noktaya kadar hep “yetmez”, sonra hep “yeter” olduğu için ortadan deneyip yarısını atabilirsin.",a`// 47 kutu, kamyon başına 10 kutu: en az kaç kamyon?
const yeter = (k) => k * 10 >= 47;
let az = 1, cok = 47;
while (az < cok) {
  const orta = Math.floor((az + cok) / 2);
  console.log(orta, yeter(orta) ? "yeter" : "yetmez");
  if (yeter(orta)) cok = orta; else az = orta + 1;
}
console.log("cevap:", az);`,`24 yeter
12 yeter
6 yeter
3 yetmez
5 yeter
4 yetmez
cevap: 5`]],p38:[["`sort` sayıları yazıya çevirip harf harf karşılaştırır. Yazı olarak “10”, “9”dan öncedir çünkü 1, 9'dan önce gelir. Sayı olarak karşılaştırmasını senin söylemen gerekir.",a`console.log([10, 9, 1].sort());
console.log([10, 9, 1].sort((a, b) => a - b));`,`[ 1, 10, 9 ]
[ 1, 9, 10 ]`],["Tek elemanlı liste zaten sıralıdır. Listeyi tek kalana kadar bölersin, sonra sıralı parçaları birleştire birleştire geri çıkarsın. Birleştirmek kolaydır, çünkü yalnızca en öndekilere bakılır.",a`function sirala(d) {
  if (d.length < 2) return d;            // tek eleman zaten sıralı
  const orta = d.length >> 1, a = sirala(d.slice(0, orta)), b = sirala(d.slice(orta));
  const c = [];
  while (a.length && b.length) c.push(a[0] <= b[0] ? a.shift() : b.shift());
  return [...c, ...a, ...b];
}
console.log(sirala([5, 2, 8, 1]).join(" "));`,"1 2 5 8"],["`||` soldaki 0 ise sağa geçer; 0 ise “eşit” demektir. Yani adetler eşitse ada bakılır, değilse ada hiç sıra gelmez.",a`const d = [{ ad: "b", n: 1 }, { ad: "a", n: 1 }, { ad: "c", n: 5 }];
d.sort((x, y) => y.n - x.n || x.ad.localeCompare(y.ad));
console.log(d.map(x => x.ad).join(" "));`,"c a b"]],p39:[["Dizi numaralı koltuklar, bağlı liste el ele tutuşan çocuklardır. Araya biri girince yalnızca iki el değişir; ama beşinci çocuğu bulmak için baştan saymak gerekir.",a`const c = { ad: "Can", sonraki: null }, a = { ad: "Ali", sonraki: c };
// Ali ile Can'ın arasına Ece giriyor: iki bağ yeter
const e = { ad: "Ece", sonraki: a.sonraki };
a.sonraki = e;
for (let n = a; n; n = n.sonraki) console.log(n.ad);`,`Ali
Ece
Can`],["Zincirde bir halkayı çevirirken elinden bırakırsan geri kalanı düşer. Önce sonrakini tutarsın, sonra bağlantıyı çevirirsin.",a`let bas = { d: 1, s: { d: 2, s: { d: 3, s: null } } }, onceki = null;
while (bas) { const sonra = bas.s; bas.s = onceki; onceki = bas; bas = sonra; }
console.log(onceki.d, onceki.s.d);`,"3 2"],["Koşu pistinde biri iki kat hızlı koşarsa: yol bitince yavaş olan tam ortadadır. Pist yuvarlaksa hızlı olan yavaşa arkadan yetişir; demek ki döngü vardır.",a`let bas = null;
for (const s of [5, 4, 3, 2, 1]) bas = { s, sonraki: bas }; // 1-2-3-4-5
let yavas = bas, hizli = bas;
while (hizli && hizli.sonraki) {
  yavas = yavas.sonraki;            // bir adım
  hizli = hizli.sonraki.sonraki;    // iki adım
}
console.log("ortadaki:", yavas.s);`,"ortadaki: 3"]],p40:[["DFS bir koridorun sonuna kadar gidip geri döner; en son gördüğü kapıya önce girer (yığın). BFS önce yakındaki bütün kapılara bakar; ilk gördüğüne önce girer (kuyruk).",a`const yol = { A: ["B", "C"], B: ["D"], C: [], D: [] };
function gez(al) {
  const bekleyen = ["A"], sira = [];
  while (bekleyen.length) {
    const n = bekleyen[al]();
    sira.push(n);
    bekleyen.push(...yol[n]);
  }
  return sira.join(" ");
}
console.log("BFS (baştan al):", gez("shift"));
console.log("DFS (sondan al):", gez("pop"));`,`BFS (baştan al): A B C D
DFS (sondan al): A C B D`],["BFS önce 1 adım, sonra 2 adım uzaktakilere bakar. Bir yere ilk ulaştığında daha kısa bir yol olamaz; olsaydı daha önce ulaşırdı.",a`const g = { a: ["b", "c"], b: ["d"], c: ["d"], d: [] };
const u = { a: 0 }, k = ["a"];
for (const x of k) for (const y of g[x]) if (!(y in u)) { u[y] = u[x] + 1; k.push(y); }
console.log(u.d);`,"2"],["A'dan B'ye, B'den yine A'ya yol varsa işaret koymadan gezen sonsuza kadar gidip gelir. Girdiğin odanın kapısına çarpı atarsın, çarpılıya bir daha girmezsin.",a`const yol = { A: ["B"], B: ["A", "C"], C: [] }; // B'den A'ya dönüş var
const girildi = new Set();
function gez(oda) {
  if (girildi.has(oda)) return console.log(oda, "zaten gezildi");
  girildi.add(oda);
  console.log(oda);
  yol[oda].forEach(gez);
}
gez("A");`,`A
B
A zaten gezildi
C`]],p41:[["İlk rakam grubu söyler: 2 ile başlayan “oldu”, 4 ile başlayan “istekte sorun var”, 5 ile başlayan “sorun sunucuda”. Kodun tamamını unutsan bile ilk rakam nereye bakacağını gösterir.",a`const grup = { 2: "oldu", 4: "istekte sorun var", 5: "sorun sunucuda" };
for (const kod of [201, 404, 500]) {
  console.log(kod, grup[Math.floor(kod / 100)]);
}`,`201 oldu
404 istekte sorun var
500 sorun sunucuda`],["Yol isim, metot fiildir: “5 numaralı kurs” ve “sil”. Bu yüzden yola `/kursSil` gibi fiil yazılmaz; aynı yol farklı metotlarla farklı iş yapar.",a`GET    /kurslar/5   → oku
DELETE /kurslar/5   → sil`],["404'te kapı yoktur. 405'te kapı vardır ama senin kullandığın biçimde açılmaz: örneğin okunabilen bir adrese silme isteği gönderirsin.",a`const yollar = { "/dersler": ["GET", "POST"] };
function durum(metot, yol) {
  if (!yollar[yol]) return 404;                 // kapı yok
  if (!yollar[yol].includes(metot)) return 405; // kapı var, böyle açılmaz
  return 200;
}
console.log(durum("GET", "/dersler"));
console.log(durum("DELETE", "/dersler"));
console.log(durum("GET", "/derzler"));`,`200
405
404`]],p42:[["401'de kapıdaki görevli “kimsin?” der; giriş yapınca geçebilirsin. 403'te seni tanır ama “bu odaya giremezsin” der; yeniden giriş yapmak işe yaramaz.",a`function sil(kullanici) {
  if (!kullanici) return "401 önce giriş yap";
  if (kullanici.rol !== "yonetici") return "403 buna yetkin yok";
  return "200 silindi";
}
console.log(sil(null));
console.log(sil({ ad: "Ece", rol: "ogrenci" }));
console.log(sil({ ad: "Can", rol: "yonetici" }));`,`401 önce giriş yap
403 buna yetkin yok
200 silindi`],["Tarayıcıdaki denetim, kapının dışına asılmış bir tabeladır. İsteği tarayıcı kullanmadan gönderen biri tabelayı hiç görmez. Kapının kilidi sunucudadır.",a`const fiyatlar = { kalem: 20 };
// fiyatı istekten almaz, kendi kaydından okur
function siparis(istek) {
  const adet = Number(istek.adet);
  if (!(istek.urun in fiyatlar) || !(adet >= 1)) return "400 geçersiz";
  return "tutar " + fiyatlar[istek.urun] * adet;
}
console.log(siparis({ urun: "kalem", adet: 3, fiyat: 1 }));
console.log(siparis({ urun: "kalem", adet: -3 }));`,`tutar 60
400 geçersiz`],["Havaalanındaki sıralı kontroller gibi: bilet, güvenlik, pasaport. Her görevli ya “geç” der ya da seni orada durdurur. Geçen, sonraki göreve ulaşır.",a`const kimlik = (istek, sonraki) => istek.ad ? sonraki() : "401";
console.log(kimlik({ ad: "Ece" }, () => "200"));
console.log(kimlik({}, () => "200"));`,`200
401`]],p43:[["SHA-256 çok hızlıdır; parola tahmin eden için de öyle. Yavaş yöntemler her denemeyi pahalı yapar. Tuz ise her kullanıcıya ayrı eklenen rastgele bir parçadır; aynı parolayı kullanan iki kişinin kaydı farklı görünür.",a`const { pbkdf2Sync } = require("crypto");
const ozet = (parola, tuz) =>
  pbkdf2Sync(parola, tuz, 100000, 32, "sha256").toString("hex").slice(0, 12);
const ece = ozet("elma123", "tuz-ece"), can = ozet("elma123", "tuz-can");
console.log("aynı parola, kayıtlar aynı mı?", ece === can);
console.log("Ece doğru yazınca:", ozet("elma123", "tuz-ece") === ece);`,`aynı parola, kayıtlar aynı mı? false
Ece doğru yazınca: true`],["Mektubun üstündeki mühür gibi: mührü yalnızca anahtarı olan basabilir, mektup değişirse mühür tutmaz. Ama zarf açıktır, içini herkes okuyabilir.",a`const { createHmac } = require("crypto");
const muhur = (m) => createHmac("sha256", "gizli-anahtar").update(m).digest("hex");
const mektup = "kullanici=ece", imza = muhur(mektup);
console.log("mektup aynı:", muhur("kullanici=ece") === imza);
console.log("mektup değişmiş:", muhur("kullanici=can") === imza);`,`mektup aynı: true
mektup değişmiş: false`],["base64url bir kilit değil, yalnızca başka bir yazım biçimidir; herkes geri çevirebilir. İçine parola ya da özel bilgi yazma.",a`const govde = Buffer.from('{"ad":"Ece"}').toString("base64url");
console.log(Buffer.from(govde, "base64url").toString());`,'{"ad":"Ece"}']],p44:[["Cümle gibi oku: şunları göster, şu tablodan, şu koşula uyanları, şöyle grupla, grupları süz, şöyle sırala, şu kadarını ver. Hepsi zorunlu değildir ama sıra değişmez.",a`SELECT ad FROM ogrenciler WHERE yas > 20 ORDER BY ad LIMIT 3;`],["`NULL` “bilmiyorum” demektir. “Bilmediğim şehir, bilmediğim şehre eşit mi?” sorusunun cevabı da “bilmiyorum” olur; WHERE ise yalnızca “evet”leri alır.",a`SELECT NULL = NULL, NULL IS NULL;`,"|1"],["“Şu listede var mı?” diye sorar. Arka arkaya `sehir = … OR sehir = …` yazmanın kısa yoludur; liste uzasa da sorgu okunur kalır. Varsa 1, yoksa 0 çıkar.",a`SELECT 'İzmir' IN ('Ankara', 'İzmir');`,"1"]],p45:[["WHERE kapıda, gruplar kurulmadan önce seçer. HAVING masalar kurulduktan sonra masalara bakar: “3 kişiden kalabalık masalar”. Kişi sayısı gruplamadan önce bilinmediği için WHERE'e yazılamaz.",a`SELECT sehir, COUNT(*) FROM ogrenciler
WHERE yas > 18
GROUP BY sehir
HAVING COUNT(*) >= 3;`],["Yıldız “satırları say” demektir, içine bakmaz. Sütun adı yazarsan “bu bilgisi dolu olanları say” olur.",a`SELECT COUNT(*), COUNT(tel) FROM (SELECT '555' AS tel UNION ALL SELECT NULL);`,"2|1"],["Her gruptan tek satır çıkar. Ankara grubunda 5 öğrenci varken “ad” istersen hangisini yazsın? Ya gruplanan sütunu ya da grubu özetleyen bir hesabı istersin.",a`SELECT sehir, AVG(yas) FROM ogrenciler GROUP BY sehir;`]],p46:[["Davetli listesiyle hediye listesini yan yana koy. INNER yalnızca hediyesi olanları verir. LEFT bütün davetlileri verir, hediyesi olmayanın yanı boş (NULL) kalır.",a`SELECT o.ad, k.kurs_id
FROM ogrenciler o LEFT JOIN kayitlar k ON k.ogrenci_id = o.id;`],["Bir öğrenci birçok kursa, bir kurs birçok öğrenciye bağlı. Tek hücreye liste yazmak yerine her eşleşmeyi ayrı satır yaparsın: “3 numaralı öğrenci, 7 numaralı kursta”.",a`CREATE TABLE kayitlar (ogrenci_id INTEGER, kurs_id INTEGER, PRIMARY KEY (ogrenci_id, kurs_id));`],["LEFT JOIN eşi olmayanın yanını boş bırakır. Yanı boş olanları seçince “hiç kaydı olmayanlar” kalır.",a`SELECT o.ad FROM ogrenciler o
LEFT JOIN kayitlar k ON k.ogrenci_id = o.id
WHERE k.ogrenci_id IS NULL;`]],p47:[["WHERE'i unutursan ya da yanlış yazarsan bütün tablo değişir ve çoğu zaman geri dönüş yoktur. Önce SELECT ile bak: gelen satırlar gerçekten silmek istediklerin mi?",a`SELECT * FROM kurslar WHERE fiyat = 0;
-- doğruysa: DELETE FROM kurslar WHERE fiyat = 0;`],["Para gönderirken bir hesaptan düşüp ötekine eklemek iki ayrı adımdır. Arada elektrik kesilirse para kaybolur. İşlem “ikisi de olsun ya da hiçbiri olmasın” der.",a`BEGIN;
UPDATE hesap SET bakiye = bakiye - 50 WHERE id = 1;
UPDATE hesap SET bakiye = bakiye + 50 WHERE id = 2;
COMMIT;`],["Yazmazsan değerler tablodaki sıraya göre yerleşir. Tabloya yeni sütun eklenince ya sorgu hata verir ya da değer yanlış yere gider.",a`INSERT INTO kurslar (baslik, fiyat) VALUES ('SQL', 0);`]],p48:[["Uygulamadaki kural, kapılardan birindeki görevlidir; başka kapıdan giren onu görmez. Veritabanındaki kural kasanın kendisindedir, hangi yoldan gelinirse gelinsin çalışır.",a`CREATE TABLE uyeler (posta TEXT NOT NULL UNIQUE, yas INTEGER CHECK (yas >= 0));`],["İndeks kitabın arkasındaki dizindir. Aradığını hızlı bulursun; ama her yeni sayfada dizini de güncellemek gerekir. Hiç aranmayan sütuna dizin yapmak boşa iştir.",a`const kayitlar = [], sehreGore = new Map();
let is = 0;
function ekle(k) {
  kayitlar.push(k); is++;                       // tabloya yaz
  if (!sehreGore.has(k.sehir)) sehreGore.set(k.sehir, []);
  sehreGore.get(k.sehir).push(k); is++;         // dizine de yaz
}
ekle({ ad: "Ece", sehir: "İzmir" });
ekle({ ad: "Can", sehir: "Ankara" });
console.log("2 kayıt için yazma:", is);
console.log("arama:", sehreGore.get("İzmir")[0].ad);`,`2 kayıt için yazma: 4
arama: Ece`],["Veritabanına “bunu nasıl yapacaksın?” diye sorarsın. SQLite `SCAN` diyorsa bütün tabloyu okuyacak, `SEARCH … USING INDEX` diyorsa dizini kullanacak demektir.",a`EXPLAIN QUERY PLAN SELECT * FROM kurslar WHERE kategori = 'veri';`]],p49:[["Küçük bir masada en çok kullandığın kitaplar durur. Yeni kitaba yer açmak için en uzun süredir dokunmadığını kaldırırsın; ona yakında gerek duyma olasılığın en azdır.",a`const masa = new Map(), YER = 2;
function kullan(kitap) {
  masa.delete(kitap);
  masa.set(kitap, true);                 // en sona: yeni kullanıldı
  if (masa.size > YER) masa.delete(masa.keys().next().value); // en eski gider
  console.log([...masa.keys()].join(", "));
}
["Roman", "Sözlük", "Roman", "Atlas"].forEach(kullan);`,`Roman
Roman, Sözlük
Sözlük, Roman
Roman, Atlas`],["Kod saati kendisi okursa “bir dakika sonra ne olur?”u denemek için bir dakika beklersin. Saati dışarıdan verirsen testte istediğin anı söylersin.",a`const doldu = (basla, simdi) => simdi - basla > 60;
console.log(doldu(0, 61));`,"true"],["Kitabın 900. sayfasına, ilk 899'u tek tek çevirerek gitmek gibi. İmleç ayraçtır: “kaldığım numaradan sonrasını ver” dersin, öncekiler okunmaz.",a`SELECT * FROM kurslar WHERE id > 120 ORDER BY id LIMIT 20;`]],p50:[["Değeri SQL cümlesinin içine yapıştırırsan, yazılan metin cümlenin parçası olabilir. Yer tutucuda cümle önceden bellidir; gelen değer ne olursa olsun yalnızca değer sayılır.",a`db.prepare("SELECT * FROM kurslar WHERE kategori = ?").all(kategori);`],["Ucuz denetimler önce yapılır: bozuk istek için veritabanını yormazsın. Yetki, veriye dokunmadan önce sorulur; yoksa izni olmayan biri değişiklik yapmış olur.",a`function istek(govde, kullanici) {
  let veri;
  try { veri = JSON.parse(govde); } catch { return "400 okunamadı"; }
  if (!veri.ad) return "400 ad eksik";
  if (!kullanici) return "401 giriş gerekli";
  return "201 kaydedildi: " + veri.ad;      // veritabanı en sonda
}
console.log(istek("{ad", "ece"));
console.log(istek('{"ad":""}', "ece"));
console.log(istek('{"ad":"Defter"}', null));
console.log(istek('{"ad":"Defter"}', "ece"));`,`400 okunamadı
400 ad eksik
401 giriş gerekli
201 kaydedildi: Defter`],["Hiç öğrencisi olmayan kurs da LEFT JOIN'de bir satırla gelir; öğrenci kısmı boştur. Yıldız satırı saydığı için 1 der, sütun ise boşu saymadığı için doğru cevabı, 0'ı verir.",a`SELECT COUNT(*), COUNT(k.id) FROM (SELECT 1 AS x) LEFT JOIN (SELECT 1 AS id WHERE 0) k;`,"1|0"]]})})(typeof window<"u"?window:globalThis);
