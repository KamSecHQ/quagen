/* assets/js/curriculum.js */
window.KD_CURRICULUM=[{id:"p1",no:1,title:"Değişkenler & Veri Tipleri",short:"Değişkenler",goal:"Veriyi isimlendirmeyi, tiplerini tanımayı ve metin birleştirmeyi öğren.",concepts:["let / const","string · number · boolean","typeof","template literal"],predict:{code:`let a = 5;
let b = "5";
console.log(a + b);`,options:["10","55","Hata verir","NaN"],answer:1,why:'Bir taraf string olduğunda + operatörü toplama değil birleştirme yapar: 5 metne çevrilir ve "55" oluşur.'},example:{title:"Bir kullanıcı kartı oluşturmak",code:`const isim = "Deniz";
let yas = 21;
yas = yas + 1;
const mesaj = \`\${isim} \${yas} yaşında\`;
console.log(mesaj);
console.log(typeof yas);`,steps:[{lines:[1],text:'const: değeri bir daha değişmeyecek bir isim. "Deniz" bir string (metin).'},{lines:[2],text:"let: değeri sonradan değişebilir. 21 bir number."},{lines:[3],text:"Sağ taraf önce hesaplanır (21 + 1 = 22), sonra yas'a atanır. const olsaydı burada hata alırdık."},{lines:[4],text:"Backtick (`) ile template literal: ${...} içine yazılan değer metne gömülür."},{lines:[5,6],text:'Çıktı: "Deniz 22 yaşında" ve "number". typeof bir değerin tipini metin olarak verir.'}]},challenges:[{id:"p1c1",kind:"Değiştir",title:"Selamlama",fn:"selamla",prompt:'`selamla(isim)` fonksiyonu verilen isimle **"Merhaba, İSİM!"** metnini döndürsün. KAM\'in anlattığı örnekteki template literal yapısını kullan.',starter:`function selamla(isim) {
  // template literal kullan: \`...\${isim}...\`
  return "";
}
`,tests:[{args:["Ayşe"],expected:"Merhaba, Ayşe!"},{args:["Mert"],expected:"Merhaba, Mert!"},{args:[""],expected:"Merhaba, !"}],hints:["Döndürmen gereken metnin hangi kısmı sabit, hangi kısmı değişken?","Template literal backtick ile yazılır: `Merhaba, ${...}!`","return `Merhaba, ${isim}!`; — virgül ve ünlem işaretine dikkat."],solution:"function selamla(isim) {\n  return `Merhaba, ${isim}!`;\n}"},{id:"p1c2",kind:"Yaz",title:"Tip Dedektifi",fn:"tipiNe",prompt:'`tipiNe(deger)` verilen değerin tipini metin olarak döndürsün ("number", "string" ...).',starter:`function tipiNe(deger) {
  
}
`,tests:[{args:[42],expected:"number"},{args:["kod"],expected:"string"},{args:[!0],expected:"boolean"},{expr:"tipiNe(undefined)",label:"tipiNe(undefined)",expected:"undefined"}],hints:["JavaScript'te bir değerin tipini söyleyen hazır bir operatör var. KAM'in anlattığı örnekte gördün mü?","typeof operatörü tipi string olarak verir.","return typeof deger;"],solution:`function tipiNe(deger) {
  return typeof deger;
}`},{id:"p1c3",kind:"Yaz",title:"Sıcaklık Çevirici",fn:"celsiusToF",prompt:"`celsiusToF(c)` Celsius değerini Fahrenheit'a çevirsin. Formül: **F = C × 9 / 5 + 32**",starter:`function celsiusToF(c) {
  
}
`,tests:[{args:[0],expected:32},{args:[100],expected:212},{args:[-40],expected:-40},{args:[37],expected:98.6}],hints:["Formülü JavaScript operatörlerine nasıl çevirirsin? × işareti kodda neyle yazılır?","Çarpma * ile, bölme / ile yazılır. İşlem önceliği matematikteki gibidir.","return c * 9 / 5 + 32;"],solution:`function celsiusToF(c) {
  return c * 9 / 5 + 32;
}`}],cards:[{id:"p1k1",q:"let ile const arasındaki fark nedir?",a:"let ile tanımlanan değişkene yeniden değer atanabilir; const ile tanımlanana atanamaz."},{id:"p1k2",q:'5 + "5" sonucu nedir, neden?',a:'"55". Bir taraf string ise + birleştirme yapar.'},{id:"p1k3",q:"Bir değişkeni metin içine gömmenin modern yolu?",a:"Template literal: `Merhaba ${isim}` (backtick ile)."}]},{id:"p2",no:2,title:"Operatörler & Koşullar",short:"Koşullar",goal:"Karşılaştırma yapmayı ve programına karar verdirmeyi öğren.",concepts:["=== vs ==","% (mod)","if / else if / else","&& ||"],predict:{code:`console.log(0 == "0");
console.log(0 === "0");`,options:["true, true","false, false","true, false","false, true"],answer:2,why:'== tipleri dönüştürüp karşılaştırır (0 ile "0" eşit sayılır). === tip dönüşümü yapmaz: number ≠ string. Her zaman === kullan.'},example:{title:"Bilet fiyatı hesaplamak",code:`function biletFiyati(yas) {
  if (yas < 12) {
    return 50;
  } else if (yas >= 65) {
    return 60;
  } else {
    return 100;
  }
}
console.log(biletFiyati(8), biletFiyati(30), biletFiyati(70));`,steps:[{lines:[1],text:"Fonksiyon bir yaş alır, bir fiyat döndürecek."},{lines:[2,3],text:"İlk koşul doğruysa hemen 50 döner — aşağısı hiç çalışmaz."},{lines:[4,5],text:"else if: ilk koşul yanlışsa sıradaki kontrol edilir."},{lines:[6,7],text:"else: hiçbir koşul tutmazsa varsayılan durum."},{lines:[10],text:"Çıktı: 50 100 60. Koşulların SIRASI önemlidir: yukarıdan aşağı ilk doğru olan kazanır."}]},challenges:[{id:"p2c1",kind:"Değiştir",title:"Çift mi?",fn:"ciftMi",prompt:"`ciftMi(n)` sayı çiftse `true`, tekse `false` döndürsün. İpucu: `%` kalanı verir.",starter:`function ciftMi(n) {
  
}
`,tests:[{args:[4],expected:!0},{args:[7],expected:!1},{args:[0],expected:!0},{args:[-3],expected:!1}],hints:["Bir sayının çift olduğunu matematiksel olarak nasıl anlarsın?","n % 2, n'nin 2'ye bölümünden kalanı verir. Çift sayılarda kalan kaçtır?","return n % 2 === 0;"],solution:`function ciftMi(n) {
  return n % 2 === 0;
}`},{id:"p2c2",kind:"Yaz",title:"Harf Notu",fn:"notHarfi",prompt:'`notHarfi(puan)`: 90+ → "A", 80+ → "B", 70+ → "C", 60+ → "D", altı → "F".',starter:`function notHarfi(puan) {
  
}
`,tests:[{args:[95],expected:"A"},{args:[90],expected:"A"},{args:[85],expected:"B"},{args:[70],expected:"C"},{args:[61],expected:"D"},{args:[12],expected:"F"}],hints:["KAM'in anlattığı örnekteki bilet fiyatı yapısına benziyor. Koşulları hangi sırayla yazmalısın?","En yüksek eşikten başla: if (puan >= 90) ... else if (puan >= 80) ...",'Sınırlarda >= kullandığından emin ol: 90 tam olarak "A" olmalı.'],solution:`function notHarfi(puan) {
  if (puan >= 90) return "A";
  if (puan >= 80) return "B";
  if (puan >= 70) return "C";
  if (puan >= 60) return "D";
  return "F";
}`},{id:"p2c3",kind:"Yaz",title:"Artık Yıl",fn:"artikYil",prompt:"`artikYil(yil)`: 4'e bölünen yıllar artıktır; **ama** 100'e bölünenler değildir; **ama** 400'e bölünenler yine artıktır.",starter:`function artikYil(yil) {
  
}
`,tests:[{args:[2024],expected:!0},{args:[2023],expected:!1},{args:[1900],expected:!1},{args:[2e3],expected:!0}],hints:["Kuralları en özel durumdan en genele doğru sıralarsan ne olur?","Önce 400, sonra 100, sonra 4 kontrolü yap. Ya da && ve || ile tek satırda birleştir.","return (yil % 4 === 0 && yil % 100 !== 0) || yil % 400 === 0;"],solution:`function artikYil(yil) {
  return (yil % 4 === 0 && yil % 100 !== 0) || yil % 400 === 0;
}`}],cards:[{id:"p2k1",q:"== ile === farkı?",a:"== tip dönüşümü yapar, === yapmaz. Neredeyse her zaman === kullan."},{id:"p2k2",q:"JavaScript'teki falsy değerler hangileri?",a:'false, 0, "", null, undefined, NaN (ve 0n).'},{id:"p2k3",q:"if / else if zincirinde hangi blok çalışır?",a:"Yukarıdan aşağı ilk doğru olan koşulun bloğu; diğerleri atlanır."}]},{id:"p3",no:3,title:"Döngüler",short:"Döngüler",goal:"Tekrarlayan işleri bilgisayara yaptırmayı ve döngü sınırlarını doğru kurmayı öğren.",concepts:["for","while","biriktirici (accumulator)","off-by-one"],predict:{code:`for (let i = 0; i < 3; i++) {
  console.log(i);
}`,options:["1 2 3","0 1 2","0 1 2 3","Sonsuz döngü"],answer:1,why:"i 0'dan başlar; i < 3 olduğu sürece döner: 0, 1, 2. i 3 olunca koşul yanlış olur ve döngü biter."},example:{title:"1'den 5'e kadar çarpım (biriktirici deseni)",code:`let sonuc = 1;
for (let i = 1; i <= 5; i++) {
  sonuc = sonuc * i;
}
console.log(sonuc);`,steps:[{lines:[1],text:"Biriktirici: çarpımda başlangıç 1, toplamda 0 olur. Neden? Etkisiz eleman."},{lines:[2],text:"Üç parça: başlangıç (i = 1) · koşul (i <= 5) · adım (i++)."},{lines:[3],text:"Her turda biriktirici güncellenir: 1 → 2 → 6 → 24 → 120."},{lines:[5],text:"Döngü bitince sonuç yazdırılır: 120. Bu deseni çok kullanacaksın."}]},challenges:[{id:"p3c1",kind:"Değiştir",title:"Toplama Kadar",fn:"toplamaKadar",prompt:"`toplamaKadar(n)` 1'den n'e kadar sayıların toplamını döndürsün. n = 0 ise 0.",starter:`function toplamaKadar(n) {
  let toplam = 0;
  // for döngüsü yaz
  return toplam;
}
`,tests:[{args:[5],expected:15},{args:[1],expected:1},{args:[0],expected:0},{args:[100],expected:5050}],hints:["KAM'in anlattığı örnekteki çarpım döngüsünü toplamaya nasıl çevirirsin?","for (let i = 1; i <= n; i++) { ... } içinde toplam'a i ekle.","toplam = toplam + i;  (veya toplam += i;)"],solution:`function toplamaKadar(n) {
  let toplam = 0;
  for (let i = 1; i <= n; i++) toplam += i;
  return toplam;
}`},{id:"p3c2",kind:"Yaz",title:"Faktöriyel",fn:"faktoriyel",prompt:"`faktoriyel(n)` n! değerini döndürsün. 0! = 1.",starter:`function faktoriyel(n) {
  
}
`,tests:[{args:[0],expected:1},{args:[1],expected:1},{args:[5],expected:120},{args:[10],expected:3628800}],hints:["Biriktiricinin başlangıç değeri ne olmalı ki 0! = 1 otomatik çıksın?","let sonuc = 1; ile başla, 1'den n'e kadar çarp.","n = 0 iken döngü hiç dönmez ve 1 döner — tam istediğimiz gibi."],solution:`function faktoriyel(n) {
  let sonuc = 1;
  for (let i = 2; i <= n; i++) sonuc *= i;
  return sonuc;
}`},{id:"p3c3",kind:"Yaz",title:"FizzBuzz",fn:"fizzBuzz",prompt:`\`fizzBuzz(n)\` 1..n için bir **dizi** döndürsün: 3 ve 5'e bölünene "FizzBuzz", sadece 3'e "Fizz", sadece 5'e "Buzz", diğerlerine sayının string hali.`,starter:`function fizzBuzz(n) {
  const sonuc = [];
  
  return sonuc;
}
`,tests:[{args:[5],expected:["1","2","Fizz","4","Buzz"]},{expr:"fizzBuzz(15)[14]",label:"fizzBuzz(15)[14]",expected:"FizzBuzz"},{expr:"fizzBuzz(15).length",label:"fizzBuzz(15).length",expected:15}],hints:["Hangi koşulu ÖNCE kontrol etmelisin? 15 için ne olur?","Önce i % 15 === 0 (veya 3 ve 5) kontrolü, sonra 3, sonra 5. Diziye eklemek için sonuc.push(...).","Sayıyı stringe çevirmek için String(i)."],solution:`function fizzBuzz(n) {
  const sonuc = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) sonuc.push("FizzBuzz");
    else if (i % 3 === 0) sonuc.push("Fizz");
    else if (i % 5 === 0) sonuc.push("Buzz");
    else sonuc.push(String(i));
  }
  return sonuc;
}`}],cards:[{id:"p3k1",q:"for döngüsünün üç parçası?",a:"Başlangıç; koşul; adım — for (let i = 0; i < n; i++)"},{id:"p3k2",q:"Off-by-one hatası nedir?",a:"Döngünün bir eksik ya da bir fazla dönmesi; genelde < yerine <= (veya tersi) kullanmaktan."},{id:"p3k3",q:"Toplam ve çarpım biriktiricileri hangi değerle başlar?",a:"Toplam 0, çarpım 1 (etkisiz elemanlar)."}]},{id:"p4",no:4,title:"Fonksiyonlar & Kapsam",short:"Fonksiyonlar",goal:"Kodunu yeniden kullanılabilir parçalara böl; arrow function ve closure kavramını kavra.",concepts:["parametre / return","arrow function","kapsam (scope)","closure"],predict:{code:`function sayac() {
  let c = 0;
  return () => ++c;
}
const s = sayac();
s();
console.log(s());`,options:["1","2","0","undefined"],answer:1,why:"İçteki fonksiyon c'yi 'hatırlar' (closure). İlk s() c'yi 1 yapar, ikincisi 2 yapar ve 2 döndürür."},example:{title:"Fonksiyon üreten fonksiyon",code:`const carpanYap = (k) => {
  return (x) => x * k;
};
const ikiKat = carpanYap(2);
const ucKat = carpanYap(3);
console.log(ikiKat(5), ucKat(5));`,steps:[{lines:[1],text:"Arrow function: (parametre) => { gövde }. carpanYap bir k alır."},{lines:[2],text:"Geriye YENİ bir fonksiyon döndürür. Bu fonksiyon k'yi kendi kapsamında saklar: closure."},{lines:[4,5],text:"İki ayrı fonksiyon ürettik; biri k=2'yi, diğeri k=3'ü hatırlıyor."},{lines:[6],text:"Çıktı: 10 15. Tek satırlık arrow'da süslü parantez ve return yazmana gerek yok: x => x * k"}]},challenges:[{id:"p4c1",kind:"Değiştir",title:"Kare (arrow)",fn:"kare",prompt:"`kare` adında bir **arrow function** yaz: sayının karesini döndürsün. `const kare = ...`",starter:`const kare = (x) => {
  
};
`,tests:[{args:[3],expected:9},{args:[-4],expected:16},{args:[0],expected:0}],hints:["Arrow function'ın gövdesinde de return gerekir mi?","Süslü parantez kullanıyorsan return yazmalısın: return x * x;","Gövde tek ifadeyse süslü parantez ve return gerekmez: const ikiKat = x => x + x;"],solution:"const kare = x => x * x;"},{id:"p4c2",kind:"Yaz",title:"En Büyük",fn:"enBuyuk",prompt:"`enBuyuk(a, b, c)` üç sayıdan en büyüğünü döndürsün. **Math.max kullanmadan** dene.",starter:`function enBuyuk(a, b, c) {
  
}
`,tests:[{args:[1,2,3],expected:3},{args:[9,2,3],expected:9},{args:[-1,-5,-2],expected:-1},{args:[4,4,1],expected:4}],hints:["Bir 'şimdiye kadarki en büyük' değişkeni tutsan?","let max = a; sonra b ve c ile karşılaştırıp gerekirse güncelle.","if (b > max) max = b; if (c > max) max = c; return max;"],solution:`function enBuyuk(a, b, c) {
  let max = a;
  if (b > max) max = b;
  if (c > max) max = c;
  return max;
}`},{id:"p4c3",kind:"Yaz",title:"Sayaç Fabrikası",fn:"sayacOlustur",prompt:"`sayacOlustur()` her çağrıldığında bir öncekinden 1 fazla döndüren **yeni bir fonksiyon** döndürsün. Her sayaç bağımsız olmalı.",starter:`function sayacOlustur() {
  
}
`,tests:[{expr:"(() => { const s = sayacOlustur(); return s(); })()",label:"ilk çağrı → 1",expected:1},{expr:"(() => { const s = sayacOlustur(); s(); s(); return s(); })()",label:"üçüncü çağrı → 3",expected:3},{expr:"(() => { const a = sayacOlustur(), b = sayacOlustur(); a(); a(); return b(); })()",label:"sayaçlar bağımsız",expected:1}],hints:["Tahmin sorusundaki koda tekrar bak. Sayının saklanacağı değişken nerede tanımlanmalı?","Dış fonksiyonda let sayi = 0; tanımla, içte artırıp döndüren fonksiyonu return et.","return () => { sayi++; return sayi; };"],solution:`function sayacOlustur() {
  let sayi = 0;
  return () => ++sayi;
}`}],cards:[{id:"p4k1",q:"Closure nedir?",a:"Bir fonksiyonun, tanımlandığı kapsamdaki değişkenleri o kapsam bittikten sonra da hatırlaması."},{id:"p4k2",q:"console.log ile return farkı?",a:"console.log ekrana yazar; return değeri çağırana geri verir. Testler return edilen değeri kontrol eder."},{id:"p4k3",q:"x => x * 2 neden return içermez?",a:"Tek ifadeli arrow function'larda süslü parantez yoksa ifade otomatik döndürülür."}]},{id:"p5",no:5,title:"Diziler",short:"Diziler",goal:"Veri listeleriyle çalış: erişim, ekleme, dolaşma ve yeni dizi üretme.",concepts:["index (0'dan başlar)","length","push / pop","for...of"],predict:{code:`const a = [1, 2, 3];
a.push(4);
console.log(a.length, a[0]);`,options:["3 1","4 1","4 0","Hata: a const"],answer:1,why:"const, değişkenin başka diziye bağlanmasını engeller; dizinin İÇERİĞİ değişebilir. push sonrası uzunluk 4, ilk eleman a[0] = 1."},example:{title:"Pozitif sayıları ayıklamak",code:`const sayilar = [3, -1, 7, -4, 0];
const pozitifler = [];
for (const s of sayilar) {
  if (s > 0) pozitifler.push(s);
}
console.log(pozitifler);`,steps:[{lines:[1],text:"Dizi köşeli parantezle yazılır. sayilar[0] → 3, sayilar.length → 5."},{lines:[2],text:"Sonuçları biriktireceğimiz boş dizi."},{lines:[3],text:"for...of dizinin her elemanını sırayla s'ye koyar; index'e ihtiyacın yoksa en okunaklı yol."},{lines:[4],text:"Koşulu sağlayan eleman push ile sona eklenir."},{lines:[6],text:"Çıktı: [3, 7]. Orijinal dizi değişmedi — yeni dizi ürettik."}]},challenges:[{id:"p5c1",kind:"Değiştir",title:"Dizi Toplamı",fn:"diziToplam",prompt:"`diziToplam(dizi)` dizideki sayıların toplamını döndürsün. Boş dizi → 0.",starter:`function diziToplam(dizi) {
  
}
`,tests:[{args:[[1,2,3]],expected:6},{args:[[]],expected:0},{args:[[-5,5,10]],expected:10}],hints:["Ders 3'teki biriktirici deseni burada da işe yarar mı?","let toplam = 0; for (const s of dizi) ...","toplam += s; ve sonunda return toplam;"],solution:`function diziToplam(dizi) {
  let toplam = 0;
  for (const s of dizi) toplam += s;
  return toplam;
}`},{id:"p5c2",kind:"Yaz",title:"Ters Çevir",fn:"tersCevir",prompt:"`tersCevir(dizi)` diziyi ters sırada içeren **yeni** bir dizi döndürsün. `.reverse()` kullanma.",starter:`function tersCevir(dizi) {
  
}
`,tests:[{args:[[1,2,3]],expected:[3,2,1]},{args:[["a"]],expected:["a"]},{args:[[]],expected:[]}],hints:["Diziyi sondan başa doğru dolaşmanın bir yolu var mı?","Son elemanın index'i dizi.length - 1'dir. i'yi azaltan bir for kur.","for (let i = dizi.length - 1; i >= 0; i--) yeni.push(dizi[i]);"],solution:`function tersCevir(dizi) {
  const yeni = [];
  for (let i = dizi.length - 1; i >= 0; i--) yeni.push(dizi[i]);
  return yeni;
}`},{id:"p5c3",kind:"Yaz",title:"Benzersizler",fn:"benzersiz",prompt:"`benzersiz(dizi)` tekrar eden elemanları atıp **ilk görülme sırasını koruyarak** yeni dizi döndürsün.",starter:`function benzersiz(dizi) {
  
}
`,tests:[{args:[[1,2,2,3,1]],expected:[1,2,3]},{args:[["a","b","a"]],expected:["a","b"]},{args:[[]],expected:[]}],hints:["Bir elemanı eklemeden önce, sonuç dizisinde zaten var mı diye nasıl bakarsın?","sonuc.includes(x) true/false döndürür.","Bonus: new Set(dizi) ile tek satırda çözülür: [...new Set(dizi)]"],solution:`function benzersiz(dizi) {
  const sonuc = [];
  for (const x of dizi) if (!sonuc.includes(x)) sonuc.push(x);
  return sonuc;
}`}],cards:[{id:"p5k1",q:"Bir dizinin son elemanına nasıl erişilir?",a:"dizi[dizi.length - 1]  (veya dizi.at(-1))"},{id:"p5k2",q:"const ile tanımlanan diziye push yapılabilir mi?",a:"Evet. const yeniden atamayı engeller, içeriği değil."},{id:"p5k3",q:"for...of ile for...in farkı (dizilerde)?",a:"for...of değerleri, for...in anahtarları (index) dolaşır. Dizilerde for...of kullan."}]},{id:"p6",no:6,title:"Nesneler",short:"Nesneler",goal:"Gerçek dünya verisini anahtar–değer çiftleriyle modelle.",concepts:["obj.anahtar / obj[anahtar]","Object.keys","referans vs kopya","spread {...}"],predict:{code:`const k = { ad: "Ali" };
const k2 = k;
k2.ad = "Veli";
console.log(k.ad);`,options:["Ali","Veli","undefined","Hata"],answer:1,why:"Nesneler referansla tutulur. k2 = k bir kopya değil, AYNI nesneye ikinci bir isimdir. Kopya için { ...k } kullan."},example:{title:"Ürün stoğunu saymak",code:`const stok = { elma: 3, armut: 0 };
stok.muz = 5;
stok["elma"] += 2;
for (const meyve of Object.keys(stok)) {
  console.log(meyve, stok[meyve]);
}`,steps:[{lines:[1],text:"Nesne: { anahtar: değer }. Anahtarlar stringdir."},{lines:[2],text:"Olmayan bir anahtara atama yapmak onu ekler."},{lines:[3],text:"Köşeli parantez gösterimi: anahtar bir değişkende tutuluyorsa ŞART olur."},{lines:[4,5],text:"Object.keys anahtarları dizi olarak verir; stok[meyve] ile değere ulaşırız. Çıktı: elma 5 · armut 0 · muz 5"}]},challenges:[{id:"p6c1",kind:"Değiştir",title:"Kişi Oluştur",fn:"kisiOlustur",prompt:"`kisiOlustur(ad, yas)` `{ ad, yas }` biçiminde bir nesne döndürsün.",starter:`function kisiOlustur(ad, yas) {
  return {
    
  };
}
`,tests:[{args:["Ece",25],expected:{ad:"Ece",yas:25}},{args:["Can",3],expected:{ad:"Can",yas:3}}],hints:["Nesne içinde anahtar ve değer nasıl yazılır?","ad: ad, yas: yas","Kısayol: değişken adı anahtarla aynıysa sadece { ad, yas } yazabilirsin."],solution:`function kisiOlustur(ad, yas) {
  return { ad, yas };
}`},{id:"p6c2",kind:"Yaz",title:"Anahtar Say",fn:"anahtarSay",prompt:"`anahtarSay(nesne)` nesnedeki anahtar sayısını döndürsün.",starter:`function anahtarSay(nesne) {
  
}
`,tests:[{args:[{a:1,b:2}],expected:2},{args:[{}],expected:0},{args:[{x:null,y:0,z:""}],expected:3}],hints:["KAM'in anlattığı örnekte anahtarları dizi olarak veren bir fonksiyon vardı.","Object.keys(nesne) bir dizi döndürür. Dizinin uzunluğu?","return Object.keys(nesne).length;"],solution:`function anahtarSay(nesne) {
  return Object.keys(nesne).length;
}`},{id:"p6c3",kind:"Yaz",title:"Karakter Frekansı",fn:"karakterFrekansi",prompt:'`karakterFrekansi(metin)` her karakterin kaç kez geçtiğini nesne olarak döndürsün. "aab" → `{ a: 2, b: 1 }`',starter:`function karakterFrekansi(metin) {
  const sayim = {};
  
  return sayim;
}
`,tests:[{args:["aab"],expected:{a:2,b:1}},{args:[""],expected:{}},{args:["kodkod"],expected:{k:2,o:2,d:2}}],hints:["Bir karakteri ilk kez gördüğünde ve tekrar gördüğünde ne yapman gerekir?","for (const ch of metin) ile karakterleri dolaş; sayim[ch] yoksa 1, varsa +1.","sayim[ch] = (sayim[ch] || 0) + 1;"],solution:`function karakterFrekansi(metin) {
  const sayim = {};
  for (const ch of metin) sayim[ch] = (sayim[ch] || 0) + 1;
  return sayim;
}`}],cards:[{id:"p6k1",q:'obj.ad ile obj["ad"] ne zaman farklı davranır?',a:"Anahtar bir değişkende tutuluyorsa ya da özel karakter içeriyorsa sadece köşeli parantez çalışır: obj[anahtar]."},{id:"p6k2",q:"const b = a; (a bir nesne) b'yi değiştirmek a'yı etkiler mi?",a:"Evet, ikisi aynı nesneyi gösterir. Sığ kopya: const b = { ...a }."},{id:"p6k3",q:"Nesnenin anahtarlarını dizi olarak almak?",a:"Object.keys(obj) — değerler için Object.values, çiftler için Object.entries."}]},{id:"p7",no:7,title:"map · filter · reduce",short:"Dizi Metotları",goal:"Döngü yazmadan, bildirimsel (declarative) şekilde veri dönüştür.",concepts:["map → dönüştür","filter → süz","reduce → indirge","zincirleme"],predict:{code:`const r = [1, 2, 3]
  .map(x => x * 2)
  .filter(x => x > 2);
console.log(r);`,options:["[2, 4, 6]","[4, 6]","[3]","[1, 2, 3]"],answer:1,why:"map her elemanı ikiye katlar: [2, 4, 6]. filter 2'den büyükleri tutar: [4, 6]."},example:{title:"Sipariş listesinden rapor",code:`const siparisler = [
  { urun: "kalem", tutar: 20, odendi: true },
  { urun: "defter", tutar: 45, odendi: false },
  { urun: "çanta", tutar: 300, odendi: true }
];
const odenenToplam = siparisler
  .filter(s => s.odendi)
  .map(s => s.tutar)
  .reduce((acc, t) => acc + t, 0);
console.log(odenenToplam);`,steps:[{lines:[1,2,3,4,5],text:"Nesnelerden oluşan bir dizi — gerçek uygulamalarda veri hep böyle gelir."},{lines:[7],text:"filter: true dönen elemanları TUTAR. Sonuç: kalem ve çanta."},{lines:[8],text:"map: her elemanı başka bir şeye dönüştürür. Sonuç: [20, 300]."},{lines:[9],text:"reduce: diziyi tek değere indirger. acc biriktirici, 0 başlangıç değeri."},{lines:[10],text:"Çıktı: 320. Ders 3'teki biriktirici deseni = reduce!"}]},challenges:[{id:"p7c1",kind:"Değiştir",title:"Kareler",fn:"kareler",prompt:"`kareler(dizi)` her sayının karesinden oluşan yeni diziyi **map** ile döndürsün.",starter:`function kareler(dizi) {
  return dizi.map();
}
`,tests:[{args:[[1,2,3]],expected:[1,4,9]},{args:[[]],expected:[]},{args:[[-2]],expected:[4]}],hints:["map'e her eleman için ne yapacağını söyleyen bir fonksiyon vermelisin.","dizi.map(x => ...)","return dizi.map(x => x * x);"],solution:`function kareler(dizi) {
  return dizi.map(x => x * x);
}`},{id:"p7c2",kind:"Yaz",title:"Yetişkinler",fn:"yetiskinler",prompt:"`yetiskinler(kisiler)` yaşı 18 ve üzeri olanların **sadece isimlerini** dizi olarak döndürsün. Kişi: `{ ad, yas }`",starter:`function yetiskinler(kisiler) {
  
}
`,tests:[{args:[[{ad:"Ada",yas:20},{ad:"Bo",yas:12},{ad:"Cem",yas:18}]],expected:["Ada","Cem"]},{args:[[]],expected:[]}],hints:["İki adım var: önce süz, sonra dönüştür. Hangi metotlar?","kisiler.filter(k => k.yas >= 18) ...",".map(k => k.ad) ile zincirle."],solution:`function yetiskinler(kisiler) {
  return kisiler.filter(k => k.yas >= 18).map(k => k.ad);
}`},{id:"p7c3",kind:"Yaz",title:"Sepet Toplamı",fn:"sepetToplam",prompt:"`sepetToplam(urunler)` her ürün için `fiyat × adet` toplamını **reduce** ile döndürsün.",starter:`function sepetToplam(urunler) {
  
}
`,tests:[{args:[[{fiyat:10,adet:2},{fiyat:5,adet:1}]],expected:25},{args:[[]],expected:0},{args:[[{fiyat:99,adet:0}]],expected:0}],hints:["Boş sepet 0 vermeli. reduce'un ikinci argümanı neydi?","urunler.reduce((acc, u) => ..., 0)","acc + u.fiyat * u.adet"],solution:`function sepetToplam(urunler) {
  return urunler.reduce((acc, u) => acc + u.fiyat * u.adet, 0);
}`}],cards:[{id:"p7k1",q:"map sonucu dizinin uzunluğu?",a:"Her zaman orijinal diziyle aynı uzunlukta."},{id:"p7k2",q:"filter'a verilen fonksiyon ne döndürmeli?",a:"true/false (truthy/falsy): true dönen eleman tutulur."},{id:"p7k3",q:"reduce'ta başlangıç değeri neden önemli?",a:"Boş dizide hatayı önler ve biriktiricinin tipini belirler (0, [], {} gibi)."}]},{id:"p8",no:8,title:"String & Algoritmik Düşünme",short:"Algoritmalar",goal:"Problemi küçük adımlara böl; metinlerle çalışmayı ve uç durumları düşünmeyi öğren.",concepts:["split / join","toLowerCase / trim","uç durumlar","problemi parçalama"],predict:{code:`const s = "kod";
console.log(s.split("").reverse().join(""));`,options:["kod","dok",'["d","o","k"]',"Hata"],answer:1,why:'split("") harflere ayırır → [k,o,d]; reverse ters çevirir → [d,o,k]; join("") birleştirir → "dok".'},example:{title:"Bir problemi 4 adıma bölmek: en uzun kelime",code:`function enUzunKelime(cumle) {
  const kelimeler = cumle.trim().split(/\\s+/);
  let enUzun = "";
  for (const k of kelimeler) {
    if (k.length > enUzun.length) enUzun = k;
  }
  return enUzun;
}
console.log(enUzunKelime("  bugün çok güzel kodladım "));`,steps:[{lines:[1],text:"1) Girdi/çıktıyı netleştir: cümle girer, tek kelime çıkar."},{lines:[2],text:"2) Parçala: trim baştaki/sondaki boşlukları siler; /\\s+/ bir veya daha fazla boşluktan böler."},{lines:[3,4,5,6],text:"3) Bildiğin deseni uygula: 'şimdiye kadarki en iyi' (Ders 4'teki enBuyuk ile aynı fikir)."},{lines:[9],text:'4) Uç durumla test et: fazla boşluklar. Çıktı: "kodladım".'}]},challenges:[{id:"p8c1",kind:"Değiştir",title:"Palindrom mu?",fn:"palindromMu",prompt:"`palindromMu(metin)` metin tersten de aynı okunuyorsa `true` döndürsün. **Büyük/küçük harf ve boşlukları yok say.**",starter:`function palindromMu(metin) {
  
}
`,tests:[{args:["kek"],expected:!0},{args:["Ey Edip Adanada pide ye"],expected:!0},{args:["kod"],expected:!1},{args:[""],expected:!0}],hints:["Karşılaştırmadan önce metni nasıl 'temizlemelisin'?",'toLowerCase() ve boşlukları silmek için replaceAll(" ", "") ya da replace(/\\s/g, "").','const t = ...temiz; return t === t.split("").reverse().join("");'],solution:`function palindromMu(metin) {
  const t = metin.toLowerCase().replace(/\\s/g, "");
  return t === t.split("").reverse().join("");
}`},{id:"p8c2",kind:"Yaz",title:"Kelime Say",fn:"kelimeSay",prompt:"`kelimeSay(cumle)` cümledeki kelime sayısını döndürsün. Fazla boşluklar ve boş metin doğru sayılmalı.",starter:`function kelimeSay(cumle) {
  
}
`,tests:[{args:["merhaba dünya"],expected:2},{args:["  çok   boşluk  var "],expected:3},{args:[""],expected:0},{args:["   "],expected:0}],hints:["KAM'in anlattığı örnekteki enUzunKelime kelimelere nasıl ayırıyordu?","trim() + split(/\\s+/). Ama boş metinde split ne döndürür? Dene!",`Önce trim'le; sonuç "" ise 0 döndür.`],solution:`function kelimeSay(cumle) {
  const t = cumle.trim();
  if (t === "") return 0;
  return t.split(/\\s+/).length;
}`},{id:"p8c3",kind:"Yaz",title:"Baş Harfleri Büyüt",fn:"basHarfleriBuyut",prompt:'`basHarfleriBuyut(cumle)` her kelimenin ilk harfini büyük yapsın. "merhaba dünya" → "Merhaba Dünya"',starter:`function basHarfleriBuyut(cumle) {
  
}
`,tests:[{args:["merhaba dünya"],expected:"Merhaba Dünya"},{args:["a"],expected:"A"},{args:["javaScript öğren"],expected:"JavaScript Öğren"}],hints:["Problemi parçala: kelimelere ayır → her kelimeyi dönüştür → birleştir. Hangi metotlar?",'split(" ") → map(...) → join(" ")',"k => k[0].toUpperCase() + k.slice(1)"],solution:`function basHarfleriBuyut(cumle) {
  return cumle.split(" ").map(k => k[0].toUpperCase() + k.slice(1)).join(" ");
}`}],cards:[{id:"p8k1",q:"String'ler değiştirilebilir mi (mutable)?",a:"Hayır. Metotlar her zaman YENİ bir string döndürür."},{id:"p8k2",q:"Problem çözmenin 4 adımı?",a:"Girdi/çıktıyı netleştir → küçük parçalara böl → bilinen desenleri uygula → uç durumlarla test et."},{id:"p8k3",q:'"a b".split(" ") sonucu?',a:'["a", "b"]  — join(" ") ile geri birleşir.'}]},{id:"p9",no:9,title:"Hatalar & Debugging",short:"Debugging",goal:"Hata mesajlarını oku, hataları yakala ve hatalı kodu sistematik olarak düzelt.",concepts:["try / catch / finally","throw new Error","hata mesajı okumak","sistematik debugging"],predict:{code:`try {
  null.x;
} catch (e) {
  console.log("yakalandı");
} finally {
  console.log("son");
}`,options:["Program çöker","yakalandı","yakalandı, son","son"],answer:2,why:"null.x bir TypeError fırlatır; catch yakalar. finally hata olsun olmasın HER ZAMAN çalışır."},example:{title:"Güvenli yaş doğrulama",code:`function yasDogrula(yas) {
  if (typeof yas !== "number") {
    throw new Error("Yaş sayı olmalı");
  }
  return yas >= 0 && yas < 150;
}
try {
  yasDogrula("on");
} catch (hata) {
  console.log("Hata:", hata.message);
}`,steps:[{lines:[2,3],text:"Beklenmeyen girdide sessizce yanlış sonuç döndürmek yerine hata FIRLAT: throw new Error(mesaj)."},{lines:[5],text:"Normal yol: geçerli bir boolean döner."},{lines:[7,8],text:"Hata fırlatabilecek kodu try içine al."},{lines:[9,10],text:"catch hatayı yakalar; hata.message fırlatılan mesajdır. Çıktı: Hata: Yaş sayı olmalı"}]},challenges:[{id:"p9c1",kind:"Değiştir",title:"Güvenli Bölme",fn:"guvenliBol",prompt:'`guvenliBol(a, b)` a/b döndürsün; ama b === 0 ise `throw new Error("Sıfıra bölünemez")` yapsın.',starter:`function guvenliBol(a, b) {
  
  return a / b;
}
`,tests:[{args:[10,2],expected:5},{args:[7,7],expected:1},{args:[1,0],throws:"Sıfıra bölünemez",label:"guvenliBol(1, 0) → hata"}],hints:["Bölme yapmadan ÖNCE hangi durumu kontrol etmelisin?","if (b === 0) { ... }",'throw new Error("Sıfıra bölünemez"); — mesaj birebir aynı olmalı.'],solution:`function guvenliBol(a, b) {
  if (b === 0) throw new Error("Sıfıra bölünemez");
  return a / b;
}`},{id:"p9c2",kind:"Yaz",title:"JSON Oku",fn:"jsonOku",prompt:"`jsonOku(metin)` geçerli JSON ise `JSON.parse` sonucunu, geçersizse **çökmeden** `null` döndürsün.",starter:`function jsonOku(metin) {
  
}
`,tests:[{args:['{"a":1}'],expected:{a:1}},{args:["[1,2]"],expected:[1,2]},{args:["{bozuk"],expected:null},{args:[""],expected:null}],hints:["JSON.parse geçersiz metinde ne yapar? Konsolda dene.","Hata fırlatır — bunu try/catch ile yakalayabilirsin.","try { return JSON.parse(metin); } catch { return null; }"],solution:`function jsonOku(metin) {
  try {
    return JSON.parse(metin);
  } catch (e) {
    return null;
  }
}`},{id:"p9c3",kind:"Hata Ayıkla",title:"Bozuk Ortalama",fn:"ortalama",prompt:"Bu `ortalama(dizi)` fonksiyonunda **iki hata** var. Bul ve düzelt. Boş dizi için 0 döndürmeli. Önce **Çalıştır** ile testleri gör, hata mesajlarını oku.",starter:`function ortalama(dizi) {
  let toplam = 0;
  for (let i = 0; i <= dizi.length; i++) {
    toplam += dizi[i];
  }
  return toplam / dizi.length;
}
`,tests:[{args:[[2,4,6]],expected:4},{args:[[5]],expected:5},{args:[[]],expected:0}],hints:["Sonuç NaN çıkıyor. NaN genelde bir sayıya undefined eklendiğinde oluşur. Döngü kaç kez dönüyor?","i <= dizi.length son turda dizi[3] = undefined okur. < kullan. Peki boş dizide 0/0 nedir?","Başa if (dizi.length === 0) return 0; ekle."],solution:`function ortalama(dizi) {
  if (dizi.length === 0) return 0;
  let toplam = 0;
  for (let i = 0; i < dizi.length; i++) toplam += dizi[i];
  return toplam / dizi.length;
}`}],cards:[{id:"p9k1",q:"finally bloğu ne zaman çalışır?",a:"Her zaman — hata olsa da olmasa da, try/catch bittikten sonra."},{id:"p9k2",q:"NaN genelde nereden gelir?",a:"Sayı olmayan bir değerle (ör. undefined) aritmetik işlemden; ya da 0/0 gibi tanımsız işlemlerden."},{id:"p9k3",q:"Sistematik debugging'in ilk adımı?",a:"Hata mesajını ve satır numarasını OKU; sonra hatayı küçük bir girdiyle yeniden üret."}]},{id:"p10",no:10,title:"Asenkron JavaScript",short:"Asenkron",goal:"Zaman alan işleri (ağ, zamanlayıcı) bekletmeden yönet: Promise ve async/await.",concepts:["event loop","Promise","async / await","Promise.all"],predict:{code:`console.log(1);
setTimeout(() => console.log(2), 0);
console.log(3);`,options:["1 2 3","1 3 2","2 1 3","3 2 1"],answer:1,why:"setTimeout, süre 0 olsa bile callback'i kuyruğa atar. Senkron kod (1 ve 3) bitince event loop sıradakini (2) çalıştırır."},example:{title:"Sahte bir API'den veri çekmek",code:`function kullaniciGetir(id) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id, ad: "Deniz" }), 300);
  });
}
async function main() {
  console.log("yükleniyor...");
  const k = await kullaniciGetir(7);
  console.log("geldi:", k.ad);
}
main();`,steps:[{lines:[2],text:"Promise: 'ileride bir değer vereceğim' sözü. resolve(değer) sözü yerine getirir."},{lines:[3],text:"Ağ isteğini taklit ediyoruz: 300ms sonra kullanıcı nesnesiyle resolve."},{lines:[6],text:"async fonksiyon içinde await kullanabilirsin; async fonksiyon her zaman Promise döndürür."},{lines:[8],text:"await Promise çözülene kadar BU fonksiyonu duraklatır — tarayıcıyı değil."},{lines:[7,9],text:"Çıktı: yükleniyor... → (300ms) → geldi: Deniz"}]},challenges:[{id:"p10c1",kind:"Değiştir",title:"Bekle",fn:"bekle",prompt:"`bekle(ms, deger)` ms milisaniye sonra `deger` ile çözülen bir **Promise** döndürsün.",starter:`function bekle(ms, deger) {
  return new Promise((resolve) => {
    
  });
}
`,tests:[{expr:'bekle(20, "tamam")',label:'bekle(20, "tamam")',expected:"tamam"},{expr:"bekle(5, 42)",label:"bekle(5, 42)",expected:42},{expr:"bekle(1, 0) instanceof Promise",label:"Promise döndürüyor mu?",expected:!0}],hints:["KAM'in anlattığı örnekte setTimeout ve resolve nasıl birlikte kullanıldı?","setTimeout(() => ..., ms)","setTimeout(() => resolve(deger), ms);"],solution:`function bekle(ms, deger) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(deger), ms);
  });
}`},{id:"p10c2",kind:"Yaz",title:"İki Katı Getir",fn:"ikiKatiGetir",prompt:"`ikiKatiGetir(sayiPromise)` bir **async** fonksiyon olsun: gelen Promise'in değerini bekleyip iki katını döndürsün.",starter:`async function ikiKatiGetir(sayiPromise) {
  
}
`,tests:[{expr:"ikiKatiGetir(Promise.resolve(21))",label:"ikiKatiGetir(Promise.resolve(21))",expected:42},{expr:"ikiKatiGetir(new Promise(r => setTimeout(() => r(5), 10)))",label:"gecikmeli 5 → 10",expected:10}],hints:["Promise'in içindeki değere async fonksiyonda nasıl ulaşırsın?","const sayi = await sayiPromise;","return sayi * 2;"],solution:`async function ikiKatiGetir(sayiPromise) {
  const sayi = await sayiPromise;
  return sayi * 2;
}`},{id:"p10c3",kind:"Yaz",title:"Hepsini Topla",fn:"hepsiniTopla",prompt:"`hepsiniTopla(promiseler)` bir Promise dizisi alsın; **hepsini paralel bekleyip** değerlerin toplamını döndürsün. (Promise.all)",starter:`async function hepsiniTopla(promiseler) {
  
}
`,tests:[{expr:"hepsiniTopla([Promise.resolve(1), Promise.resolve(2), Promise.resolve(3)])",label:"[1, 2, 3] → 6",expected:6},{expr:"hepsiniTopla([])",label:"[] → 0",expected:0}],hints:["Bir dizi Promise'i tek seferde beklemek için hangi yardımcı var?","const degerler = await Promise.all(promiseler);","Sonra Ders 7'deki reduce: degerler.reduce((a, b) => a + b, 0)"],solution:`async function hepsiniTopla(promiseler) {
  const degerler = await Promise.all(promiseler);
  return degerler.reduce((a, b) => a + b, 0);
}`}],cards:[{id:"p10k1",q:"await ne yapar?",a:"async fonksiyonu, Promise çözülene kadar duraklatır ve çözülen değeri verir."},{id:"p10k2",q:"setTimeout(fn, 0) neden hemen çalışmaz?",a:"Callback kuyruğa girer; event loop ancak senkron kod bitince çalıştırır."},{id:"p10k3",q:"Promise.all ne zaman reddedilir?",a:"Dizideki herhangi bir Promise reddedildiği anda."}]}];
;
/* assets/js/curriculum-web.js */
(function(){const e=a=>`document.querySelector(${JSON.stringify(a)})`,n=(a,l)=>`getComputedStyle(${e(a)}).${l}`,i="[...document.styleSheets].flatMap(s => [...s.cssRules]).filter(r => r instanceof CSSMediaRule && /max-width:\\s*600px/.test(r.conditionText))",t=[{id:"p11",no:11,track:"web",title:"HTML Anatomisi & Semantik",short:"HTML & Semantik",goal:"Sayfanın iskeletini anlamlı etiketlerle kur: tarayıcı, arama motoru ve ekran okuyucu seni anlasın.",concepts:["etiket · öğe · özellik","header / nav / main / footer","başlık hiyerarşisi","alt metni"],predict:{lang:"html",code:`<???>
  <a href="/">Ana sayfa</a>
  <a href="/kurslar">Kurslar</a>
</???>`,options:['<div class="menu">',"<nav>","<menu>","<section>"],answer:1,why:"<nav> tarayıcıya ve ekran okuyuculara 'bu ana gezinme bölgesi' der. <div> görünüşte aynı olur ama hiçbir anlam taşımaz. Anlam = erişilebilirlik + SEO.",run:!1},example:{title:"Semantik bir sayfa iskeleti",lang:"html",code:`<header>
  <h1>QUAGEN</h1>
  <nav>
    <a href="#">Kurslar</a> · <a href="#">Blog</a>
  </nav>
</header>
<main>
  <article>
    <h2>İlk dersin</h2>
    <p>Yazarak öğren.</p>
    <img src="kod.png" alt="Ekranda bir for döngüsü">
  </article>
</main>
<footer>© 2026 QUAGEN</footer>`,steps:[{lines:[1,2],text:"<header> sayfanın ya da bölümün giriş kısmıdır. Sayfada tek bir <h1> olur: sayfanın ana başlığı."},{lines:[3,4,5],text:"<nav> ana gezinme bağlantılarını gruplar. <a href> bir bağlantıdır; href = gideceği adres (bir özellik/attribute)."},{lines:[7,8],text:"<main> sayfanın ana içeriği (sayfada bir tane). <article> kendi başına anlamlı bir içerik parçası: blog yazısı, ders kartı…"},{lines:[9,10],text:"Başlıklar seviye atlamaz: h1 → h2 → h3. <p> paragraf."},{lines:[11],text:"alt metni görseli göremeyenler için okunur ve görsel yüklenmezse görünür. Boş bırakma!"},{lines:[14],text:"<footer> alt bilgi. Önizlemede çalıştırıp sonucu gör."}]},challenges:[{id:"p11c1",lang:"html",kind:"Değiştir",title:"Div Çorbasını Temizle",fn:"index",prompt:"Aşağıdaki sayfa sadece `<div>`'lerden oluşuyor. `ust` → **header**, `menu` → **nav**, `icerik` → **main**, `alt` → **footer** olacak şekilde semantik etiketlere çevir.",starter:`<div class="ust">
  <div class="menu">
    <a href="/">Ana sayfa</a>
    <a href="/kurslar">Kurslar</a>
    <a href="/iletisim">İletişim</a>
  </div>
</div>
<div class="icerik">
  <p>QUAGEN'e hoş geldin!</p>
</div>
<div class="alt">© 2026 QUAGEN</div>
`,tests:[{label:"header içinde nav var",check:`!!${e("header nav")}`,expected:!0},{label:"nav içinde 3 bağlantı",check:'document.querySelectorAll("nav a").length',expected:3},{label:"main ana içeriği taşıyor",check:`!!${e("main")} && ${e("main")}.textContent.includes("hoş geldin")`,expected:!0},{label:"footer var",check:`!!${e("footer")}`,expected:!0}],hints:["Her div'in 'görevi' ne? Hangi semantik etiket o görevi anlatıyor?",'Açılış ve kapanış etiketini birlikte değiştir: <div class="ust"> … </div> → <header> … </header>',"class özelliklerini silebilirsin; etiketin kendisi artık anlamı taşıyor."],solution:`<header>
  <nav>
    <a href="/">Ana sayfa</a>
    <a href="/kurslar">Kurslar</a>
    <a href="/iletisim">İletişim</a>
  </nav>
</header>
<main>
  <p>QUAGEN'e hoş geldin!</p>
</main>
<footer>© 2026 QUAGEN</footer>`},{id:"p11c2",lang:"html",kind:"Yaz",title:"Blog Sayfası",fn:"index",prompt:"Tek bir `<h1>QUAGEN Blog</h1>` ve altında **iki `<article>`** olan bir sayfa yaz. Her article bir `<h2>` başlık ve bir `<p>` paragraf içersin.",starter:`<!-- Blog sayfanı buraya yaz -->
`,tests:[{label:"tam olarak 1 adet h1",check:'document.querySelectorAll("h1").length',expected:1},{label:"h1 metni",check:`(${e("h1")} || {}).textContent?.trim()`,expected:"QUAGEN Blog"},{label:"2 article",check:'document.querySelectorAll("article").length',expected:2},{label:"her article'da h2 ve p",check:'document.querySelectorAll("article > h2").length === 2 && document.querySelectorAll("article > p").length >= 2',expected:!0}],hints:["Sayfanın ana başlığı kaç tane olmalı? Yazıların başlıkları hangi seviyede?","<article> içine önce <h2>, sonra <p> koy. İkinci yazı için bloğu tekrarla.",`<h1>QUAGEN Blog</h1>
<article><h2>…</h2><p>…</p></article>`],solution:`<h1>QUAGEN Blog</h1>
<article>
  <h2>Neden yazarak öğrenmeli?</h2>
  <p>Çünkü beyin üreterek öğrenir.</p>
</article>
<article>
  <h2>Aralıklı tekrar</h2>
  <p>Unutmadan hemen önce hatırla.</p>
</article>`},{id:"p11c3",lang:"html",kind:"Yaz",title:"Erişilebilir Görsel & Güvenli Bağlantı",fn:"index",prompt:'Görsele anlamlı bir **alt** metni ekle. Bağlantıyı `https://quagen.dev` adresine yönlendir, **yeni sekmede** açılsın (`target="_blank"`) ve güvenlik için `rel="noopener"` içersin.',starter:`<img src="logo.png">
<a href="#">Siteyi ziyaret et</a>
`,tests:[{label:"img src korunmuş",check:`${e("img")}?.getAttribute("src")`,expected:"logo.png"},{label:"alt metni dolu",check:`(${e("img")}?.alt || "").trim().length > 0`,expected:!0},{label:"href doğru",check:`${e("a")}?.getAttribute("href")`,expected:"https://quagen.dev"},{label:"yeni sekmede açılır",check:`${e("a")}?.target`,expected:"_blank"},{label:"rel noopener içerir",check:`(${e("a")}?.rel || "").includes("noopener")`,expected:!0}],hints:["Bir etikete ek bilgi nasıl verilir? KAM'in anlattığı örnekte img'nin yanında ne vardı?",'Özellikler açılış etiketine isim="değer" olarak yazılır: alt="…"','<a href="https://quagen.dev" target="_blank" rel="noopener">'],solution:`<img src="logo.png" alt="QUAGEN logosu">
<a href="https://quagen.dev" target="_blank" rel="noopener">Siteyi ziyaret et</a>`}],cards:[{id:"p11k1",q:"<div> yerine <nav>, <main> gibi semantik etiket kullanmanın faydası?",a:"Erişilebilirlik (ekran okuyucular bölgeleri tanır), SEO ve okunabilir kod. Görünüm aynı, anlam farklı."},{id:"p11k2",q:"Bir sayfada kaç <h1> olmalı ve başlıklar nasıl sıralanmalı?",a:"Bir tane. Seviye atlamadan: h1 → h2 → h3."},{id:"p11k3",q:"img etiketinde alt özelliği ne işe yarar?",a:"Görseli göremeyenlere okunur ve görsel yüklenmezse gösterilir. Anlamlı bir açıklama olmalı."}]},{id:"p12",no:12,track:"web",title:"Listeler, Tablolar & Formlar",short:"Liste & Form",goal:"Veriyi doğru yapıda sun; kullanıcıdan veri alan erişilebilir formlar kur.",concepts:["ol / ul / li","table · thead · tbody","label + input","input türleri & required"],predict:{lang:"html",code:`<label for="e">E-posta</label>
<input id="e" type="email">`,options:["Hiçbir şey olmaz","Kutu odaklanır (imleç kutuya gider)","Form gönderilir","Hata verir"],answer:1,why:"label'ın for değeri input'un id'siyle eşleşirse ikisi bağlanır: etikete tıklamak kutuyu odaklar ve ekran okuyucu kutuyu 'E-posta' diye okur. Önizlemede dene!"},example:{title:"Erişilebilir bir kayıt formu",lang:"html",code:`<form>
  <label for="ad">Ad</label>
  <input id="ad" name="ad" required>

  <label for="yas">Yaş</label>
  <input id="yas" name="yas" type="number" min="12">

  <button type="submit">Kayıt ol</button>
</form>`,steps:[{lines:[1,9],text:"<form> içindeki alanlar birlikte gönderilir."},{lines:[2,3],text:'label for="ad" ↔ input id="ad": bağlantı kuruldu. name, gönderilen verideki anahtar adıdır.'},{lines:[3],text:"required: alan boşsa tarayıcı formu göndermez ve uyarı gösterir — tek satır JS yazmadan doğrulama."},{lines:[6],text:'type="number" mobilde sayı klavyesi açar; min en küçük değeri belirler. email, password, date gibi türler de var.'},{lines:[8],text:"Önizlemede boş formu göndermeyi dene: tarayıcı seni durduracak."}]},challenges:[{id:"p12c1",lang:"html",kind:"Değiştir",title:"Sıralı & Sırasız Liste",fn:"index",prompt:'"Kurulum adımları" altına **3 maddelik sıralı liste** (`ol`), "Gerekenler" altına **2 maddelik sırasız liste** (`ul`) ekle.',starter:`<h2>Kurulum adımları</h2>
<!-- sıralı liste -->

<h2>Gerekenler</h2>
<!-- sırasız liste -->
`,tests:[{label:"ol içinde 3 li",check:'document.querySelectorAll("ol > li").length',expected:3},{label:"ul içinde 2 li",check:'document.querySelectorAll("ul > li").length',expected:2}],hints:["Sıra önemliyse hangi liste, önemsizse hangisi?","Her madde <li> ile yazılır ve listenin içine konur.",`<ol>
  <li>İndir</li>
  <li>Kur</li>
  <li>Çalıştır</li>
</ol>`],solution:`<h2>Kurulum adımları</h2>
<ol>
  <li>Node.js indir</li>
  <li>Kur</li>
  <li>node server.js çalıştır</li>
</ol>

<h2>Gerekenler</h2>
<ul>
  <li>Bilgisayar</li>
  <li>Merak</li>
</ul>`},{id:"p12c2",lang:"html",kind:"Yaz",title:"Puan Tablosu",fn:"index",prompt:"Başlık satırında **Ad** ve **Puan** sütunları (`thead` içinde `th`) ve `tbody` içinde **2 öğrenci satırı** olan bir tablo yaz.",starter:`<table>
  <!-- thead ve tbody -->
</table>
`,tests:[{label:"thead'de 2 th",check:'document.querySelectorAll("table thead th").length',expected:2},{label:"başlıklar",check:'[...document.querySelectorAll("thead th")].map(th => th.textContent.trim())',expected:["Ad","Puan"]},{label:"tbody'de 2 satır",check:'document.querySelectorAll("tbody tr").length',expected:2},{label:"toplam 4 hücre",check:'document.querySelectorAll("tbody td").length',expected:4}],hints:["Tablo satırlardan (tr), satırlar hücrelerden oluşur. Başlık hücresi ile veri hücresi aynı etiket mi?","<thead><tr><th>Ad</th><th>Puan</th></tr></thead>","<tbody> içine iki <tr>, her birinde iki <td>."],solution:`<table>
  <thead>
    <tr><th>Ad</th><th>Puan</th></tr>
  </thead>
  <tbody>
    <tr><td>Ece</td><td>92</td></tr>
    <tr><td>Can</td><td>85</td></tr>
  </tbody>
</table>`},{id:"p12c3",lang:"html",kind:"Yaz",title:"Giriş Formu",fn:"index",prompt:'Formu düzelt: e-posta alanı `type="email"`, `name="email"` ve **zorunlu** olsun. Şifre alanı `type="password"` ve **en az 8 karakter** (`minlength`). Her input bir **label**\'a bağlı olsun.',starter:`<form>
  E-posta <input>
  Şifre <input>
  <button>Giriş</button>
</form>
`,tests:[{label:"email alanı zorunlu",check:`!!${e('input[type="email"]')}?.required`,expected:!0},{label:"email name özelliği",check:`${e('input[type="email"]')}?.name`,expected:"email"},{label:"şifre minlength 8",check:`${e('input[type="password"]')}?.minLength`,expected:8},{label:"her input'un label'ı var",check:'[...document.querySelectorAll("input")].every(i => i.labels.length > 0)',expected:!0}],hints:["KAM'in anlattığı örnekteki label'ın input'a nasıl bağlandığını hatırla. Hangi iki özellik eşleşmeliydi?",'<label for="email">E-posta</label> <input id="email" …>','type="email" name="email" required · type="password" minlength="8"'],solution:`<form>
  <label for="email">E-posta</label>
  <input id="email" name="email" type="email" required>
  <label for="sifre">Şifre</label>
  <input id="sifre" name="sifre" type="password" minlength="8">
  <button>Giriş</button>
</form>`}],cards:[{id:"p12k1",q:"label bir input'a nasıl bağlanır?",a:"label'ın for değeri input'un id'siyle aynı olur (ya da input label'ın içine yazılır)."},{id:"p12k2",q:"ol ile ul farkı?",a:"ol sıralı (numaralı), ul sırasız (madde işaretli) listedir. İkisinde de maddeler li."},{id:"p12k3",q:"th ve td farkı?",a:"th başlık hücresi (anlamsal olarak sütun/satır başlığı), td veri hücresi."}]},{id:"p13",no:13,track:"web",title:"CSS: Seçiciler & Kutu Modeli",short:"CSS Temelleri",goal:"Sayfayı biçimlendir; hangi kuralın neden kazandığını ve her öğenin bir kutu olduğunu kavra.",concepts:["seçiciler","özgüllük (specificity)","padding · border · margin","box-sizing"],predict:{lang:"html",code:`<style>
  #ana { color: green; }
  .not { color: blue; }
  p { color: red; }
</style>
<p id="ana" class="not">Ben ne renkteyim?</p>`,options:["Kırmızı","Mavi","Yeşil","Siyah"],answer:2,why:"Özgüllük: id (#) > sınıf (.) > etiket. Sıra değil, seçicinin gücü kazanır. id seçicisi en güçlüsü olduğu için yeşil."},example:{title:"Kutu modeli",lang:"html",code:`<style>
  .kutu {
    width: 200px;
    padding: 20px;
    border: 5px solid #ff4d1f;
    margin: 16px;
  }
  .duzgun { box-sizing: border-box; }
</style>
<div class="kutu">250px genişlik</div>
<div class="kutu duzgun">200px genişlik</div>`,steps:[{lines:[2,3],text:"Her öğe bir kutudur: içerik + padding (iç boşluk) + border (kenarlık) + margin (dış boşluk)."},{lines:[3,4,5],text:"Varsayılan (content-box): width sadece içeriği ölçer. Gerçek genişlik = 200 + 2×20 + 2×5 = 250px!"},{lines:[6],text:"margin kutunun dışındaki boşluktur, genişliğe dahil değildir."},{lines:[8],text:"box-sizing: border-box ile width padding ve border'ı içine alır: kutu tam 200px olur. Profesyoneller hep bunu kullanır."},{lines:[10,11],text:"Önizlemede iki kutunun genişlik farkını gör."}]},challenges:[{id:"p13c1",lang:"css",kind:"Değiştir",title:"Kartı Biçimlendir",fn:"style",prompt:"`.kart`'a **24px padding** ve **12px border-radius** ver. `.baslik`'ın rengini **#ff4d1f** yap.",scaffold:`<div class="kart">
  <h2 class="baslik">QUAGEN</h2>
  <p>Yazarak öğren.</p>
</div>`,starter:`.kart {
  background: #f3efe6;
  /* padding ve border-radius ekle */
}

.baslik {
  /* rengi #ff4d1f yap */
}
`,tests:[{label:".kart padding 24px",check:n(".kart","paddingTop"),expected:"24px"},{label:".kart köşe yuvarlaklığı 12px",check:n(".kart","borderTopLeftRadius"),expected:"12px"},{label:".baslik rengi",check:n(".baslik","color"),expected:"rgb(255, 77, 31)"}],hints:["CSS kuralı: seçici { özellik: değer; } — hangi özellik adlarına ihtiyacın var?","padding: 24px;  border-radius: 12px;","Metin rengi için color: #ff4d1f;"],solution:`.kart {
  background: #f3efe6;
  padding: 24px;
  border-radius: 12px;
}

.baslik {
  color: #ff4d1f;
}`},{id:"p13c2",lang:"css",kind:"Hata Ayıkla",title:"300px Olmalıydı",fn:"style",prompt:"Tasarımcı kutunun **toplam 300px** genişlikte olmasını istiyor ama kutu daha geniş çıkıyor. Padding ve kenarlığı **silmeden** düzelt.",scaffold:'<div class="kutu">300px olmalıyım</div>',starter:`.kutu {
  width: 300px;
  padding: 20px;
  border: 5px solid #121110;
}
`,tests:[{label:"toplam genişlik 300px",check:`${e(".kutu")}.offsetWidth`,expected:300},{label:"padding korunmuş",check:n(".kutu","paddingLeft"),expected:"20px"},{label:"border korunmuş",check:n(".kutu","borderLeftWidth"),expected:"5px"}],hints:["Şu an gerçek genişlik kaç? Hesapla: 300 + padding + border.","width'in neyi ölçtüğünü değiştiren bir özellik vardı. KAM'in anlattığı örneğe bak.","box-sizing: border-box;"],solution:`.kutu {
  box-sizing: border-box;
  width: 300px;
  padding: 20px;
  border: 5px solid #121110;
}`},{id:"p13c3",lang:"css",kind:"Yaz",title:"Sözde Sınıflarla Menü",fn:"style",prompt:"HTML'e dokunmadan: menünün **ilk** maddesi kalın (`font-weight: 700`) olsun, **çift sıradaki** (2., 4.) maddelerin arka planı `#eeeeee` olsun.",scaffold:`<ul class="menu">
  <li>Ana sayfa</li>
  <li>Kurslar</li>
  <li>Blog</li>
  <li>İletişim</li>
</ul>`,starter:`/* .menu li:… seçicilerini yaz */
`,tests:[{label:"ilk madde kalın",check:'getComputedStyle(document.querySelectorAll(".menu li")[0]).fontWeight',expected:"700"},{label:"2. madde arka planı",check:'getComputedStyle(document.querySelectorAll(".menu li")[1]).backgroundColor',expected:"rgb(238, 238, 238)"},{label:"3. madde arka plansız",check:'getComputedStyle(document.querySelectorAll(".menu li")[2]).backgroundColor',expected:"rgba(0, 0, 0, 0)"},{label:"4. madde arka planı",check:'getComputedStyle(document.querySelectorAll(".menu li")[3]).backgroundColor',expected:"rgb(238, 238, 238)"}],hints:["Konumuna göre öğe seçen 'sözde sınıflar' (pseudo-class) iki nokta ile yazılır.",":first-child ve :nth-child(…) — çift sayılar için hangi anahtar kelime?",".menu li:nth-child(even) { background: #eeeeee; }"],solution:`.menu li:first-child {
  font-weight: 700;
}
.menu li:nth-child(even) {
  background: #eeeeee;
}`}],cards:[{id:"p13k1",q:"Özgüllük sıralaması (güçlüden zayıfa)?",a:"inline style > #id > .sınıf / :sözde-sınıf / [özellik] > etiket. Eşitlikte sonra yazılan kazanır."},{id:"p13k2",q:"box-sizing: border-box ne yapar?",a:"width/height değerine padding ve border'ı dahil eder; kutu yazdığın genişlikte kalır."},{id:"p13k3",q:"padding ile margin farkı?",a:"padding kenarlığın içindeki boşluk (arka plan rengini alır), margin kenarlığın dışındaki boşluk."}]},{id:"p14",no:14,track:"web",title:"Flexbox",short:"Flexbox",goal:"Öğeleri tek eksende hizala, dağıt ve sar: modern yerleşimin temel aracı.",concepts:["display: flex","justify-content","align-items","gap · flex-wrap · flex"],predict:{lang:"html",code:`<style>
  .k { display: flex; }
  .k div { padding: 10px; border: 1px solid; }
</style>
<div class="k">
  <div>1</div><div>2</div><div>3</div>
</div>`,options:["Alt alta dizilir","Yan yana dizilir","Üst üste biner","Görünmez olur"],answer:1,why:"display: flex kapsayıcıyı esnek kutuya çevirir; varsayılan yön (flex-direction) row olduğu için çocuklar yan yana dizilir."},example:{title:"Bir navigasyon çubuğu",lang:"html",code:`<style>
  .nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px;
    background: #0f1218;
  }
  .nav a { color: #c6ff3d; }
  .linkler { display: flex; gap: 16px; }
</style>
<nav class="nav">
  <strong style="color:#fff">QUAGEN</strong>
  <div class="linkler"><a>Kurslar</a><a>Blog</a></div>
</nav>`,steps:[{lines:[3],text:"Kapsayıcıya display: flex — çocukları artık ana eksen (yatay) boyunca dizilir."},{lines:[4],text:"justify-content ANA eksende dağıtır: space-between ilk öğeyi başa, sonuncuyu sona iter."},{lines:[5],text:"align-items ÇAPRAZ eksende (dikey) hizalar: center ile hepsi dikeyde ortalanır."},{lines:[10],text:"İç içe flex: linkler de bir flex kapsayıcı. gap öğeler arası boşluk — margin hesabına gerek yok."},{lines:[12,13,14,15],text:"Sonuç: logo solda, linkler sağda, hepsi dikey ortada. Önizlemede gör."}]},challenges:[{id:"p14c1",lang:"css",kind:"Değiştir",title:"Tam Ortala",fn:"style",prompt:"Flexbox ile `.kutu`'yu `.sahne`'nin **hem yatay hem dikey** tam ortasına yerleştir.",scaffold:`<div class="sahne">
  <div class="kutu"></div>
</div>`,starter:`.sahne {
  height: 200px;
  background: #0f1218;
  /* kutuyu tam ortala */
}

.kutu {
  width: 60px;
  height: 60px;
  background: #c6ff3d;
}
`,tests:[{label:".sahne flex kapsayıcı",check:n(".sahne","display"),expected:"flex"},{label:"yatayda ortalı",check:`(() => { const s = ${e(".sahne")}.getBoundingClientRect(), k = ${e(".kutu")}.getBoundingClientRect(); return Math.abs((s.left + s.width / 2) - (k.left + k.width / 2)) < 1.5; })()`,expected:!0},{label:"dikeyde ortalı",check:`(() => { const s = ${e(".sahne")}.getBoundingClientRect(), k = ${e(".kutu")}.getBoundingClientRect(); return Math.abs((s.top + s.height / 2) - (k.top + k.height / 2)) < 1.5; })()`,expected:!0}],hints:["Ana eksen ve çapraz eksen için iki ayrı özellik vardı. Hangileri?","display: flex; justify-content: …; align-items: …;","İkisinin de değeri center."],solution:`.sahne {
  height: 200px;
  background: #0f1218;
  display: flex;
  justify-content: center;
  align-items: center;
}

.kutu {
  width: 60px;
  height: 60px;
  background: #c6ff3d;
}`},{id:"p14c2",lang:"css",kind:"Yaz",title:"Navbar",fn:"style",prompt:"`.nav`: logo **solda**, `.linkler` **sağda**, ikisi **dikeyde ortalı**. `.linkler` içindeki bağlantılar yan yana ve aralarında **16px** boşluk olsun.",scaffold:`<nav class="nav">
  <a class="logo" href="#">QUAGEN</a>
  <div class="linkler">
    <a href="#">Kurslar</a>
    <a href="#">Blog</a>
    <a href="#">Giriş</a>
  </div>
</nav>`,starter:`.nav {
  padding: 12px 20px;
  background: #0f1218;
}
.nav a {
  color: #e8ecf4;
  text-decoration: none;
}
.linkler {
  
}
`,tests:[{label:".nav flex",check:n(".nav","display"),expected:"flex"},{label:"uçlara dağıtılmış",check:n(".nav","justifyContent"),expected:"space-between"},{label:"dikeyde ortalı",check:n(".nav","alignItems"),expected:"center"},{label:".linkler flex",check:n(".linkler","display"),expected:"flex"},{label:"linkler arası 16px",check:n(".linkler","columnGap"),expected:"16px"}],hints:["KAM'in anlattığı örnekteki navbar'ın neredeyse aynısı. Hangi iki kapsayıcı flex olmalı?",".nav'a display, justify-content ve align-items.",".linkler { display: flex; gap: 16px; }"],solution:`.nav {
  padding: 12px 20px;
  background: #0f1218;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.nav a {
  color: #e8ecf4;
  text-decoration: none;
}
.linkler {
  display: flex;
  gap: 16px;
}`},{id:"p14c3",lang:"css",kind:"Yaz",title:"Sarılan Kartlar",fn:"style",prompt:"`.izgara` flex olsun, sığmayan kartlar **alt satıra sarılsın**, kartlar arası **12px** boşluk olsun. Her `.kart` en az **200px** temel genişlikte başlayıp **büyüyebilsin** (`flex: 1 1 200px`).",scaffold:`<div class="izgara">
  <div class="kart">HTML</div>
  <div class="kart">CSS</div>
  <div class="kart">JS</div>
  <div class="kart">DOM</div>
  <div class="kart">API</div>
</div>`,starter:`.izgara {
  
}
.kart {
  padding: 20px;
  background: #141822;
  color: #e8ecf4;
  border-radius: 10px;
}
`,tests:[{label:".izgara flex",check:n(".izgara","display"),expected:"flex"},{label:"sarma açık",check:n(".izgara","flexWrap"),expected:"wrap"},{label:"12px boşluk",check:n(".izgara","rowGap"),expected:"12px"},{label:"kart büyüyebilir",check:n(".kart","flexGrow"),expected:"1"},{label:"kart temel genişliği 200px",check:n(".kart","flexBasis"),expected:"200px"}],hints:["Varsayılan olarak flex öğeleri tek satıra sıkışır. Sarmayı açan özellik?","flex-wrap: wrap; gap: 12px;","flex kısayolu: büyüme küçülme temel → flex: 1 1 200px;"],solution:`.izgara {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.kart {
  flex: 1 1 200px;
  padding: 20px;
  background: #141822;
  color: #e8ecf4;
  border-radius: 10px;
}`}],cards:[{id:"p14k1",q:"justify-content ile align-items farkı?",a:"justify-content ana eksende (row'da yatay), align-items çapraz eksende (row'da dikey) hizalar."},{id:"p14k2",q:"flex: 1 1 200px ne demek?",a:"flex-grow 1 (büyüyebilir), flex-shrink 1 (küçülebilir), flex-basis 200px (başlangıç boyutu)."},{id:"p14k3",q:"Bir öğeyi tam ortalamanın en kısa flex yolu?",a:"Kapsayıcıya display: flex; justify-content: center; align-items: center;"}]},{id:"p15",no:15,track:"web",title:"CSS Grid & Responsive",short:"Grid & Responsive",goal:"İki boyutlu sayfa düzenleri kur ve her ekran boyutuna uyarla.",concepts:["display: grid","fr birimi · repeat()","grid-template-areas","@media"],predict:{lang:"html",code:`<style>
  .g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
  .g div { background: #c6ff3d; padding: 8px; }
</style>
<div class="g">
  <div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div>
</div>`,options:["Tek satırda 6 kutu","3 sütun, 2 satır","2 sütun, 3 satır","Alt alta 6 kutu"],answer:1,why:"repeat(3, 1fr) = üç eşit sütun. 6 öğe 3'erli yerleşir → 2 satır. fr, kalan alanın kesri demektir."},example:{title:"Sayfa düzeni + mobil uyum",lang:"html",code:`<style>
  .sayfa {
    display: grid;
    grid-template-columns: 160px 1fr;
    grid-template-areas: "ust ust" "yan icerik";
    gap: 8px;
  }
  header { grid-area: ust; } aside { grid-area: yan; } main { grid-area: icerik; }
  .sayfa > * { background: #141822; color: #fff; padding: 12px; }
  @media (max-width: 600px) {
    .sayfa { grid-template-columns: 1fr; grid-template-areas: "ust" "icerik" "yan"; }
  }
</style>
<div class="sayfa"><header>Başlık</header><aside>Menü</aside><main>İçerik</main></div>`,steps:[{lines:[3,4],text:"Grid iki boyutludur: sütunları tanımla. 160px sabit, 1fr kalan her şey."},{lines:[5],text:"grid-template-areas düzeni görsel olarak çizer: üst satırı 'ust' iki sütun boyunca kaplar."},{lines:[8],text:"Her öğe grid-area ile bir alana yerleştirilir."},{lines:[10,11,12],text:"@media: ekran 600px ve altıysa tek sütun ve farklı sıra. Responsive tasarımın temeli."},{lines:[14],text:"Önizlemeyi çalıştır; tarayıcıyı daraltırsan düzen değişir."}]},challenges:[{id:"p15c1",lang:"css",kind:"Değiştir",title:"Fotoğraf Galerisi",fn:"style",prompt:"`.galeri`'yi **3 eşit sütunlu** bir grid yap, hücreler arası **10px** boşluk olsun.",scaffold:`<div class="galeri">
  <div class="foto">1</div><div class="foto">2</div><div class="foto">3</div>
  <div class="foto">4</div><div class="foto">5</div><div class="foto">6</div>
</div>`,starter:`.galeri {
  
}
.foto {
  height: 60px;
  background: #3de0ff;
  display: grid;
  place-items: center;
}
`,tests:[{label:".galeri grid",check:n(".galeri","display"),expected:"grid"},{label:"3 sütun",check:`${n(".galeri","gridTemplateColumns")}.split(" ").length`,expected:3},{label:"sütunlar eşit",check:`(function (a) { return Math.max.apply(null, a) - Math.min.apply(null, a) < 1 ? 1 : a.length; })(${n(".galeri","gridTemplateColumns")}.split(" ").map(parseFloat))`,expected:1},{label:"10px boşluk",check:n(".galeri","rowGap"),expected:"10px"}],hints:["Tahmin sorusundaki galeriye bak.","grid-template-columns: repeat(…, 1fr);","display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;"],solution:`.galeri {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.foto {
  height: 60px;
  background: #3de0ff;
  display: grid;
  place-items: center;
}`},{id:"p15c2",lang:"css",kind:"Yaz",title:"Sayfa Düzeni",fn:"style",prompt:"Grid ile: `.ust` tüm genişliği kaplasın; altında `.yan` **200px** genişlikte solda, `.icerik` kalan alanda sağda dursun.",scaffold:`<div class="sayfa">
  <header class="ust">Başlık</header>
  <aside class="yan">Menü</aside>
  <main class="icerik">İçerik</main>
</div>`,starter:`.sayfa {
  
}
.sayfa > * {
  padding: 12px;
  background: #141822;
  color: #e8ecf4;
}
`,tests:[{label:".yan 200px",check:`Math.round(${e(".yan")}.getBoundingClientRect().width)`,expected:200},{label:".ust tam genişlik",check:`Math.round(${e(".ust")}.getBoundingClientRect().width) === Math.round(${e(".sayfa")}.getBoundingClientRect().width)`,expected:!0},{label:".icerik yanın sağında, aynı hizada",check:`(() => { const y = ${e(".yan")}.getBoundingClientRect(), i = ${e(".icerik")}.getBoundingClientRect(); return i.left >= y.right - 0.5 && Math.round(i.top) === Math.round(y.top); })()`,expected:!0}],hints:["İki sütun gerekiyor: biri sabit, biri esnek. Üst satır iki sütunu kaplamalı.","grid-template-columns: 200px 1fr; ve grid-template-areas ya da grid-column: 1 / -1",".ust { grid-column: 1 / -1; } — ya da KAM'in anlattığı örnekteki areas yöntemi."],solution:`.sayfa {
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-areas: "ust ust" "yan icerik";
}
.ust { grid-area: ust; }
.yan { grid-area: yan; }
.icerik { grid-area: icerik; }
.sayfa > * {
  padding: 12px;
  background: #141822;
  color: #e8ecf4;
}`},{id:"p15c3",lang:"css",kind:"Yaz",title:"Mobil Uyum",fn:"style",prompt:"Galeri masaüstünde 3 sütun. **600px ve altı** ekranlarda (`@media (max-width: 600px)`) `.galeri` **tek sütun** (`1fr`) olsun.",scaffold:`<div class="galeri">
  <div class="foto">1</div><div class="foto">2</div><div class="foto">3</div>
</div>`,starter:`.galeri {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.foto { height: 60px; background: #ffc24d; }

/* 600px ve altı ekranlarda tek sütun */
`,tests:[{label:"max-width: 600px medya sorgusu var",check:`${i}.length > 0`,expected:!0},{label:"sorgu içinde .galeri tek sütun",check:`${i}.flatMap(r => [...r.cssRules]).some(r => r.selectorText === ".galeri" && r.style.gridTemplateColumns === "1fr")`,expected:!0}],hints:["Belirli ekran koşullarında geçerli olan kurallar hangi @-kuralıyla yazılır?","@media (max-width: 600px) { … } — içine normal CSS kuralı yazılır.","@media (max-width: 600px) { .galeri { grid-template-columns: 1fr; } }"],solution:`.galeri {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.foto { height: 60px; background: #ffc24d; }

@media (max-width: 600px) {
  .galeri { grid-template-columns: 1fr; }
}`}],cards:[{id:"p15k1",q:"Flexbox mu Grid mi?",a:"Tek eksende hizalama/dağıtma → Flexbox. Satır ve sütun birlikte (iki boyutlu düzen) → Grid."},{id:"p15k2",q:"1fr birimi nedir?",a:"Grid kapsayıcısındaki kalan boş alanın bir payı (fraction)."},{id:"p15k3",q:"Mobile-first yaklaşım nedir?",a:"Önce küçük ekran için yaz, büyük ekranlar için @media (min-width: …) ile genişlet."}]},{id:"p16",no:16,track:"web",title:"DOM: Seçme & Değiştirme",short:"DOM",goal:"JavaScript ile sayfadaki öğeleri bul, içeriklerini ve sınıflarını değiştir, yenilerini üret.",concepts:["querySelector(All)","textContent","classList","createElement · append"],predict:{lang:"html",code:`<p class="x">bir</p>
<p class="x">iki</p>
<script>
  console.log(document.querySelector(".x").textContent);
</script>`,options:["bir","iki","bir, iki","null"],answer:0,why:"querySelector eşleşen İLK öğeyi döndürür. Hepsi için querySelectorAll kullanılır (bir NodeList döner)."},example:{title:"Öğe bul, değiştir, üret",lang:"html",code:`<h1 id="baslik">Merhaba</h1>
<ul id="liste"></ul>
<script>
  const baslik = document.querySelector("#baslik");
  baslik.textContent = "Merhaba, DOM!";
  baslik.classList.add("aktif");

  const li = document.createElement("li");
  li.textContent = "Yeni madde";
  document.querySelector("#liste").append(li);
</script>`,steps:[{lines:[4],text:"DOM, HTML'in JavaScript'teki canlı ağaç hali. querySelector CSS seçicisiyle öğe bulur (#id, .sınıf, etiket)."},{lines:[5],text:"textContent öğenin metnini okur/yazar. Kullanıcıdan gelen metin için innerHTML DEĞİL textContent kullan (XSS güvenliği)."},{lines:[6],text:"classList.add / remove / toggle / contains — biçimi değiştirmek için sınıf ekleyip çıkar."},{lines:[8,9,10],text:"Yeni öğe: createElement ile üret, içeriğini ver, append ile ağaca ekle. Ekleyene kadar ekranda görünmez."}]},challenges:[{id:"p16c1",lang:"js",kind:"Değiştir",title:"Başlığı Güncelle",fn:"app",prompt:'`#baslik`\'ın metnini **"Merhaba QUAGEN"** yap ve ona **`aktif`** sınıfını ekle.',scaffold:'<h1 id="baslik">Merhaba</h1>',starter:`const baslik = document.querySelector("#baslik");
// metni değiştir ve "aktif" sınıfını ekle
`,tests:[{label:"metin güncellendi",check:`${e("#baslik")}.textContent`,expected:"Merhaba QUAGEN"},{label:"aktif sınıfı eklendi",check:`${e("#baslik")}.classList.contains("aktif")`,expected:!0}],hints:["Elinde öğe zaten var (baslik). Metni hangi özellikle değiştirirsin?",'baslik.textContent = "…";','baslik.classList.add("aktif");'],solution:`const baslik = document.querySelector("#baslik");
baslik.textContent = "Merhaba QUAGEN";
baslik.classList.add("aktif");`},{id:"p16c2",lang:"js",kind:"Yaz",title:"Diziden Liste",fn:"app",prompt:"`meyveler` dizisindeki her eleman için bir `<li>` oluştur ve `#liste`'ye ekle.",scaffold:'<ul id="liste"></ul>',starter:`const meyveler = ["elma", "armut", "muz"];
const liste = document.querySelector("#liste");

`,tests:[{label:"3 li oluştu",check:'document.querySelectorAll("#liste li").length',expected:3},{label:"metinler doğru sırada",check:'[...document.querySelectorAll("#liste li")].map(li => li.textContent)',expected:["elma","armut","muz"]}],hints:["Ders 5'teki for...of + KAM'in anlattığı örnekteki createElement → ikisini birleştir.",'for (const m of meyveler) { const li = document.createElement("li"); … }',"li.textContent = m; liste.append(li);"],solution:`const meyveler = ["elma", "armut", "muz"];
const liste = document.querySelector("#liste");

for (const m of meyveler) {
  const li = document.createElement("li");
  li.textContent = m;
  liste.append(li);
}`},{id:"p16c3",lang:"js",kind:"Yaz",title:"Etiket Vurgula",fn:"app",prompt:"`vurgula(kelime)` metni `kelime`'ye eşit olan tüm `.etiket` öğelerine **`vurgu`** sınıfını eklesin ve **kaç öğe vurguladığını** döndürsün.",scaffold:`<p>
  <span class="etiket">js</span>
  <span class="etiket">css</span>
  <span class="etiket">js</span>
  <span class="etiket">html</span>
</p>
<style>.vurgu { background: #c6ff3d; }</style>`,starter:`function vurgula(kelime) {
  
}
`,tests:[{label:'vurgula("js") → 2',check:'vurgula("js")',expected:2},{label:'vurgula("python") → 0',check:'vurgula("python")',expected:0},{label:"doğru öğeler vurgulu",check:'(vurgula("css"), [...document.querySelectorAll(".etiket")].filter(e => e.classList.contains("vurgu")).map(e => e.textContent))',expected:["js","css","js"]}],hints:["Tüm .etiket öğelerini nasıl alırsın? Sonra her biri için ne kontrol etmelisin?",'document.querySelectorAll(".etiket") üzerinde for...of; e.textContent === kelime ise…','Bir sayaç tut: eşleşince classList.add("vurgu") ve sayac++; sonunda return sayac;'],solution:`function vurgula(kelime) {
  let sayac = 0;
  for (const e of document.querySelectorAll(".etiket")) {
    if (e.textContent === kelime) {
      e.classList.add("vurgu");
      sayac++;
    }
  }
  return sayac;
}`}],cards:[{id:"p16k1",q:"textContent ile innerHTML farkı ve güvenlik riski?",a:"innerHTML metni HTML olarak yorumlar; kullanıcı girdisiyle kullanılırsa XSS açığı doğar. Düz metin için textContent."},{id:"p16k2",q:"querySelector ile querySelectorAll farkı?",a:"querySelector ilk eşleşeni (ya da null), querySelectorAll hepsini NodeList olarak döndürür."},{id:"p16k3",q:"Yeni bir öğeyi sayfaya eklemenin 3 adımı?",a:"document.createElement → içeriği/özellikleri ayarla → ebeveyn.append(öğe)."}]},{id:"p17",no:17,track:"web",title:"Olaylar (Events)",short:"Olaylar",goal:"Sayfayı kullanıcı etkileşimine tepki verir hale getir: tıklama, yazma, olay kabarcıklanması.",concepts:["addEventListener","event nesnesi","kabarcıklanma (bubbling)","olay delegasyonu"],predict:{lang:"html",code:`<div id="kutu"><button id="b">Tıkla</button></div>
<script>
  document.querySelector("#kutu").addEventListener("click", () => console.log("div"));
  document.querySelector("#b").addEventListener("click", () => console.log("buton"));
  document.querySelector("#b").click();
</script>`,options:["sadece buton","div, buton","buton, div","sadece div"],answer:2,why:"Olay önce hedefte (buton) tetiklenir, sonra ebeveynlere doğru kabarcıklanır (bubbling): buton → div → body → document."},example:{title:"Bir sayaç",lang:"html",code:`<button id="arttir">+1</button>
<strong id="deger">0</strong>
<script>
  let sayi = 0;
  const deger = document.querySelector("#deger");
  document.querySelector("#arttir").addEventListener("click", (e) => {
    sayi++;
    deger.textContent = sayi;
    console.log("tıklanan:", e.target.id);
  });
</script>`,steps:[{lines:[4],text:"Durum (state) bir değişkende tutulur."},{lines:[6],text:"addEventListener(olayAdı, fonksiyon): olay olduğunda fonksiyon ÇAĞRILIR. Hemen değil — tıklandığında!"},{lines:[7,8],text:"Durumu güncelle, sonra ekrana yansıt. Bu 'durum → görünüm' akışı React'in de temelidir."},{lines:[9],text:"Fonksiyon bir event nesnesi alır: e.target olayı başlatan öğedir. Önizlemede butona bas ve konsola bak."}]},challenges:[{id:"p17c1",lang:"js",kind:"Değiştir",title:"Tıklama Sayacı",fn:"app",prompt:"`#arttir` butonuna her tıklandığında `sayi` 1 artsın ve `#sayi` öğesinde görünsün.",scaffold:'<button id="arttir">+1</button> <span id="sayi">0</span>',starter:`const buton = document.querySelector("#arttir");
const sayiEl = document.querySelector("#sayi");
let sayi = 0;

// tıklama dinleyicisi ekle
`,tests:[{label:"1 tıklama → 1",check:`(${e("#arttir")}.click(), ${e("#sayi")}.textContent)`,expected:"1"},{label:"2 tıklama daha → 3",check:`(${e("#arttir")}.click(), ${e("#arttir")}.click(), ${e("#sayi")}.textContent)`,expected:"3"}],hints:["KAM'in anlattığı örnekteki sayacın neredeyse aynısı. Hangi metotla 'tıklanınca şunu yap' denir?",'buton.addEventListener("click", () => { … });',"İçinde: sayi++; sayiEl.textContent = sayi;"],solution:`const buton = document.querySelector("#arttir");
const sayiEl = document.querySelector("#sayi");
let sayi = 0;

buton.addEventListener("click", () => {
  sayi++;
  sayiEl.textContent = sayi;
});`},{id:"p17c2",lang:"js",kind:"Yaz",title:"Canlı Önizleme",fn:"app",prompt:"Kullanıcı `#ad` kutusuna **yazdıkça** `#onizleme` paragrafı `Merhaba, AD!` göstersin. (`input` olayı)",scaffold:`<input id="ad" placeholder="Adın">
<p id="onizleme"></p>`,starter:`const input = document.querySelector("#ad");
const onizleme = document.querySelector("#onizleme");
`,tests:[{label:'"Ece" yazınca',check:`(() => { const i = ${e("#ad")}; i.value = "Ece"; i.dispatchEvent(new Event("input")); return ${e("#onizleme")}.textContent; })()`,expected:"Merhaba, Ece!"},{label:'"Can" yazınca güncellenir',check:`(() => { const i = ${e("#ad")}; i.value = "Can"; i.dispatchEvent(new Event("input")); return ${e("#onizleme")}.textContent; })()`,expected:"Merhaba, Can!"}],hints:["'click' yerine her tuş vuruşunda tetiklenen olay hangisi?",`input.addEventListener("input", () => { … }); — kutunun içeriği input.value'da.`,"onizleme.textContent = `Merhaba, ${input.value}!`;"],solution:`const input = document.querySelector("#ad");
const onizleme = document.querySelector("#onizleme");

input.addEventListener("input", () => {
  onizleme.textContent = \`Merhaba, \${input.value}!\`;
});`},{id:"p17c3",lang:"js",kind:"Yaz",title:"Olay Delegasyonu",fn:"app",prompt:"`#gorevler` listesine **tek bir** dinleyici ekle: herhangi bir `li`'ye tıklanınca o li'nin `bitti` sınıfı **açılıp kapansın** (toggle). Sonradan eklenen li'ler de çalışmalı!",scaffold:`<ul id="gorevler">
  <li>Kod yaz</li>
  <li>Test et</li>
  <li>Yayınla</li>
</ul>
<style>.bitti { text-decoration: line-through; opacity: .5; } li { cursor: pointer; }</style>`,starter:`const liste = document.querySelector("#gorevler");
// TEK bir dinleyiciyle tüm li'leri yönet
`,tests:[{label:"tıklayınca bitti",check:'(document.querySelectorAll("#gorevler li")[0].click(), document.querySelectorAll("#gorevler li")[0].classList.contains("bitti"))',expected:!0},{label:"tekrar tıklayınca geri alınır",check:'(document.querySelectorAll("#gorevler li")[0].click(), document.querySelectorAll("#gorevler li")[0].classList.contains("bitti"))',expected:!1},{label:"sonradan eklenen li de çalışır",check:`(() => { const li = document.createElement("li"); li.textContent = "Yeni"; ${e("#gorevler")}.append(li); li.click(); return li.classList.contains("bitti"); })()`,expected:!0}],hints:["Tahmin sorusunu hatırla: li'ye tıklama, ebeveyni olan ul'ye de ulaşır. Dinleyiciyi nereye koymalısın?",'liste.addEventListener("click", (e) => { … }); — tıklanan öğe e.target','const li = e.target.closest("li"); if (li) li.classList.toggle("bitti");'],solution:`const liste = document.querySelector("#gorevler");

liste.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (li) li.classList.toggle("bitti");
});`}],cards:[{id:"p17k1",q:"Olay kabarcıklanması (bubbling) nedir?",a:"Olay hedef öğede tetiklendikten sonra sırayla tüm ebeveynlerine yayılır."},{id:"p17k2",q:"Olay delegasyonu nedir, faydası?",a:"Çok sayıda çocuk yerine ebeveyne tek dinleyici koyup e.target ile hedefi bulmak. Sonradan eklenen öğeler de çalışır, daha az dinleyici."},{id:"p17k3",q:'addEventListener("click", f()) neden yanlış?',a:'f() fonksiyonu hemen çalıştırıp sonucunu verir. Fonksiyonun kendisi verilmeli: addEventListener("click", f).'}]},{id:"p18",no:18,track:"web",title:"Formlar & Doğrulama",short:"Form Doğrulama",goal:"Form gönderimini JavaScript ile yönet, girdiyi doğrula ve kullanıcıya anlaşılır hata göster.",concepts:["submit olayı","preventDefault","doğrulama","FormData"],predict:{lang:"js",code:`form.addEventListener("submit", (e) => {
  console.log("gönderildi");
});
// Kullanıcı Gönder'e bastı.`,options:["Sadece konsola yazar","Konsola yazar, sonra sayfa yenilenir","Hiçbir şey olmaz","Hata verir"],answer:1,why:"Formun varsayılan davranışı sayfayı gönderip yenilemektir. JavaScript ile yönetmek için e.preventDefault() çağırmalısın.",run:!1},example:{title:"Gönderimi yakala ve doğrula",lang:"html",code:`<form id="f">
  <label for="kad">Kullanıcı adı</label>
  <input id="kad" name="kad">
  <button>Gönder</button>
  <p id="mesaj"></p>
</form>
<script>
  const form = document.querySelector("#f");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const veri = Object.fromEntries(new FormData(form));
    const msg = document.querySelector("#mesaj");
    msg.textContent = veri.kad.length < 3 ? "En az 3 karakter" : "Hoş geldin " + veri.kad;
  });
</script>`,steps:[{lines:[9],text:"Butona tıklamayı değil, formun submit olayını dinle: Enter tuşuyla gönderim de yakalanır."},{lines:[10],text:"preventDefault: tarayıcının varsayılan davranışını (sayfayı yenilemek) iptal et."},{lines:[11],text:'FormData formdaki tüm alanları name anahtarlarıyla toplar; Object.fromEntries nesneye çevirir: { kad: "…" }.'},{lines:[12,13],text:"Doğrula ve kullanıcıya NE yapması gerektiğini söyleyen net bir mesaj göster."}]},challenges:[{id:"p18c1",lang:"js",kind:"Değiştir",title:"E-posta Kontrolü",fn:"app",prompt:"`epostaGecerliMi(metin)`: tam olarak **bir @** olsun, @'ten önce ve sonra karakter olsun, @'ten sonra en az bir **nokta** ve noktadan sonra karakter olsun. Boşluk olmasın.",scaffold:"",starter:`function epostaGecerliMi(metin) {
  
}
`,tests:[{label:'"ece@quagen.dev" → true',check:'epostaGecerliMi("ece@quagen.dev")',expected:!0},{label:'"ece.quagen.dev" → false',check:'epostaGecerliMi("ece.quagen.dev")',expected:!1},{label:'"ece@quagen" → false',check:'epostaGecerliMi("ece@quagen")',expected:!1},{label:'"@quagen.dev" → false',check:'epostaGecerliMi("@quagen.dev")',expected:!1},{label:'"e@@k.dev" → false',check:'epostaGecerliMi("e@@k.dev")',expected:!1},{label:'"e ce@k.dev" → false',check:'epostaGecerliMi("e ce@k.dev")',expected:!1}],hints:['Kuralları tek tek yaz: split("@") kaç parça vermeli? Ya da düzenli ifade (regex) kullan.','const [ad, alan] = metin.split("@"); parça sayısı 2 olmalı, alan bir nokta içermeli…',"Regex: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(metin)"],solution:`function epostaGecerliMi(metin) {
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(metin);
}`},{id:"p18c2",lang:"js",kind:"Yaz",title:"Şifre Doğrulama",fn:"app",prompt:"Form gönderilince sayfa **yenilenmesin**. Şifre 8 karakterden kısaysa `#hata`'ya **\"Şifre en az 8 karakter olmalı\"** yaz. Geçerliyse `#hata`'yı boşalt ve forma **`basarili`** sınıfını ekle.",scaffold:`<form id="kayit">
  <label for="sifre">Şifre</label>
  <input id="sifre" type="password">
  <button>Kayıt ol</button>
  <p id="hata" style="color:#c00"></p>
</form>`,starter:`const form = document.querySelector("#kayit");

form.addEventListener("submit", (e) => {
  // 1) sayfanın yenilenmesini engelle
  // 2) şifreyi kontrol et
});
`,tests:[{label:"kısa şifrede hata mesajı",check:`(() => { ${e("#sifre")}.value = "123"; ${e("#kayit")}.requestSubmit(); return ${e("#hata")}.textContent; })()`,expected:"Şifre en az 8 karakter olmalı"},{label:"geçerli şifrede başarı",check:`(() => { ${e("#sifre")}.value = "12345678"; ${e("#kayit")}.requestSubmit(); return [${e("#hata")}.textContent, ${e("#kayit")}.classList.contains("basarili")]; })()`,expected:["",!0]},{label:"sayfa yenilenmez (preventDefault)",check:"window.__kdNoPrevent !== true",expected:!0}],hints:["KAM'in anlattığı örnekteki submit dinleyicisinin ilk satırı neydi?",'e.preventDefault(); sonra const sifre = document.querySelector("#sifre").value;','if (sifre.length < 8) { hata.textContent = "…"; } else { hata.textContent = ""; form.classList.add("basarili"); }'],solution:`const form = document.querySelector("#kayit");
const hata = document.querySelector("#hata");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const sifre = document.querySelector("#sifre").value;
  if (sifre.length < 8) {
    hata.textContent = "Şifre en az 8 karakter olmalı";
  } else {
    hata.textContent = "";
    form.classList.add("basarili");
  }
});`},{id:"p18c3",lang:"js",kind:"Yaz",title:"Formdan Nesneye",fn:"app",prompt:"`formuNesneyeCevir(form)` formdaki alanları `{ name: değer }` nesnesine çevirip döndürsün. (İşaretsiz checkbox'lar dahil edilmez.)",scaffold:`<form id="profil">
  <input name="ad" value="Deniz">
  <select name="sehir">
    <option>Ankara</option>
    <option selected>İzmir</option>
  </select>
  <label><input name="bulten" type="checkbox" value="evet" checked> Bülten</label>
</form>`,starter:`function formuNesneyeCevir(form) {
  
}
`,tests:[{label:"tüm alanlar",check:`formuNesneyeCevir(${e("#profil")})`,expected:{ad:"Deniz",sehir:"İzmir",bulten:"evet"}},{label:"checkbox işaretsizken",check:`(${e('[name="bulten"]')}.checked = false, formuNesneyeCevir(${e("#profil")}))`,expected:{ad:"Deniz",sehir:"İzmir"}}],hints:["Formdaki tüm alanları name'leriyle toplayan hazır bir yapı vardı. KAM'in anlattığı örneğe bak.","new FormData(form) → [anahtar, değer] çiftleri üretir.","return Object.fromEntries(new FormData(form));"],solution:`function formuNesneyeCevir(form) {
  return Object.fromEntries(new FormData(form));
}`}],cards:[{id:"p18k1",q:"e.preventDefault() ne işe yarar?",a:"Olayın varsayılan tarayıcı davranışını iptal eder (form gönderip sayfayı yenilemek, linke gitmek…)."},{id:"p18k2",q:"Neden butonun click'i değil formun submit olayı dinlenir?",a:"submit; Enter tuşuyla gönderimi ve tarayıcının yerleşik doğrulamasını (required…) da kapsar."},{id:"p18k3",q:"İstemci tarafı doğrulama yeterli mi?",a:"Hayır. Kullanıcı deneyimi içindir; güvenlik için sunucu da mutlaka doğrulamalı."}]},{id:"p19",no:19,track:"web",title:"Fetch & API",short:"Fetch & API",goal:"Sunucudan veri çek, hataları yönet ve gelen veriyi sayfada göster.",concepts:["fetch","res.ok · res.json()","JSON","yükleniyor / hata durumları"],predict:{lang:"js",code:`const sonuc = fetch("/api/kurslar");
console.log(sonuc);`,options:["Kurs dizisi","Bir Promise","JSON metni","undefined"],answer:1,why:"fetch hemen bir Promise döndürür; ağ cevabı (Response) ileride gelir. Değeri almak için await (veya then) gerekir — Ders 10'u hatırla.",run:!1},example:{title:"Veri çek ve göster",lang:"html",code:`<p id="durum">Yükleniyor…</p>
<script>
  async function yukle() {
    const durum = document.querySelector("#durum");
    try {
      const res = await fetch("/api/kullanici/1");
      if (!res.ok) throw new Error("HTTP " + res.status);
      const k = await res.json();
      durum.textContent = "Hoş geldin, " + k.ad;
    } catch (err) {
      durum.textContent = "Bir sorun oluştu: " + err.message;
    }
  }
  yukle();
</script>`,steps:[{lines:[1],text:"Kullanıcı beklerken bir 'yükleniyor' durumu göster."},{lines:[6],text:"await fetch(url) → Response. Bu platformda /api/... adresleri sahte bir eğitim API'sine gider."},{lines:[7],text:"fetch 404/500'de hata FIRLATMAZ! res.ok (200–299) kontrolünü kendin yapmalısın."},{lines:[8],text:"res.json() gövdeyi JavaScript nesnesine çevirir — o da bir Promise, await gerekir."},{lines:[10,11],text:"Ağ hatası ya da fırlattığımız hata catch'e düşer: kullanıcıya anlaşılır mesaj."}]},challenges:[{id:"p19c1",lang:"js",kind:"Değiştir",title:"Kurs Adları",fn:"app",prompt:"`kursAdlari()` async fonksiyonu `/api/kurslar` adresinden kursları çekip **sadece adlarını** dizi olarak döndürsün. (Her kurs: `{ id, ad, sure }`)",scaffold:"",starter:`async function kursAdlari() {
  
}
`,tests:[{label:"kursAdlari()",check:"kursAdlari()",expected:["JavaScript","CSS","React"]}],hints:["İki await gerekiyor: biri fetch için, biri json için.",'const res = await fetch("/api/kurslar"); const kurslar = await res.json();',"return kurslar.map(k => k.ad);"],solution:`async function kursAdlari() {
  const res = await fetch("/api/kurslar");
  const kurslar = await res.json();
  return kurslar.map(k => k.ad);
}`},{id:"p19c2",lang:"js",kind:"Yaz",title:"Güvenli Kullanıcı Getir",fn:"app",prompt:"`kullaniciGetir(id)` `/api/kullanici/ID` adresinden kullanıcıyı getirsin. Cevap başarısızsa (`res.ok` false) **null** döndürsün.",scaffold:"",starter:`async function kullaniciGetir(id) {
  
}
`,tests:[{label:"kullaniciGetir(1)",check:"kullaniciGetir(1)",expected:{id:1,ad:"Deniz",rol:"öğrenci"}},{label:"kullaniciGetir(99) → null",check:"kullaniciGetir(99)",expected:null}],hints:["fetch 404'te hata fırlatır mı? KAM'in anlattığı örnekteki 7. satıra bak.","URL'yi template literal ile kur: `/api/kullanici/${id}`","if (!res.ok) return null; return await res.json();"],solution:`async function kullaniciGetir(id) {
  const res = await fetch(\`/api/kullanici/\${id}\`);
  if (!res.ok) return null;
  return await res.json();
}`},{id:"p19c3",lang:"js",kind:"Yaz",title:"Kursları Listele",fn:"app",prompt:"`kurslariGoster()` kursları çekip `#kurslar` listesini **önce temizlesin**, sonra her kurs için `AD (SÜRE saat)` metinli bir `<li>` eklesin.",scaffold:`<h2>Kurslar</h2>
<ul id="kurslar"><li>Yükleniyor…</li></ul>`,starter:`async function kurslariGoster() {
  
}

kurslariGoster();
`,tests:[{label:"liste doğru",check:'(async () => { await kurslariGoster(); return [...document.querySelectorAll("#kurslar li")].map(l => l.textContent); })()',expected:["JavaScript (10 saat)","CSS (6 saat)","React (12 saat)"]},{label:"iki kez çağrılınca tekrar etmez",check:'(async () => { await kurslariGoster(); await kurslariGoster(); return document.querySelectorAll("#kurslar li").length; })()',expected:3}],hints:["Üç adım: veriyi çek → listeyi temizle → her kurs için li üret. Ders 16'daki diziden liste görevini hatırla.",'liste.innerHTML = ""; ile temizle (burada kullanıcı girdisi yok, güvenli).',"li.textContent = `${k.ad} (${k.sure} saat)`;"],solution:`async function kurslariGoster() {
  const res = await fetch("/api/kurslar");
  const kurslar = await res.json();
  const liste = document.querySelector("#kurslar");
  liste.innerHTML = "";
  for (const k of kurslar) {
    const li = document.createElement("li");
    li.textContent = \`\${k.ad} (\${k.sure} saat)\`;
    liste.append(li);
  }
}

kurslariGoster();`}],cards:[{id:"p19k1",q:"fetch 404 cevabında hata fırlatır mı?",a:"Hayır. Sadece ağ hatasında reddedilir; HTTP hatalarını res.ok / res.status ile kendin kontrol etmelisin."},{id:"p19k2",q:"res.json() neden await ister?",a:"Gövde akış halinde gelir; okunup ayrıştırılması asenkron olduğu için Promise döndürür."},{id:"p19k3",q:"Veri çeken bir arayüzde hangi 3 durum tasarlanmalı?",a:"Yükleniyor, hata ve başarı (veri / boş liste)."}]},{id:"p20",no:20,track:"web",title:"Mini Proje: Yapılacaklar",short:"Mini Proje",goal:"Öğrendiğin her şeyi birleştir: durum (state) → render deseniyle gerçek bir uygulama kur.",concepts:["state → render","tek doğruluk kaynağı","olaylar + DOM","bileşenleştirme"],predict:{lang:"html",code:`<ul id="l"></ul>
<script>
  const gorevler = ["Kod yaz"];
  function render() {
    document.querySelector("#l").innerHTML =
      gorevler.map(g => "<li>" + g + "</li>").join("");
  }
  render();
  gorevler.push("Test et");
</script>`,options:["1","2","0","Hata"],answer:0,why:"Diziye ekledik ama render'ı tekrar çağırmadık: ekran durumun ESKİ halini gösterir. Kural: durumu her değiştirdiğinde render et. (React bunu otomatik yapar.)"},example:{title:"Durum → render döngüsü",lang:"html",code:`<button id="b">Beğen</button> <span id="s"></span>
<script>
  const durum = { begeni: 0 };

  function render() {
    document.querySelector("#s").textContent = durum.begeni + " beğeni";
  }

  document.querySelector("#b").addEventListener("click", () => {
    durum.begeni++;
    render();
  });
  render();
</script>`,steps:[{lines:[3],text:"Tek doğruluk kaynağı: uygulamanın tüm verisi tek bir yerde (durum). DOM'dan veri OKUMA, durumdan oku."},{lines:[5,6,7],text:"render: durumu ekrana çeviren fonksiyon. Ekran = f(durum)."},{lines:[9,10,11,12],text:"Olay → durumu değiştir → render. Her etkileşim aynı döngüyü izler; hata ayıklamak kolaylaşır."},{lines:[13],text:"İlk görünüm için bir kez render. Bu desen, Ders 21'de React'e geçişini çok kolaylaştıracak."}]},challenges:[{id:"p20c1",lang:"js",kind:"Değiştir",title:"Görev Ekle",fn:"app",prompt:"`ekle(metin)`: metin boş ya da sadece boşluksa **hiçbir şey yapma**; değilse `gorevler`'e `{ metin, bitti: false }` ekle ve `render()` çağır.",scaffold:`<form id="yeni"><input id="metin" placeholder="Yeni görev"> <button>Ekle</button></form>
<ul id="liste"></ul>
<p id="sayac"></p>
<style>.bitti { text-decoration: line-through; opacity: .5; } li { cursor: pointer; }</style>`,starter:`const gorevler = []; // tek doğruluk kaynağı
const liste = document.querySelector("#liste");

function render() {
  liste.innerHTML = "";
  for (const g of gorevler) {
    const li = document.createElement("li");
    li.textContent = g.metin;
    liste.append(li);
  }
}

function ekle(metin) {
  // boşsa çık; değilse ekle ve render et
}
`,tests:[{label:"görev eklenir",check:'(ekle("Kod yaz"), gorevler.length)',expected:1},{label:"boş görev eklenmez",check:'(ekle("   "), gorevler.length)',expected:1},{label:"ekranda görünür",check:'(ekle("Test et"), [...document.querySelectorAll("#liste li")].map(l => l.textContent))',expected:["Kod yaz","Test et"]},{label:"doğru biçimde saklanır",check:"gorevler[0]",expected:{metin:"Kod yaz",bitti:!1}}],hints:["Boşluk kontrolü için Ders 8'de hangi string metodunu kullandın?",'if (metin.trim() === "") return;',"gorevler.push({ metin, bitti: false }); render();"],solution:`const gorevler = [];
const liste = document.querySelector("#liste");

function render() {
  liste.innerHTML = "";
  for (const g of gorevler) {
    const li = document.createElement("li");
    li.textContent = g.metin;
    liste.append(li);
  }
}

function ekle(metin) {
  if (metin.trim() === "") return;
  gorevler.push({ metin, bitti: false });
  render();
}`},{id:"p20c2",lang:"js",kind:"Yaz",title:"Tamamlandı İşareti",fn:"app",prompt:"`degistir(index)` görevin `bitti` değerini tersine çevirip render etsin. render, bitmiş görevlerin `li`'sine **`bitti`** sınıfı eklesin ve bir li'ye **tıklanınca** o görev için `degistir` çağrılsın.",scaffold:`<form id="yeni"><input id="metin" placeholder="Yeni görev"> <button>Ekle</button></form>
<ul id="liste"></ul>
<p id="sayac"></p>
<style>.bitti { text-decoration: line-through; opacity: .5; } li { cursor: pointer; }</style>`,starter:`const gorevler = [];
const liste = document.querySelector("#liste");

function render() {
  liste.innerHTML = "";
  gorevler.forEach((g, i) => {
    const li = document.createElement("li");
    li.textContent = g.metin;
    // bitti ise sınıf ekle, tıklanınca degistir(i)
    liste.append(li);
  });
}

function ekle(metin) {
  if (metin.trim() === "") return;
  gorevler.push({ metin, bitti: false });
  render();
}

function degistir(index) {
  
}
`,tests:[{label:"degistir durumu çevirir",check:'(ekle("A"), ekle("B"), degistir(1), gorevler[1].bitti)',expected:!0},{label:"bitti sınıfı görünür",check:'document.querySelectorAll("#liste li")[1].classList.contains("bitti")',expected:!0},{label:"tıklamak da çalışır",check:'(document.querySelectorAll("#liste li")[0].click(), gorevler[0].bitti)',expected:!0},{label:"geri alınabilir",check:'(degistir(1), document.querySelectorAll("#liste li")[1].classList.contains("bitti"))',expected:!1}],hints:["Durum → render: degistir sadece durumu değiştirip render çağırmalı. DOM'a dokunma!","gorevler[index].bitti = !gorevler[index].bitti; render();",'render içinde: if (g.bitti) li.classList.add("bitti"); li.addEventListener("click", () => degistir(i));'],solution:`const gorevler = [];
const liste = document.querySelector("#liste");

function render() {
  liste.innerHTML = "";
  gorevler.forEach((g, i) => {
    const li = document.createElement("li");
    li.textContent = g.metin;
    if (g.bitti) li.classList.add("bitti");
    li.addEventListener("click", () => degistir(i));
    liste.append(li);
  });
}

function ekle(metin) {
  if (metin.trim() === "") return;
  gorevler.push({ metin, bitti: false });
  render();
}

function degistir(index) {
  gorevler[index].bitti = !gorevler[index].bitti;
  render();
}`},{id:"p20c3",lang:"js",kind:"Yaz",title:"Sayaç, Temizle & Form",fn:"app",prompt:"Uygulamayı tamamla: (1) `kalanSayisi()` bitmemiş görev sayısını döndürsün; (2) render `#sayac`'a **\"N görev kaldı\"** yazsın; (3) `temizle()` bitmiş görevleri silip render etsin; (4) `#yeni` formu gönderilince input'taki metin `ekle` ile eklensin ve input boşalsın.",scaffold:`<form id="yeni"><input id="metin" placeholder="Yeni görev"> <button>Ekle</button></form>
<ul id="liste"></ul>
<p id="sayac"></p>
<style>.bitti { text-decoration: line-through; opacity: .5; } li { cursor: pointer; }</style>`,starter:`let gorevler = [];
const liste = document.querySelector("#liste");

function render() {
  liste.innerHTML = "";
  gorevler.forEach((g, i) => {
    const li = document.createElement("li");
    li.textContent = g.metin;
    if (g.bitti) li.classList.add("bitti");
    li.addEventListener("click", () => degistir(i));
    liste.append(li);
  });
  // (2) sayacı güncelle
}

function ekle(metin) {
  if (metin.trim() === "") return;
  gorevler.push({ metin, bitti: false });
  render();
}

function degistir(index) {
  gorevler[index].bitti = !gorevler[index].bitti;
  render();
}

function kalanSayisi() {
  // (1)
}

function temizle() {
  // (3)
}

// (4) form gönderimi
`,tests:[{label:"kalanSayisi",check:'(ekle("A"), ekle("B"), ekle("C"), degistir(0), kalanSayisi())',expected:2},{label:"sayaç metni",check:`${e("#sayac")}.textContent`,expected:"2 görev kaldı"},{label:"temizle bitenleri siler",check:"(temizle(), gorevler.map(g => g.metin))",expected:["B","C"]},{label:"ekran da güncellenir",check:'document.querySelectorAll("#liste li").length',expected:2},{label:"form ile ekleme + input temizlenir",check:`(() => { ${e("#metin")}.value = "D"; ${e("#yeni")}.requestSubmit(); return [gorevler.length, ${e("#metin")}.value, window.__kdNoPrevent !== true]; })()`,expected:[3,"",!0]}],hints:["Her parça daha önce yaptığın bir şey: filter (Ders 7), submit + preventDefault (Ders 18).","kalanSayisi: return gorevler.filter(g => !g.bitti).length; — temizle: gorevler = gorevler.filter(…); render();",'Form: e.preventDefault(); ekle(input.value); input.value = "";'],solution:`let gorevler = [];
const liste = document.querySelector("#liste");

function render() {
  liste.innerHTML = "";
  gorevler.forEach((g, i) => {
    const li = document.createElement("li");
    li.textContent = g.metin;
    if (g.bitti) li.classList.add("bitti");
    li.addEventListener("click", () => degistir(i));
    liste.append(li);
  });
  document.querySelector("#sayac").textContent = \`\${kalanSayisi()} görev kaldı\`;
}

function ekle(metin) {
  if (metin.trim() === "") return;
  gorevler.push({ metin, bitti: false });
  render();
}

function degistir(index) {
  gorevler[index].bitti = !gorevler[index].bitti;
  render();
}

function kalanSayisi() {
  return gorevler.filter(g => !g.bitti).length;
}

function temizle() {
  gorevler = gorevler.filter(g => !g.bitti);
  render();
}

document.querySelector("#yeni").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.querySelector("#metin");
  ekle(input.value);
  input.value = "";
});`}],cards:[{id:"p20k1",q:"'Tek doğruluk kaynağı' ne demek?",a:"Uygulama verisi tek bir yerde (durum) tutulur; ekran ondan türetilir. Veri DOM'dan okunmaz."},{id:"p20k2",q:"Durum değişince ekranın güncellenmesi için ne gerekir?",a:"render'ı tekrar çağırmak. (React gibi kütüphaneler bunu otomatik yapar.)"},{id:"p20k3",q:"Bir uygulamayı adım adım kurarken sıra?",a:"Önce veri modeli (durum) → render → kullanıcı etkileşimleri (olaylar) → kenar durumları (boş girdi vb.)."}]}];window.KD_CURRICULUM=(window.KD_CURRICULUM||[]).concat(t)})();
;
/* assets/js/curriculum-react.js */
(function(){const t=(i=>JSON.stringify(i))([{id:1,metin:"A",bitti:!0},{id:2,metin:"B",bitti:!1},{id:3,metin:"C",bitti:!0}]),e='kd.$$("li.kurs .ad").map((e) => e.textContent)',a=[{id:"p21",no:21,track:"react",title:"JSX & İlk Bileşen",short:"JSX & Bileşen",goal:"Arayüzü küçük, yeniden kullanılabilir fonksiyonlara böl ve JSX ile tarif et.",concepts:["bileşen = fonksiyon","JSX","{ } ile ifade","className · Fragment"],predict:{lang:"jsx",code:`function App() {
  return <p>Toplam: {2 + 3}</p>;
}`,options:["Toplam: {2 + 3}","Toplam: 2 + 3","Toplam: 5","Hata verir"],answer:2,why:"JSX içinde süslü parantez 'buraya JavaScript ifadesi geliyor' demektir. {2 + 3} hesaplanır ve 5 olarak ekrana basılır."},example:{title:"Bir profil bileşeni",lang:"jsx",code:`function Profil() {
  const kullanici = { ad: "Ece", seviye: 3 };
  return (
    <>
      <h2 className="baslik">{kullanici.ad}</h2>
      <p>Seviye: {kullanici.seviye * 10} XP</p>
    </>
  );
}

function App() {
  return <Profil />;
}`,steps:[{lines:[1],text:"React bileşeni, JSX döndüren sıradan bir fonksiyondur. Adı BÜYÜK harfle başlar (Profil) — küçük harfli olanlar HTML etiketi sanılır."},{lines:[2],text:"Bileşen içinde normal JavaScript yazabilirsin: değişkenler, hesaplamalar…"},{lines:[4,7],text:"JSX tek bir kök döndürmeli. Fazladan div istemiyorsan Fragment kullan: <> … </>"},{lines:[5],text:"HTML'deki class yerine className (class JavaScript'te ayrılmış bir kelime). {kullanici.ad} değeri metne gömer."},{lines:[11,12,13],text:"Bileşenler etiket gibi kullanılır: <Profil />. App kök bileşendir; platform onu sayfaya bağlar. Çalıştır ve önizlemeye bak."}]},challenges:[{id:"p21c1",lang:"jsx",kind:"Değiştir",title:"İlk Bileşenin",fn:"App",prompt:'`Selam` bileşeni bir `<h1>` içinde **Merhaba, QUAGEN!** ve altında `className="alt"` olan bir `<p>` içinde **Yazarak öğren.** göstersin.',starter:`function Selam() {
  return <h1>Merhaba!</h1>;
}

function App() {
  return <Selam />;
}
`,tests:[{label:"h1 metni",check:'kd.mount(Selam).querySelector("h1")?.textContent',expected:"Merhaba, QUAGEN!"},{label:"p.alt metni",check:'kd.mount(Selam).querySelector("p.alt")?.textContent',expected:"Yazarak öğren."}],hints:["İki öğe döndürmen gerekiyor. JSX kaç kök kabul ediyordu?","İkisini bir Fragment içine al: return ( <> … </> );",'<p className="alt">Yazarak öğren.</p> — class değil className.'],solution:`function Selam() {
  return (
    <>
      <h1>Merhaba, QUAGEN!</h1>
      <p className="alt">Yazarak öğren.</p>
    </>
  );
}

function App() {
  return <Selam />;
}`},{id:"p21c2",lang:"jsx",kind:"Yaz",title:"Kurs Kartı",fn:"App",prompt:'`KursKarti` bileşeni `kurs` nesnesinden veriyi **süslü parantezle** okuyup şunu göstersin: `<article className="kurs">` içinde `<h3>` kurs adı ve `<p>` **12 saat · Orta**.',starter:`const kurs = { ad: "React", sure: 12, seviye: "Orta" };

function KursKarti() {
  return null;
}

function App() {
  return <KursKarti />;
}
`,tests:[{label:"article.kurs var",check:'!!kd.mount(KursKarti).querySelector("article.kurs")',expected:!0},{label:"h3 kurs adı",check:'kd.mount(KursKarti).querySelector("h3")?.textContent',expected:"React"},{label:"p süre · seviye",check:'kd.mount(KursKarti).querySelector("p")?.textContent',expected:"12 saat · Orta"},{label:"veri değişince arayüz değişir",check:'(() => { kurs.ad = "Vue"; const t = kd.mount(KursKarti).querySelector("h3")?.textContent; kurs.ad = "React"; return t; })()',expected:"Vue"}],hints:["Metni elle yazmak yerine nesneden okumalısın. JSX'te JavaScript ifadesi nasıl yazılıyordu?","<h3>{kurs.ad}</h3>",'<p>{kurs.sure} saat · {kurs.seviye}</p> — hepsini <article className="kurs"> içine al.'],solution:`const kurs = { ad: "React", sure: 12, seviye: "Orta" };

function KursKarti() {
  return (
    <article className="kurs">
      <h3>{kurs.ad}</h3>
      <p>{kurs.sure} saat · {kurs.seviye}</p>
    </article>
  );
}

function App() {
  return <KursKarti />;
}`},{id:"p21c3",lang:"jsx",kind:"Hata Ayıkla",title:"Derlenmeyen Logo",fn:"App",prompt:"Bu bileşende **üç** JSX hatası var; derlenmiyor bile. Önce **Çalıştır**'a bas, hata mesajını oku, sırayla düzelt. (İpucu: JSX, HTML'den daha katıdır.)",starter:`function Logo() {
  return (
    <img src="logo.png" alt="QUAGEN" class="logo">
    <p>QUAGEN</p>
  );
}

function App() {
  return <Logo />;
}
`,tests:[{label:"img.logo alt metni",check:'kd.mount(Logo).querySelector("img.logo")?.getAttribute("alt")',expected:"QUAGEN"},{label:"p metni",check:'kd.mount(Logo).querySelector("p")?.textContent',expected:"QUAGEN"},{label:"React uyarısı yok (className)",check:"!kd.errs.some((e) => /Invalid DOM property/.test(e))",expected:!0}],hints:["Hata mesajı 'Expected corresponding JSX closing tag' ya da 'Adjacent JSX elements' diyor olabilir. JSX'te her etiket kapanmalı mı?","Tek etiketler kendini kapatmalı: <img … />. Yan yana iki öğe bir Fragment'e sarılmalı.","Üçüncü hata derlemeyi bozmaz ama React konsola uyarı basar: class → className."],solution:`function Logo() {
  return (
    <>
      <img src="logo.png" alt="QUAGEN" className="logo" />
      <p>QUAGEN</p>
    </>
  );
}

function App() {
  return <Logo />;
}`}],cards:[{id:"p21k1",q:"React bileşeni nedir ve adı neden büyük harfle başlar?",a:"JSX döndüren bir fonksiyon. Büyük harf, onu HTML etiketinden (div, p) ayırır."},{id:"p21k2",q:"JSX'te HTML'den farklı olan 3 kural?",a:"Tek kök (gerekirse Fragment <>), her etiket kapanır (<img />), class yerine className."},{id:"p21k3",q:"JSX'te JavaScript ifadesi nasıl yazılır?",a:"Süslü parantez içinde: {kullanici.ad}, {2 + 3}, {liste.length}"}]},{id:"p22",no:22,track:"react",title:"Props & Kompozisyon",short:"Props",goal:"Bileşenlere dışarıdan veri ver; küçük parçalardan büyük arayüzler kur.",concepts:["props","destructuring","varsayılan değer","children"],predict:{lang:"jsx",code:`function Selam({ ad }) {
  return <p>Merhaba, {ad}!</p>;
}

function App() {
  return <Selam isim="Ece" />;
}`,options:["Merhaba, Ece!","Merhaba, !","Merhaba, undefined!","Hata verir"],answer:1,why:"Bileşen 'ad' prop'unu bekliyor ama 'isim' gönderildi. ad undefined olur ve React undefined'ı ekrana hiçbir şey olarak basar. Prop adları birebir eşleşmeli."},example:{title:"Yeniden kullanılabilir kart",lang:"jsx",code:`function Rozet({ metin, renk = "#c6ff3d" }) {
  return <span style={{ background: renk, padding: "2px 8px" }}>{metin}</span>;
}

function Kart({ baslik, children }) {
  return (
    <section style={{ border: "1px solid #ccc", padding: 12, marginBottom: 8 }}>
      <h3>{baslik}</h3>
      {children}
    </section>
  );
}

function App() {
  return (
    <>
      <Kart baslik="React"><Rozet metin="Yeni" /></Kart>
      <Kart baslik="CSS"><Rozet metin="Popüler" renk="#3de0ff" /></Kart>
    </>
  );
}`,steps:[{lines:[1],text:'Props, bileşene verilen tek bir nesnedir. { metin, renk } ile parçalarız (destructuring). renk = "#c6ff3d" varsayılan değer.'},{lines:[2],text:"style bir nesne alır: dıştaki {} JavaScript, içteki {} nesne. Özellik adları camelCase."},{lines:[5,9],text:"children: açılış ve kapanış etiketi arasına yazılan her şey. Kart içine ne konacağını bilmez — kompozisyon."},{lines:[16,17],text:"Aynı bileşen farklı props ile tekrar tekrar kullanılır. Props salt okunurdur: bileşen kendi props'unu değiştirmez."}]},challenges:[{id:"p22c1",lang:"jsx",kind:"Değiştir",title:"Props ile Selam",fn:"App",prompt:"`Selam` bileşeni `ad` prop'unu alıp **Merhaba, AD!** yazsın. App zaten iki farklı ad gönderiyor.",starter:`function Selam() {
  return <p>Merhaba, misafir!</p>;
}

function App() {
  return (
    <>
      <Selam ad="Ece" />
      <Selam ad="Can" />
    </>
  );
}
`,tests:[{label:'ad="Ece"',check:'kd.mount(Selam, { ad: "Ece" }).textContent',expected:"Merhaba, Ece!"},{label:'ad="Can"',check:'kd.mount(Selam, { ad: "Can" }).textContent',expected:"Merhaba, Can!"},{label:"App iki selam gösterir",check:'kd.$$("#root p").map((p) => p.textContent)',expected:["Merhaba, Ece!","Merhaba, Can!"]}],hints:["Bileşen fonksiyonu ilk parametresinde ne alır?","function Selam({ ad }) { … }","<p>Merhaba, {ad}!</p>"],solution:`function Selam({ ad }) {
  return <p>Merhaba, {ad}!</p>;
}

function App() {
  return (
    <>
      <Selam ad="Ece" />
      <Selam ad="Can" />
    </>
  );
}`},{id:"p22c2",lang:"jsx",kind:"Yaz",title:"Buton Bileşeni",fn:"App",prompt:"`Buton({ metin, tur, onClick })`: `className` değeri **btn btn-TUR** olsun, `tur` verilmezse **birincil** kullanılsın. `onClick` prop'u butona bağlansın.",starter:`function Buton() {
  return <button>Buton</button>;
}

function App() {
  return (
    <>
      <Buton metin="Kaydet" />
      <Buton metin="Vazgeç" tur="ikincil" onClick={() => alert("vazgeçildi")} />
    </>
  );
}
`,tests:[{label:"varsayılan tür",check:'kd.mount(Buton, { metin: "Kaydet" }).querySelector("button")?.className',expected:"btn btn-birincil"},{label:'tur="ikincil"',check:'kd.mount(Buton, { metin: "x", tur: "ikincil" }).querySelector("button")?.className',expected:"btn btn-ikincil"},{label:"metin",check:'kd.mount(Buton, { metin: "Kaydet" }).querySelector("button")?.textContent',expected:"Kaydet"},{label:"onClick çalışır",check:'(() => { let n = 0; kd.mount(Buton, { metin: "x", onClick: () => n++ }).querySelector("button").click(); return n; })()',expected:1}],hints:["Üç prop'u parçala; birine varsayılan değer ver. KAM'in anlattığı örnekteki Rozet'e bak.",'function Buton({ metin, tur = "birincil", onClick })',"className={`btn btn-${tur}`} onClick={onClick}"],solution:`function Buton({ metin, tur = "birincil", onClick }) {
  return (
    <button className={\`btn btn-\${tur}\`} onClick={onClick}>
      {metin}
    </button>
  );
}

function App() {
  return (
    <>
      <Buton metin="Kaydet" />
      <Buton metin="Vazgeç" tur="ikincil" onClick={() => alert("vazgeçildi")} />
    </>
  );
}`},{id:"p22c3",lang:"jsx",kind:"Yaz",title:"children ile Kart",fn:"App",prompt:'`Kart({ baslik, children })`: `<section className="kart">` içinde `<h3>` başlık ve `<div className="icerik">` içinde **children** göstersin.',starter:`function Kart() {
  return null;
}

function App() {
  return (
    <Kart baslik="React">
      <p>Bileşenlerle düşün.</p>
    </Kart>
  );
}
`,tests:[{label:"başlık",check:'kd.mount(Kart, { baslik: "React", children: "x" }).querySelector("section.kart h3")?.textContent',expected:"React"},{label:"içine yazı konunca",check:'kd.mount(Kart, { baslik: "x", children: "Bileşenler" }).querySelector(".icerik")?.textContent',expected:"Bileşenler"},{label:"içine etiket konunca",check:'kd.mount(Kart, { baslik: "x", children: React.createElement("b", null, "kalın") }).querySelector(".icerik b")?.textContent',expected:"kalın"}],hints:["Etiketlerin arasına yazılanlar hangi özel prop'a gelir?","function Kart({ baslik, children })",'<div className="icerik">{children}</div>'],solution:`function Kart({ baslik, children }) {
  return (
    <section className="kart">
      <h3>{baslik}</h3>
      <div className="icerik">{children}</div>
    </section>
  );
}

function App() {
  return (
    <Kart baslik="React">
      <p>Bileşenlerle düşün.</p>
    </Kart>
  );
}`}],cards:[{id:"p22k1",q:"Props nedir, bileşen kendi props'unu değiştirebilir mi?",a:"Ebeveynden gelen salt okunur veri nesnesi. Hayır — değişecek veri state olmalı."},{id:"p22k2",q:"children prop'u nedir?",a:"Bileşenin açılış ve kapanış etiketi arasına yazılan içerik. Kompozisyonun temelidir."},{id:"p22k3",q:'style={{ color: "red" }} neden çift süslü parantez?',a:"Dıştaki {} JSX'te JavaScript ifadesi, içteki {} bir nesne literal'i."}]},{id:"p23",no:23,track:"react",title:"State & Olaylar",short:"useState",goal:"Zamanla değişen veriyi state ile yönet; React'in yeniden render döngüsünü kavra.",concepts:["useState","onClick","yeniden render","fonksiyonel güncelleme"],predict:{lang:"jsx",code:`function App() {
  let sayi = 0;
  return (
    <button onClick={() => { sayi++; console.log(sayi); }}>
      {sayi}
    </button>
  );
}
// Butona 3 kez tıklandı. Ekranda ne yazar?`,options:["0","3","1","Hata verir"],answer:0,why:"Normal değişken değişince React haberdar olmaz, ekran yeniden çizilmez (konsolda 1,2,3 görünür ama buton 0 kalır). Ekranı güncellemek için state gerekir. Önizlemede dene!"},example:{title:"Bir beğeni butonu",lang:"jsx",code:`import { useState } from "react";

function Begen() {
  const [sayi, setSayi] = useState(0);
  const [begendi, setBegendi] = useState(false);

  function tikla() {
    setBegendi(!begendi);
    setSayi((s) => (begendi ? s - 1 : s + 1));
  }

  return (
    <button onClick={tikla}>
      {begendi ? "💚" : "🤍"} {sayi}
    </button>
  );
}

export default function App() {
  return <Begen />;
}`,steps:[{lines:[1],text:"Gerçek projede hook'lar react paketinden import edilir. (Platformda bu satır isteğe bağlı.)"},{lines:[4],text:"useState(başlangıç) → [değer, değiştirici]. Değiştirici çağrılınca React bileşeni YENİDEN ÇALIŞTIRIR ve ekranı günceller."},{lines:[8],text:"State'i doğrudan değiştirme (begendi = true ✗). Her zaman set fonksiyonuyla."},{lines:[9],text:"Yeni değer öncekine bağlıysa fonksiyonel güncelleme: setSayi(s => s + 1). Güncel değeri garanti eder."},{lines:[13],text:"onClick={tikla} — fonksiyonun kendisini ver, çağırma! onClick={tikla()} render sırasında çalışır."}]},challenges:[{id:"p23c1",lang:"jsx",kind:"Değiştir",title:"Sayaç",fn:"App",prompt:"`#arttir` butonuna tıklanınca `sayi` 1 artsın ve `#sayi` içinde görünsün. State hazır, sadece olayı bağla.",starter:`import { useState } from "react";

function Sayac() {
  const [sayi, setSayi] = useState(0);
  return (
    <div>
      <span id="sayi">{sayi}</span>
      <button id="arttir">+1</button>
    </div>
  );
}

export default function App() {
  return <Sayac />;
}
`,tests:[{label:"başlangıç 0",check:'kd.text("#sayi")',expected:"0"},{label:"1 tık → 1",check:'(async () => { await kd.click("#arttir"); return kd.text("#sayi"); })()',expected:"1"},{label:"2 tık daha → 3",check:'(async () => { await kd.click("#arttir"); await kd.click("#arttir"); return kd.text("#sayi"); })()',expected:"3"}],hints:["Butonun tıklandığını React'e hangi prop ile söylersin?","<button onClick={…}>","onClick={() => setSayi(sayi + 1)}"],solution:`import { useState } from "react";

function Sayac() {
  const [sayi, setSayi] = useState(0);
  return (
    <div>
      <span id="sayi">{sayi}</span>
      <button id="arttir" onClick={() => setSayi((s) => s + 1)}>+1</button>
    </div>
  );
}

export default function App() {
  return <Sayac />;
}`},{id:"p23c2",lang:"jsx",kind:"Yaz",title:"Göster / Gizle",fn:"App",prompt:'`#gecis` butonu bir `acik` state\'ini açıp kapatsın. Açıkken `<p id="gizli">Sürpriz! 🎉</p>` görünsün ve buton **Gizle** yazsın; kapalıyken paragraf **hiç render edilmesin** ve buton **Göster** yazsın.',starter:`function Gecis() {
  return <button id="gecis">Göster</button>;
}

function App() {
  return <Gecis />;
}
`,tests:[{label:"başta gizli",check:'kd.$("#gizli") === null',expected:!0},{label:"tıklayınca görünür",check:'(async () => { await kd.click("#gecis"); return kd.text("#gizli"); })()',expected:"Sürpriz! 🎉"},{label:"buton metni Gizle",check:'kd.text("#gecis")',expected:"Gizle"},{label:"tekrar tıklayınca kapanır",check:'(async () => { await kd.click("#gecis"); return [kd.$("#gizli") === null, kd.text("#gecis")]; })()',expected:[!0,"Göster"]}],hints:["Bir boolean state'e ihtiyacın var. Başlangıç değeri ne olmalı?",'Koşullu render: {acik && <p id="gizli">…</p>}','Buton metni için üçlü operatör: {acik ? "Gizle" : "Göster"}'],solution:`function Gecis() {
  const [acik, setAcik] = useState(false);
  return (
    <div>
      <button id="gecis" onClick={() => setAcik(!acik)}>
        {acik ? "Gizle" : "Göster"}
      </button>
      {acik && <p id="gizli">Sürpriz! 🎉</p>}
    </div>
  );
}

function App() {
  return <Gecis />;
}`},{id:"p23c3",lang:"jsx",kind:"Hata Ayıkla",title:"+3 Neden +1?",fn:"App",prompt:"İki hata var: **+3** butonu sadece 1 artırıyor ve **−1** sayıyı sıfırın altına düşürebiliyor. Sayaç asla negatif olmamalı.",starter:`function Sayac() {
  const [sayi, setSayi] = useState(0);

  function ucArttir() {
    setSayi(sayi + 1);
    setSayi(sayi + 1);
    setSayi(sayi + 1);
  }

  return (
    <div>
      <span id="sayi">{sayi}</span>
      <button id="arti" onClick={() => setSayi(sayi + 1)}>+1</button>
      <button id="arti3" onClick={ucArttir}>+3</button>
      <button id="eksi" onClick={() => setSayi(sayi - 1)}>−1</button>
      <button id="sifirla" onClick={() => setSayi(0)}>Sıfırla</button>
    </div>
  );
}

function App() {
  return <Sayac />;
}
`,tests:[{label:"+3 → 3",check:'(async () => { await kd.click("#arti3"); return kd.text("#sayi"); })()',expected:"3"},{label:"5 kez −1 → 0 (negatif yok)",check:'(async () => { for (let i = 0; i < 5; i++) await kd.click("#eksi"); return kd.text("#sayi"); })()',expected:"0"},{label:"+1 ve sıfırla",check:'(async () => { await kd.click("#arti"); await kd.click("#sifirla"); return kd.text("#sayi"); })()',expected:"0"}],hints:["Bir render içinde 'sayi' değişkeninin değeri sabittir. Üç kez sayi + 1 yazmak = üç kez 0 + 1.","Önceki değere bağlı güncelleme için fonksiyon ver: setSayi(s => s + 1)","Negatif olmaması için: setSayi(s => Math.max(0, s - 1))"],solution:`function Sayac() {
  const [sayi, setSayi] = useState(0);

  function ucArttir() {
    setSayi((s) => s + 1);
    setSayi((s) => s + 1);
    setSayi((s) => s + 1);
  }

  return (
    <div>
      <span id="sayi">{sayi}</span>
      <button id="arti" onClick={() => setSayi((s) => s + 1)}>+1</button>
      <button id="arti3" onClick={ucArttir}>+3</button>
      <button id="eksi" onClick={() => setSayi((s) => Math.max(0, s - 1))}>−1</button>
      <button id="sifirla" onClick={() => setSayi(0)}>Sıfırla</button>
    </div>
  );
}

function App() {
  return <Sayac />;
}`}],cards:[{id:"p23k1",q:"Normal değişken yerine neden state kullanılır?",a:"State değişince React bileşeni yeniden render eder; normal değişken değişikliği ekrana yansımaz ve her render'da sıfırlanır."},{id:"p23k2",q:"setSayi(sayi + 1) yerine ne zaman setSayi(s => s + 1)?",a:"Yeni değer öncekine bağlıysa — özellikle aynı olayda birden fazla güncelleme varsa."},{id:"p23k3",q:"onClick={kaydet()} neden hatalı?",a:"Fonksiyonu render sırasında hemen çağırır. Doğrusu onClick={kaydet} veya onClick={() => kaydet()}."}]},{id:"p24",no:24,track:"react",title:"Listeler, key & Koşullu Render",short:"Listeler",goal:"Dizileri arayüze dönüştür; boş, yükleniyor ve dolu durumlarını doğru göster.",concepts:["map ile render","key","&& ve ? :","boş durum"],predict:{lang:"jsx",code:`function App() {
  const mesajlar = [];
  return (
    <div>
      {mesajlar.length && <p>Yeni mesajın var!</p>}
    </div>
  );
}`,options:["Hiçbir şey","0","false","Yeni mesajın var!"],answer:1,why:"0 && … ifadesi 0 döndürür ve React sayıları ekrana basar! Güvenli yol: {mesajlar.length > 0 && …} ya da üçlü operatör."},example:{title:"Liste + boş durum",lang:"jsx",code:`const OGRENCILER = [
  { id: 1, ad: "Ece", puan: 92 },
  { id: 2, ad: "Can", puan: 74 }
];

function Liste({ ogrenciler }) {
  if (ogrenciler.length === 0) return <p>Henüz öğrenci yok.</p>;
  return (
    <ul>
      {ogrenciler.map((o) => (
        <li key={o.id}>
          {o.ad} {o.puan >= 85 ? "🏅" : ""}
        </li>
      ))}
    </ul>
  );
}

function App() {
  return <Liste ogrenciler={OGRENCILER} />;
}`,steps:[{lines:[7],text:"Erken dönüş (early return) ile boş durum: önce kenar durumu ele al."},{lines:[10],text:"map her öğeyi bir JSX öğesine dönüştürür (Ders 7'deki map ile aynı!)."},{lines:[11],text:"key: React'in hangi öğenin hangisi olduğunu takip etmesi için benzersiz ve SABİT bir kimlik. Veritabanı id'si ideal; index son çare."},{lines:[12],text:"Üçlü operatörle koşullu içerik."}]},challenges:[{id:"p24c1",lang:"jsx",kind:"Değiştir",title:"Meyve Listesi",fn:"App",prompt:"`meyveler` dizisindeki her meyve için bir `<li>` render et. Doğru **key** kullan (konsolda key uyarısı olmasın).",starter:`const meyveler = [
  { id: 1, ad: "Elma" },
  { id: 2, ad: "Armut" },
  { id: 3, ad: "Muz" }
];

function Meyveler() {
  return (
    <ul>
      {/* her meyve için bir <li> */}
    </ul>
  );
}

function App() {
  return <Meyveler />;
}
`,tests:[{label:"3 meyve",check:'kd.$$("#root li").map((l) => l.textContent)',expected:["Elma","Armut","Muz"]},{label:"key uyarısı yok",check:'!kd.errs.some((e) => /unique "key"/.test(e))',expected:!0}],hints:["Bir diziyi JSX listesine hangi dizi metodu dönüştürür?","{meyveler.map((m) => <li>…</li>)}","<li key={m.id}>{m.ad}</li>"],solution:`const meyveler = [
  { id: 1, ad: "Elma" },
  { id: 2, ad: "Armut" },
  { id: 3, ad: "Muz" }
];

function Meyveler() {
  return (
    <ul>
      {meyveler.map((m) => (
        <li key={m.id}>{m.ad}</li>
      ))}
    </ul>
  );
}

function App() {
  return <Meyveler />;
}`},{id:"p24c2",lang:"jsx",kind:"Yaz",title:"Kurs Listesi + Boş Durum",fn:"App",prompt:'`KursListesi({ kurslar })`: kurs varsa `<ul>` içinde her biri için **AD (SÜRE saat)** metinli `<li>`; liste boşsa `<ul>` yerine `<p className="bos">Henüz kurs yok.</p>` göstersin.',starter:`function KursListesi({ kurslar }) {

}

function App() {
  return <KursListesi kurslar={[{ id: 1, ad: "React", sure: 12 }]} />;
}
`,tests:[{label:"iki kurs",check:'[...kd.mount(KursListesi, { kurslar: [{ id: 1, ad: "React", sure: 12 }, { id: 2, ad: "CSS", sure: 6 }] }).querySelectorAll("li")].map((l) => l.textContent)',expected:["React (12 saat)","CSS (6 saat)"]},{label:"boşsa mesaj",check:'kd.mount(KursListesi, { kurslar: [] }).querySelector("p.bos")?.textContent',expected:"Henüz kurs yok."},{label:"boşsa ul yok",check:'kd.mount(KursListesi, { kurslar: [] }).querySelector("ul") === null',expected:!0},{label:"doluysa mesaj yok",check:'kd.mount(KursListesi, { kurslar: [{ id: 1, ad: "X", sure: 1 }] }).querySelector("p.bos") === null',expected:!0}],hints:["Önce boş durumu ele al. KAM'in anlattığı örnekteki erken dönüşe bak.",'if (kurslar.length === 0) return <p className="bos">…</p>;',"<li key={k.id}>{k.ad} ({k.sure} saat)</li>"],solution:`function KursListesi({ kurslar }) {
  if (kurslar.length === 0) return <p className="bos">Henüz kurs yok.</p>;
  return (
    <ul>
      {kurslar.map((k) => (
        <li key={k.id}>{k.ad} ({k.sure} saat)</li>
      ))}
    </ul>
  );
}

function App() {
  return <KursListesi kurslar={[{ id: 1, ad: "React", sure: 12 }]} />;
}`},{id:"p24c3",lang:"jsx",kind:"Yaz",title:"Görev Özeti",fn:"App",prompt:'`GorevListesi({ gorevler })`: her görev bir `<li>`; bitmiş olanların `className`\'i **bitti** olsun. Altında `<p className="ozet">` içinde **2/3 tamamlandı** gibi bir özet göster.',starter:`function GorevListesi({ gorevler }) {
  return null;
}

function App() {
  return (
    <GorevListesi
      gorevler={[
        { id: 1, metin: "JSX öğren", bitti: true },
        { id: 2, metin: "State öğren", bitti: false }
      ]}
    />
  );
}
`,tests:[{label:"tüm görevler",check:`[...kd.mount(GorevListesi, { gorevler: ${t} }).querySelectorAll("li")].map((l) => l.textContent)`,expected:["A","B","C"]},{label:"2 tanesi bitti sınıflı",check:`kd.mount(GorevListesi, { gorevler: ${t} }).querySelectorAll("li.bitti").length`,expected:2},{label:"özet",check:`kd.mount(GorevListesi, { gorevler: ${t} }).querySelector("p.ozet")?.textContent`,expected:"2/3 tamamlandı"}],hints:["İki iş: listeyi render et + biten sayısını hesapla. Hesaplamayı return'den önce yap.","const biten = gorevler.filter((g) => g.bitti).length;",'<li key={g.id} className={g.bitti ? "bitti" : ""}>{g.metin}</li>'],solution:`function GorevListesi({ gorevler }) {
  const biten = gorevler.filter((g) => g.bitti).length;
  return (
    <div>
      <ul>
        {gorevler.map((g) => (
          <li key={g.id} className={g.bitti ? "bitti" : ""}>{g.metin}</li>
        ))}
      </ul>
      <p className="ozet">{biten}/{gorevler.length} tamamlandı</p>
    </div>
  );
}

function App() {
  return (
    <GorevListesi
      gorevler={[
        { id: 1, metin: "JSX öğren", bitti: true },
        { id: 2, metin: "State öğren", bitti: false }
      ]}
    />
  );
}`}],cards:[{id:"p24k1",q:"key neden gerekli, index neden riskli?",a:"React öğeleri key ile eşleştirir. Index, liste sıralanınca/silinince değişir ve yanlış öğenin state'i korunabilir. Sabit id kullan."},{id:"p24k2",q:"{liste.length && <X />} hangi tuzağa düşer?",a:"Liste boşsa 0 ekrana basılır. {liste.length > 0 && <X />} yaz."},{id:"p24k3",q:"Bir liste bileşeni hangi durumları ele almalı?",a:"Boş, (varsa) yükleniyor/hata ve dolu."}]},{id:"p25",no:25,track:"react",title:"Kontrollü Formlar",short:"Formlar",goal:"Form alanlarını state'e bağla; doğrulama ve gönderimi React yoluyla yönet.",concepts:["value + onChange","e.target.value","türetilmiş doğrulama","onSubmit"],predict:{lang:"jsx",code:`function App() {
  return <input value="Ece" />;
}
// Kullanıcı kutuya yazmaya çalışıyor.`,options:["Yazdığı görünür","Hiçbir şey değişmez — kutu kilitli","Sayfa çöker","Kutu boşalır"],answer:1,why:`value verilen input 'kontrollü'dür: değerini React belirler. onChange ile state güncellenmezse değer hep "Ece" kalır. Önizlemede yazmayı dene, konsoldaki React uyarısını oku.`},example:{title:"Kontrollü input",lang:"jsx",code:`function Bulten() {
  const [email, setEmail] = useState("");
  const gecerli = email.includes("@");

  return (
    <form onSubmit={(e) => { e.preventDefault(); alert("Kaydedildi: " + email); }}>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="e-posta"
      />
      <button disabled={!gecerli}>Abone ol</button>
      {!gecerli && email && <p>Geçerli bir e-posta yaz.</p>}
    </form>
  );
}

function App() {
  return <Bulten />;
}`,steps:[{lines:[2],text:"Formun her alanı için bir state: tek doğruluk kaynağı yine state."},{lines:[8,9],text:"value state'ten gelir, onChange her tuşta state'i günceller → ekran yeniden render. Bu döngüye 'kontrollü bileşen' denir."},{lines:[3,12],text:"Doğrulama ayrı bir state DEĞİL: state'ten her render'da TÜRETİLİR. Gereksiz state = senkron dışı kalma riski."},{lines:[6],text:"onSubmit + preventDefault: Ders 18'deki ile aynı fikir, React sözdizimiyle."}]},challenges:[{id:"p25c1",lang:"jsx",kind:"Değiştir",title:"Canlı Selam",fn:"App",prompt:"`#ad` input'unu `ad` state'ine **kontrollü** olarak bağla. `#selam` ad boşsa **Adını yaz**, doluysa **Merhaba, AD!** göstersin.",starter:`function Isim() {
  const [ad, setAd] = useState("");
  return (
    <div>
      <input id="ad" placeholder="Adın" />
      <p id="selam">Adını yaz</p>
    </div>
  );
}

function App() {
  return <Isim />;
}
`,tests:[{label:"başta",check:'kd.text("#selam")',expected:"Adını yaz"},{label:'"Ece" yazınca',check:'(async () => { await kd.type("#ad", "Ece"); return kd.text("#selam"); })()',expected:"Merhaba, Ece!"},{label:"silince geri döner",check:'(async () => { await kd.type("#ad", ""); return kd.text("#selam"); })()',expected:"Adını yaz"}],hints:["Kontrollü input'un iki prop'u var. Hangileri?","value={ad} onChange={(e) => setAd(e.target.value)}",'{ad ? `Merhaba, ${ad}!` : "Adını yaz"}'],solution:`function Isim() {
  const [ad, setAd] = useState("");
  return (
    <div>
      <input id="ad" placeholder="Adın" value={ad} onChange={(e) => setAd(e.target.value)} />
      <p id="selam">{ad ? \`Merhaba, \${ad}!\` : "Adını yaz"}</p>
    </div>
  );
}

function App() {
  return <Isim />;
}`},{id:"p25c2",lang:"jsx",kind:"Yaz",title:"Akıllı Kayıt Butonu",fn:"App",prompt:"`#kaydol` butonu, e-posta **@** içermedikçe **veya** şifre **8 karakterden kısa** oldukça **devre dışı** (`disabled`) olsun. Doğrulamayı ayrı state yerine **türet**.",starter:`function KayitFormu() {
  const [email, setEmail] = useState("");
  const [sifre, setSifre] = useState("");

  return (
    <form>
      <input id="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="e-posta" />
      <input id="sifre" type="password" value={sifre} onChange={(e) => setSifre(e.target.value)} placeholder="şifre" />
      <button id="kaydol">Kayıt ol</button>
    </form>
  );
}

function App() {
  return <KayitFormu />;
}
`,tests:[{label:"başta devre dışı",check:'kd.$("#kaydol").disabled',expected:!0},{label:"ikisi geçerliyse aktif",check:'(async () => { await kd.type("#email", "ece@quagen.dev"); await kd.type("#sifre", "12345678"); return kd.$("#kaydol").disabled; })()',expected:!1},{label:"kısa şifre → devre dışı",check:'(async () => { await kd.type("#sifre", "123"); return kd.$("#kaydol").disabled; })()',expected:!0},{label:"geçersiz e-posta → devre dışı",check:'(async () => { await kd.type("#sifre", "12345678"); await kd.type("#email", "ece"); return kd.$("#kaydol").disabled; })()',expected:!0}],hints:["Formun geçerli olup olmadığı email ve sifre'den hesaplanabilir mi? O zaman yeni state gerekmez.",'const gecerli = email.includes("@") && sifre.length >= 8;','<button id="kaydol" disabled={!gecerli}>'],solution:`function KayitFormu() {
  const [email, setEmail] = useState("");
  const [sifre, setSifre] = useState("");
  const gecerli = email.includes("@") && sifre.length >= 8;

  return (
    <form>
      <input id="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="e-posta" />
      <input id="sifre" type="password" value={sifre} onChange={(e) => setSifre(e.target.value)} placeholder="şifre" />
      <button id="kaydol" disabled={!gecerli}>Kayıt ol</button>
    </form>
  );
}

function App() {
  return <KayitFormu />;
}`},{id:"p25c3",lang:"jsx",kind:"Yaz",title:"Etiket Ekle",fn:"App",prompt:"`#ekle` formu gönderilince sayfa yenilenmesin; `#yeni` içindeki metin **boşlukları kırpılarak** `#etiketler` listesine eklensin ve kutu boşalsın. Boş metin eklenmesin.",starter:`function Etiketler() {
  const [metin, setMetin] = useState("");
  const [etiketler, setEtiketler] = useState([]);

  return (
    <form id="ekle">
      <input id="yeni" value={metin} onChange={(e) => setMetin(e.target.value)} />
      <button>Ekle</button>
      <ul id="etiketler">
        {etiketler.map((t) => <li key={t}>{t}</li>)}
      </ul>
    </form>
  );
}

function App() {
  return <Etiketler />;
}
`,tests:[{label:"etiket eklenir",check:'(async () => { await kd.type("#yeni", "react"); await kd.submit("#ekle"); return kd.$$("#etiketler li").map((l) => l.textContent); })()',expected:["react"]},{label:"kutu boşalır",check:'kd.$("#yeni").value',expected:""},{label:"boş metin eklenmez",check:'(async () => { await kd.type("#yeni", "   "); await kd.submit("#ekle"); return kd.$$("#etiketler li").length; })()',expected:1},{label:"baştaki ve sondaki boşluk atılır, sayfa yenilenmez",check:'(async () => { await kd.type("#yeni", "  hooks "); await kd.submit("#ekle"); return [kd.$$("#etiketler li").map((l) => l.textContent), window.__kdNoPrevent !== true]; })()',expected:[["react","hooks"],!0]}],hints:["form'a onSubmit ekle. İlk satırda ne yapmalısın?","const t = metin.trim(); if (!t) return;",'setEtiketler([...etiketler, t]); setMetin(""); — diziyi kopyalayarak güncelle, push yapma!'],solution:`function Etiketler() {
  const [metin, setMetin] = useState("");
  const [etiketler, setEtiketler] = useState([]);

  function gonder(e) {
    e.preventDefault();
    const t = metin.trim();
    if (!t) return;
    setEtiketler([...etiketler, t]);
    setMetin("");
  }

  return (
    <form id="ekle" onSubmit={gonder}>
      <input id="yeni" value={metin} onChange={(e) => setMetin(e.target.value)} />
      <button>Ekle</button>
      <ul id="etiketler">
        {etiketler.map((t) => <li key={t}>{t}</li>)}
      </ul>
    </form>
  );
}

function App() {
  return <Etiketler />;
}`}],cards:[{id:"p25k1",q:"Kontrollü bileşen nedir?",a:"Değeri state'ten gelen (value) ve her değişiklikte state'i güncelleyen (onChange) form alanı."},{id:"p25k2",q:"Neden etiketler.push(t) değil [...etiketler, t]?",a:"State'i yerinde değiştirmek (mutasyon) React'in değişikliği fark etmesini engeller. Her zaman yeni dizi/nesne üret."},{id:"p25k3",q:"'Türetilmiş state' prensibi?",a:"Mevcut state'ten hesaplanabilen değeri ayrı state'te tutma; render sırasında hesapla."}]},{id:"p26",no:26,track:"react",title:"useEffect & Veri Çekme",short:"useEffect",goal:"Render dışındaki yan etkileri (API, başlık, zamanlayıcı) doğru zamanda çalıştır.",concepts:["useEffect","bağımlılık dizisi","fetch + state","yükleniyor / hata"],predict:{lang:"jsx",code:`function App() {
  console.log("render");
  useEffect(() => {
    console.log("effect");
  }, []);
  return null;
}`,options:["effect, render","render, effect","sadece render","render, effect, render"],answer:1,why:"Önce bileşen render edilir ve ekrana basılır; effect ondan SONRA çalışır. [] bağımlılık dizisi: sadece ilk yüklemede bir kez."},example:{title:"API'den liste çekmek",lang:"jsx",code:`function Kullanici() {
  const [kullanici, setKullanici] = useState(null);
  const [hata, setHata] = useState(null);

  useEffect(() => {
    fetch("/api/kullanici/1")
      .then((res) => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(setKullanici)
      .catch((e) => setHata(e.message));
  }, []);

  if (hata) return <p>Hata: {hata}</p>;
  if (!kullanici) return <p>Yükleniyor…</p>;
  return <h2>Merhaba, {kullanici.ad}</h2>;
}

function App() {
  return <Kullanici />;
}`,steps:[{lines:[2,3],text:"Veri, hata (ve gerekirse yükleniyor) için state."},{lines:[5,13],text:"useEffect(fonksiyon, bağımlılıklar). Render içinde fetch YAPMA — sonsuz döngüye girer. Yan etkiler effect'e."},{lines:[8],text:"Ders 19'u hatırla: fetch 404'te hata fırlatmaz, res.ok'u kontrol et."},{lines:[13],text:"[] → sadece ilk render'dan sonra. [id] → id değiştikçe. Hiç yazmazsan → her render'dan sonra (genelde hata)."},{lines:[15,16,17],text:"Üç durumu da render et: hata, yükleniyor, veri."}]},challenges:[{id:"p26c1",lang:"jsx",kind:"Değiştir",title:"Sekme Başlığı",fn:"App",prompt:"`useEffect` ile sayfa başlığını (`document.title`) **Sayaç: N** yap. Sayı değiştikçe başlık güncellensin.",starter:`function Sayac() {
  const [sayi, setSayi] = useState(0);

  // useEffect: document.title'ı güncelle

  return <button id="arttir" onClick={() => setSayi(sayi + 1)}>Tıklandı: {sayi}</button>;
}

function App() {
  return <Sayac />;
}
`,tests:[{label:"başta",check:"document.title",expected:"Sayaç: 0"},{label:"tıklayınca güncellenir",check:'(async () => { await kd.click("#arttir"); return document.title; })()',expected:"Sayaç: 1"}],hints:["Başlığı değiştirmek bir yan etkidir. Ne zaman tekrar çalışması gerekiyor?","useEffect(() => { … }, [sayi]);","document.title = `Sayaç: ${sayi}`;"],solution:`function Sayac() {
  const [sayi, setSayi] = useState(0);

  useEffect(() => {
    document.title = \`Sayaç: \${sayi}\`;
  }, [sayi]);

  return <button id="arttir" onClick={() => setSayi(sayi + 1)}>Tıklandı: {sayi}</button>;
}

function App() {
  return <Sayac />;
}`},{id:"p26c2",lang:"jsx",kind:"Yaz",title:"Kursları Yükle",fn:"App",prompt:'`KursListesi` ilk yüklemede `/api/kurslar`\'dan veri çeksin. Veri gelene kadar `<p id="yukleniyor">Yükleniyor…</p>`, gelince her kursun **adı** bir `<li>` içinde görünsün.',starter:`function KursListesi() {
  const [kurslar, setKurslar] = useState(null);

  return <p id="yukleniyor">Yükleniyor…</p>;
}

function App() {
  return <KursListesi />;
}
`,tests:[{label:"önce yükleniyor",check:'kd.mount(KursListesi).querySelector("#yukleniyor")?.textContent',expected:"Yükleniyor…"},{label:"veri gelince liste",check:'(async () => { const d = kd.mount(KursListesi); await kd.tick(200); return [...d.querySelectorAll("li")].map((l) => l.textContent); })()',expected:["JavaScript","CSS","React"]},{label:"yükleniyor kaybolur",check:'(async () => { const d = kd.mount(KursListesi); await kd.tick(200); return d.querySelector("#yukleniyor") === null; })()',expected:!0}],hints:["fetch'i nereye koymalısın ve bağımlılık dizisi ne olmalı (sadece bir kez)?",'useEffect(() => { fetch("/api/kurslar").then((r) => r.json()).then(setKurslar); }, []);','if (!kurslar) return <p id="yukleniyor">…</p>; sonra <ul>{kurslar.map(…)}</ul>'],solution:`function KursListesi() {
  const [kurslar, setKurslar] = useState(null);

  useEffect(() => {
    fetch("/api/kurslar")
      .then((r) => r.json())
      .then(setKurslar);
  }, []);

  if (!kurslar) return <p id="yukleniyor">Yükleniyor…</p>;
  return (
    <ul>
      {kurslar.map((k) => <li key={k.id}>{k.ad}</li>)}
    </ul>
  );
}

function App() {
  return <KursListesi />;
}`},{id:"p26c3",lang:"jsx",kind:"Yaz",title:"id'ye Bağlı Veri",fn:"App",prompt:'`KullaniciKarti({ id })` `/api/kullanici/ID`\'den veri çeksin ve `<h3>` içinde adı göstersin. Bulunamazsa `<p className="hata">Kullanıcı bulunamadı</p>`. **id değişince yeniden çekmeli.**',starter:`function KullaniciKarti({ id }) {
  return <p>Yükleniyor…</p>;
}

function App() {
  const [id, setId] = useState(1);
  return (
    <>
      <button onClick={() => setId(id === 1 ? 2 : 1)}>Değiştir</button>
      <KullaniciKarti id={id} />
    </>
  );
}
`,tests:[{label:"id=1 → Deniz",check:'(async () => { const d = kd.mount(KullaniciKarti, { id: 1 }); await kd.tick(200); return d.querySelector("h3")?.textContent; })()',expected:"Deniz"},{label:"id=99 → hata",check:'(async () => { const d = kd.mount(KullaniciKarti, { id: 99 }); await kd.tick(200); return d.querySelector("p.hata")?.textContent; })()',expected:"Kullanıcı bulunamadı"},{label:"id değişince yeniden çeker",check:'(async () => { const d = kd.mount(KullaniciKarti, { id: 1 }); await kd.tick(200); d.rerender({ id: 2 }); await kd.tick(200); return d.querySelector("h3")?.textContent; })()',expected:"Ece"}],hints:["Effect'in hangi değer değişince tekrar çalışması gerekiyor? Bağımlılık dizisine o girmeli.","useEffect(() => { fetch(`/api/kullanici/${id}`)… }, [id]);","res.ok değilse throw et, catch'te hata state'ini true yap. Yeni id'de hatayı sıfırlamayı unutma."],solution:`function KullaniciKarti({ id }) {
  const [kullanici, setKullanici] = useState(null);
  const [hata, setHata] = useState(false);

  useEffect(() => {
    setHata(false);
    setKullanici(null);
    fetch(\`/api/kullanici/\${id}\`)
      .then((res) => {
        if (!res.ok) throw new Error("bulunamadı");
        return res.json();
      })
      .then(setKullanici)
      .catch(() => setHata(true));
  }, [id]);

  if (hata) return <p className="hata">Kullanıcı bulunamadı</p>;
  if (!kullanici) return <p>Yükleniyor…</p>;
  return <h3>{kullanici.ad}</h3>;
}

function App() {
  const [id, setId] = useState(1);
  return (
    <>
      <button onClick={() => setId(id === 1 ? 2 : 1)}>Değiştir</button>
      <KullaniciKarti id={id} />
    </>
  );
}`}],cards:[{id:"p26k1",q:"useEffect bağımlılık dizisinin 3 hali?",a:"[] → bir kez (mount). [a, b] → a veya b değişince. Yok → her render'dan sonra."},{id:"p26k2",q:"Neden fetch doğrudan bileşen gövdesinde yapılmaz?",a:"Her render'da tekrar çalışır; setState yeni render tetikler → sonsuz döngü. Yan etkiler useEffect'e."},{id:"p26k3",q:"Effect'ten fonksiyon döndürmek ne işe yarar?",a:"Temizlik (cleanup): zamanlayıcıyı durdurmak, aboneliği iptal etmek. Bir sonraki effect'ten veya unmount'tan önce çalışır."}]},{id:"p27",no:27,track:"react",title:"State'i Yukarı Taşımak",short:"Veri Akışı",goal:"Birden fazla bileşenin paylaştığı veriyi ortak ebeveyne taşı; veriyi aşağı, olayları yukarı akıt.",concepts:["tek yönlü veri akışı","lifting state up","callback props","ortak ebeveyn"],predict:{lang:"jsx",code:`function Sayac() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>{n}</button>;
}

function App() {
  return (
    <>
      <Sayac />
      <Sayac />
    </>
  );
}
// İlk butona 2 kez tıklandı.`,options:["2 ve 2","2 ve 0","1 ve 1","0 ve 0"],answer:1,why:"Her bileşen örneğinin KENDİ state'i vardır. Paylaşmak istiyorsan state'i ortak ebeveyne (App) taşımalı ve props ile aşağı vermelisin."},example:{title:"Ortak state, iki çocuk",lang:"jsx",code:`function Secici({ secili, onSec }) {
  return ["React", "Vue"].map((x) => (
    <button key={x} onClick={() => onSec(x)} disabled={secili === x}>{x}</button>
  ));
}

function Bilgi({ secili }) {
  return <p>Seçimin: <b>{secili}</b></p>;
}

function App() {
  const [secili, setSecili] = useState("React");
  return (
    <>
      <Secici secili={secili} onSec={setSecili} />
      <Bilgi secili={secili} />
    </>
  );
}`,steps:[{lines:[12],text:"State, onu kullanan TÜM bileşenlerin en yakın ortak ebeveyninde yaşar."},{lines:[15,16],text:"Veri aşağı akar: ebeveyn, değeri props ile çocuklara verir."},{lines:[1,3],text:"Olaylar yukarı akar: çocuk state'i değiştiremez ama ebeveynin verdiği fonksiyonu (onSec) çağırabilir."},{lines:[7,8],text:"Bilgi ve Secici birbirini tanımaz; ikisi de aynı kaynaktan beslenir → her zaman tutarlı."}]},challenges:[{id:"p27c1",lang:"jsx",kind:"Değiştir",title:"Arama Kutusu",fn:"App",prompt:"Arama kutusu çalışmıyor çünkü `q` state'i `Arama`'nın içinde hapsolmuş. State'i **App'e taşı**, `Arama`'ya değeri ve değiştiricisini, `Liste`'ye `q`'yu props olarak ver.",starter:`const KURSLAR = ["JavaScript", "CSS", "React"];

function Arama() {
  const [q, setQ] = useState("");
  return <input id="arama" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ara…" />;
}

function Liste({ q }) {
  const sonuc = KURSLAR.filter((k) => k.toLowerCase().includes(q.toLowerCase()));
  return <ul>{sonuc.map((k) => <li key={k}>{k}</li>)}</ul>;
}

function App() {
  return (
    <>
      <Arama />
      <Liste q="" />
    </>
  );
}
`,tests:[{label:'"re" → React',check:'(async () => { await kd.type("#arama", "re"); return kd.$$("#root li").map((l) => l.textContent); })()',expected:["React"]},{label:'"S" → JavaScript, CSS',check:'(async () => { await kd.type("#arama", "S"); return kd.$$("#root li").map((l) => l.textContent); })()',expected:["JavaScript","CSS"]},{label:"boş → hepsi",check:'(async () => { await kd.type("#arama", ""); return kd.$$("#root li").length; })()',expected:3}],hints:["İki kardeş bileşen aynı veriye ihtiyaç duyuyor. Bu veri nerede yaşamalı?",`App'te: const [q, setQ] = useState(""); → <Arama q={q} setQ={setQ} /> <Liste q={q} />`,"Arama: function Arama({ q, setQ }) — kendi useState'ini sil."],solution:`const KURSLAR = ["JavaScript", "CSS", "React"];

function Arama({ q, setQ }) {
  return <input id="arama" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ara…" />;
}

function Liste({ q }) {
  const sonuc = KURSLAR.filter((k) => k.toLowerCase().includes(q.toLowerCase()));
  return <ul>{sonuc.map((k) => <li key={k}>{k}</li>)}</ul>;
}

function App() {
  const [q, setQ] = useState("");
  return (
    <>
      <Arama q={q} setQ={setQ} />
      <Liste q={q} />
    </>
  );
}`},{id:"p27c2",lang:"jsx",kind:"Yaz",title:"Sepet",fn:"App",prompt:"`App` bir **sepet** state'i tutsun. Her `UrunKarti`'ndaki `.ekle` butonu `onEkle(urun)` ile ürünü sepete eklesin. `#toplam` **Toplam: X ₺**, `#adet` **N ürün** göstersin.",starter:`const URUNLER = [
  { id: 1, ad: "Kalem", fiyat: 100 },
  { id: 2, ad: "Defter", fiyat: 250 }
];

function UrunKarti({ urun, onEkle }) {
  return (
    <div className="urun">
      <span>{urun.ad} — {urun.fiyat} ₺</span>
      <button className="ekle">Sepete ekle</button>
    </div>
  );
}

function App() {
  // sepet state'i burada
  return (
    <div>
      {URUNLER.map((u) => <UrunKarti key={u.id} urun={u} />)}
      <p id="toplam">Toplam: 0 ₺</p>
    </div>
  );
}
`,tests:[{label:"başta 0",check:'kd.text("#toplam")',expected:"Toplam: 0 ₺"},{label:"kalem eklenir",check:'(async () => { await kd.click(kd.$$(".ekle")[0]); return kd.text("#toplam"); })()',expected:"Toplam: 100 ₺"},{label:"defter eklenir",check:'(async () => { await kd.click(kd.$$(".ekle")[1]); return kd.text("#toplam"); })()',expected:"Toplam: 350 ₺"},{label:"adet",check:'(async () => { await kd.click(kd.$$(".ekle")[1]); return kd.text("#adet"); })()',expected:"3 ürün"}],hints:["Sepet hangi bileşende yaşamalı ki hem butonlar hem toplam ona erişsin?","const [sepet, setSepet] = useState([]); → <UrunKarti … onEkle={(u) => setSepet([...sepet, u])} />","UrunKarti: onClick={() => onEkle(urun)} · toplam: sepet.reduce((t, u) => t + u.fiyat, 0)"],solution:`const URUNLER = [
  { id: 1, ad: "Kalem", fiyat: 100 },
  { id: 2, ad: "Defter", fiyat: 250 }
];

function UrunKarti({ urun, onEkle }) {
  return (
    <div className="urun">
      <span>{urun.ad} — {urun.fiyat} ₺</span>
      <button className="ekle" onClick={() => onEkle(urun)}>Sepete ekle</button>
    </div>
  );
}

function App() {
  const [sepet, setSepet] = useState([]);
  const toplam = sepet.reduce((t, u) => t + u.fiyat, 0);
  return (
    <div>
      {URUNLER.map((u) => (
        <UrunKarti key={u.id} urun={u} onEkle={(x) => setSepet((s) => [...s, x])} />
      ))}
      <p id="toplam">Toplam: {toplam} ₺</p>
      <p id="adet">{sepet.length} ürün</p>
    </div>
  );
}`},{id:"p27c3",lang:"jsx",kind:"Yaz",title:"Akordeon",fn:"App",prompt:"Şu an paneller bağımsız açılıyor. **Aynı anda sadece bir panel** açık olsun: açık panelin index'ini App'te tut. Açık olan panele tekrar tıklanınca kapansın.",starter:`const PANELLER = [
  { baslik: "Nedir?", icerik: "React bir UI kütüphanesidir." },
  { baslik: "Neden?", icerik: "Bileşenlerle düşünürsün." },
  { baslik: "Nasıl?", icerik: "Yazarak!" }
];

function Panel({ baslik, children }) {
  const [acik, setAcik] = useState(false);
  return (
    <div className="panel">
      <button onClick={() => setAcik(!acik)}>{baslik}</button>
      {acik && <div className="icerik">{children}</div>}
    </div>
  );
}

function App() {
  return (
    <div>
      {PANELLER.map((p, i) => (
        <Panel key={i} baslik={p.baslik}>{p.icerik}</Panel>
      ))}
    </div>
  );
}
`,tests:[{label:"2. panel açılır",check:'(async () => { await kd.click(kd.$$(".panel button")[1]); return kd.$$(".panel .icerik").map((e) => e.textContent); })()',expected:["Bileşenlerle düşünürsün."]},{label:"1.'yi açınca 2. kapanır",check:'(async () => { await kd.click(kd.$$(".panel button")[0]); return kd.$$(".panel .icerik").map((e) => e.textContent); })()',expected:["React bir UI kütüphanesidir."]},{label:"açığa tıklayınca kapanır",check:'(async () => { await kd.click(kd.$$(".panel button")[0]); return kd.$$(".panel .icerik").length; })()',expected:0}],hints:["Her panelin kendi state'i olduğu sürece birbirlerinden haberleri olmaz. Bilgiyi kim tutmalı?","App: const [acikIndex, setAcikIndex] = useState(null); Panel'e acik={acikIndex === i} ver.","onTikla={() => setAcikIndex(acikIndex === i ? null : i)} — Panel'deki useState'i sil."],solution:`const PANELLER = [
  { baslik: "Nedir?", icerik: "React bir UI kütüphanesidir." },
  { baslik: "Neden?", icerik: "Bileşenlerle düşünürsün." },
  { baslik: "Nasıl?", icerik: "Yazarak!" }
];

function Panel({ baslik, acik, onTikla, children }) {
  return (
    <div className="panel">
      <button onClick={onTikla}>{baslik}</button>
      {acik && <div className="icerik">{children}</div>}
    </div>
  );
}

function App() {
  const [acikIndex, setAcikIndex] = useState(null);
  return (
    <div>
      {PANELLER.map((p, i) => (
        <Panel
          key={i}
          baslik={p.baslik}
          acik={acikIndex === i}
          onTikla={() => setAcikIndex(acikIndex === i ? null : i)}
        >
          {p.icerik}
        </Panel>
      ))}
    </div>
  );
}`}],cards:[{id:"p27k1",q:"'State'i yukarı taşımak' ne zaman gerekir?",a:"İki veya daha fazla bileşen aynı veriyi okuyor/değiştiriyorsa: state en yakın ortak ebeveyne taşınır."},{id:"p27k2",q:"Çocuk bileşen ebeveynin state'ini nasıl değiştirir?",a:"Ebeveynin props ile verdiği callback'i (onSec, onEkle…) çağırarak."},{id:"p27k3",q:"React'te veri akışının yönü?",a:"Tek yönlü: veri yukarıdan aşağı (props), olaylar aşağıdan yukarı (callback)."}]},{id:"p28",no:28,track:"react",title:"useReducer",short:"useReducer",goal:"Karmaşık state mantığını saf bir fonksiyonda topla: test edilebilir, öngörülebilir güncellemeler.",concepts:["reducer = saf fonksiyon","action { type }","dispatch","değişmezlik (immutability)"],predict:{lang:"jsx",code:`function reducer(state, action) {
  if (action.type === "arttir") return state + 1;
  return state;
}
let s = 0;
s = reducer(s, { type: "arttir" });
s = reducer(s, { type: "bilinmeyen" });
s = reducer(s, { type: "arttir" });
console.log(s);`,options:["1","2","3","Hata verir"],answer:1,why:"Reducer (state, action) → yeni state üreten saf bir fonksiyondur. Tanımadığı action'da state'i olduğu gibi döndürür. 0 → 1 → 1 → 2."},example:{title:"useReducer ile sayaç",lang:"jsx",code:`function reducer(state, action) {
  switch (action.type) {
    case "arttir":
      return { ...state, sayi: state.sayi + state.adim };
    case "adim":
      return { ...state, adim: action.deger };
    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, { sayi: 0, adim: 1 });
  return (
    <div>
      <b>{state.sayi}</b>
      <button onClick={() => dispatch({ type: "arttir" })}>+{state.adim}</button>
      <button onClick={() => dispatch({ type: "adim", deger: 5 })}>Adım = 5</button>
    </div>
  );
}`,steps:[{lines:[1,9],text:"Reducer: (eski state, action) → yeni state. Saf: aynı girdi → aynı çıktı, yan etki yok. React'ten bağımsız test edilebilir!"},{lines:[4],text:"State'i DEĞİŞTİRME, yenisini üret: { ...state, sayi: … } — spread ile kopyala, sadece değişen alanı ezer."},{lines:[7,8],text:"Bilinmeyen action → state'i aynen döndür."},{lines:[12],text:"useReducer(reducer, başlangıç) → [state, dispatch]."},{lines:[16,17],text:"Bileşen NE olduğunu söyler (dispatch action), reducer NASIL değişeceğine karar verir."}]},challenges:[{id:"p28c1",lang:"jsx",kind:"Değiştir",title:"Sayaç Reducer'ı",fn:"App",prompt:"`sayacReducer`'a **azalt** (1 eksilt) ve **sifirla** (0 yap) action'larını ekle. Bilinmeyen action'da **aynı state nesnesini** döndür; state'i asla yerinde değiştirme.",starter:`function sayacReducer(state, action) {
  switch (action.type) {
    case "arttir":
      return { sayi: state.sayi + 1 };
    // "azalt" ve "sifirla" ekle
    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(sayacReducer, { sayi: 0 });
  return (
    <div>
      <span id="sayi">{state.sayi}</span>
      <button onClick={() => dispatch({ type: "arttir" })}>+</button>
      <button onClick={() => dispatch({ type: "azalt" })}>−</button>
      <button onClick={() => dispatch({ type: "sifirla" })}>Sıfırla</button>
    </div>
  );
}
`,tests:[{label:"arttir",check:'sayacReducer({ sayi: 0 }, { type: "arttir" })',expected:{sayi:1}},{label:"azalt",check:'sayacReducer({ sayi: 5 }, { type: "azalt" })',expected:{sayi:4}},{label:"sifirla",check:'sayacReducer({ sayi: 9 }, { type: "sifirla" })',expected:{sayi:0}},{label:"bilinmeyen → aynı nesne",check:'(() => { const s = { sayi: 5 }; return sayacReducer(s, { type: "x" }) === s; })()',expected:!0},{label:"verilen state değişmez",check:'(() => { const s = { sayi: 1 }; sayacReducer(s, { type: "azalt" }); return s.sayi; })()',expected:1}],hints:["Reducer'ı React'siz düşün: sadece bir fonksiyon. Her case yeni bir nesne döndürmeli.",'case "azalt": return { sayi: state.sayi - 1 };','case "sifirla": return { sayi: 0 };'],solution:`function sayacReducer(state, action) {
  switch (action.type) {
    case "arttir":
      return { sayi: state.sayi + 1 };
    case "azalt":
      return { sayi: state.sayi - 1 };
    case "sifirla":
      return { sayi: 0 };
    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(sayacReducer, { sayi: 0 });
  return (
    <div>
      <span id="sayi">{state.sayi}</span>
      <button onClick={() => dispatch({ type: "arttir" })}>+</button>
      <button onClick={() => dispatch({ type: "azalt" })}>−</button>
      <button onClick={() => dispatch({ type: "sifirla" })}>Sıfırla</button>
    </div>
  );
}`},{id:"p28c2",lang:"jsx",kind:"Yaz",title:"Sepet Reducer'ı",fn:"App",prompt:"`sepetReducer(state, action)` — state: `{ urunler: [{ id, ad, fiyat, adet }] }`. **ekle** (`action.urun`): ürün varsa adedini 1 artır, yoksa `adet: 1` ile ekle. **cikar** (`action.id`): ürünü sil. **temizle**: boşalt. Hiçbir zaman eski state'i değiştirme.",starter:`function sepetReducer(state, action) {
  switch (action.type) {
    default:
      return state;
  }
}
`,tests:[{label:"yeni ürün ekle",check:'sepetReducer({ urunler: [] }, { type: "ekle", urun: { id: 1, ad: "Kalem", fiyat: 100 } })',expected:{urunler:[{id:1,ad:"Kalem",fiyat:100,adet:1}]}},{label:"var olanın adedi artar",check:'sepetReducer({ urunler: [{ id: 1, ad: "Kalem", fiyat: 100, adet: 1 }] }, { type: "ekle", urun: { id: 1, ad: "Kalem", fiyat: 100 } }).urunler[0].adet',expected:2},{label:"eski state değişmez",check:'(() => { const s = { urunler: [{ id: 1, ad: "Kalem", fiyat: 100, adet: 1 }] }; sepetReducer(s, { type: "ekle", urun: { id: 1, ad: "Kalem", fiyat: 100 } }); return s.urunler[0].adet; })()',expected:1},{label:"cikar",check:'sepetReducer({ urunler: [{ id: 1, adet: 1 }, { id: 2, adet: 3 }] }, { type: "cikar", id: 1 })',expected:{urunler:[{id:2,adet:3}]}},{label:"temizle",check:'sepetReducer({ urunler: [{ id: 1, adet: 1 }] }, { type: "temizle" })',expected:{urunler:[]}}],hints:["'ekle'de önce ürünün sepette olup olmadığını bul (find). İki farklı dönüş yolu var.","Varsa: urunler.map(u => u.id === id ? { ...u, adet: u.adet + 1 } : u) — yoksa: [...urunler, { ...action.urun, adet: 1 }]","cikar: urunler.filter(u => u.id !== action.id) · temizle: { urunler: [] }"],solution:`function sepetReducer(state, action) {
  switch (action.type) {
    case "ekle": {
      const mevcut = state.urunler.find((u) => u.id === action.urun.id);
      if (mevcut) {
        return {
          urunler: state.urunler.map((u) =>
            u.id === action.urun.id ? { ...u, adet: u.adet + 1 } : u
          )
        };
      }
      return { urunler: [...state.urunler, { ...action.urun, adet: 1 }] };
    }
    case "cikar":
      return { urunler: state.urunler.filter((u) => u.id !== action.id) };
    case "temizle":
      return { urunler: [] };
    default:
      return state;
  }
}`},{id:"p28c3",lang:"jsx",kind:"Yaz",title:"Reducer'ı Bağla",fn:"App",prompt:"Hazır `sepetReducer`'ı `useReducer` ile `App`'e bağla: her `.ekle` butonu ürünü eklesin, `#sepet` listesinde **AD × ADET** satırları, `#toplam`'da **Toplam: X ₺** görünsün, `#temizle` sepeti boşaltsın.",starter:`function sepetReducer(state, action) {
  switch (action.type) {
    case "ekle": {
      const mevcut = state.urunler.find((u) => u.id === action.urun.id);
      if (mevcut) {
        return { urunler: state.urunler.map((u) => (u.id === action.urun.id ? { ...u, adet: u.adet + 1 } : u)) };
      }
      return { urunler: [...state.urunler, { ...action.urun, adet: 1 }] };
    }
    case "cikar":
      return { urunler: state.urunler.filter((u) => u.id !== action.id) };
    case "temizle":
      return { urunler: [] };
    default:
      return state;
  }
}

const URUNLER = [
  { id: 1, ad: "Kalem", fiyat: 100 },
  { id: 2, ad: "Defter", fiyat: 250 }
];

function App() {
  // useReducer burada

  return (
    <div>
      {URUNLER.map((u) => (
        <button key={u.id} className="ekle">{u.ad} ekle</button>
      ))}
      <ul id="sepet"></ul>
      <p id="toplam">Toplam: 0 ₺</p>
      <button id="temizle">Temizle</button>
    </div>
  );
}
`,tests:[{label:"iki kez kalem",check:'(async () => { await kd.click(kd.$$(".ekle")[0]); await kd.click(kd.$$(".ekle")[0]); return kd.$$("#sepet li").map((l) => l.textContent); })()',expected:["Kalem × 2"]},{label:"toplam",check:'(async () => { await kd.click(kd.$$(".ekle")[1]); return kd.text("#toplam"); })()',expected:"Toplam: 450 ₺"},{label:"temizle",check:'(async () => { await kd.click("#temizle"); return [kd.$$("#sepet li").length, kd.text("#toplam")]; })()',expected:[0,"Toplam: 0 ₺"]}],hints:["const [state, dispatch] = useReducer(sepetReducer, { urunler: [] });",'Buton: onClick={() => dispatch({ type: "ekle", urun: u })}',"Toplam: state.urunler.reduce((t, u) => t + u.fiyat * u.adet, 0) · <li key={u.id}>{u.ad} × {u.adet}</li>"],solution:`function sepetReducer(state, action) {
  switch (action.type) {
    case "ekle": {
      const mevcut = state.urunler.find((u) => u.id === action.urun.id);
      if (mevcut) {
        return { urunler: state.urunler.map((u) => (u.id === action.urun.id ? { ...u, adet: u.adet + 1 } : u)) };
      }
      return { urunler: [...state.urunler, { ...action.urun, adet: 1 }] };
    }
    case "cikar":
      return { urunler: state.urunler.filter((u) => u.id !== action.id) };
    case "temizle":
      return { urunler: [] };
    default:
      return state;
  }
}

const URUNLER = [
  { id: 1, ad: "Kalem", fiyat: 100 },
  { id: 2, ad: "Defter", fiyat: 250 }
];

function App() {
  const [state, dispatch] = useReducer(sepetReducer, { urunler: [] });
  const toplam = state.urunler.reduce((t, u) => t + u.fiyat * u.adet, 0);

  return (
    <div>
      {URUNLER.map((u) => (
        <button key={u.id} className="ekle" onClick={() => dispatch({ type: "ekle", urun: u })}>
          {u.ad} ekle
        </button>
      ))}
      <ul id="sepet">
        {state.urunler.map((u) => (
          <li key={u.id}>{u.ad} × {u.adet}</li>
        ))}
      </ul>
      <p id="toplam">Toplam: {toplam} ₺</p>
      <button id="temizle" onClick={() => dispatch({ type: "temizle" })}>Temizle</button>
    </div>
  );
}`}],cards:[{id:"p28k1",q:"useState yerine useReducer ne zaman?",a:"State birbirine bağlı birçok alandan oluşuyorsa veya güncelleme kuralları karmaşıksa."},{id:"p28k2",q:"Reducer neden 'saf' olmalı?",a:"Aynı girdiye aynı çıktı, yan etki yok → öngörülebilir ve React'siz test edilebilir."},{id:"p28k3",q:"{ ...u, adet: u.adet + 1 } ne yapar?",a:"u'nun sığ kopyasını oluşturur ve sadece adet alanını günceller; orijinal nesne değişmez."}]},{id:"p29",no:29,track:"react",title:"Context & Custom Hooks",short:"Context & Hooks",goal:"Prop delmeden (prop drilling) veri paylaş; tekrar eden mantığı kendi hook'larına çıkar.",concepts:["createContext","Provider · useContext","custom hook","use… isimlendirmesi"],predict:{lang:"jsx",code:`import { createContext, useContext } from "react";

const TemaContext = createContext("açık");

function Etiket() {
  const tema = useContext(TemaContext);
  return <p>Tema: {tema}</p>;
}

function App() {
  return (
    <>
      <TemaContext.Provider value="koyu">
        <Etiket />
      </TemaContext.Provider>
      <Etiket />
    </>
  );
}`,options:["koyu, koyu","koyu, açık","açık, açık","Hata verir"],answer:1,why:`useContext en yakın Provider'ın değerini okur. Provider dışındaki Etiket, createContext'e verilen varsayılan değeri ("açık") alır.`},example:{title:"Custom hook + context",lang:"jsx",code:`const DilContext = createContext("tr");

function useAcKapa(baslangic = false) {
  const [acik, setAcik] = useState(baslangic);
  const degistir = () => setAcik((a) => !a);
  return [acik, degistir];
}

function Menu() {
  const dil = useContext(DilContext);
  const [acik, degistir] = useAcKapa();
  return (
    <div>
      <button onClick={degistir}>{dil === "tr" ? "Menü" : "Menu"}</button>
      {acik && <ul><li>Profil</li><li>Çıkış</li></ul>}
    </div>
  );
}

function App() {
  return (
    <DilContext.Provider value="en">
      <Menu />
    </DilContext.Provider>
  );
}`,steps:[{lines:[1],text:"Context: bileşen ağacının derinliklerine props zinciri kurmadan değer taşır (tema, dil, oturum)."},{lines:[3,7],text:"Custom hook: hook kullanan, adı 'use' ile başlayan sıradan bir fonksiyon. Mantığı paylaşır, state'i değil — her çağıran kendi state'ini alır."},{lines:[10,11],text:"Bileşen hem context'i okur hem custom hook'u kullanır. Okuması kolay, tekrar yok."},{lines:[21,23],text:"Provider'ın value'su, altındaki tüm useContext çağrılarına ulaşır."}]},challenges:[{id:"p29c1",lang:"jsx",kind:"Değiştir",title:"useSayac Hook'u",fn:"App",prompt:"`useSayac(baslangic = 0)` custom hook'u `{ sayi, arttir, azalt }` döndürsün. `arttir`/`azalt` sayıyı 1 değiştirsin.",starter:`function useSayac(baslangic = 0) {
  // useState kullan ve { sayi, arttir, azalt } döndür
  return { sayi: baslangic, arttir() {}, azalt() {} };
}

function App() {
  const a = useSayac(0);
  const b = useSayac(10);
  return (
    <div>
      <button onClick={a.arttir}>A: {a.sayi}</button>
      <button onClick={b.azalt}>B: {b.sayi}</button>
    </div>
  );
}
`,tests:[{label:"varsayılan 0",check:"kd.hook(() => useSayac()).current.sayi",expected:0},{label:"başlangıç 5",check:"kd.hook(() => useSayac(5)).current.sayi",expected:5},{label:"arttır, arttır, azalt → 6",check:"(async () => { const h = kd.hook(() => useSayac(5)); h.current.arttir(); await kd.tick(); h.current.arttir(); await kd.tick(); h.current.azalt(); await kd.tick(); return h.current.sayi; })()",expected:6}],hints:["Custom hook içinde de useState kullanabilirsin.","const [sayi, setSayi] = useState(baslangic);","return { sayi, arttir: () => setSayi((s) => s + 1), azalt: () => setSayi((s) => s - 1) };"],solution:`function useSayac(baslangic = 0) {
  const [sayi, setSayi] = useState(baslangic);
  const arttir = () => setSayi((s) => s + 1);
  const azalt = () => setSayi((s) => s - 1);
  return { sayi, arttir, azalt };
}

function App() {
  const a = useSayac(0);
  const b = useSayac(10);
  return (
    <div>
      <button onClick={a.arttir}>A: {a.sayi}</button>
      <button onClick={b.azalt}>B: {b.sayi}</button>
    </div>
  );
}`},{id:"p29c2",lang:"jsx",kind:"Yaz",title:"Tema Context'i",fn:"App",prompt:"`TemaButonu` temayı `useContext(TemaContext)` ile okusun (`className` → **btn-TEMA**, metin → **Tema: TEMA**). `App`, butonu **koyu** değerli bir Provider ile sarsın.",starter:`const TemaContext = createContext("acik");

function TemaButonu() {
  const tema = "acik"; // useContext ile oku
  return <button className={"btn-" + tema}>Tema: {tema}</button>;
}

function App() {
  // TemaButonu'nu value="koyu" olan bir Provider ile sar
  return <TemaButonu />;
}
`,tests:[{label:"App içinde koyu",check:'kd.$("#root button")?.className',expected:"btn-koyu"},{label:"metin",check:'kd.$("#root button")?.textContent',expected:"Tema: koyu"},{label:"Provider dışında varsayılan",check:'kd.mount(TemaButonu).querySelector("button").className',expected:"btn-acik"}],hints:["Bileşen değeri kendisi belirlememeli, context'ten okumalı.","const tema = useContext(TemaContext);",'<TemaContext.Provider value="koyu"><TemaButonu /></TemaContext.Provider>'],solution:`const TemaContext = createContext("acik");

function TemaButonu() {
  const tema = useContext(TemaContext);
  return <button className={"btn-" + tema}>Tema: {tema}</button>;
}

function App() {
  return (
    <TemaContext.Provider value="koyu">
      <TemaButonu />
    </TemaContext.Provider>
  );
}`},{id:"p29c3",lang:"jsx",kind:"Yaz",title:"useFetch Hook'u",fn:"App",prompt:'`useFetch(url)` → `{ veri, yukleniyor, hata }`. Başta `yukleniyor: true`; başarılıysa `veri` dolsun; `res.ok` değilse `hata` **HTTP DURUM** (ör. "HTTP 404") olsun. url değişince yeniden çeksin.',starter:`function useFetch(url) {
  return { veri: null, yukleniyor: true, hata: null };
}

function App() {
  const { veri, yukleniyor, hata } = useFetch("/api/kurslar");
  if (yukleniyor) return <p>Yükleniyor…</p>;
  if (hata) return <p>Hata: {hata}</p>;
  return <ul>{veri.map((k) => <li key={k.id}>{k.ad}</li>)}</ul>;
}
`,tests:[{label:"başta yükleniyor",check:'kd.hook(() => useFetch("/api/kurslar")).current.yukleniyor',expected:!0},{label:"başarılı",check:'(async () => { const h = kd.hook(() => useFetch("/api/kurslar")); await kd.tick(200); return [h.current.yukleniyor, h.current.veri && h.current.veri.length, h.current.hata]; })()',expected:[!1,3,null]},{label:"404",check:'(async () => { const h = kd.hook(() => useFetch("/api/yok")); await kd.tick(200); return [h.current.yukleniyor, h.current.veri, h.current.hata]; })()',expected:[!1,null,"HTTP 404"]}],hints:["Üç state + bir useEffect. Ders 26'daki veri çekme kodunu bir hook'a taşıyorsun.",'useEffect(() => { fetch(url).then(res => { if (!res.ok) throw new Error("HTTP " + res.status); return res.json(); })… }, [url]);',".then(setVeri).catch(e => setHata(e.message)).finally(() => setYukleniyor(false))"],solution:`function useFetch(url) {
  const [veri, setVeri] = useState(null);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);

  useEffect(() => {
    setYukleniyor(true);
    setHata(null);
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(setVeri)
      .catch((e) => setHata(e.message))
      .finally(() => setYukleniyor(false));
  }, [url]);

  return { veri, yukleniyor, hata };
}

function App() {
  const { veri, yukleniyor, hata } = useFetch("/api/kurslar");
  if (yukleniyor) return <p>Yükleniyor…</p>;
  if (hata) return <p>Hata: {hata}</p>;
  return <ul>{veri.map((k) => <li key={k.id}>{k.ad}</li>)}</ul>;
}`}],cards:[{id:"p29k1",q:"Prop drilling nedir, context nasıl çözer?",a:"Veriyi kullanmayan ara bileşenlerden props olarak geçirmek. Context, Provider altındaki her bileşenin değeri doğrudan okumasını sağlar."},{id:"p29k2",q:"Custom hook state'i paylaşır mı?",a:"Hayır. Mantığı paylaşır; her çağıran bileşen kendi bağımsız state'ini alır."},{id:"p29k3",q:"Hook kuralları?",a:"Sadece bileşenlerde veya custom hook'larda, en üst seviyede çağır (if/döngü içinde değil). Adı 'use' ile başlar."}]},{id:"p30",no:30,track:"react",title:"Mini Proje: Kurs Kataloğu",short:"React Projesi",goal:"Veri çekme, arama, favoriler, sıralama ve filtrelemeyi tek bir gerçekçi uygulamada birleştir.",concepts:["fetch + state","türetilmiş liste","çoklu filtre","immutability"],predict:{lang:"jsx",code:`const kurslar = [{ ad: "React", sure: 12 }, { ad: "CSS", sure: 6 }];
const sirali = kurslar.sort((a, b) => a.sure - b.sure);
console.log(kurslar[0].ad, sirali === kurslar);`,options:["React false","CSS true","CSS false","React true"],answer:1,why:"sort diziyi YERİNDE değiştirir ve aynı diziyi döndürür. React state'inde bu tehlikeli: önce kopyala → [...kurslar].sort(…)."},example:{title:"Türetilmiş liste deseni",lang:"jsx",code:`const VERI = [
  { id: 1, ad: "React", sure: 12 },
  { id: 2, ad: "CSS", sure: 6 },
  { id: 3, ad: "HTML", sure: 4 }
];

function App() {
  const [arama, setArama] = useState("");
  const [kisa, setKisa] = useState(false);

  // state'i değiştirmeden, her render'da gösterilecek listeyi TÜRET
  let liste = VERI.filter((k) => k.ad.toLowerCase().includes(arama.toLowerCase()));
  if (kisa) liste = liste.filter((k) => k.sure <= 6);
  liste = [...liste].sort((a, b) => a.sure - b.sure);

  return (
    <div>
      <input value={arama} onChange={(e) => setArama(e.target.value)} placeholder="Ara" />
      <label><input type="checkbox" checked={kisa} onChange={(e) => setKisa(e.target.checked)} /> Kısa kurslar</label>
      <ul>{liste.map((k) => <li key={k.id}>{k.ad} · {k.sure} saat</li>)}</ul>
    </div>
  );
}`,steps:[{lines:[8,9],text:"State minimal: sadece kullanıcının seçtikleri (arama metni, onay kutusu)."},{lines:[12,13,14],text:"Gösterilecek liste state DEĞİL — her render'da kaynak veriden filtre/sıralama zinciriyle türetilir."},{lines:[14],text:"Sıralamadan önce kopya: [...liste]. Orijinal veri asla değişmez."},{lines:[19],text:"Checkbox'ta value değil checked, e.target.value değil e.target.checked."}]},challenges:[{id:"p30c1",lang:"jsx",kind:"Yaz",title:"Katalog + Arama",fn:"App",prompt:"`KursKatalogu` ilk yüklemede **/api/katalog**'dan kursları çeksin, her biri `li.kurs` içinde `span.ad` ile görünsün. `#ara` kutusu kurs adına göre **büyük/küçük harf duyarsız** süzsün.",starter:`function KursKatalogu() {
  const [kurslar, setKurslar] = useState([]);
  const [arama, setArama] = useState("");

  // 1) /api/katalog'dan kursları çek
  // 2) arama'ya göre süz

  return (
    <div>
      <input id="ara" placeholder="Kurs ara…" />
      <ul>
        {kurslar.map((k) => (
          <li className="kurs" key={k.id}>
            <span className="ad">{k.ad}</span> · {k.sure} saat
          </li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return <KursKatalogu />;
}
`,tests:[{label:"kurslar yüklenir",check:`(async () => { await kd.tick(200); return ${e}; })()`,expected:["React","CSS","Node.js","HTML","TypeScript"]},{label:'"script"',check:`(async () => { await kd.type("#ara", "script"); return ${e}; })()`,expected:["TypeScript"]},{label:'"S" (büyük harf)',check:`(async () => { await kd.type("#ara", "S"); return ${e}; })()`,expected:["CSS","Node.js","TypeScript"]},{label:"boş → hepsi",check:'(async () => { await kd.type("#ara", ""); return kd.$$("li.kurs").length; })()',expected:5}],hints:["İki bağımsız iş: effect ile veri çekme (Ders 26) + kontrollü input (Ders 25).",'useEffect(() => { fetch("/api/katalog").then((r) => r.json()).then(setKurslar); }, []);',"const gorunen = kurslar.filter((k) => k.ad.toLowerCase().includes(arama.toLowerCase())); — map'i gorunen üzerinde yap."],solution:`function KursKatalogu() {
  const [kurslar, setKurslar] = useState([]);
  const [arama, setArama] = useState("");

  useEffect(() => {
    fetch("/api/katalog").then((r) => r.json()).then(setKurslar);
  }, []);

  const gorunen = kurslar.filter((k) => k.ad.toLowerCase().includes(arama.toLowerCase()));

  return (
    <div>
      <input id="ara" placeholder="Kurs ara…" value={arama} onChange={(e) => setArama(e.target.value)} />
      <ul>
        {gorunen.map((k) => (
          <li className="kurs" key={k.id}>
            <span className="ad">{k.ad}</span> · {k.sure} saat
          </li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return <KursKatalogu />;
}`},{id:"p30c2",lang:"jsx",kind:"Yaz",title:"Favoriler",fn:"App",prompt:"Her kursa bir `button.favori` ekle: favoriyse **★**, değilse **☆**. Tıklayınca favori durumu değişsin. `#fav-sayi` **N favori** göstersin. Favoriler **id ile** saklansın (arama değişince kaybolmasın).",starter:`function KursKatalogu() {
  const [kurslar, setKurslar] = useState([]);
  const [arama, setArama] = useState("");
  // favoriler state'i (id dizisi)

  useEffect(() => {
    fetch("/api/katalog").then((r) => r.json()).then(setKurslar);
  }, []);

  const gorunen = kurslar.filter((k) => k.ad.toLowerCase().includes(arama.toLowerCase()));

  return (
    <div>
      <input id="ara" placeholder="Kurs ara…" value={arama} onChange={(e) => setArama(e.target.value)} />
      <ul>
        {gorunen.map((k) => (
          <li className="kurs" key={k.id}>
            <span className="ad">{k.ad}</span> · {k.sure} saat
          </li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return <KursKatalogu />;
}
`,tests:[{label:"başta 0 favori",check:'(async () => { await kd.tick(200); return kd.text("#fav-sayi"); })()',expected:"0 favori"},{label:"ilkini favorile",check:'(async () => { await kd.click(kd.$$("li.kurs .favori")[0]); return [kd.$$("li.kurs .favori")[0].textContent, kd.text("#fav-sayi")]; })()',expected:["★","1 favori"]},{label:"ikinci favori",check:'(async () => { await kd.click(kd.$$("li.kurs .favori")[2]); return kd.text("#fav-sayi"); })()',expected:"2 favori"},{label:"favoriden çıkar",check:'(async () => { await kd.click(kd.$$("li.kurs .favori")[0]); return [kd.$$("li.kurs .favori")[0].textContent, kd.text("#fav-sayi")]; })()',expected:["☆","1 favori"]},{label:"arama favorileri silmez",check:'(async () => { await kd.type("#ara", "node"); await kd.type("#ara", ""); return kd.text("#fav-sayi"); })()',expected:"1 favori"}],hints:["Favorileri kurs nesnesinde değil, ayrı bir id dizisinde tut: const [favoriler, setFavoriler] = useState([]);","Aç/kapa: setFavoriler((f) => f.includes(id) ? f.filter((x) => x !== id) : [...f, id]);",'<button className="favori" onClick={…}>{favoriler.includes(k.id) ? "★" : "☆"}</button> · <p id="fav-sayi">{favoriler.length} favori</p>'],solution:`function KursKatalogu() {
  const [kurslar, setKurslar] = useState([]);
  const [arama, setArama] = useState("");
  const [favoriler, setFavoriler] = useState([]);

  useEffect(() => {
    fetch("/api/katalog").then((r) => r.json()).then(setKurslar);
  }, []);

  function favoriDegistir(id) {
    setFavoriler((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  }

  const gorunen = kurslar.filter((k) => k.ad.toLowerCase().includes(arama.toLowerCase()));

  return (
    <div>
      <input id="ara" placeholder="Kurs ara…" value={arama} onChange={(e) => setArama(e.target.value)} />
      <p id="fav-sayi">{favoriler.length} favori</p>
      <ul>
        {gorunen.map((k) => (
          <li className="kurs" key={k.id}>
            <span className="ad">{k.ad}</span> · {k.sure} saat
            <button className="favori" onClick={() => favoriDegistir(k.id)}>
              {favoriler.includes(k.id) ? "★" : "☆"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return <KursKatalogu />;
}`},{id:"p30c3",lang:"jsx",kind:"Yaz",title:"Sıralama & Sadece Favoriler",fn:"App",prompt:"Kataloğu tamamla: `select#sirala` (değerler: **varsayilan**, **ad**, **sure**) listeyi ada (alfabetik) veya süreye (artan) göre sıralasın. `#sadece-fav` onay kutusu işaretliyse sadece favoriler görünsün. Orijinal diziyi **değiştirmeden** sırala.",starter:`function KursKatalogu() {
  const [kurslar, setKurslar] = useState([]);
  const [arama, setArama] = useState("");
  const [favoriler, setFavoriler] = useState([]);
  // siralama ve sadeceFav state'leri

  useEffect(() => {
    fetch("/api/katalog").then((r) => r.json()).then(setKurslar);
  }, []);

  function favoriDegistir(id) {
    setFavoriler((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  }

  const gorunen = kurslar.filter((k) => k.ad.toLowerCase().includes(arama.toLowerCase()));

  return (
    <div>
      <input id="ara" placeholder="Kurs ara…" value={arama} onChange={(e) => setArama(e.target.value)} />
      {/* select#sirala ve checkbox#sadece-fav buraya */}
      <p id="fav-sayi">{favoriler.length} favori</p>
      <ul>
        {gorunen.map((k) => (
          <li className="kurs" key={k.id}>
            <span className="ad">{k.ad}</span> · {k.sure} saat
            <button className="favori" onClick={() => favoriDegistir(k.id)}>
              {favoriler.includes(k.id) ? "★" : "☆"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return <KursKatalogu />;
}
`,tests:[{label:"süreye göre",check:`(async () => { await kd.tick(200); await kd.type("#sirala", "sure"); return ${e}; })()`,expected:["HTML","CSS","TypeScript","React","Node.js"]},{label:"ada göre",check:`(async () => { await kd.type("#sirala", "ad"); return ${e}; })()`,expected:["CSS","HTML","Node.js","React","TypeScript"]},{label:"sadece favoriler",check:`(async () => { await kd.click(kd.$$("li.kurs .favori")[3]); await kd.click("#sadece-fav"); return ${e}; })()`,expected:["React"]},{label:"filtre kapanınca hepsi",check:'(async () => { await kd.click("#sadece-fav"); return kd.$$("li.kurs").length; })()',expected:5},{label:"varsayılan sıra korunur",check:`(async () => { await kd.type("#sirala", "varsayilan"); return ${e}; })()`,expected:["React","CSS","Node.js","HTML","TypeScript"]}],hints:["KAM'in anlattığı örnekteki türetilmiş liste zincirini hatırla: filtrele → filtrele → (kopyala ve) sırala.","let gorunen = …; if (sadeceFav) gorunen = gorunen.filter((k) => favoriler.includes(k.id));",'if (siralama === "ad") gorunen = [...gorunen].sort((a, b) => a.ad.localeCompare(b.ad, "tr")); — süre için a.sure - b.sure'],solution:`function KursKatalogu() {
  const [kurslar, setKurslar] = useState([]);
  const [arama, setArama] = useState("");
  const [favoriler, setFavoriler] = useState([]);
  const [siralama, setSiralama] = useState("varsayilan");
  const [sadeceFav, setSadeceFav] = useState(false);

  useEffect(() => {
    fetch("/api/katalog").then((r) => r.json()).then(setKurslar);
  }, []);

  function favoriDegistir(id) {
    setFavoriler((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  }

  let gorunen = kurslar.filter((k) => k.ad.toLowerCase().includes(arama.toLowerCase()));
  if (sadeceFav) gorunen = gorunen.filter((k) => favoriler.includes(k.id));
  if (siralama === "ad") gorunen = [...gorunen].sort((a, b) => a.ad.localeCompare(b.ad, "tr"));
  if (siralama === "sure") gorunen = [...gorunen].sort((a, b) => a.sure - b.sure);

  return (
    <div>
      <input id="ara" placeholder="Kurs ara…" value={arama} onChange={(e) => setArama(e.target.value)} />
      <select id="sirala" value={siralama} onChange={(e) => setSiralama(e.target.value)}>
        <option value="varsayilan">Önerilen</option>
        <option value="ad">Ada göre</option>
        <option value="sure">Süreye göre</option>
      </select>
      <label>
        <input id="sadece-fav" type="checkbox" checked={sadeceFav} onChange={(e) => setSadeceFav(e.target.checked)} /> Sadece favoriler
      </label>
      <p id="fav-sayi">{favoriler.length} favori</p>
      <ul>
        {gorunen.map((k) => (
          <li className="kurs" key={k.id}>
            <span className="ad">{k.ad}</span> · {k.sure} saat
            <button className="favori" onClick={() => favoriDegistir(k.id)}>
              {favoriler.includes(k.id) ? "★" : "☆"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return <KursKatalogu />;
}`}],cards:[{id:"p30k1",q:"Array.prototype.sort'un React state'i için tehlikesi?",a:"Diziyi yerinde değiştirir. Önce kopyala: [...liste].sort(…)."},{id:"p30k2",q:"Filtrelenmiş liste state'te mi tutulmalı?",a:"Hayır. Kaynak veri + kullanıcı seçimlerinden her render'da türetilmeli."},{id:"p30k3",q:"Bir React özelliğini eklerken sıra?",a:"Hangi state gerekli (minimal)? → nerede yaşamalı? → nasıl türetilir/render edilir? → olaylar state'i nasıl değiştirir?"}]}];window.KD_CURRICULUM=(window.KD_CURRICULUM||[]).concat(a)})();
;
/* assets/js/curriculum-algo.js */
(function(){const e="const L = (a) => a.reduceRight((n, v) => ({ deger: v, sonraki: n }), null); const A = (h) => { const r = []; while (h) { r.push(h.deger); h = h.sonraki; } return r; };",n="const N = (deger, sol = null, sag = null) => ({ deger, sol, sag });",i="N(1, N(2, N(4), N(5)), N(3))",a=[{id:"p31",no:31,track:"algo",title:"Karmaşıklık: Big-O",short:"Big-O",goal:"Bir çözümün girdi büyüdükçe nasıl yavaşladığını tahmin et; aynı problemi daha az işle çöz.",concepts:["O(1), O(n), O(n²)","zaman ve bellek","Set ile arama","tek geçiş"],predict:{code:`function say(n) {
  let s = 0;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) s++;
  return s;
}
// n 10 katına çıkarsa çalışma süresi yaklaşık kaç katına çıkar?`,options:["10 katına","20 katına","100 katına","Değişmez"],answer:2,why:"İç içe iki döngü n × n iş yapar: O(n²). n 10 katına çıkınca iş 10 × 10 = 100 katına çıkar. Big-O tam süreyi değil, büyüme hızını anlatır.",run:!1},example:{title:"Aynı problem, iki farklı büyüme hızı",code:`function tekrarVarYavas(d) {
  for (let i = 0; i < d.length; i++)
    for (let j = i + 1; j < d.length; j++)
      if (d[i] === d[j]) return true;
  return false;
}

function tekrarVarHizli(d) {
  const gorulen = new Set();
  for (const x of d) {
    if (gorulen.has(x)) return true;
    gorulen.add(x);
  }
  return false;
}

const veri = Array.from({ length: 20000 }, (_, i) => i);
let t = performance.now();
tekrarVarYavas(veri);
console.log("O(n²):", Math.round(performance.now() - t), "ms");
t = performance.now();
tekrarVarHizli(veri);
console.log("O(n):", Math.round(performance.now() - t), "ms");`,steps:[{lines:[1,2,3,4],text:"Her eleman diğer her elemanla karşılaştırılıyor: yaklaşık n²/2 karşılaştırma. 20.000 eleman için 200 milyon işlem."},{lines:[8,9],text:"Set, bir değerin içinde olup olmadığını ortalama sabit sürede, O(1), söyler."},{lines:[10,11,12,13],text:"Diziyi bir kez dolaşıyoruz: O(n). Karşılığında n kadar ek bellek harcıyoruz. Hız için bellek vermek en sık yapılan takastır."},{lines:[17,18,19,20,21,22,23],text:"Çalıştır ve iki süreyi karşılaştır. Bu dersteki bazı testler süre de ölçer."}]},challenges:[{id:"p31c1",kind:"Değiştir",title:"En büyük fark",fn:"enBuyukFark",timeout:1e4,prompt:"`enBuyukFark(dizi)` dizideki en büyük ile en küçük sayının farkını döndürsün; boş dizide 0. Başlangıç kodu doğru çalışıyor ama sıralama yaptığı için O(n log n). **Tek geçişte**, O(n) çöz.",starter:`function enBuyukFark(dizi) {
  if (dizi.length === 0) return 0;
  const sirali = [...dizi].sort((a, b) => a - b);
  return sirali[sirali.length - 1] - sirali[0];
}
`,tests:[{args:[[3,9,1,7]],expected:8},{args:[[]],expected:0},{args:[[-5,-2,-9]],expected:7},{label:"1.000.000 eleman, 60 ms içinde",setup:"globalThis.__d = Array.from({ length: 1000000 }, (_, i) => (i * 7919) % 1000003); let a = Infinity, b = -Infinity; for (const x of __d) { if (x < a) a = x; if (x > b) b = x; } globalThis.__f = b - a;",expr:"enBuyukFark(__d) === __f",expected:!0,maxMs:60}],hints:["Sıralamaya gerçekten ihtiyacın var mı? Sadece iki değeri bilmen yeterli.","Dolaşırken o ana kadarki en küçüğü ve en büyüğü iki değişkende tut.","let enKucuk = dizi[0], enBuyuk = dizi[0]; for (const x of dizi) { … } — Math.max(...dizi) çok büyük dizilerde hata verebilir."],solution:`function enBuyukFark(dizi) {
  if (dizi.length === 0) return 0;
  let enKucuk = dizi[0], enBuyuk = dizi[0];
  for (const x of dizi) {
    if (x < enKucuk) enKucuk = x;
    if (x > enBuyuk) enBuyuk = x;
  }
  return enBuyuk - enKucuk;
}`},{id:"p31c2",kind:"Yaz",title:"Tekrar var mı?",fn:"tekrarVarMi",timeout:1e4,prompt:"`tekrarVarMi(dizi)` dizide aynı değer en az iki kez geçiyorsa `true` döndürsün. 30.000 elemanlı dizide **60 ms** içinde bitmeli.",starter:`function tekrarVarMi(dizi) {
  
}
`,tests:[{args:[[1,2,3,1]],expected:!0},{args:[[1,2,3]],expected:!1},{args:[[]],expected:!1},{label:"30.000 benzersiz eleman, 60 ms içinde",setup:"globalThis.__u = Array.from({ length: 30000 }, (_, i) => i);",expr:"tekrarVarMi(__u)",expected:!1,maxMs:60}],hints:["KAM'in anlattığı örnekteki iki çözümden hangisi büyük girdide hızlı?","Gördüğün değerleri bir Set'te biriktir.","if (gorulen.has(x)) return true; gorulen.add(x); — kısa yol: new Set(dizi).size !== dizi.length"],solution:`function tekrarVarMi(dizi) {
  const gorulen = new Set();
  for (const x of dizi) {
    if (gorulen.has(x)) return true;
    gorulen.add(x);
  }
  return false;
}`},{id:"p31c3",kind:"Yaz",title:"İki toplam",fn:"ikiToplam",timeout:1e4,prompt:"`ikiToplam(dizi, hedef)` toplamı `hedef` olan iki elemanın indekslerini `[i, j]` (i < j) olarak döndürsün; yoksa `null`. Her girdide en fazla bir çözüm var. O(n) çözüm bekleniyor.",starter:`function ikiToplam(dizi, hedef) {
  
}
`,tests:[{args:[[2,7,11,15],9],expected:[0,1]},{args:[[3,2,4],6],expected:[1,2]},{args:[[1,2],7],expected:null},{label:"50.000 eleman, 40 ms içinde",setup:"globalThis.__b = Array.from({ length: 50000 }, (_, i) => i);",expr:"ikiToplam(__b, 99997)",expected:[49998,49999],maxMs:40}],hints:["Her x için aradığın şey hedef - x. Bunu daha önce gördüysen nerede gördüğünü bilmen gerek.","Bir Map'te değer → indeks sakla.","const k = hedef - dizi[j]; if (gorulen.has(k)) return [gorulen.get(k), j]; gorulen.set(dizi[j], j);"],solution:`function ikiToplam(dizi, hedef) {
  const gorulen = new Map();
  for (let j = 0; j < dizi.length; j++) {
    const k = hedef - dizi[j];
    if (gorulen.has(k)) return [gorulen.get(k), j];
    gorulen.set(dizi[j], j);
  }
  return null;
}`}],cards:[{id:"p31k1",q:"İç içe iki döngü (her biri n kez) hangi karmaşıklıktır?",a:"O(n²). Girdi 10 katına çıkınca iş 100 katına çıkar."},{id:"p31k2",q:"Set.has ve dizi.includes arasındaki fark?",a:"Set.has ortalama O(1), includes O(n). Döngü içinde includes kullanmak gizli bir O(n²) yaratır."},{id:"p31k3",q:"Zaman–bellek takası nedir?",a:"Ek bellek (Set, Map) kullanarak daha az işlem yapmak. Çoğu hızlı çözüm böyledir."}]},{id:"p32",no:32,track:"algo",title:"Hash map ile sayma",short:"Hash map",goal:"Map ve Set ile saymayı, gruplamayı ve hızlı aramayı öğren; mülakat sorularının büyük kısmı buna dayanır.",concepts:["Map","Set","frekans tablosu","anahtar üretmek"],predict:{code:`const s = new Set([1, 1, 2, "2", 3]);
console.log(s.size);`,options:["3","4","5","Hata verir"],answer:1,why:'Set aynı değeri bir kez tutar. 1 tekrar ediyor ama 2 sayısı ile "2" metni farklı değerlerdir (=== karşılaştırması). Sonuç: 1, 2, "2", 3.'},example:{title:"En sık geçen kelime",code:`function enSik(metin) {
  const sayim = new Map();
  for (const k of metin.toLowerCase().split(/\\s+/)) {
    sayim.set(k, (sayim.get(k) || 0) + 1);
  }
  let enIyi = null;
  for (const [kelime, adet] of sayim) {
    if (!enIyi || adet > enIyi[1]) enIyi = [kelime, adet];
  }
  return enIyi;
}

console.log(enSik("kod yaz kod oku kod çalıştır"));`,steps:[{lines:[2],text:"Map, herhangi bir değeri anahtar olarak kullanabilir ve ekleme sırasını korur."},{lines:[3,4],text:"Frekans tablosu: her kelime için sayacı 1 artır. Yoksa 0'dan başla."},{lines:[7,8],text:"Map'i [anahtar, değer] çiftleri olarak dolaşabilirsin."},{lines:[13],text:"Toplam O(n): metni bir kez, tabloyu bir kez dolaştık."}]},challenges:[{id:"p32c1",kind:"Değiştir",title:"Anagram mı?",fn:"anagramMi",timeout:1e4,prompt:"`anagramMi(a, b)` iki metin aynı harflerden (aynı sayıda) oluşuyorsa `true` döndürsün. Büyük/küçük harf ve boşlukları yok say.",starter:`function anagramMi(a, b) {
  const temiz = (s) => s.toLowerCase().replace(/\\s/g, "");
  // harf sayılarını karşılaştır
}
`,tests:[{args:["kalem","melak"],expected:!0},{args:["Elma","alem"],expected:!0},{args:["elma","elmas"],expected:!1},{args:["Ali Can","Can Ali"],expected:!0},{args:["aab","abb"],expected:!1}],hints:["Uzunlukları farklıysa cevap hemen belli.","Birinci metnin harflerini say (Map), ikincinin harflerini aynı tablodan düş.","Bir sayaç 0'ın altına inerse anagram değildir."],solution:`function anagramMi(a, b) {
  const temiz = (s) => s.toLowerCase().replace(/\\s/g, "");
  a = temiz(a); b = temiz(b);
  if (a.length !== b.length) return false;
  const sayim = new Map();
  for (const ch of a) sayim.set(ch, (sayim.get(ch) || 0) + 1);
  for (const ch of b) {
    const n = sayim.get(ch);
    if (!n) return false;
    sayim.set(ch, n - 1);
  }
  return true;
}`},{id:"p32c2",kind:"Yaz",title:"İlk tekrarsız karakter",fn:"ilkTekrarsiz",timeout:1e4,prompt:"`ilkTekrarsiz(metin)` metinde yalnızca bir kez geçen **ilk** karakterin indeksini döndürsün; yoksa -1.",starter:`function ilkTekrarsiz(metin) {
  
}
`,tests:[{args:["kodera"],expected:0},{args:["aabbcdc"],expected:5},{args:["aabb"],expected:-1},{label:"20.001 karakter, 30 ms içinde",setup:'globalThis.__s = "ab".repeat(10000) + "z";',expr:"ilkTekrarsiz(__s)",expected:2e4,maxMs:30}],hints:["Her karakter için metni baştan taramak O(n²) olur. İki geçiş yeter.","1. geçiş: frekans tablosu. 2. geçiş: sayısı 1 olan ilk karakter.","for (let i = 0; i < metin.length; i++) if (sayim.get(metin[i]) === 1) return i;"],solution:`function ilkTekrarsiz(metin) {
  const sayim = new Map();
  for (const ch of metin) sayim.set(ch, (sayim.get(ch) || 0) + 1);
  for (let i = 0; i < metin.length; i++) {
    if (sayim.get(metin[i]) === 1) return i;
  }
  return -1;
}`},{id:"p32c3",kind:"Yaz",title:"Anagramları grupla",fn:"anagramGrupla",timeout:1e4,prompt:"`anagramGrupla(kelimeler)` birbirinin anagramı olan kelimeleri gruplasın. Gruplar ilk görülme sırasıyla, gruptaki kelimeler girdideki sırayla gelsin.",starter:`function anagramGrupla(kelimeler) {
  
}
`,tests:[{args:[["kalem","melak","elma","alem","kelam"]],expected:[["kalem","melak","kelam"],["elma","alem"]]},{args:[["a"]],expected:[["a"]]},{args:[[]],expected:[]}],hints:["Anagramların ortak bir 'imzası' olsaydı onu anahtar olarak kullanabilirdin. Harfleri sıralanmış hali ne olur?",'const anahtar = k.split("").sort().join("");',"Map<anahtar, dizi> kur; sonunda [...map.values()] döndür. Map ekleme sırasını korur."],solution:`function anagramGrupla(kelimeler) {
  const gruplar = new Map();
  for (const k of kelimeler) {
    const anahtar = k.split("").sort().join("");
    if (!gruplar.has(anahtar)) gruplar.set(anahtar, []);
    gruplar.get(anahtar).push(k);
  }
  return [...gruplar.values()];
}`}],cards:[{id:"p32k1",q:"Map'in düz nesneye ({}) göre üstünlükleri?",a:"Her tür anahtarı kabul eder, ekleme sırasını korur, size özelliği var, sık ekleme/silmede daha hızlıdır."},{id:"p32k2",q:"Frekans tablosu deseni?",a:"sayim.set(x, (sayim.get(x) || 0) + 1) — saymak, gruplamak ve karşılaştırmak için temel yapı taşı."},{id:"p32k3",q:"Gruplama sorularında anahtar nasıl seçilir?",a:"Aynı gruba girecek elemanlarda eşit, diğerlerinde farklı çıkan bir imza üret (ör. sıralanmış harfler)."}]},{id:"p33",no:33,track:"algo",title:"İki işaretçi",short:"İki işaretçi",goal:"Sıralı veride iki uçtan ilerleyerek iç içe döngüyü tek geçişe indir.",concepts:["sol ve sağ işaretçi","sıralı dizi","birleştirme","açgözlü seçim"],predict:{code:`function palindrom(s) {
  let i = 0, j = s.length - 1, adim = 0;
  while (i < j) {
    adim++;
    if (s[i] !== s[j]) return false;
    i++; j--;
  }
  console.log("karşılaştırma:", adim);
  return true;
}
palindrom("kayak");`,options:["2","3","4","5"],answer:0,why:"i=0, j=4 ve i=1, j=3 karşılaştırılır. i=2, j=2 olunca döngü biter: ortadaki harfin eşi yoktur. n harf için n/2 karşılaştırma."},example:{title:"Sıralı dizide iki toplam",code:`function siraliIkiToplam(d, hedef) {
  let i = 0, j = d.length - 1;
  while (i < j) {
    const t = d[i] + d[j];
    if (t === hedef) return [i, j];
    if (t < hedef) i++;
    else j--;
  }
  return null;
}

console.log(siraliIkiToplam([1, 3, 4, 6, 9, 11], 13));`,steps:[{lines:[2],text:"Bir işaretçi en küçükte, diğeri en büyükte başlar."},{lines:[4,5],text:"Toplam hedefse bitti."},{lines:[6],text:"Toplam küçükse, artırmanın tek yolu sol işaretçiyi sağa almak: dizi sıralı olduğu için d[i+1] ≥ d[i]."},{lines:[7],text:"Toplam büyükse sağ işaretçiyi sola al. Her adımda bir aday elenir: O(n)."}]},challenges:[{id:"p33c1",kind:"Değiştir",title:"Sıralı iki toplam",fn:"siraliIkiToplam",timeout:1e4,prompt:"Başlangıç kodu iç içe döngüyle doğru sonuç veriyor ama O(n²). Dizi **sıralı**; iki işaretçiyle O(n) yap. Çift yoksa `null`.",starter:`function siraliIkiToplam(d, hedef) {
  for (let i = 0; i < d.length; i++)
    for (let j = i + 1; j < d.length; j++)
      if (d[i] + d[j] === hedef) return [i, j];
  return null;
}
`,tests:[{args:[[1,3,4,6,9,11],13],expected:[2,4]},{args:[[2,5],7],expected:[0,1]},{args:[[1,2,3],100],expected:null},{label:"20.000 eleman, 15 ms içinde",setup:"globalThis.__s = Array.from({ length: 20000 }, (_, i) => i * 2);",expr:"siraliIkiToplam(__s, __s[15000] + __s[19999])",expected:[15e3,19999],maxMs:15}],hints:["KAM'in anlattığı örnek tam olarak bu problem. Ama önce kendin dene: toplam küçükse hangi işaretçi hareket etmeli?","let i = 0, j = d.length - 1; while (i < j) { … }","t < hedef ise i++, t > hedef ise j--."],solution:`function siraliIkiToplam(d, hedef) {
  let i = 0, j = d.length - 1;
  while (i < j) {
    const t = d[i] + d[j];
    if (t === hedef) return [i, j];
    if (t < hedef) i++;
    else j--;
  }
  return null;
}`},{id:"p33c2",kind:"Yaz",title:"Sıralı dizileri birleştir",fn:"siraliBirlestir",timeout:1e4,prompt:"`siraliBirlestir(a, b)` iki sıralı diziyi **sıralı** tek bir yeni dizide birleştirsin. `sort` kullanma: her iki dizinin başında bir işaretçi tut.",starter:`function siraliBirlestir(a, b) {
  
}
`,tests:[{args:[[1,4,7],[2,3,9]],expected:[1,2,3,4,7,9]},{args:[[],[1,2]],expected:[1,2]},{args:[[5,5],[5]],expected:[5,5,5]},{label:"sort kullanılmıyor",expr:"!/\\.sort\\(/.test(siraliBirlestir.toString())",expected:!0},{label:"2 × 100.000 eleman, 60 ms içinde",setup:"globalThis.__a = Array.from({ length: 100000 }, (_, i) => i * 2); globalThis.__c = Array.from({ length: 100000 }, (_, i) => i * 2 + 1);",expr:"(() => { const r = siraliBirlestir(__a, __c); return r.length === 200000 && r[0] === 0 && r[199999] === 199999 && r[777] === 777; })()",expected:!0,maxMs:60}],hints:["Her adımda iki dizinin başındaki elemanlardan küçüğünü sonuca koy.","let i = 0, j = 0; while (i < a.length && j < b.length) { … }","Döngü bitince kalanları ekle: while (i < a.length) r.push(a[i++]); aynısını b için de yap."],solution:`function siraliBirlestir(a, b) {
  const r = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) r.push(a[i++]);
    else r.push(b[j++]);
  }
  while (i < a.length) r.push(a[i++]);
  while (j < b.length) r.push(b[j++]);
  return r;
}`},{id:"p33c3",kind:"Yaz",title:"En çok su",fn:"enCokSu",timeout:1e4,prompt:"`enCokSu(yukseklikler)`: her eleman bir duvarın yüksekliği. İki duvar ve aradaki zemin bir kap oluşturur; alan = `min(h[i], h[j]) × (j − i)`. En büyük alanı döndür.",starter:`function enCokSu(yukseklikler) {
  
}
`,tests:[{args:[[1,8,6,2,5,4,8,3,7]],expected:49},{args:[[1,1]],expected:1},{args:[[4,3,2,1,4]],expected:16},{label:"20.000 duvar, 20 ms içinde",setup:"globalThis.__h = Array.from({ length: 20000 }, (_, i) => ((i * 37) % 1000) + 1); let i = 0, j = __h.length - 1, m = 0; while (i < j) { m = Math.max(m, Math.min(__h[i], __h[j]) * (j - i)); if (__h[i] < __h[j]) i++; else j--; } globalThis.__hm = m;",expr:"enCokSu(__h) === __hm",expected:!0,maxMs:20}],hints:["En geniş kaptan başla: i en solda, j en sağda.","Alan kısa duvarla sınırlı. Uzun duvarı içeri almak alanı asla büyütemez.","Her adımda alanı hesapla, sonra kısa olan duvarın işaretçisini içeri al."],solution:`function enCokSu(h) {
  let i = 0, j = h.length - 1, enIyi = 0;
  while (i < j) {
    enIyi = Math.max(enIyi, Math.min(h[i], h[j]) * (j - i));
    if (h[i] < h[j]) i++;
    else j--;
  }
  return enIyi;
}`}],cards:[{id:"p33k1",q:"İki işaretçi tekniği hangi durumda akla gelmeli?",a:"Sıralı dizi ya da iki uçtan karşılaştırma (palindrom, çift toplamı, birleştirme) gerektiğinde."},{id:"p33k2",q:"Sıralı iki toplamda toplam küçükse hangi işaretçi hareket eder, neden?",a:"Sol işaretçi sağa: dizi sıralı olduğundan toplamı büyütmenin tek yolu budur."},{id:"p33k3",q:"İki sıralı diziyi birleştirmenin karmaşıklığı?",a:"O(n + m): her eleman bir kez işlenir. Merge sort bu adıma dayanır."}]},{id:"p34",no:34,track:"algo",title:"Kayan pencere",short:"Kayan pencere",goal:"Ardışık alt dizileri her seferinde baştan toplamak yerine pencereyi kaydırarak güncelle.",concepts:["sabit pencere","değişken pencere","pencereye ekle / çıkar","O(n·k) → O(n)"],predict:{code:`const d = [1, 2, 3, 4, 5], k = 3;
let toplam = d[0] + d[1] + d[2];
const sonuc = [toplam];
for (let i = k; i < d.length; i++) {
  toplam += d[i] - d[i - k];
  sonuc.push(toplam);
}
console.log(sonuc);`,options:["[6, 9, 12]","[6, 7, 8]","[3, 5, 7, 9]","[6, 15]"],answer:0,why:"Pencere bir kayınca yeni gelen eleman eklenir, düşen eleman çıkarılır: 6 → 6 + 4 − 1 = 9 → 9 + 5 − 2 = 12. Her pencere O(1)'de güncellenir."},example:{title:"Değişken pencere: en uzun tekrarsız alt metin",code:`function enUzunTekrarsiz(s) {
  const son = new Map();
  let sol = 0, enIyi = 0;
  for (let sag = 0; sag < s.length; sag++) {
    const ch = s[sag];
    if (son.has(ch) && son.get(ch) >= sol) sol = son.get(ch) + 1;
    son.set(ch, sag);
    enIyi = Math.max(enIyi, sag - sol + 1);
  }
  return enIyi;
}

console.log(enUzunTekrarsiz("abcabcbb"));`,steps:[{lines:[3,4],text:"Pencere [sol, sag] aralığıdır. sag her adımda bir genişler."},{lines:[6],text:"Yeni karakter pencerede zaten varsa, pencereyi o karakterin son konumunun bir sağından başlat."},{lines:[7],text:"Her karakterin son görüldüğü konumu sakla."},{lines:[8],text:"Pencere her an geçerli: uzunluğunu kaydet. sol yalnızca ileri gider, toplam O(n)."}]},challenges:[{id:"p34c1",kind:"Değiştir",title:"En büyük pencere toplamı",fn:"maxPencereToplami",timeout:1e4,prompt:"`maxPencereToplami(dizi, k)` ardışık `k` elemanın en büyük toplamını döndürsün; `k` dizi uzunluğundan büyükse `null`. Başlangıç kodu her pencereyi baştan topluyor: O(n·k). Kaydırarak O(n) yap.",starter:`function maxPencereToplami(dizi, k) {
  if (k > dizi.length) return null;
  let enIyi = -Infinity;
  for (let i = 0; i + k <= dizi.length; i++) {
    let t = 0;
    for (let j = i; j < i + k; j++) t += dizi[j];
    enIyi = Math.max(enIyi, t);
  }
  return enIyi;
}
`,tests:[{args:[[2,1,5,1,3,2],3],expected:9},{args:[[-1,-2,-3],2],expected:-3},{args:[[1,2],3],expected:null},{label:"200.000 eleman, k = 2000, 20 ms içinde",setup:"globalThis.__w = Array.from({ length: 200000 }, (_, i) => (i * 31) % 97);  let t = 0; for (let i = 0; i < 2000; i++) t += __w[i]; let m = t; for (let i = 2000; i < __w.length; i++) { t += __w[i] - __w[i - 2000]; if (t > m) m = t; } globalThis.__wm = m;",expr:"maxPencereToplami(__w, 2000) === __wm",expected:!0,maxMs:20}],hints:["Tahmin sorusundaki güncelleme satırını hatırla.","İlk pencerenin toplamını bir kez hesapla.","Sonra her adımda: t += dizi[i] - dizi[i - k]; enIyi = Math.max(enIyi, t);"],solution:`function maxPencereToplami(dizi, k) {
  if (k > dizi.length) return null;
  let t = 0;
  for (let i = 0; i < k; i++) t += dizi[i];
  let enIyi = t;
  for (let i = k; i < dizi.length; i++) {
    t += dizi[i] - dizi[i - k];
    if (t > enIyi) enIyi = t;
  }
  return enIyi;
}`},{id:"p34c2",kind:"Yaz",title:"En uzun tekrarsız",fn:"enUzunTekrarsiz",timeout:1e4,prompt:"`enUzunTekrarsiz(metin)` hiçbir karakterin tekrar etmediği en uzun **ardışık** alt metnin uzunluğunu döndürsün. KAM'in anlattığı örneği kapatıp kendin yaz.",starter:`function enUzunTekrarsiz(metin) {
  
}
`,tests:[{args:["abcabcbb"],expected:3},{args:["bbbbb"],expected:1},{args:["pwwkew"],expected:3},{args:[""],expected:0},{args:["kodera"],expected:6},{args:["abba"],expected:2}],hints:["Pencerenin sol sınırı ne zaman ilerlemeli?","Her karakterin son görüldüğü indeksi bir Map'te tut.",`"abba" tuzağı: eski konum pencerenin dışındaysa (son < sol) sol'u geri çekme.`],solution:`function enUzunTekrarsiz(s) {
  const son = new Map();
  let sol = 0, enIyi = 0;
  for (let sag = 0; sag < s.length; sag++) {
    const ch = s[sag];
    if (son.has(ch) && son.get(ch) >= sol) sol = son.get(ch) + 1;
    son.set(ch, sag);
    enIyi = Math.max(enIyi, sag - sol + 1);
  }
  return enIyi;
}`},{id:"p34c3",kind:"Yaz",title:"En kısa alt dizi",fn:"minAltDiziUzunlugu",timeout:1e4,prompt:"`minAltDiziUzunlugu(hedef, dizi)` (pozitif sayılar) toplamı **en az** `hedef` olan en kısa ardışık alt dizinin uzunluğunu döndürsün; yoksa 0.",starter:`function minAltDiziUzunlugu(hedef, dizi) {
  
}
`,tests:[{args:[7,[2,3,1,2,4,3]],expected:2},{args:[4,[1,4,4]],expected:1},{args:[11,[1,1,1,1,1,1,1,1]],expected:0},{label:"20.000 eleman, 15 ms içinde",setup:"globalThis.__o = new Array(20000).fill(1);",expr:"minAltDiziUzunlugu(10000, __o)",expected:1e4,maxMs:15}],hints:["Pencereyi sağdan genişlet; toplam hedefe ulaşınca soldan daraltmayı dene.","while (toplam >= hedef) { enIyi = Math.min(enIyi, sag - sol + 1); toplam -= dizi[sol++]; }","Başlangıç enIyi = Infinity; sonunda Infinity ise 0 döndür."],solution:`function minAltDiziUzunlugu(hedef, dizi) {
  let sol = 0, toplam = 0, enIyi = Infinity;
  for (let sag = 0; sag < dizi.length; sag++) {
    toplam += dizi[sag];
    while (toplam >= hedef) {
      enIyi = Math.min(enIyi, sag - sol + 1);
      toplam -= dizi[sol++];
    }
  }
  return enIyi === Infinity ? 0 : enIyi;
}`}],cards:[{id:"p34k1",q:"Kayan pencere hangi problemlerde işe yarar?",a:"Ardışık alt dizi / alt metin üzerinde en büyük, en küçük, en uzun, en kısa sorularında."},{id:"p34k2",q:"Sabit pencerede toplam nasıl güncellenir?",a:"t += d[i] - d[i - k]: giren eklenir, çıkan düşülür."},{id:"p34k3",q:"Değişken pencerede neden toplam süre O(n)?",a:"sol ve sag yalnızca ileri gider; her eleman pencereye en fazla bir kez girer ve bir kez çıkar."}]},{id:"p35",no:35,track:"algo",title:"Yığın ve kuyruk",short:"Yığın & kuyruk",goal:"Son giren ilk çıkar (yığın) ve ilk giren ilk çıkar (kuyruk) yapılarını problem çözmede kullan.",concepts:["push / pop","LIFO ve FIFO","eşleştirme","monoton yığın"],predict:{code:`const y = [];
y.push(1); y.push(2); y.push(3);
y.pop(); y.pop();
y.push(4);
console.log(y);`,options:["[1, 4]","[3, 4]","[4]","[1, 2, 4]"],answer:0,why:"pop her zaman en son ekleneni çıkarır: önce 3, sonra 2. Geriye 1 kalır, 4 eklenir. Tarayıcı geçmişi ve geri al (undo) da böyle çalışır."},example:{title:"Geri al yığını",code:`const gecmis = [];
let metin = "";

function yaz(parca) {
  gecmis.push(metin);
  metin += parca;
}

function geriAl() {
  if (gecmis.length) metin = gecmis.pop();
}

yaz("Merhaba");
yaz(", dünya");
yaz("!");
geriAl();
console.log(metin);`,steps:[{lines:[1],text:"Bir dizi, push ve pop ile yığın olarak kullanılır. İkisi de O(1)."},{lines:[4,5,6],text:"Değiştirmeden önce mevcut durumu yığına koy."},{lines:[9,10],text:"Geri almak, en son kaydedilen durumu çıkarmaktır."},{lines:[16,17],text:'Çıktı: "Merhaba, dünya". Kuyruk için shift kullanılır ama büyük dizilerde O(n) olduğunu unutma.'}]},challenges:[{id:"p35c1",kind:"Yaz",title:"Dengeli parantez",fn:"parantezDengeliMi",timeout:1e4,prompt:"`parantezDengeliMi(metin)` `()`, `[]`, `{}` doğru sırada açılıp kapanıyorsa `true` döndürsün. Diğer karakterleri yok say.",starter:`function parantezDengeliMi(metin) {
  
}
`,tests:[{args:["()[]{}"],expected:!0},{args:["([{}])"],expected:!0},{args:["(]"],expected:!1},{args:["([)]"],expected:!1},{args:["(("],expected:!1},{args:[""],expected:!0},{args:["f(a[0]) { x }"],expected:!0}],hints:["Açılan parantezi kapanana kadar hatırlaman gerek. Hangi yapı 'en son açılanı' verir?","Açılışları yığına it; kapanışta yığının tepesi eşleşen açılış olmalı.",'const es = { ")": "(", "]": "[", "}": "{" }; sonunda yığın boş olmalı.'],solution:`function parantezDengeliMi(metin) {
  const es = { ")": "(", "]": "[", "}": "{" };
  const yigin = [];
  for (const ch of metin) {
    if (ch === "(" || ch === "[" || ch === "{") yigin.push(ch);
    else if (ch in es) {
      if (yigin.pop() !== es[ch]) return false;
    }
  }
  return yigin.length === 0;
}`},{id:"p35c2",kind:"Yaz",title:"Min yığın",fn:"MinYigin",timeout:1e4,prompt:"`MinYigin` sınıfı yaz: `ekle(x)`, `cikar()` (çıkanı döndürür), `ust()` ve `min()`. **Dört işlem de O(1)** olmalı.",starter:`class MinYigin {
  constructor() {
    this.veri = [];
  }
  ekle(x) {}
  cikar() {}
  ust() {}
  min() {}
}
`,tests:[{label:"ekle, min, ust",expr:"(() => { const y = new MinYigin(); y.ekle(5); y.ekle(2); y.ekle(8); return [y.min(), y.ust()]; })()",expected:[2,8]},{label:"cikar sonrası min güncellenir",expr:"(() => { const y = new MinYigin(); y.ekle(5); y.ekle(2); y.ekle(8); y.cikar(); y.cikar(); return [y.min(), y.ust()]; })()",expected:[5,5]},{label:"tekrar eden min",expr:"(() => { const y = new MinYigin(); y.ekle(1); y.ekle(1); y.cikar(); return y.min(); })()",expected:1},{label:"20.000 işlem, 25 ms içinde",expr:"(() => { const y = new MinYigin(); let s = 0; for (let i = 20000; i > 0; i--) { y.ekle(i); s += y.min(); } return s; })()",expected:20001e4,maxMs:25}],hints:["min() her seferinde tüm yığını tararsa O(n) olur. Her elemanla birlikte 'o anki minimumu' saklasan?","İkinci bir yığın tut: her ekleme anında geçerli minimum.","ekle: this.minler.push(Math.min(x, this.min() ?? x)); cikar: iki yığından da pop."],solution:`class MinYigin {
  constructor() {
    this.veri = [];
    this.minler = [];
  }
  ekle(x) {
    this.veri.push(x);
    const m = this.minler.length ? this.minler[this.minler.length - 1] : x;
    this.minler.push(Math.min(x, m));
  }
  cikar() {
    this.minler.pop();
    return this.veri.pop();
  }
  ust() {
    return this.veri[this.veri.length - 1];
  }
  min() {
    return this.minler[this.minler.length - 1];
  }
}`},{id:"p35c3",kind:"Yaz",title:"Sonraki büyük eleman",fn:"sonrakiBuyuk",timeout:1e4,prompt:"`sonrakiBuyuk(dizi)` her eleman için sağında kalan **ilk daha büyük** elemanı veren bir dizi döndürsün; yoksa -1.",starter:`function sonrakiBuyuk(dizi) {
  
}
`,tests:[{args:[[2,1,2,4,3]],expected:[4,2,4,-1,-1]},{args:[[5,4,3]],expected:[-1,-1,-1]},{args:[[]],expected:[]},{label:"20.000 azalan eleman, 15 ms içinde",setup:"globalThis.__dz = Array.from({ length: 20000 }, (_, i) => 20000 - i);",expr:"sonrakiBuyuk(__dz).every((x) => x === -1)",expected:!0,maxMs:15}],hints:["Her eleman için sağı taramak azalan dizide O(n²) olur. Cevabını henüz bulamamış elemanları bekletsen?","Yığında cevabı bekleyen indeksleri tut. Yeni eleman, tepedeki daha küçük elemanların cevabıdır.","while (yigin.length && dizi[yigin.at(-1)] < x) sonuc[yigin.pop()] = x; yigin.push(i);"],solution:`function sonrakiBuyuk(dizi) {
  const sonuc = new Array(dizi.length).fill(-1);
  const yigin = [];
  for (let i = 0; i < dizi.length; i++) {
    while (yigin.length && dizi[yigin[yigin.length - 1]] < dizi[i]) {
      sonuc[yigin.pop()] = dizi[i];
    }
    yigin.push(i);
  }
  return sonuc;
}`}],cards:[{id:"p35k1",q:"Yığın ve kuyruk arasındaki fark?",a:"Yığın LIFO (son giren ilk çıkar), kuyruk FIFO (ilk giren ilk çıkar)."},{id:"p35k2",q:"JavaScript dizisinde shift neden dikkat ister?",a:"Tüm elemanları kaydırdığı için O(n). Büyük kuyruklarda baş indeksi tutmak daha iyidir."},{id:"p35k3",q:"Monoton yığın ne işe yarar?",a:"'Sonraki büyük/küçük eleman' türü sorularda her elemanı bir kez itip bir kez çıkararak O(n) çözüm verir."}]},{id:"p36",no:36,track:"algo",title:"Özyineleme ve memoization",short:"Özyineleme",goal:"Problemi kendisinin küçük bir kopyasına indir; aynı alt problemi tekrar çözmemek için sonucu sakla.",concepts:["temel durum","özyinelemeli adım","çağrı yığını","memoization"],predict:{code:`function f(n) {
  if (n === 0) return;
  f(n - 1);
  console.log(n);
}
f(3);`,options:["3 2 1","1 2 3","3","Sonsuz döngü"],answer:1,why:"console.log özyinelemeli çağrıdan SONRA. f(3) önce f(2)'yi, o da f(1)'i bekler. En içteki çağrı önce biter: 1, 2, 3."},example:{title:"Fibonacci: saf özyineleme ve memo",code:`let cagri = 0;
function fibYavas(n) {
  cagri++;
  if (n < 2) return n;
  return fibYavas(n - 1) + fibYavas(n - 2);
}

function fibHizli(n, memo = new Map()) {
  if (n < 2) return n;
  if (memo.has(n)) return memo.get(n);
  const r = fibHizli(n - 1, memo) + fibHizli(n - 2, memo);
  memo.set(n, r);
  return r;
}

console.log(fibYavas(25), "çağrı:", cagri);
console.log(fibHizli(80));`,steps:[{lines:[4],text:"Temel durum: özyinelemenin durduğu yer. Unutursan çağrı yığını taşar."},{lines:[5],text:"Her çağrı iki çağrı doğurur: yaklaşık O(2ⁿ). fib(25) için 240 binden fazla çağrı."},{lines:[10,12],text:"Memoization: bir kez hesaplanan sonucu sakla, tekrar sorulduğunda hazırdan ver."},{lines:[16,17],text:"Her n bir kez hesaplanır: O(n). fib(80) anında gelir."}]},challenges:[{id:"p36c1",kind:"Yaz",title:"Döngüsüz toplam",fn:"topla",timeout:1e4,prompt:"`topla(dizi)` dizideki sayıların toplamını **özyinelemeyle** döndürsün. `for`, `while` ve `reduce` kullanma.",starter:`function topla(dizi) {
  
}
`,tests:[{args:[[1,2,3]],expected:6},{args:[[]],expected:0},{args:[[10]],expected:10},{label:"döngü ya da reduce yok",expr:"!/\\bfor\\b|\\bwhile\\b|reduce/.test(topla.toString())",expected:!0}],hints:["Temel durum ne? Boş dizinin toplamı kaç?","İlk elemanı al, geri kalanların toplamıyla topla. Geri kalanların toplamını da aynı fonksiyon bulur.","return dizi.length === 0 ? 0 : dizi[0] + topla(dizi.slice(1));"],solution:`function topla(dizi) {
  if (dizi.length === 0) return 0;
  return dizi[0] + topla(dizi.slice(1));
}`},{id:"p36c2",kind:"Değiştir",title:"Hızlı Fibonacci",fn:"fib",timeout:1e4,prompt:"Başlangıçtaki `fib(n)` doğru ama üstel sürede çalışıyor. Memoization ekleyerek `fib(35)` **10 ms** içinde dönsün.",starter:`function fib(n) {
  if (n < 2) return n;
  return fib(n - 1) + fib(n - 2);
}
`,tests:[{args:[0],expected:0},{args:[1],expected:1},{args:[10],expected:55},{label:"fib(35), 10 ms içinde",expr:"fib(35)",expected:9227465,maxMs:10}],hints:["fib(35) hesaplanırken fib(30) kaç kez hesaplanıyor?","Sonuçları fonksiyon dışında bir Map'te sakla.","const memo = new Map(); fonksiyonun başında memo.has(n) ise memo.get(n) döndür."],solution:`const memo = new Map();
function fib(n) {
  if (n < 2) return n;
  if (memo.has(n)) return memo.get(n);
  const r = fib(n - 1) + fib(n - 2);
  memo.set(n, r);
  return r;
}`},{id:"p36c3",kind:"Yaz",title:"Derin düzleştir",fn:"duzlestir",timeout:1e4,prompt:"`duzlestir(dizi)` iç içe dizileri her derinlikte açıp tek seviyeli yeni bir dizi döndürsün. `flat` kullanma.",starter:`function duzlestir(dizi) {
  
}
`,tests:[{args:[[1,[2,[3,[4]]],5]],expected:[1,2,3,4,5]},{args:[[]],expected:[]},{args:[[[[]]]],expected:[]},{label:"flat kullanılmıyor",expr:"!/\\.flat\\(/.test(duzlestir.toString())",expected:!0}],hints:["Bir eleman dizi ise ne yapmalısın? Dizi değilse?","Array.isArray(x) ile kontrol et.","for (const x of dizi) Array.isArray(x) ? sonuc.push(...duzlestir(x)) : sonuc.push(x);"],solution:`function duzlestir(dizi) {
  const sonuc = [];
  for (const x of dizi) {
    if (Array.isArray(x)) sonuc.push(...duzlestir(x));
    else sonuc.push(x);
  }
  return sonuc;
}`}],cards:[{id:"p36k1",q:"Her özyinelemeli fonksiyonun iki parçası?",a:"Temel durum (durma koşulu) ve problemi küçülten özyinelemeli adım."},{id:"p36k2",q:"Memoization nedir?",a:"Bir fonksiyonun aynı girdiler için ürettiği sonucu saklayıp tekrar hesaplamamak."},{id:"p36k3",q:"Saf özyinelemeli Fibonacci neden yavaş?",a:"Aynı alt problemleri tekrar tekrar çözer; çağrı sayısı üstel (≈2ⁿ) büyür."}]},{id:"p37",no:37,track:"algo",title:"İkili arama",short:"İkili arama",goal:"Sıralı veride her adımda arama alanını yarıya indirerek O(log n) sürede bul.",concepts:["sıralı veri","sol, sağ, orta","O(log n)","sınır arama"],predict:{code:`// 1.000.000 elemanlı sıralı bir dizide ikili arama
// en kötü durumda kaç karşılaştırma yapar?`,options:["Yaklaşık 20","Yaklaşık 1.000","Yaklaşık 500.000","1.000.000"],answer:0,why:"Her adım alanı yarıya indirir: 2²⁰ ≈ 1.048.576. Yani en fazla yaklaşık 20 adım. Doğrusal arama ise 1 milyon adım sürebilir.",run:!1},example:{title:"Adım adım ikili arama",code:`function ara(d, hedef) {
  let sol = 0, sag = d.length - 1, adim = 0;
  while (sol <= sag) {
    adim++;
    const orta = (sol + sag) >> 1;
    if (d[orta] === hedef) { console.log("adım:", adim); return orta; }
    if (d[orta] < hedef) sol = orta + 1;
    else sag = orta - 1;
  }
  return -1;
}

const d = Array.from({ length: 1000000 }, (_, i) => i * 3);
console.log(ara(d, 2999997));`,steps:[{lines:[2],text:"Arama alanı [sol, sag] aralığıdır."},{lines:[5],text:"Ortayı seç. >> 1, 2'ye bölüp aşağı yuvarlar."},{lines:[7,8],text:"Hedef ortadan büyükse sol yarıyı tamamen ele: sol = orta + 1. Küçükse sağ yarıyı."},{lines:[3],text:"sol <= sag koşulu tek elemanlı aralığı da kontrol eder. Bu sınırları karıştırmak en sık hatadır."}]},challenges:[{id:"p37c1",kind:"Yaz",title:"İkili ara",fn:"ikiliAra",timeout:1e4,prompt:"`ikiliAra(dizi, hedef)` sıralı dizide hedefin indeksini, yoksa -1 döndürsün. `indexOf`, `includes` ve `findIndex` kullanma.",starter:`function ikiliAra(dizi, hedef) {
  
}
`,tests:[{args:[[1,3,5,7,9],7],expected:3},{args:[[1,3,5,7,9],4],expected:-1},{args:[[],1],expected:-1},{args:[[2],2],expected:0},{label:"hazır arama metodu yok",expr:"!/indexOf|includes|findIndex/.test(ikiliAra.toString())",expected:!0},{label:"100.000 eleman içinde 2.000 arama, 15 ms içinde",setup:"globalThis.__s = Array.from({ length: 100000 }, (_, i) => i * 2);",expr:"(() => { let n = 0; for (let i = 0; i < 2000; i++) if (ikiliAra(__s, i * 97) >= 0) n++; return n; })()",expected:1e3,maxMs:15}],hints:["KAM'in anlattığı örnekteki ara fonksiyonunu ezberden yazmayı dene.","while (sol <= sag) { const orta = (sol + sag) >> 1; … }","Eşitse orta'yı döndür; küçükse sol = orta + 1; büyükse sag = orta - 1."],solution:`function ikiliAra(dizi, hedef) {
  let sol = 0, sag = dizi.length - 1;
  while (sol <= sag) {
    const orta = (sol + sag) >> 1;
    if (dizi[orta] === hedef) return orta;
    if (dizi[orta] < hedef) sol = orta + 1;
    else sag = orta - 1;
  }
  return -1;
}`},{id:"p37c2",kind:"Yaz",title:"İlk konum",fn:"ilkKonum",timeout:1e4,prompt:"`ilkKonum(dizi, hedef)` tekrar eden elemanlar içeren sıralı dizide hedefin **ilk** indeksini döndürsün; yoksa -1. O(log n) olmalı.",starter:`function ilkKonum(dizi, hedef) {
  
}
`,tests:[{args:[[1,2,2,2,3],2],expected:1},{args:[[2,2,2],2],expected:0},{args:[[1,3,5],4],expected:-1},{label:"200.000 kopya, 1.000 arama, 15 ms içinde",setup:"globalThis.__k = new Array(200000).fill(7);",expr:"(() => { let s = 0; for (let i = 0; i < 1000; i++) s += ilkKonum(__k, 7); return s; })()",expected:0,maxMs:15}],hints:["Hedefi bulunca hemen durursan ilk konumu kaçırabilirsin. Bulunca ne yapmalısın?","Bulduğun indeksi aday olarak kaydet ve aramaya sol yarıda devam et.","if (dizi[orta] >= hedef) { if (dizi[orta] === hedef) sonuc = orta; sag = orta - 1; } else sol = orta + 1;"],solution:`function ilkKonum(dizi, hedef) {
  let sol = 0, sag = dizi.length - 1, sonuc = -1;
  while (sol <= sag) {
    const orta = (sol + sag) >> 1;
    if (dizi[orta] >= hedef) {
      if (dizi[orta] === hedef) sonuc = orta;
      sag = orta - 1;
    } else sol = orta + 1;
  }
  return sonuc;
}`},{id:"p37c3",kind:"Yaz",title:"Tam karekök",fn:"tamKarekok",timeout:1e4,prompt:"`tamKarekok(n)` negatif olmayan tam sayının karekökünü aşağı yuvarlanmış olarak döndürsün. `Math.sqrt`, `Math.pow` ve `**` kullanma: cevap aralığında ikili arama yap.",starter:`function tamKarekok(n) {
  
}
`,tests:[{args:[0],expected:0},{args:[1],expected:1},{args:[8],expected:2},{args:[16],expected:4},{args:[2147395599],expected:46339},{label:"hazır fonksiyon yok",expr:"!/Math\\.sqrt|Math\\.pow|\\*\\*/.test(tamKarekok.toString())",expected:!0}],hints:["Cevap 0 ile n arasında. x * x ≤ n olan en büyük x'i arıyorsun.","Sıralı bir dizi yok ama sıralı bir 'cevap aralığı' var. Orta değerin karesine bak.","orta * orta <= n ise sonuc = orta; sol = orta + 1; değilse sag = orta - 1."],solution:`function tamKarekok(n) {
  let sol = 0, sag = n, sonuc = 0;
  while (sol <= sag) {
    const orta = Math.floor((sol + sag) / 2);
    if (orta * orta <= n) {
      sonuc = orta;
      sol = orta + 1;
    } else sag = orta - 1;
  }
  return sonuc;
}`}],cards:[{id:"p37k1",q:"İkili aramanın ön koşulu ve karmaşıklığı?",a:"Veri sıralı olmalı (ya da cevap aralığı monoton). O(log n)."},{id:"p37k2",q:"Tekrarlı dizide ilk konumu bulmak için ne değişir?",a:"Hedefi bulunca durmaz, adayı kaydedip sol yarıda aramaya devam edersin."},{id:"p37k3",q:"'Cevap üzerinde ikili arama' ne demek?",a:"Dizi yerine olası cevap aralığında arama: koşul bir noktadan sonra hep doğru/yanlışsa uygulanabilir."}]},{id:"p38",no:38,track:"algo",title:"Sıralama",short:"Sıralama",goal:"Böl ve yönet fikriyle O(n log n) sıralama yaz; sıralamayı diğer problemlerin ilk adımı olarak kullan.",concepts:["merge sort","böl ve yönet","karşılaştırma fonksiyonu","aralıklar"],predict:{code:"console.log([10, 9, 1].sort());",options:["[1, 9, 10]","[1, 10, 9]","[10, 9, 1]","[9, 10, 1]"],answer:1,why:'Varsayılan sort elemanları metne çevirip karşılaştırır: "1" < "10" < "9". Sayılar için karşılaştırma fonksiyonu ver: sort((a, b) => a - b).'},example:{title:"Merge sort",code:`function mergeSort(d) {
  if (d.length <= 1) return d;
  const orta = d.length >> 1;
  const sol = mergeSort(d.slice(0, orta));
  const sag = mergeSort(d.slice(orta));
  const r = [];
  let i = 0, j = 0;
  while (i < sol.length && j < sag.length) r.push(sol[i] <= sag[j] ? sol[i++] : sag[j++]);
  return r.concat(sol.slice(i), sag.slice(j));
}

console.log(mergeSort([38, 27, 43, 3, 9, 82, 10]));`,steps:[{lines:[2],text:"Tek elemanlı dizi zaten sıralıdır: temel durum."},{lines:[3,4,5],text:"Böl: iki yarıyı ayrı ayrı sırala. Bölünme log n seviye sürer."},{lines:[6,7,8,9],text:"Yönet: iki sıralı yarıyı birleştir (Ders 33). Her seviyede toplam O(n) iş."},{lines:[12],text:"Toplam O(n log n). Kabarcık sıralaması O(n²)'dir."}]},challenges:[{id:"p38c1",kind:"Yaz",title:"Kendi sıralaman",fn:"sirala",timeout:1e4,prompt:"`sirala(dizi)` sayıları küçükten büyüğe sıralanmış **yeni** bir dizi döndürsün; orijinali değiştirmesin. `sort` kullanma. 20.000 eleman **60 ms** içinde sıralanmalı.",starter:`function sirala(dizi) {
  
}
`,tests:[{args:[[5,2,9,1,5,6]],expected:[1,2,5,5,6,9]},{args:[[]],expected:[]},{args:[[-3,10,0]],expected:[-3,0,10]},{label:"orijinal dizi değişmez",expr:"(() => { const d = [3, 1, 2]; sirala(d); return d; })()",expected:[3,1,2]},{label:"sort kullanılmıyor",expr:"!/\\.sort\\(/.test(sirala.toString())",expected:!0},{label:"20.000 eleman, 60 ms içinde",setup:"globalThis.__r = Array.from({ length: 20000 }, (_, i) => (i * 7919) % 20011);",expr:"(() => { const r = sirala(__r); if (r.length !== __r.length) return false; for (let i = 1; i < r.length; i++) if (r[i - 1] > r[i]) return false; return true; })()",expected:!0,maxMs:60}],hints:["İç içe döngüyle sıralama 20.000 elemanda çok yavaş kalır. KAM'in anlattığı örnekteki fikri kullan.","Diziyi ikiye böl, her yarıyı özyinelemeyle sırala, sonra birleştir.","Temel durum: if (dizi.length <= 1) return dizi.slice();"],solution:`function sirala(dizi) {
  if (dizi.length <= 1) return dizi.slice();
  const orta = dizi.length >> 1;
  const sol = sirala(dizi.slice(0, orta));
  const sag = sirala(dizi.slice(orta));
  const r = [];
  let i = 0, j = 0;
  while (i < sol.length && j < sag.length) r.push(sol[i] <= sag[j] ? sol[i++] : sag[j++]);
  while (i < sol.length) r.push(sol[i++]);
  while (j < sag.length) r.push(sag[j++]);
  return r;
}`},{id:"p38c2",kind:"Yaz",title:"En sık k eleman",fn:"enSikK",timeout:1e4,prompt:"`enSikK(dizi, k)` en sık geçen `k` elemanı döndürsün: sıklığa göre azalan, eşitlikte değere göre artan sırada.",starter:`function enSikK(dizi, k) {
  
}
`,tests:[{args:[[1,1,1,2,2,3],2],expected:[1,2]},{args:[[4,4,2,2,3],2],expected:[2,4]},{args:[[7],1],expected:[7]}],hints:["İki adım: say (Ders 32), sonra sırala.","[...sayim.entries()] ile [değer, adet] çiftleri al.","sort((a, b) => b[1] - a[1] || a[0] - b[0]) ve ilk k tanesinin değerini al."],solution:`function enSikK(dizi, k) {
  const sayim = new Map();
  for (const x of dizi) sayim.set(x, (sayim.get(x) || 0) + 1);
  return [...sayim.entries()]
    .sort((a, b) => b[1] - a[1] || a[0] - b[0])
    .slice(0, k)
    .map(([deger]) => deger);
}`},{id:"p38c3",kind:"Yaz",title:"Aralıkları birleştir",fn:"araliklariBirlestir",timeout:1e4,prompt:"`araliklariBirlestir(araliklar)` çakışan `[başlangıç, bitiş]` aralıklarını birleştirip başlangıca göre sıralı döndürsün. Uç uca değenler de birleşir.",starter:`function araliklariBirlestir(araliklar) {
  
}
`,tests:[{args:[[[1,3],[2,6],[8,10],[15,18]]],expected:[[1,6],[8,10],[15,18]]},{args:[[[1,4],[4,5]]],expected:[[1,5]]},{args:[[[8,10],[1,3],[2,6]]],expected:[[1,6],[8,10]]},{args:[[[1,10],[2,3]]],expected:[[1,10]]},{args:[[]],expected:[]}],hints:["Aralıklar karışık gelebilir. Önce ne yapmalısın?","Başlangıca göre sıraladıktan sonra her aralık ya son birleşik aralığa eklenir ya da yeni bir aralık başlatır.","if (a[0] <= son[1]) son[1] = Math.max(son[1], a[1]); else sonuc.push([...a]);"],solution:`function araliklariBirlestir(araliklar) {
  const s = araliklar.map((a) => [...a]).sort((a, b) => a[0] - b[0]);
  const sonuc = [];
  for (const a of s) {
    const son = sonuc[sonuc.length - 1];
    if (son && a[0] <= son[1]) son[1] = Math.max(son[1], a[1]);
    else sonuc.push(a);
  }
  return sonuc;
}`}],cards:[{id:"p38k1",q:"[10, 9, 1].sort() neden yanlış sıralar?",a:"Varsayılan sort metin karşılaştırması yapar. Sayılar için (a, b) => a - b ver."},{id:"p38k2",q:"Merge sort'un karmaşıklığı ve fikri?",a:"O(n log n). Böl (yarıla, özyinelemeyle sırala) ve yönet (iki sıralı yarıyı birleştir)."},{id:"p38k3",q:"Birden fazla ölçüte göre sıralama nasıl yazılır?",a:"Karşılaştırmaları || ile zincirle: (a, b) => b.adet - a.adet || a.ad.localeCompare(b.ad)"}]},{id:"p39",no:39,track:"algo",title:"Bağlı listeler",short:"Bağlı liste",goal:"Düğümlerin birbirini işaret ettiği yapıları işaretçileri dikkatle güncelleyerek yönet.",concepts:["düğüm: değer + sonraki","işaretçi güncelleme","hızlı ve yavaş işaretçi","döngü tespiti"],predict:{code:`const c = { deger: 3, sonraki: null };
const b = { deger: 2, sonraki: c };
const a = { deger: 1, sonraki: b };
let d = a, toplam = 0;
while (d) {
  toplam += d.deger;
  d = d.sonraki;
}
console.log(toplam);`,options:["1","3","6","Sonsuz döngü"],answer:2,why:"Her düğüm bir değer ve sonraki düğüme işaret tutar. Son düğümün sonraki'si null olduğunda döngü biter: 1 + 2 + 3 = 6."},example:{title:"Listede dolaşmak ve eleman eklemek",code:`const liste = { deger: 1, sonraki: { deger: 3, sonraki: null } };

function araya(oncekiDugum, deger) {
  const yeni = { deger, sonraki: oncekiDugum.sonraki };
  oncekiDugum.sonraki = yeni;
}

araya(liste, 2);

const degerler = [];
for (let d = liste; d; d = d.sonraki) degerler.push(d.deger);
console.log(degerler);`,steps:[{lines:[1],text:"Bağlı liste dizi değildir: her düğüm sadece bir sonrakini bilir. İndeksle erişim yoktur."},{lines:[4],text:"Yeni düğüm önce eski bağlantıyı devralır."},{lines:[5],text:"Sonra önceki düğüm yeni düğümü işaret eder. Sıra ters olsaydı listenin geri kalanı kaybolurdu."},{lines:[10,11],text:"Araya ekleme O(1); dolaşmak O(n). Dizide araya eklemek ise O(n)'dir."}]},challenges:[{id:"p39c1",kind:"Yaz",title:"Listeyi ters çevir",fn:"tersCevir",timeout:1e4,prompt:"`tersCevir(bas)` bağlı listeyi **yerinde** ters çevirip yeni başı döndürsün. Düğüm: `{ deger, sonraki }`. Boş liste `null`.",starter:`function tersCevir(bas) {
  
}
`,tests:[{label:"[1, 2, 3] → [3, 2, 1]",expr:`(() => { ${e} return A(tersCevir(L([1, 2, 3]))); })()`,expected:[3,2,1]},{label:"tek düğüm",expr:`(() => { ${e} return A(tersCevir(L([7]))); })()`,expected:[7]},{label:"boş liste",expr:"tersCevir(null)",expected:null},{label:"yeni dizi oluşturmadan",expr:`(() => { ${e} const h = L([1, 2]); const ikinci = h.sonraki; return tersCevir(h) === ikinci; })()`,expected:!0}],hints:["Her düğümün sonraki işaretini bir öncekine çevirmen gerek. Hangi bilgileri aynı anda tutmalısın?","let onceki = null, simdiki = bas; while (simdiki) { … }","const sonraki = simdiki.sonraki; simdiki.sonraki = onceki; onceki = simdiki; simdiki = sonraki; — sonunda onceki'yi döndür."],solution:`function tersCevir(bas) {
  let onceki = null, simdiki = bas;
  while (simdiki) {
    const sonraki = simdiki.sonraki;
    simdiki.sonraki = onceki;
    onceki = simdiki;
    simdiki = sonraki;
  }
  return onceki;
}`},{id:"p39c2",kind:"Yaz",title:"Orta düğüm",fn:"ortaDugum",timeout:1e4,prompt:"`ortaDugum(bas)` listenin ortasındaki düğümün **değerini** döndürsün; çift uzunlukta ikinci ortayı seç. Listeyi tek geçişte dolaş.",starter:`function ortaDugum(bas) {
  
}
`,tests:[{label:"[1..5] → 3",expr:`(() => { ${e} return ortaDugum(L([1, 2, 3, 4, 5])); })()`,expected:3},{label:"[1..4] → 3",expr:`(() => { ${e} return ortaDugum(L([1, 2, 3, 4])); })()`,expected:3},{label:"tek düğüm",expr:`(() => { ${e} return ortaDugum(L([9])); })()`,expected:9}],hints:["Uzunluğu bilmeden ortayı bulabilir misin? İki kişi aynı anda yürüse, biri iki kat hızlı?","yavas bir, hizli iki adım ilerler.","while (hizli && hizli.sonraki) { yavas = yavas.sonraki; hizli = hizli.sonraki.sonraki; } return yavas.deger;"],solution:`function ortaDugum(bas) {
  let yavas = bas, hizli = bas;
  while (hizli && hizli.sonraki) {
    yavas = yavas.sonraki;
    hizli = hizli.sonraki.sonraki;
  }
  return yavas.deger;
}`},{id:"p39c3",kind:"Yaz",title:"Döngü var mı?",fn:"donguVarMi",timeout:1e4,prompt:"`donguVarMi(bas)` listede bir düğüm daha önceki bir düğümü işaret ediyorsa (sonsuz döngü) `true` döndürsün. Bonus: ek bellek kullanmadan.",starter:`function donguVarMi(bas) {
  
}
`,tests:[{label:"döngülü liste",expr:`(() => { ${e} const h = L([1, 2, 3, 4]); h.sonraki.sonraki.sonraki.sonraki = h.sonraki; return donguVarMi(h); })()`,expected:!0},{label:"döngüsüz liste",expr:`(() => { ${e} return donguVarMi(L([1, 2, 3])); })()`,expected:!1},{label:"kendine dönen tek düğüm",expr:"(() => { const h = { deger: 1, sonraki: null }; h.sonraki = h; return donguVarMi(h); })()",expected:!0},{label:"boş liste",expr:"donguVarMi(null)",expected:!1}],hints:["Düğümün kendisini (değerini değil) bir Set'te saklayabilirsin. Ek bellek olmadan?","Hızlı ve yavaş işaretçi: döngü varsa hızlı olan bir gün yavaşı arkadan yakalar.","while (hizli && hizli.sonraki) { yavas = yavas.sonraki; hizli = hizli.sonraki.sonraki; if (yavas === hizli) return true; }"],solution:`function donguVarMi(bas) {
  let yavas = bas, hizli = bas;
  while (hizli && hizli.sonraki) {
    yavas = yavas.sonraki;
    hizli = hizli.sonraki.sonraki;
    if (yavas === hizli) return true;
  }
  return false;
}`}],cards:[{id:"p39k1",q:"Bağlı listenin diziye göre artısı ve eksisi?",a:"Artı: bilinen bir düğümün yanına ekleme/silme O(1). Eksi: indeksle erişim yok, aramak O(n)."},{id:"p39k2",q:"Listeyi ters çevirirken neden sonraki düğümü önce saklarsın?",a:"simdiki.sonraki'yi değiştirdiğin anda listenin geri kalanına giden yol kaybolur."},{id:"p39k3",q:"Hızlı-yavaş işaretçi tekniği hangi sorularda kullanılır?",a:"Orta düğüm, döngü tespiti, sondan k'ıncı düğüm."}]},{id:"p40",no:40,track:"algo",title:"Ağaçlar ve graflar",short:"Ağaç & graf",goal:"Hiyerarşik ve ağ şeklindeki veriyi derinlik öncelikli (DFS) ve genişlik öncelikli (BFS) arama ile dolaş.",concepts:["ikili ağaç","DFS (özyineleme)","BFS (kuyruk)","ziyaret edilenler"],predict:{code:`const N = (deger, sol = null, sag = null) => ({ deger, sol, sag });
const kok = N(1, N(2, N(4)), N(3));

function dolas(d) {
  if (!d) return;
  console.log(d.deger);
  dolas(d.sol);
  dolas(d.sag);
}
dolas(kok);`,options:["1 2 3 4","1 2 4 3","4 2 3 1","1 3 2 4"],answer:1,why:"Derinlik öncelikli: önce düğüm, sonra sol alt ağacın tamamı, sonra sağ. 1 → 2 → 4 (2'nin solu) → 3. Seviye seviye (1 2 3 4) gezmek için BFS gerekir."},example:{title:"Genişlik öncelikli arama",code:`const graf = {
  ev: ["okul", "market"],
  okul: ["kütüphane"],
  market: ["kütüphane", "park"],
  kütüphane: ["park"],
  park: []
};

function bfs(baslangic) {
  const sira = [baslangic];
  const gorulen = new Set([baslangic]);
  for (let i = 0; i < sira.length; i++) {
    for (const komsu of graf[sira[i]]) {
      if (!gorulen.has(komsu)) {
        gorulen.add(komsu);
        sira.push(komsu);
      }
    }
  }
  return sira;
}

console.log(bfs("ev"));`,steps:[{lines:[1,2,3,4,5,6,7],text:"Komşuluk listesi: her düğümün gidebildiği düğümler."},{lines:[10,12],text:"Kuyruk: önce eklenen önce işlenir. shift yerine indeksle ilerlemek O(1)'dir."},{lines:[11,14,15],text:"Ziyaret edilenleri işaretle: aksi halde döngülü graflarda sonsuza dek dönersin."},{lines:[22],text:"Sonuç başlangıca uzaklık sırasıyla gelir. Bu yüzden BFS en kısa yolu (kenar sayısı) bulur."}]},challenges:[{id:"p40c1",kind:"Yaz",title:"Ağacın derinliği",fn:"derinlik",timeout:1e4,prompt:"`derinlik(kok)` ikili ağacın en uzun kökten yaprağa yolundaki düğüm sayısını döndürsün. Düğüm: `{ deger, sol, sag }`; boş ağaç 0.",starter:`function derinlik(kok) {
  
}
`,tests:[{label:"boş ağaç",expr:"derinlik(null)",expected:0},{label:"tek düğüm",expr:`(() => { ${n} return derinlik(N(1)); })()`,expected:1},{label:"derinlik 3",expr:`(() => { ${n} return derinlik(${i}); })()`,expected:3},{label:"dengesiz ağaç",expr:`(() => { ${n} return derinlik(N(1, null, N(2, null, N(3, N(4))))); })()`,expected:4}],hints:["Bir ağacın derinliği, alt ağaçlarının derinliğiyle nasıl ilişkili?","Temel durum: null → 0.","return 1 + Math.max(derinlik(kok.sol), derinlik(kok.sag));"],solution:`function derinlik(kok) {
  if (!kok) return 0;
  return 1 + Math.max(derinlik(kok.sol), derinlik(kok.sag));
}`},{id:"p40c2",kind:"Yaz",title:"Seviye seviye",fn:"seviyeSirasi",timeout:1e4,prompt:"`seviyeSirasi(kok)` her seviyedeki değerleri soldan sağa bir dizi olarak toplayıp döndürsün: `[[1], [2, 3], [4, 5]]`.",starter:`function seviyeSirasi(kok) {
  
}
`,tests:[{label:"üç seviye",expr:`(() => { ${n} return seviyeSirasi(${i}); })()`,expected:[[1],[2,3],[4,5]]},{label:"boş ağaç",expr:"seviyeSirasi(null)",expected:[]},{label:"sadece sağ dallar",expr:`(() => { ${n} return seviyeSirasi(N(1, null, N(2, null, N(3)))); })()`,expected:[[1],[2],[3]]}],hints:["Seviye seviye gezmek hangi aramadır? Hangi yapıyı kullanır?","Kuyruğu seviye seviye işle: döngünün başında kuyrukta tam olarak bir seviye vardır.","while (seviye.length) { sonuc.push(seviye.map((d) => d.deger)); seviye = seviye.flatMap((d) => [d.sol, d.sag].filter(Boolean)); }"],solution:`function seviyeSirasi(kok) {
  const sonuc = [];
  let seviye = kok ? [kok] : [];
  while (seviye.length) {
    sonuc.push(seviye.map((d) => d.deger));
    const sonraki = [];
    for (const d of seviye) {
      if (d.sol) sonraki.push(d.sol);
      if (d.sag) sonraki.push(d.sag);
    }
    seviye = sonraki;
  }
  return sonuc;
}`},{id:"p40c3",kind:"Yaz",title:"En kısa yol",fn:"enKisaYol",timeout:1e4,prompt:"`enKisaYol(graf, bas, son)` komşuluk listesiyle verilen yönlü grafta `bas`'tan `son`'a en az kaç kenarla gidildiğini döndürsün; yol yoksa -1. Graf döngü içerebilir.",starter:`function enKisaYol(graf, bas, son) {
  
}
`,tests:[{label:"A → F",expr:'enKisaYol({ A: ["B", "C"], B: ["D"], C: ["D", "E"], D: ["F"], E: ["F"], F: [] }, "A", "F")',expected:3},{label:"aynı düğüm",expr:'enKisaYol({ A: ["B"], B: [] }, "A", "A")',expected:0},{label:"ulaşılamaz",expr:'enKisaYol({ A: ["B"], B: [], C: ["A"] }, "A", "C")',expected:-1},{label:"döngülü graf",expr:'enKisaYol({ A: ["B"], B: ["A", "C"], C: [] }, "A", "C")',expected:2}],hints:["En az kenar sayısını hangi arama garanti eder?","Kuyrukta [düğüm, uzaklık] çiftleri tut ve ziyaret edilenleri bir Set'te işaretle.","Bir komşu son ise uzaklık + 1 döndür; kuyruk biterse -1."],solution:`function enKisaYol(graf, bas, son) {
  if (bas === son) return 0;
  const sira = [[bas, 0]];
  const gorulen = new Set([bas]);
  for (let i = 0; i < sira.length; i++) {
    const [dugum, uzaklik] = sira[i];
    for (const komsu of graf[dugum] || []) {
      if (komsu === son) return uzaklik + 1;
      if (!gorulen.has(komsu)) {
        gorulen.add(komsu);
        sira.push([komsu, uzaklik + 1]);
      }
    }
  }
  return -1;
}`}],cards:[{id:"p40k1",q:"DFS ve BFS hangi yapıyı kullanır?",a:"DFS yığın (ya da özyineleme), BFS kuyruk."},{id:"p40k2",q:"Ağırlıksız grafta en kısa yolu hangi arama bulur, neden?",a:"BFS: düğümleri başlangıca uzaklık sırasıyla işler."},{id:"p40k3",q:"Grafta neden 'ziyaret edilenler' kümesi gerekir?",a:"Döngüler yüzünden aynı düğüme tekrar tekrar girip sonsuza dek dönmemek için."}]}];window.KD_CURRICULUM=(window.KD_CURRICULUM||[]).concat(a)})();
;
/* assets/js/curriculum-backend.js */
(function(){const a=`
CREATE TABLE ogrenciler (id INTEGER PRIMARY KEY, ad TEXT NOT NULL, sehir TEXT, yas INTEGER, kayit_tarihi TEXT);
CREATE TABLE kurslar (id INTEGER PRIMARY KEY, ad TEXT NOT NULL, kategori TEXT, sure INTEGER, fiyat INTEGER);
CREATE TABLE kayitlar (ogrenci_id INTEGER REFERENCES ogrenciler(id), kurs_id INTEGER REFERENCES kurslar(id), puan INTEGER, tarih TEXT, PRIMARY KEY (ogrenci_id, kurs_id));
INSERT INTO ogrenciler VALUES
 (1,'Ece','İzmir',24,'2026-01-05'),(2,'Can','Ankara',31,'2026-01-12'),(3,'Deniz','İstanbul',22,'2026-02-01'),
 (4,'Mert','İzmir',27,'2026-02-14'),(5,'Zeynep','İstanbul',35,'2026-03-03'),(6,'Ali','Ankara',19,'2026-03-20'),
 (7,'Elif','Bursa',29,'2026-04-02'),(8,'Kaan',NULL,41,'2026-04-15');
INSERT INTO kurslar VALUES
 (1,'JavaScript Temelleri','frontend',30,0),(2,'React','frontend',25,1200),(3,'Node.js','backend',28,1400),
 (4,'SQL','backend',18,900),(5,'Algoritmalar','temel',35,1500),(6,'CSS Grid','frontend',8,300);
INSERT INTO kayitlar VALUES
 (1,1,92,'2026-01-10'),(1,2,85,'2026-02-10'),(1,4,78,'2026-03-01'),(2,1,64,'2026-01-20'),(2,3,88,'2026-02-15'),
 (3,1,95,'2026-02-05'),(3,2,91,'2026-03-05'),(3,5,73,'2026-04-01'),(4,4,NULL,'2026-03-10'),(5,3,81,'2026-03-15'),
 (5,4,90,'2026-03-25'),(5,5,67,'2026-04-10'),(6,1,55,'2026-03-25'),(7,6,99,'2026-04-05');`,n=`ogrenciler(id, ad, sehir, yas, kayit_tarihi)
kurslar(id, ad, kategori, sure, fiyat)
kayitlar(ogrenci_id, kurs_id, puan, tarih)`,e=l=>Object.assign({lang:"sql",setup:a,schema:n,timeout:15e3,fn:"sorgu"},l),r=`function yolEslestir(kalip, yol) {
  const a = kalip.split("/").filter(Boolean), b = yol.split("/").filter(Boolean);
  if (a.length !== b.length) return null;
  const params = {};
  for (let i = 0; i < a.length; i++) {
    if (a[i].startsWith(":")) params[a[i].slice(1)] = decodeURIComponent(b[i]);
    else if (a[i] !== b[i]) return null;
  }
  return params;
}
`,i=`const b64url = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\\+/g, "-").replace(/\\//g, "_").replace(/=+$/, "");
const b64urlCoz = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
`,t=[{id:"p41",no:41,track:"backend",title:"HTTP ve REST",short:"HTTP & REST",goal:"Bir sunucunun isteği nasıl karşılayıp cevap ürettiğini, framework kullanmadan kendi yönlendiricinle anla.",concepts:["istek ve yanıt","metot ve yol","durum kodları","yol parametreleri"],predict:{code:`// İstemci GET /kurslar/999 istedi.
// Böyle bir kurs veritabanında yok.
// Sunucu hangi durum koduyla cevap vermeli?`,options:["200 OK","400 Bad Request","404 Not Found","500 Internal Server Error"],answer:2,why:"404, istenen kaynağın bulunmadığını söyler. 400 isteğin kendisi hatalıysa, 500 sunucu kendi içinde hata yaptıysa kullanılır. Doğru durum kodu, istemcinin ne yapacağına karar vermesini sağlar.",run:!1},example:{title:"En küçük sunucu: bir fonksiyon",code:`const kurslar = [{ id: 1, ad: "React" }, { id: 2, ad: "SQL" }];

function isle(istek) {
  if (istek.metot === "GET" && istek.yol === "/kurslar") {
    return { status: 200, body: kurslar };
  }
  const m = istek.yol.match(/^\\/kurslar\\/(\\d+)$/);
  if (istek.metot === "GET" && m) {
    const k = kurslar.find((x) => x.id === Number(m[1]));
    return k ? { status: 200, body: k } : { status: 404, body: { hata: "Kurs bulunamadı" } };
  }
  return { status: 404, body: { hata: "Bulunamadı" } };
}

console.log(isle({ metot: "GET", yol: "/kurslar/2" }));
console.log(isle({ metot: "GET", yol: "/kurslar/9" }));`,steps:[{lines:[3],text:"Express, Fastify ya da Next.js API rotası: hepsinin özünde istek alıp yanıt döndüren bir fonksiyon vardır."},{lines:[4,5,6],text:"İstek iki şeyle tanımlanır: metot (GET, POST, PUT, DELETE) ve yol. REST'te yol kaynağı, metot eylemi anlatır."},{lines:[7,8,9,10,11],text:"Yolun bir parçası değişken olabilir: /kurslar/2. Bulunamazsa 404 ve açıklayıcı bir gövde döndür."},{lines:[13],text:"Hiçbir rota eşleşmezse yine 404. Bu derste bu if zincirini genel bir yönlendiriciye dönüştüreceksin."}]},challenges:[{id:"p41c1",kind:"Değiştir",title:"Yol eşleştirme",fn:"yolEslestir",prompt:'`yolEslestir(kalip, yol)`: kalıptaki `:ad` parçaları değişkendir. Eşleşirse parametre nesnesini (`{ id: "42" }`), eşleşmezse `null` döndür. Başlangıç kodu sadece birebir aynı yolları tanıyor.',starter:`function yolEslestir(kalip, yol) {
  if (kalip === yol) return {};
  return null;
}
`,tests:[{args:["/kurslar","/kurslar"],expected:{}},{args:["/kurslar/:id","/kurslar/42"],expected:{id:"42"}},{args:["/ogrenci/:oid/kurs/:kid","/ogrenci/7/kurs/3"],expected:{oid:"7",kid:"3"}},{args:["/kurslar/:id","/kurslar"],expected:null},{args:["/kurslar/:id","/kurslar/1/yorumlar"],expected:null},{args:["/kurslar/:ad","/kurslar/node%20js"],expected:{ad:"node js"}}],hints:["İki yolu '/' ile parçalara ayırıp parça parça karşılaştırabilirsin.","Parça sayıları farklıysa eşleşme yok. ':' ile başlayan parça her değeri kabul eder ve parametre olur.",'a[i].startsWith(":") ise params[a[i].slice(1)] = decodeURIComponent(b[i]); değilse a[i] !== b[i] ise null.'],solution:r.trim()},{id:"p41c2",kind:"Yaz",title:"Yönlendirici",fn:"yonlendirici",prompt:'`yonlendirici(rotalar)` bir istek fonksiyonu döndürsün. Rota: `{ metot, yol, isle }`; `isle(istek, params)` yanıt döndürür. Yol eşleşmezse `404 { hata: "Bulunamadı" }`; yol eşleşip metot eşleşmezse `405 { hata: "İzin verilmeyen metot" }`.',starter:r+`
function yonlendirici(rotalar) {
  return (istek) => {
    
  };
}
`,tests:[{label:"GET /kurslar",expr:'yonlendirici([{ metot: "GET", yol: "/kurslar", isle: () => ({ status: 200, body: [] }) }])({ metot: "GET", yol: "/kurslar" })',expected:{status:200,body:[]}},{label:"parametreler isle'ye gider",expr:'yonlendirici([{ metot: "GET", yol: "/kurslar/:id", isle: (i, p) => ({ status: 200, body: p }) }])({ metot: "GET", yol: "/kurslar/5" })',expected:{status:200,body:{id:"5"}}},{label:"yol yok → 404",expr:'yonlendirici([{ metot: "GET", yol: "/kurslar", isle: () => ({ status: 200 }) }])({ metot: "GET", yol: "/yok" })',expected:{status:404,body:{hata:"Bulunamadı"}}},{label:"metot yanlış → 405",expr:'yonlendirici([{ metot: "GET", yol: "/kurslar", isle: () => ({ status: 200 }) }])({ metot: "DELETE", yol: "/kurslar" })',expected:{status:405,body:{hata:"İzin verilmeyen metot"}}},{label:"aynı yolda iki metot",expr:'(() => { const r = yonlendirici([{ metot: "GET", yol: "/k", isle: () => ({ status: 200 }) }, { metot: "POST", yol: "/k", isle: () => ({ status: 201 }) }]); return [r({ metot: "GET", yol: "/k" }).status, r({ metot: "POST", yol: "/k" }).status]; })()',expected:[200,201]}],hints:["404 ile 405'i ayırt etmek için 'yol herhangi bir rotayla eşleşti mi' bilgisini ayrıca tutman gerek.","Her rota için params = yolEslestir(r.yol, istek.yol). params null değilse yol eşleşmiştir.","Metot da eşleşiyorsa return r.isle(istek, params); döngü bitince yolEslesti ? 405 : 404."],solution:r+`
function yonlendirici(rotalar) {
  return (istek) => {
    let yolEslesti = false;
    for (const r of rotalar) {
      const params = yolEslestir(r.yol, istek.yol);
      if (!params) continue;
      yolEslesti = true;
      if (r.metot === istek.metot) return r.isle(istek, params);
    }
    return yolEslesti
      ? { status: 405, body: { hata: "İzin verilmeyen metot" } }
      : { status: 404, body: { hata: "Bulunamadı" } };
  };
}`},{id:"p41c3",kind:"Yaz",title:"Sorgu dizesi",fn:"urlAyristir",prompt:'`urlAyristir(url)` `"/kurslar?seviye=orta&sayfa=2"` gibi bir adresi `{ yol: "/kurslar", sorgu: { seviye: "orta", sayfa: "2" } }` biçimine çevirsin. `%20` ve `+` boşluğa dönüşsün; sorgu yoksa `sorgu: {}`.',starter:`function urlAyristir(url) {
  
}
`,tests:[{args:["/kurslar?seviye=orta&sayfa=2"],expected:{yol:"/kurslar",sorgu:{seviye:"orta",sayfa:"2"}}},{args:["/kurslar"],expected:{yol:"/kurslar",sorgu:{}}},{args:["/ara?q=node+js&dil=t%C3%BCrk%C3%A7e"],expected:{yol:"/ara",sorgu:{q:"node js",dil:"türkçe"}}},{args:["/a?bos="],expected:{yol:"/a",sorgu:{bos:""}}}],hints:["Adresi '?' karakterinden ikiye ayır.","Tarayıcının ve Node'un hazır bir sorgu dizesi ayrıştırıcısı var: URLSearchParams.",'const [yol, q = ""] = url.split("?"); return { yol, sorgu: Object.fromEntries(new URLSearchParams(q)) };'],solution:`function urlAyristir(url) {
  const i = url.indexOf("?");
  const yol = i === -1 ? url : url.slice(0, i);
  const q = i === -1 ? "" : url.slice(i + 1);
  return { yol, sorgu: Object.fromEntries(new URLSearchParams(q)) };
}`}],cards:[{id:"p41k1",q:"200, 201, 400, 401, 403, 404, 500 ne anlama gelir?",a:"200 başarılı, 201 oluşturuldu, 400 hatalı istek, 401 kimlik doğrulama gerekli, 403 yetki yok, 404 bulunamadı, 500 sunucu hatası."},{id:"p41k2",q:"REST'te yol ve metot neyi anlatır?",a:"Yol kaynağı (/kurslar/5), metot eylemi (GET oku, POST oluştur, PUT/PATCH güncelle, DELETE sil)."},{id:"p41k3",q:"404 ile 405 farkı?",a:"404: böyle bir kaynak/yol yok. 405: yol var ama bu metot desteklenmiyor."}]},{id:"p42",no:42,track:"backend",title:"Doğrulama ve ara katmanlar",short:"Doğrulama",goal:"Sunucuya gelen veriye asla güvenme; isteği doğrulayan, yetkilendiren ve kaydeden zincirler kur.",concepts:["girdi doğrulama","middleware zinciri","kimlik ve yetki","401 ve 403"],predict:{code:`const kayit = [];
const a = (istek, sonraki) => { kayit.push("a1"); const y = sonraki(); kayit.push("a2"); return y; };
const b = (istek, sonraki) => { kayit.push("b1"); const y = sonraki(); kayit.push("b2"); return y; };
const son = () => { kayit.push("işle"); return 200; };

a({}, () => b({}, son));
console.log(kayit.join(" "));`,options:["a1 a2 b1 b2 işle","a1 b1 işle b2 a2","işle b1 b2 a1 a2","a1 b1 b2 a2 işle"],answer:1,why:"Her ara katman sonrakini çağırır ve onun bitmesini bekler. İstek içeri doğru a → b → işle akar, yanıt dışarı doğru b → a döner. Express ve Koa bu 'soğan' modeline dayanır."},example:{title:"Ara katman zinciri",code:`function zincir(...katmanlar) {
  return (istek) => {
    let i = 0;
    const sonraki = () => {
      const k = katmanlar[i++];
      return k ? k(istek, sonraki) : { status: 404 };
    };
    return sonraki();
  };
}

const kaydet = (istek, sonraki) => { console.log(istek.metot, istek.yol); return sonraki(); };
const cevap = () => ({ status: 200, body: "merhaba" });

console.log(zincir(kaydet, cevap)({ metot: "GET", yol: "/" }));`,steps:[{lines:[1,2],text:"Zincir, katmanları sırayla çalıştıran tek bir istek fonksiyonu üretir."},{lines:[4,5,6],text:"sonraki, sıradaki katmanı çağırır. Katman sonraki()'yi çağırmazsa zincir orada durur: yetkisiz isteği reddetmek böyledir."},{lines:[12],text:"Kayıt tutan katman isteğe dokunmadan geçirir."},{lines:[15],text:"Doğrulama, kimlik ve yetki kontrolü, hız sınırlama: hepsi aynı kalıpta yazılır."}]},challenges:[{id:"p42c1",kind:"Yaz",title:"Şema ile doğrulama",fn:"dogrula",prompt:'`dogrula(govde, sema)` hata mesajlarını şemadaki alan sırasıyla dizi olarak döndürsün (her alan için en fazla bir hata). Kurallar: eksik + `zorunlu` → `"ALAN zorunlu"`; yanlış tip → `"ALAN metin olmalı"` / `"ALAN sayı olmalı"`; metinde `min`/`max` karakter → `"ALAN en az N karakter"` / `"ALAN en fazla N karakter"`; sayıda `min`/`max` → `"ALAN en az N"` / `"ALAN en fazla N"`. Zorunlu olmayan eksik alan atlanır.',starter:`function dogrula(govde, sema) {
  const hatalar = [];
  
  return hatalar;
}
`,tests:[{label:"geçerli gövde",expr:'dogrula({ ad: "Ece", yas: 24 }, { ad: { tip: "string", zorunlu: true, min: 2 }, yas: { tip: "number", min: 12 } })',expected:[]},{label:"eksik zorunlu alan",expr:'dogrula({}, { ad: { tip: "string", zorunlu: true } })',expected:["ad zorunlu"]},{label:"yanlış tip",expr:'dogrula({ ad: "Ece", yas: "yirmi" }, { ad: { tip: "string" }, yas: { tip: "number" } })',expected:["yas sayı olmalı"]},{label:"sınırlar",expr:'dogrula({ ad: "E", yas: 200, bio: "x".repeat(5) }, { ad: { tip: "string", min: 2 }, yas: { tip: "number", max: 120 }, bio: { tip: "string", max: 4 } })',expected:["ad en az 2 karakter","yas en fazla 120","bio en fazla 4 karakter"]},{label:"zorunlu olmayan eksik alan",expr:'dogrula({ ad: "Ali" }, { ad: { tip: "string" }, yas: { tip: "number", min: 12 } })',expected:[]}],hints:["Şemanın alanlarını for...of Object.entries(sema) ile sırayla dolaş.","Önce yokluk (undefined), sonra tip, sonra sınır kontrolü. Bir hata bulunca o alan için continue.",'Mesajdaki tip adı için küçük bir sözlük: { string: "metin", number: "sayı" }.'],solution:'function dogrula(govde, sema) {\n  const hatalar = [];\n  const ad = { string: "metin", number: "sayı" };\n  for (const [alan, k] of Object.entries(sema)) {\n    const v = govde[alan];\n    if (v === undefined) { if (k.zorunlu) hatalar.push(`${alan} zorunlu`); continue; }\n    if (typeof v !== k.tip) { hatalar.push(`${alan} ${ad[k.tip]} olmalı`); continue; }\n    const olcu = k.tip === "string" ? v.length : v;\n    const ek = k.tip === "string" ? " karakter" : "";\n    if (k.min !== undefined && olcu < k.min) hatalar.push(`${alan} en az ${k.min}${ek}`);\n    else if (k.max !== undefined && olcu > k.max) hatalar.push(`${alan} en fazla ${k.max}${ek}`);\n  }\n  return hatalar;\n}'},{id:"p42c2",kind:"Yaz",title:"Ara katman zinciri",fn:"zincir",prompt:"`zincir(...katmanlar)` bir istek fonksiyonu döndürsün. Her katman `(istek, sonraki) => yanıt`. Son katman da `sonraki()` çağırırsa `{ status: 404 }` dönsün. KAM'in anlattığı örneği kapatıp kendin yaz.",starter:`function zincir(...katmanlar) {
  
}
`,tests:[{label:"katmanlar sırayla girer, tersinden çıkar",expr:'(() => { const k = []; const a = (i, s) => { k.push("a1"); const y = s(); k.push("a2"); return y; }; const b = (i, s) => { k.push("b"); return s(); }; zincir(a, b, () => { k.push("son"); return 1; })({}); return k; })()',expected:["a1","b","son","a2"]},{label:"katman durdurabilir",expr:"zincir(() => ({ status: 401 }), () => ({ status: 200 }))({})",expected:{status:401}},{label:"istek katmanlar arasında paylaşılır",expr:'zincir((i, s) => { i.kullanici = "ece"; return s(); }, (i) => ({ status: 200, body: i.kullanici }))({})',expected:{status:200,body:"ece"}},{label:"zincir sonu → 404",expr:"zincir((i, s) => s())({})",expected:{status:404}}],hints:["Hangi katmanda olduğunu bir sayaçta tut.","sonraki fonksiyonu sayaçtaki katmanı çağırıp sayacı artırır; katman kalmadıysa 404 döndürür.","return (istek) => { let i = 0; const sonraki = () => { const k = katmanlar[i++]; return k ? k(istek, sonraki) : { status: 404 }; }; return sonraki(); };"],solution:`function zincir(...katmanlar) {
  return (istek) => {
    let i = 0;
    const sonraki = () => {
      const k = katmanlar[i++];
      return k ? k(istek, sonraki) : { status: 404 };
    };
    return sonraki();
  };
}`},{id:"p42c3",kind:"Yaz",title:"Yetki katmanı",fn:"yetkiGerekli",prompt:'`yetkiGerekli(roller)` bir ara katman döndürsün: `istek.kullanici` yoksa `401 { hata: "Giriş gerekli" }`, kullanıcının `rol`\'ü `roller` içinde değilse `403 { hata: "Yetkin yok" }`, aksi halde `sonraki()`.',starter:`function yetkiGerekli(roller) {
  return (istek, sonraki) => {
    
  };
}
`,tests:[{label:"giriş yok → 401",expr:'yetkiGerekli(["admin"])({}, () => ({ status: 200 }))',expected:{status:401,body:{hata:"Giriş gerekli"}}},{label:"rol uygun değil → 403",expr:'yetkiGerekli(["admin"])({ kullanici: { rol: "ogrenci" } }, () => ({ status: 200 }))',expected:{status:403,body:{hata:"Yetkin yok"}}},{label:"rol uygun → devam",expr:'yetkiGerekli(["admin", "mentor"])({ kullanici: { rol: "mentor" } }, () => ({ status: 200 }))',expected:{status:200}}],hints:["401 ile 403'ü ayır: kim olduğunu bilmiyoruz mu, yoksa biliyoruz ama izni yok mu?","if (!istek.kullanici) return { status: 401, … };","if (!roller.includes(istek.kullanici.rol)) return { status: 403, … }; return sonraki();"],solution:`function yetkiGerekli(roller) {
  return (istek, sonraki) => {
    if (!istek.kullanici) return { status: 401, body: { hata: "Giriş gerekli" } };
    if (!roller.includes(istek.kullanici.rol)) return { status: 403, body: { hata: "Yetkin yok" } };
    return sonraki();
  };
}`}],cards:[{id:"p42k1",q:"401 ile 403 arasındaki fark?",a:"401: kim olduğunu bilmiyoruz (giriş gerekli). 403: kim olduğunu biliyoruz ama bu işleme yetkin yok."},{id:"p42k2",q:"Sunucu neden istemcinin doğruladığı veriyi tekrar doğrular?",a:"İstemci kodu atlanabilir ya da değiştirilebilir. Sunucuya gelen her veri güvenilmez kabul edilir."},{id:"p42k3",q:"Ara katman (middleware) zinciri nasıl çalışır?",a:"Her katman isteği alır, isterse sonraki()'yi çağırıp yanıtı bekler, isterse zinciri durdurup kendisi yanıt verir."}]},{id:"p43",no:43,track:"backend",title:"Kimlik doğrulama ve güvenlik",short:"Güvenlik",goal:"Parolaları doğru saklamayı ve imzalı oturum belirteçleri üretmeyi Web Crypto ile öğren.",concepts:["özet (hash)","tuz ve PBKDF2","HMAC imzası","belirteç doğrulama"],predict:{code:`// İki kullanıcının parolası da "123456".
// Veritabanında parolalar tuzsuz SHA-256 özeti olarak saklanıyor.
// Veritabanı sızarsa saldırgan ne görür?`,options:["İki farklı özet","İki aynı özet","Parolaların kendisi","Hiçbir şey"],answer:1,why:"Özet fonksiyonu deterministiktir: aynı girdi, aynı çıktı. Aynı özetler aynı parolayı ele verir ve hazır tablolarla çözülebilir. Bu yüzden her kullanıcıya rastgele bir tuz eklenir ve kasıtlı olarak yavaş bir fonksiyon (PBKDF2, bcrypt, Argon2) kullanılır.",run:!1},example:{title:"Web Crypto ile SHA-256",code:`async function sha256Hex(metin) {
  const veri = new TextEncoder().encode(metin);
  const ozet = await crypto.subtle.digest("SHA-256", veri);
  return [...new Uint8Array(ozet)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

sha256Hex("kodera").then(console.log);
sha256Hex("QUAGEN").then(console.log);`,steps:[{lines:[2],text:"Kriptografi baytlarla çalışır. TextEncoder metni UTF-8 baytlarına çevirir."},{lines:[3],text:"crypto.subtle tarayıcıda ve Node'da aynı API'dir. İşlemler asenkron: Promise döner."},{lines:[4],text:"32 baytlık sonucu 64 karakterlik onaltılık (hex) metne çeviriyoruz."},{lines:[7,8],text:"Tek harf değişince özet tamamen değişir (çığ etkisi). Özetten geriye girdiye dönülemez."}]},challenges:[{id:"p43c1",kind:"Değiştir",title:"SHA-256 özeti",fn:"sha256Hex",timeout:15e3,prompt:"`sha256Hex(metin)` metnin SHA-256 özetini küçük harfli onaltılık metin olarak döndüren bir **async** fonksiyon olsun. Başlangıç kodu baytları doğru çeviremiyor.",starter:`async function sha256Hex(metin) {
  const veri = new TextEncoder().encode(metin);
  const ozet = await crypto.subtle.digest("SHA-256", veri);
  return [...new Uint8Array(ozet)].map((b) => b.toString(16)).join("");
}
`,tests:[{label:'sha256Hex("abc")',expr:'sha256Hex("abc")',expected:"ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"},{label:"boş metin",expr:'sha256Hex("")',expected:"e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"},{label:"her zaman 64 karakter",expr:'sha256Hex("kodera").then((h) => h.length)',expected:64}],hints:["Bazı baytlar 16'dan küçük. Onaltılıkta kaç basamak yazılırlar?",'0x0a → "a" olur ama "0a" olmalı.','b.toString(16).padStart(2, "0")'],solution:`async function sha256Hex(metin) {
  const veri = new TextEncoder().encode(metin);
  const ozet = await crypto.subtle.digest("SHA-256", veri);
  return [...new Uint8Array(ozet)].map((b) => b.toString(16).padStart(2, "0")).join("");
}`},{id:"p43c2",kind:"Yaz",title:"Parola özeti (PBKDF2)",fn:"parolaOzeti",timeout:15e3,prompt:"`parolaOzeti(parola, tuz)`: PBKDF2-SHA256, **100.000** tekrar, 32 bayt çıktı; sonucu onaltılık metin olarak döndür. `parolaDogrula(parola, tuz, kayitliOzet)` doğruysa `true` döndürsün.",starter:`async function parolaOzeti(parola, tuz) {
  const enc = new TextEncoder();
  const anahtar = await crypto.subtle.importKey("raw", enc.encode(parola), "PBKDF2", false, ["deriveBits"]);
  // deriveBits ile 256 bit türet
}

async function parolaDogrula(parola, tuz, kayitliOzet) {
  
}
`,tests:[{label:"bilinen değer",expr:'parolaOzeti("kodera123", "tuz-42")',expected:"b691d50fecd06b4e0b3724c8be0ece1f148d111bcd28c3f35f43f962593b0d4c"},{label:"doğru parola",expr:'parolaDogrula("kodera123", "tuz-42", "b691d50fecd06b4e0b3724c8be0ece1f148d111bcd28c3f35f43f962593b0d4c")',expected:!0},{label:"yanlış parola",expr:'parolaDogrula("kodera124", "tuz-42", "b691d50fecd06b4e0b3724c8be0ece1f148d111bcd28c3f35f43f962593b0d4c")',expected:!1},{label:"farklı tuz, farklı özet",expr:'(async () => (await parolaOzeti("a", "t1")) !== (await parolaOzeti("a", "t2")))()',expected:!0}],hints:["crypto.subtle.deriveBits'e algoritma bilgisini bir nesne olarak verirsin: ad, özet fonksiyonu, tuz ve tekrar sayısı.",'{ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(tuz), iterations: 100000 }, anahtar, 256',"Sonucu SHA-256 görevindeki gibi hex'e çevir. Doğrulamada aynı özeti hesaplayıp karşılaştır."],solution:`async function parolaOzeti(parola, tuz) {
  const enc = new TextEncoder();
  const anahtar = await crypto.subtle.importKey("raw", enc.encode(parola), "PBKDF2", false, ["deriveBits"]);
  const bitler = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: enc.encode(tuz), iterations: 100000 },
    anahtar,
    256
  );
  return [...new Uint8Array(bitler)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function parolaDogrula(parola, tuz, kayitliOzet) {
  const ozet = await parolaOzeti(parola, tuz);
  if (ozet.length !== kayitliOzet.length) return false;
  let fark = 0;
  for (let i = 0; i < ozet.length; i++) fark |= ozet.charCodeAt(i) ^ kayitliOzet.charCodeAt(i);
  return fark === 0;
}`},{id:"p43c3",kind:"Yaz",title:"İmzalı belirteç",fn:"belirtecUret",timeout:15e3,prompt:'JWT\'nin özünü yaz. `belirtecUret(veri, gizli)`: `base64url(JSON) + "." + base64url(HMAC-SHA256 imzası)`. `belirtecDogrula(belirtec, gizli)`: imza doğruysa veriyi, değilse `null` döndürsün. `b64url` yardımcıları hazır.',starter:i+`
async function anahtarAl(gizli) {
  return crypto.subtle.importKey("raw", new TextEncoder().encode(gizli), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

async function belirtecUret(veri, gizli) {
  
}

async function belirtecDogrula(belirtec, gizli) {
  
}
`,tests:[{label:"üret ve doğrula",expr:'(async () => belirtecDogrula(await belirtecUret({ id: 7, rol: "mentor" }, "s3cr3t"), "s3cr3t"))()',expected:{id:7,rol:"mentor"}},{label:"iki parçalı biçim",expr:'belirtecUret({ a: 1 }, "k").then((t) => t.split(".").length)',expected:2},{label:"yanlış gizli anahtar",expr:'(async () => belirtecDogrula(await belirtecUret({ id: 7 }, "s3cr3t"), "baska"))()',expected:null},{label:"değiştirilmiş veri",expr:'(async () => { const t = await belirtecUret({ id: 7, rol: "ogrenci" }, "s3cr3t"); const imza = t.split(".")[1]; const sahte = b64url(new TextEncoder().encode(JSON.stringify({ id: 7, rol: "admin" }))) + "." + imza; return belirtecDogrula(sahte, "s3cr3t"); })()',expected:null},{label:"bozuk belirteç",expr:'belirtecDogrula("bozuk", "s3cr3t")',expected:null}],hints:["İmza, verinin base64url hâli üzerinden hesaplanır. Doğrularken aynı parçayı imzalayıp karşılaştırırsın.",'Üret: const g = b64url(new TextEncoder().encode(JSON.stringify(veri))); const imza = await crypto.subtle.sign("HMAC", await anahtarAl(gizli), new TextEncoder().encode(g));','Doğrula: const [g, i] = belirtec.split("."); crypto.subtle.verify("HMAC", anahtar, b64urlCoz(i), enc.encode(g)) — try/catch ile bozuk girdide null döndür.'],solution:i+`
async function anahtarAl(gizli) {
  return crypto.subtle.importKey("raw", new TextEncoder().encode(gizli), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

async function belirtecUret(veri, gizli) {
  const enc = new TextEncoder();
  const govde = b64url(enc.encode(JSON.stringify(veri)));
  const imza = await crypto.subtle.sign("HMAC", await anahtarAl(gizli), enc.encode(govde));
  return govde + "." + b64url(imza);
}

async function belirtecDogrula(belirtec, gizli) {
  try {
    const [govde, imza] = belirtec.split(".");
    if (!govde || !imza) return null;
    const enc = new TextEncoder();
    const gecerli = await crypto.subtle.verify("HMAC", await anahtarAl(gizli), b64urlCoz(imza), enc.encode(govde));
    return gecerli ? JSON.parse(new TextDecoder().decode(b64urlCoz(govde))) : null;
  } catch {
    return null;
  }
}`}],cards:[{id:"p43k1",q:"Parolalar neden düz SHA-256 ile değil, tuz + PBKDF2/bcrypt/Argon2 ile saklanır?",a:"Tuz aynı parolaların aynı özeti üretmesini engeller; yavaş fonksiyonlar kaba kuvvet denemelerini pahalı hale getirir."},{id:"p43k2",q:"HMAC imzası neyi garanti eder?",a:"Verinin gizli anahtarı bilen biri tarafından üretildiğini ve sonradan değiştirilmediğini. Veriyi gizlemez."},{id:"p43k3",q:"JWT'nin gövdesi şifreli midir?",a:"Hayır, sadece base64url kodludur ve herkes okuyabilir. Gizli bilgi koyma; imza yalnızca değişikliği tespit eder."}]},{id:"p44",no:44,track:"backend",title:"SQL: veri sorgulama",short:"SQL sorgu",goal:"İlişkisel veritabanından istediğin satırları ve sütunları seç, süz ve sırala.",concepts:["SELECT ve FROM","WHERE","ORDER BY ve LIMIT","NULL"],predict:{lang:"sql",setup:a,code:`SELECT ad FROM kurslar
WHERE kategori = 'frontend' AND fiyat > 500;`,options:["0 satır","1 satır","2 satır","3 satır"],answer:1,why:"Üç frontend kursundan yalnızca React'in fiyatı (1200) 500'den büyük. AND iki koşulun birlikte doğru olmasını ister. Çalıştırıp tabloyu gör."},example:{title:"Bir sorgunun anatomisi",lang:"sql",setup:a,code:`-- Ankara ya da İzmir'deki öğrenciler, en gençten başlayarak
SELECT ad, sehir, yas
FROM ogrenciler
WHERE sehir IN ('Ankara', 'İzmir')
ORDER BY yas ASC
LIMIT 3;`,steps:[{lines:[2],text:"SELECT hangi sütunları istediğini söyler. * hepsidir ama gerçek projelerde sütunları adıyla yazmak daha güvenlidir."},{lines:[3],text:"FROM hangi tablodan. Bu veritabanında üç tablo var: ogrenciler, kurslar, kayitlar."},{lines:[4],text:"WHERE satırları süzer. IN bir listeden herhangi biriyle eşleşir; = ve OR zincirinin kısa yazımıdır."},{lines:[5,6],text:"ORDER BY sıralar (ASC artan, DESC azalan), LIMIT ilk N satırı alır. Çalıştır: Ali, Ece, Mert."}]},challenges:[e({id:"p44c1",kind:"Değiştir",title:"İzmir'deki öğrenciler",prompt:"İzmir'de yaşayan öğrencilerin **sadece adlarını**, alfabetik sırayla listele.",starter:`SELECT * FROM ogrenciler;
`,tests:[{label:"doğru satırlar ve sıra",expected:[["Ece"],["Mert"]]}],hints:["Sütunları sınırla, satırları süz, sonra sırala.","SELECT ad FROM ogrenciler WHERE …","WHERE sehir = 'İzmir' ORDER BY ad"],solution:`SELECT ad
FROM ogrenciler
WHERE sehir = 'İzmir'
ORDER BY ad;`}),e({id:"p44c2",kind:"Yaz",title:"Yaşa göre sırala",prompt:"25 yaşından **büyük** öğrencilerin adını ve yaşını, **en yaşlıdan** en gence sırala.",starter:`-- Sorguyu yaz
`,tests:[{label:"doğru satırlar ve sıra",expected:[["Kaan",41],["Zeynep",35],["Can",31],["Elif",29],["Mert",27]]}],hints:["İki sütun, bir koşul, bir sıralama.","WHERE yas > 25","ORDER BY yas DESC"],solution:`SELECT ad, yas
FROM ogrenciler
WHERE yas > 25
ORDER BY yas DESC;`}),e({id:"p44c3",kind:"Hata Ayıkla",title:"Kayıp şehir",prompt:"Bu sorgu şehri bilinmeyen öğrencileri bulmalıydı ama hiç satır döndürmüyor. Neden? Düzelt.",starter:`SELECT ad
FROM ogrenciler
WHERE sehir = NULL;
`,tests:[{label:"şehri bilinmeyenler",expected:[["Kaan"]]}],hints:["NULL bir değer değil, 'bilinmiyor' demektir. Bilinmeyen bir şey başka bir şeye eşit midir?","SQL'de NULL ile = karşılaştırması her zaman 'bilinmiyor' döner ve satır seçilmez.","WHERE sehir IS NULL"],solution:`SELECT ad
FROM ogrenciler
WHERE sehir IS NULL;`})],cards:[{id:"p44k1",q:"Bir SQL sorgusunda yazılış sırası?",a:"SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT"},{id:"p44k2",q:"Neden WHERE sehir = NULL çalışmaz?",a:"NULL 'bilinmiyor' demektir; = ile karşılaştırma bilinmiyor döner. IS NULL / IS NOT NULL kullanılır."},{id:"p44k3",q:"IN ne işe yarar?",a:"Bir değerin listedeki değerlerden biri olup olmadığına bakar: WHERE sehir IN ('Ankara', 'İzmir')."}]},{id:"p45",no:45,track:"backend",title:"SQL: gruplama ve özetleme",short:"SQL gruplama",goal:"Satırları gruplara ayırıp sayı, toplam ve ortalama gibi özetler üret; raporların temeli.",concepts:["COUNT, SUM, AVG","GROUP BY","HAVING","NULL ve toplama"],predict:{lang:"sql",setup:a,code:`SELECT COUNT(*), COUNT(puan)
FROM kayitlar;`,options:["14 ve 14","14 ve 13","13 ve 13","13 ve 14"],answer:1,why:"COUNT(*) satırları sayar: 14. COUNT(puan) yalnızca puanı NULL olmayanları sayar: Mert'in SQL kaydının puanı henüz yok, sonuç 13. AVG ve SUM da NULL'ları atlar."},example:{title:"Kategori başına kurs özeti",lang:"sql",setup:a,code:`SELECT kategori,
       COUNT(*)      AS kurs_sayisi,
       AVG(fiyat)    AS ort_fiyat,
       MAX(sure)     AS en_uzun
FROM kurslar
GROUP BY kategori
ORDER BY kurs_sayisi DESC;`,steps:[{lines:[6],text:"GROUP BY, aynı kategoriye sahip satırları tek bir gruba toplar. Sonuçta her kategori için bir satır olur."},{lines:[2,3,4],text:"Toplama fonksiyonları her grubun içinde çalışır. AS sonuç sütununa ad verir."},{lines:[1],text:"SELECT'te ya gruplanan sütun ya da toplama fonksiyonu olmalı. Gruplanmamış bir sütun (ör. ad) hangi satırdan alınacağı belirsizdir."},{lines:[7],text:"Takma adla sıralayabilirsin. Çalıştır: frontend 3, backend 2, temel 1."}]},challenges:[e({id:"p45c1",kind:"Değiştir",title:"Şehir başına öğrenci",prompt:"Her şehirdeki öğrenci sayısını listele: `sehir` ve sayı. Şehri bilinmeyenleri dahil etme. Sayıya göre **azalan**, eşitlikte şehre göre **artan** sırala.",starter:`SELECT sehir
FROM ogrenciler;
`,tests:[{label:"doğru gruplar ve sıra",expected:[["Ankara",2],["İstanbul",2],["İzmir",2],["Bursa",1]]}],hints:["Saymak için gruplaman gerek.","SELECT sehir, COUNT(*) … GROUP BY sehir","WHERE sehir IS NOT NULL … ORDER BY COUNT(*) DESC, sehir"],solution:`SELECT sehir, COUNT(*) AS sayi
FROM ogrenciler
WHERE sehir IS NOT NULL
GROUP BY sehir
ORDER BY sayi DESC, sehir;`}),e({id:"p45c2",kind:"Yaz",title:"Kurs başına ortalama puan",prompt:"`kayitlar` tablosundan her kursun `kurs_id`'sini ve ortalama puanını **bir ondalığa yuvarlanmış** olarak listele. Ortalamaya göre yüksekten düşüğe sırala.",starter:`-- ROUND(deger, 1) bir ondalığa yuvarlar
`,tests:[{label:"doğru ortalamalar ve sıra",expected:[[6,99],[2,88],[3,84.5],[4,84],[1,76.5],[5,70]]}],hints:["Gruplama anahtarı kurs_id.","SELECT kurs_id, ROUND(AVG(puan), 1) …","GROUP BY kurs_id ORDER BY 2 DESC (2: ikinci sütun) — ya da takma ad kullan."],solution:`SELECT kurs_id, ROUND(AVG(puan), 1) AS ortalama
FROM kayitlar
GROUP BY kurs_id
ORDER BY ortalama DESC;`}),e({id:"p45c3",kind:"Yaz",title:"Çalışkan öğrenciler",prompt:"**En az 3** kursa kayıtlı öğrencilerin `ogrenci_id`'sini ve kayıt sayısını, id'ye göre sırala.",starter:`-- Gruplardan sonra süzmek için WHERE değil başka bir şey gerekir
`,tests:[{label:"doğru öğrenciler",expected:[[1,3],[3,3],[5,3]]}],hints:["WHERE gruplamadan önce satırları süzer. Gruplamadan sonra süzmek için?","HAVING, grup üzerinde koşul yazmanı sağlar.","GROUP BY ogrenci_id HAVING COUNT(*) >= 3 ORDER BY ogrenci_id"],solution:`SELECT ogrenci_id, COUNT(*) AS kayit
FROM kayitlar
GROUP BY ogrenci_id
HAVING COUNT(*) >= 3
ORDER BY ogrenci_id;`})],cards:[{id:"p45k1",q:"WHERE ile HAVING farkı?",a:"WHERE gruplamadan önce satırları, HAVING gruplamadan sonra grupları süzer."},{id:"p45k2",q:"COUNT(*) ile COUNT(sutun) farkı?",a:"COUNT(*) tüm satırları, COUNT(sutun) o sütunu NULL olmayan satırları sayar."},{id:"p45k3",q:"GROUP BY kullanan sorguda SELECT'e neler yazılabilir?",a:"Gruplanan sütunlar ve toplama fonksiyonları (COUNT, SUM, AVG, MIN, MAX)."}]},{id:"p46",no:46,track:"backend",title:"SQL: tabloları birleştirme",short:"SQL JOIN",goal:"Farklı tablolara bölünmüş ilişkili veriyi JOIN ile tek bir sonuçta bir araya getir.",concepts:["birincil ve yabancı anahtar","INNER JOIN","LEFT JOIN","çoka çok ilişki"],predict:{lang:"sql",setup:a,code:`SELECT COUNT(*)
FROM ogrenciler o
LEFT JOIN kayitlar k ON k.ogrenci_id = o.id;`,options:["8","14","15","22"],answer:2,why:"14 kaydın her biri bir satır üretir. LEFT JOIN, hiç kaydı olmayan öğrencileri de (Kaan) NULL değerlerle bir kez ekler: 15. INNER JOIN olsaydı 14 olurdu."},example:{title:"Kim hangi kursu aldı?",lang:"sql",setup:a,code:`SELECT o.ad AS ogrenci, ku.ad AS kurs, k.puan
FROM kayitlar k
JOIN ogrenciler o ON o.id = k.ogrenci_id
JOIN kurslar ku   ON ku.id = k.kurs_id
WHERE k.puan >= 90
ORDER BY k.puan DESC;`,steps:[{lines:[2],text:"kayitlar bir ara tablodur: öğrenciler ile kurslar arasındaki çoka çok ilişkiyi tutar."},{lines:[3,4],text:"JOIN … ON, iki tablonun satırlarını eşleşen anahtarlar üzerinden yan yana koyar. Takma adlar (o, ku, k) sorguyu okunur kılar."},{lines:[1],text:"Aynı ada sahip sütunlar (ad) olduğunda tablo öneki zorunludur."},{lines:[5,6],text:"Birleşmiş sonuç üzerinde normal WHERE ve ORDER BY. Çalıştır: Elif CSS Grid 99, Deniz, Ece, Deniz, Zeynep."}]},challenges:[e({id:"p46c1",kind:"Değiştir",title:"Ece'nin kursları",prompt:"Ece'nin kayıtlı olduğu kursların **adlarını** alfabetik sırayla listele. Başlangıç kodu sadece kurs id'lerini veriyor.",starter:`SELECT k.kurs_id
FROM kayitlar k
WHERE k.ogrenci_id = 1;
`,tests:[{label:"doğru kurs adları",expected:[["JavaScript Temelleri"],["React"],["SQL"]]}],hints:["Kurs adı kurslar tablosunda. kayitlar ile kurslar'ı nasıl bağlarsın?","JOIN kurslar ku ON ku.id = k.kurs_id","Ece'nin id'sini sabit yazmak yerine öğrenciler tablosunu da bağlayıp WHERE o.ad = 'Ece' de diyebilirsin."],solution:`SELECT ku.ad
FROM kayitlar k
JOIN ogrenciler o ON o.id = k.ogrenci_id
JOIN kurslar ku ON ku.id = k.kurs_id
WHERE o.ad = 'Ece'
ORDER BY ku.ad;`}),e({id:"p46c2",kind:"Yaz",title:"Hiç kayıt olmayanlar",prompt:"Hiçbir kursa kayıtlı olmayan öğrencilerin adlarını listele. Alt sorgu yerine **LEFT JOIN** kullan.",starter:`-- LEFT JOIN eşleşmeyen satırları NULL ile doldurur
`,tests:[{label:"kayıtsız öğrenciler",expected:[["Kaan"]]},{label:"LEFT JOIN kullanılmış",codeMatch:"LEFT\\s+(OUTER\\s+)?JOIN",codeHint:"LEFT JOIN"}],hints:["LEFT JOIN sonucu, eşleşmesi olmayan öğrenciler için kayıt sütunlarını NULL bırakır.","FROM ogrenciler o LEFT JOIN kayitlar k ON k.ogrenci_id = o.id","WHERE k.ogrenci_id IS NULL"],solution:`SELECT o.ad
FROM ogrenciler o
LEFT JOIN kayitlar k ON k.ogrenci_id = o.id
WHERE k.ogrenci_id IS NULL;`}),e({id:"p46c3",kind:"Yaz",title:"Kategori başına gelir",prompt:"Her kayıt, kursun fiyatı kadar gelir getiriyor. Her **kategori** için toplam geliri hesapla: `kategori` ve toplam, gelire göre azalan.",starter:`-- JOIN + GROUP BY birlikte
`,tests:[{label:"doğru gelirler",expected:[["backend",5500],["temel",3e3],["frontend",2700]]}],hints:["Önce her kaydı kursuyla birleştir, sonra kategoriye göre grupla.","FROM kayitlar k JOIN kurslar ku ON ku.id = k.kurs_id","SELECT ku.kategori, SUM(ku.fiyat) … GROUP BY ku.kategori ORDER BY 2 DESC"],solution:`SELECT ku.kategori, SUM(ku.fiyat) AS gelir
FROM kayitlar k
JOIN kurslar ku ON ku.id = k.kurs_id
GROUP BY ku.kategori
ORDER BY gelir DESC;`})],cards:[{id:"p46k1",q:"INNER JOIN ile LEFT JOIN farkı?",a:"INNER yalnızca iki tarafta da eşleşen satırları, LEFT soldaki tüm satırları (eşleşme yoksa sağ taraf NULL) döndürür."},{id:"p46k2",q:"Çoka çok ilişki nasıl modellenir?",a:"İki tablonun anahtarlarını tutan bir ara tabloyla (ör. kayitlar: ogrenci_id, kurs_id)."},{id:"p46k3",q:"'Hiç X'i olmayanları bul' kalıbı?",a:"LEFT JOIN … WHERE sag_tablo.anahtar IS NULL"}]},{id:"p47",no:47,track:"backend",title:"SQL: veri değiştirme ve işlemler",short:"SQL değiştirme",goal:"Satır ekle, güncelle ve sil; birlikte olması gereken değişiklikleri tek bir işlemde (transaction) yap.",concepts:["INSERT","UPDATE ve WHERE","DELETE","BEGIN ve COMMIT"],predict:{lang:"sql",setup:a,code:`UPDATE kurslar SET fiyat = 0;
SELECT COUNT(*) FROM kurslar WHERE fiyat = 0;`,options:["1","0","6","Hata verir"],answer:2,why:"WHERE olmayan UPDATE tablodaki her satırı değiştirir: altı kursun hepsi ücretsiz oldu. Gerçek veritabanında UPDATE ve DELETE'i her zaman önce aynı WHERE ile bir SELECT çalıştırarak dene."},example:{title:"Güvenli değişiklik alışkanlığı",lang:"sql",setup:a,code:`-- 1) Önce neyi değiştireceğini gör
SELECT id, ad, fiyat FROM kurslar WHERE kategori = 'frontend';

-- 2) Sonra aynı WHERE ile değiştir
UPDATE kurslar SET fiyat = fiyat - 100 WHERE kategori = 'frontend' AND fiyat >= 100;

-- 3) Sonucu doğrula
SELECT id, ad, fiyat FROM kurslar WHERE kategori = 'frontend';`,steps:[{lines:[2],text:"Değiştirmeden önce aynı koşulla seç: hangi satırların etkileneceğini gözünle gör."},{lines:[5],text:"SET yeni değeri yazar; mevcut değeri kullanabilir (fiyat - 100). WHERE'i unutursan tüm tablo değişir."},{lines:[8],text:"Son SELECT sonucu doğrular. Çalıştır: React 1100, CSS Grid 200; ücretsiz kurs değişmedi."}]},challenges:[e({id:"p47c1",kind:"Değiştir",title:"Yeni kurs",prompt:"Kurslara şu satırı ekle: id **7**, ad **TypeScript**, kategori **frontend**, süre **20**, fiyat **1100**. Başlangıç kodundaki sütun sırası yanlış.",starter:`INSERT INTO kurslar (id, ad, kategori, sure, fiyat)
VALUES (7, 'TypeScript', 1100, 20, 'frontend');
`,tests:[{label:"satır doğru eklendi",verify:"SELECT ad, kategori, sure, fiyat FROM kurslar WHERE id = 7",expected:[["TypeScript","frontend",20,1100]]},{label:"toplam 7 kurs",verify:"SELECT COUNT(*) FROM kurslar",expected:[[7]]}],hints:["VALUES'taki değerler, parantez içindeki sütunlarla aynı sırada olmalı.","Sütun sırası: id, ad, kategori, sure, fiyat.","VALUES (7, 'TypeScript', 'frontend', 20, 1100)"],solution:`INSERT INTO kurslar (id, ad, kategori, sure, fiyat)
VALUES (7, 'TypeScript', 'frontend', 20, 1100);`}),e({id:"p47c2",kind:"Yaz",title:"Backend zammı",prompt:"Yalnızca **backend** kurslarının fiyatını %10 artır ve sonucu tam sayıya yuvarla. Diğer kurslar değişmemeli.",starter:`-- Önce SELECT ile kontrol etmeyi unutma
`,tests:[{label:"backend fiyatları",verify:"SELECT id, fiyat FROM kurslar WHERE kategori = 'backend' ORDER BY id",expected:[[3,1540],[4,990]]},{label:"diğerleri değişmedi",verify:"SELECT SUM(fiyat) FROM kurslar WHERE kategori <> 'backend'",expected:[[3e3]]}],hints:["UPDATE … SET … WHERE","SET fiyat = ROUND(fiyat * 1.1)","WHERE kategori = 'backend'"],solution:`UPDATE kurslar
SET fiyat = ROUND(fiyat * 1.1)
WHERE kategori = 'backend';`}),e({id:"p47c3",kind:"Yaz",title:"Hesabı sil",prompt:"Ali'nin (id 6) hesabını sil: önce tüm **kayıtlarını**, sonra **kendisini**. İki silme tek bir işlemde (`BEGIN` … `COMMIT`) olmalı ki yarıda kalmasın.",starter:`-- BEGIN;
-- …
-- COMMIT;
`,tests:[{label:"kayıtları silindi",verify:"SELECT COUNT(*) FROM kayitlar WHERE ogrenci_id = 6",expected:[[0]]},{label:"öğrenci silindi, diğerleri duruyor",verify:"SELECT COUNT(*) FROM ogrenciler",expected:[[7]]},{label:"diğer kayıtlar duruyor",verify:"SELECT COUNT(*) FROM kayitlar",expected:[[13]]},{label:"işlem kullanılmış",codeMatch:"BEGIN[\\s\\S]*COMMIT",codeHint:"BEGIN … COMMIT"}],hints:["Neden önce kayıtlar? Öğrenciyi önce silersen kayıtlar neyi gösterir?","DELETE FROM kayitlar WHERE ogrenci_id = 6;","BEGIN; DELETE … ; DELETE FROM ogrenciler WHERE id = 6; COMMIT;"],solution:`BEGIN;
DELETE FROM kayitlar WHERE ogrenci_id = 6;
DELETE FROM ogrenciler WHERE id = 6;
COMMIT;`})],cards:[{id:"p47k1",q:"UPDATE/DELETE öncesi güvenli alışkanlık?",a:"Aynı WHERE ile önce SELECT çalıştırıp etkilenecek satırları görmek."},{id:"p47k2",q:"Transaction (işlem) neyi garanti eder?",a:"İçindeki değişikliklerin ya hepsinin ya hiçbirinin uygulanmasını (atomiklik). Hata olursa ROLLBACK."},{id:"p47k3",q:"INSERT'te sütun listesini yazmak neden önemli?",a:"Değerlerin hangi sütuna gideceğini açık kılar; tabloya sütun eklense de sorgu bozulmaz."}]},{id:"p48",no:48,track:"backend",title:"Şema tasarımı ve indeksler",short:"Şema & indeks",goal:"Veriyi kurallarla koruyan tablolar tasarla ve sık yapılan sorguları indekslerle hızlandır.",concepts:["NOT NULL, UNIQUE, CHECK","yabancı anahtar","indeks","sorgu planı"],predict:{lang:"sql",setup:a,code:`CREATE TABLE uyeler (email TEXT UNIQUE);
INSERT INTO uyeler VALUES ('ece@quagen.dev');
INSERT INTO uyeler VALUES ('ece@quagen.dev');`,options:["İki satır eklenir","İkinci INSERT reddedilir","İkincisi birinciyi değiştirir","Tablo silinir"],answer:1,why:"UNIQUE kısıtı aynı değerin ikinci kez girmesini veritabanı seviyesinde engeller. Uygulama kodunda kontrol etmek yetmez; aynı anda gelen iki istek ikisini de geçirebilir. Kural veritabanında olmalı."},example:{title:"Kuralları tabloya yazmak",lang:"sql",setup:a,code:`CREATE TABLE odevler (
  id        INTEGER PRIMARY KEY,
  kurs_id   INTEGER NOT NULL REFERENCES kurslar(id),
  baslik    TEXT    NOT NULL,
  zorluk    INTEGER CHECK (zorluk BETWEEN 1 AND 3),
  UNIQUE (kurs_id, baslik)
);
CREATE INDEX idx_odev_kurs ON odevler(kurs_id);

EXPLAIN QUERY PLAN SELECT * FROM odevler WHERE kurs_id = 2;`,steps:[{lines:[2],text:"PRIMARY KEY her satırı benzersiz tanımlar."},{lines:[3,4],text:"NOT NULL boş geçilemez alanlar. REFERENCES, kurs_id'nin gerçek bir kursu göstermesi gerektiğini belgeler."},{lines:[5,6],text:"CHECK değer aralığını, birleşik UNIQUE aynı kursta aynı başlığın tekrarını engeller."},{lines:[8,10],text:"İndeks, kurs_id'ye göre aramayı tüm tabloyu taramaktan kurtarır. EXPLAIN QUERY PLAN bunu gösterir: 'USING INDEX'."}]},challenges:[e({id:"p48c1",kind:"Yaz",title:"Yorumlar tablosu",prompt:"`yorumlar` tablosu oluştur: `id` (birincil anahtar), `kurs_id` (boş olamaz, kurslara referans), `metin` (boş olamaz), `puan` (1 ile 5 arasında olmalı).",starter:`CREATE TABLE yorumlar (
  
);
`,tests:[{label:"geçerli yorum eklenir",verify:"INSERT INTO yorumlar (kurs_id, metin, puan) VALUES (2, 'Harika', 5); SELECT COUNT(*) FROM yorumlar",expected:[[1]]},{label:"puan 6 reddedilir",fails:"INSERT INTO yorumlar (kurs_id, metin, puan) VALUES (2, 'x', 6)"},{label:"boş metin reddedilir",fails:"INSERT INTO yorumlar (kurs_id, metin, puan) VALUES (2, NULL, 4)"},{label:"kurs_id zorunlu",fails:"INSERT INTO yorumlar (metin, puan) VALUES ('x', 4)"}],hints:["Her sütun: ad, tip, kısıtlar.","puan INTEGER CHECK (puan BETWEEN 1 AND 5)","kurs_id INTEGER NOT NULL REFERENCES kurslar(id), metin TEXT NOT NULL"],solution:`CREATE TABLE yorumlar (
  id      INTEGER PRIMARY KEY,
  kurs_id INTEGER NOT NULL REFERENCES kurslar(id),
  metin   TEXT    NOT NULL,
  puan    INTEGER CHECK (puan BETWEEN 1 AND 5)
);`}),e({id:"p48c2",kind:"Yaz",title:"Benzersiz e-posta",prompt:"`kullanicilar` tablosu oluştur: `id` (birincil anahtar), `email` (boş olamaz ve **benzersiz**), `ad`.",starter:`-- Kural veritabanında olmalı
`,tests:[{label:"kullanıcı eklenir",verify:"INSERT INTO kullanicilar (email, ad) VALUES ('ece@quagen.dev', 'Ece'); SELECT COUNT(*) FROM kullanicilar",expected:[[1]]},{label:"aynı e-posta reddedilir",fails:"INSERT INTO kullanicilar (email, ad) VALUES ('a@k.dev', 'A'); INSERT INTO kullanicilar (email, ad) VALUES ('a@k.dev', 'B')"},{label:"e-postasız kullanıcı reddedilir",fails:"INSERT INTO kullanicilar (ad) VALUES ('C')"}],hints:["İki kısıt aynı sütunda birlikte kullanılabilir.","email TEXT NOT NULL UNIQUE","Kısıtlar türden sonra gelir. Başka bir tabloda: CREATE TABLE urunler (id INTEGER PRIMARY KEY, kod TEXT NOT NULL UNIQUE);"],solution:`CREATE TABLE kullanicilar (
  id    INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  ad    TEXT
);`}),e({id:"p48c3",kind:"Yaz",title:"Aramayı hızlandır",prompt:"Uygulama öğrencileri sık sık **ada göre** arıyor. Bu aramanın tüm tabloyu taramaması için bir indeks oluştur.",starter:`-- CREATE INDEX …
`,tests:[{label:"sorgu planı indeksi kullanıyor",verify:"EXPLAIN QUERY PLAN SELECT * FROM ogrenciler WHERE ad = 'Ece'",contains:"USING"},{label:"tablo taraması yok",verify:"EXPLAIN QUERY PLAN SELECT * FROM ogrenciler WHERE ad = 'Ece'",contains:"INDEX"}],hints:["İndeks bir sütun (ya da sütunlar) üzerine kurulur ve bir adı olur.","CREATE INDEX idx_ad ON tablo(sutun);","Kalıptaki üç yeri doldur: indeksin adı, tablonun adı ve aramada kullandığın sütun."],solution:"CREATE INDEX idx_ogrenci_ad ON ogrenciler(ad);"})],cards:[{id:"p48k1",q:"Veri kuralları neden uygulama kodunda değil veritabanında olmalı?",a:"Eşzamanlı istekler, farklı servisler ve elle yapılan düzeltmeler uygulama kontrolünü atlayabilir; veritabanı kısıtı her yazmada uygulanır."},{id:"p48k2",q:"İndeksin bedeli nedir?",a:"Ek disk alanı ve her INSERT/UPDATE/DELETE'te güncelleme maliyeti. Okuma hızlanır, yazma biraz yavaşlar."},{id:"p48k3",q:"Bir sorgunun indeks kullanıp kullanmadığını nasıl anlarsın?",a:"EXPLAIN QUERY PLAN (SQLite) ya da EXPLAIN (PostgreSQL/MySQL) ile sorgu planına bakarak."}]},{id:"p49",no:49,track:"backend",title:"Sayfalama, önbellek ve hız sınırı",short:"Ölçeklenme",goal:"Yük altında ayakta kalan servislerin üç temel aracını yaz: sayfalama, LRU önbellek ve hız sınırlama.",concepts:["sayfalama","LRU önbellek","hız sınırlama","test edilebilir saat"],predict:{code:`// Kapasitesi 2 olan LRU önbellek
koy("a", 1);
koy("b", 2);
al("a");
koy("c", 3);
// Hangi anahtar önbellekten atıldı?`,options:["a","b","c","Hiçbiri"],answer:1,why:`LRU (en uzun süre kullanılmayan) önbellek dolunca en eski kullanılanı atar. al("a") a'yı yeniden 'taze' yaptı; en uzun süredir dokunulmayan b'dir.`,run:!1},example:{title:"Map ile LRU fikri",code:`const m = new Map();
m.set("a", 1); m.set("b", 2); m.set("c", 3);

// Map ekleme sırasını korur. Bir anahtarı 'taze' yapmak için sil ve tekrar ekle:
const v = m.get("a");
m.delete("a");
m.set("a", v);

console.log([...m.keys()]);
console.log("en eski:", m.keys().next().value);`,steps:[{lines:[1,2],text:"Map anahtarları eklendiği sırayla tutar."},{lines:[5,6,7],text:"Silip yeniden eklemek anahtarı sona taşır. Her işlem ortalama O(1)."},{lines:[9,10],text:"En eski (en uzun süre kullanılmayan) anahtar her zaman ilk sıradadır: atılacak olan o."}]},challenges:[{id:"p49c1",kind:"Yaz",title:"Sayfalama",fn:"sayfala",prompt:"`sayfala(dizi, sayfa, boyut)` → `{ veri, sayfa, toplamSayfa, sonrakiVar }`. Sayfalar **1'den** başlar. Sayfa aralık dışındaysa `veri: []`. Boş dizide `toplamSayfa: 0`.",starter:`function sayfala(dizi, sayfa, boyut) {
  
}
`,tests:[{args:[[1,2,3,4,5],1,2],expected:{veri:[1,2],sayfa:1,toplamSayfa:3,sonrakiVar:!0}},{args:[[1,2,3,4,5],3,2],expected:{veri:[5],sayfa:3,toplamSayfa:3,sonrakiVar:!1}},{args:[[1,2,3],9,2],expected:{veri:[],sayfa:9,toplamSayfa:2,sonrakiVar:!1}},{args:[[],1,10],expected:{veri:[],sayfa:1,toplamSayfa:0,sonrakiVar:!1}}],hints:["Başlangıç indeksi sayfa ve boyuttan nasıl hesaplanır? Sayfalar 1'den başlıyor.","const bas = (sayfa - 1) * boyut; dizi.slice(bas, bas + boyut)","toplamSayfa = Math.ceil(dizi.length / boyut); sonrakiVar = sayfa < toplamSayfa"],solution:`function sayfala(dizi, sayfa, boyut) {
  const bas = (sayfa - 1) * boyut;
  const toplamSayfa = Math.ceil(dizi.length / boyut);
  return {
    veri: sayfa >= 1 ? dizi.slice(bas, bas + boyut) : [],
    sayfa,
    toplamSayfa,
    sonrakiVar: sayfa < toplamSayfa
  };
}`},{id:"p49c2",kind:"Yaz",title:"LRU önbellek",fn:"LRUOnbellek",timeout:15e3,prompt:"`LRUOnbellek` sınıfı: `constructor(kapasite)`, `al(anahtar)` (yoksa `undefined`, varsa değeri döndürüp anahtarı taze yapar), `koy(anahtar, deger)` (kapasite aşılırsa en uzun süre kullanılmayanı atar). İşlemler **O(1)** olmalı.",starter:`class LRUOnbellek {
  constructor(kapasite) {
    this.kapasite = kapasite;
    this.veri = new Map();
  }
  al(anahtar) {}
  koy(anahtar, deger) {}
}
`,tests:[{label:"temel kullanım",expr:'(() => { const c = new LRUOnbellek(2); c.koy("a", 1); c.koy("b", 2); return [c.al("a"), c.al("b"), c.al("x")]; })()',expected:[1,2,void 0]},{label:"en eski kullanılan atılır",expr:'(() => { const c = new LRUOnbellek(2); c.koy("a", 1); c.koy("b", 2); c.al("a"); c.koy("c", 3); return [c.al("a"), c.al("b"), c.al("c")]; })()',expected:[1,void 0,3]},{label:"güncelleme tazeler",expr:'(() => { const c = new LRUOnbellek(2); c.koy("a", 1); c.koy("b", 2); c.koy("a", 9); c.koy("c", 3); return [c.al("a"), c.al("b")]; })()',expected:[9,void 0]},{label:"200.000 işlem, 80 ms içinde",expr:"(() => { const c = new LRUOnbellek(1000); let s = 0; for (let i = 0; i < 100000; i++) { c.koy(i, i); const v = c.al(i - 500); if (v !== undefined) s++; } return s; })()",expected:99302,maxMs:80}],hints:["KAM'in anlattığı örnekteki 'sil ve yeniden ekle' hilesi her iki metotta da işe yarar.","al: değer varsa delete + set ile sona taşı, sonra döndür.","koy: varsa önce sil; ekle; boyut kapasiteyi aşarsa this.veri.delete(this.veri.keys().next().value)."],solution:`class LRUOnbellek {
  constructor(kapasite) {
    this.kapasite = kapasite;
    this.veri = new Map();
  }
  al(anahtar) {
    if (!this.veri.has(anahtar)) return undefined;
    const v = this.veri.get(anahtar);
    this.veri.delete(anahtar);
    this.veri.set(anahtar, v);
    return v;
  }
  koy(anahtar, deger) {
    if (this.veri.has(anahtar)) this.veri.delete(anahtar);
    this.veri.set(anahtar, deger);
    if (this.veri.size > this.kapasite) this.veri.delete(this.veri.keys().next().value);
  }
}`},{id:"p49c3",kind:"Yaz",title:"Hız sınırlayıcı",fn:"hizSiniri",prompt:"`hizSiniri(limit, pencereMs, saat)` bir `izinVer(kullanici)` fonksiyonu döndürsün: her kullanıcı, **son `pencereMs` milisaniyede** en fazla `limit` istek yapabilir (kayan pencere). `saat()` şu anki zamanı ms olarak verir; testler zamanı kendisi ilerletir.",starter:`function hizSiniri(limit, pencereMs, saat) {
  const kayit = new Map(); // kullanici → istek zamanları
  return (kullanici) => {
    
  };
}
`,tests:[{label:"limit içinde izin",expr:'(() => { let t = 0; const izin = hizSiniri(3, 1000, () => t); return [izin("a"), izin("a"), izin("a")]; })()',expected:[!0,!0,!0]},{label:"limit aşılınca ret",expr:'(() => { let t = 0; const izin = hizSiniri(2, 1000, () => t); izin("a"); izin("a"); return izin("a"); })()',expected:!1},{label:"kullanıcılar bağımsız",expr:'(() => { let t = 0; const izin = hizSiniri(1, 1000, () => t); return [izin("a"), izin("b"), izin("a")]; })()',expected:[!0,!0,!1]},{label:"pencere kayınca tekrar izin",expr:'(() => { let t = 0; const izin = hizSiniri(2, 1000, () => t); izin("a"); t = 500; izin("a"); t = 999; const r1 = izin("a"); t = 1001; const r2 = izin("a"); return [r1, r2]; })()',expected:[!1,!0]},{label:"reddedilen istek sayılmaz",expr:'(() => { let t = 0; const izin = hizSiniri(1, 100, () => t); izin("a"); t = 50; izin("a"); t = 101; return izin("a"); })()',expected:!0}],hints:["Her kullanıcı için son isteklerin zamanlarını bir dizide tut.","Yeni istekte önce şu an − pencereMs'ten eski zamanları at.","Kalan sayısı limit'ten azsa zamanı ekle ve true; değilse false (reddedileni ekleme)."],solution:`function hizSiniri(limit, pencereMs, saat) {
  const kayit = new Map();
  return (kullanici) => {
    const simdi = saat();
    const zamanlar = (kayit.get(kullanici) || []).filter((z) => simdi - z < pencereMs);
    if (zamanlar.length >= limit) {
      kayit.set(kullanici, zamanlar);
      return false;
    }
    zamanlar.push(simdi);
    kayit.set(kullanici, zamanlar);
    return true;
  };
}`}],cards:[{id:"p49k1",q:"LRU önbellek neyi atar?",a:"Kapasite dolunca en uzun süredir kullanılmayan (okunmayan ya da yazılmayan) girdiyi."},{id:"p49k2",q:"Zamana bağlı kodu test edilebilir yapmanın yolu?",a:"Saati parametre olarak almak (bağımlılık enjeksiyonu): testte sahte bir saat verilir."},{id:"p49k3",q:"OFFSET ile sayfalamanın büyük tablolardaki sorunu?",a:"Veritabanı atlanan satırları yine okur; derin sayfalar yavaşlar. Büyük veride 'imleç' (son görülen id) ile sayfalama tercih edilir."}]},{id:"p50",no:50,track:"backend",title:"Mini proje: kurs API'si",short:"API projesi",goal:"HTTP katmanını gerçek bir SQLite veritabanına bağla: listele, ekle ve detay getir; güvenli ve doğrulanmış.",concepts:["parametreli sorgu","SQL enjeksiyonu","doğrulama + INSERT","JOIN ile detay"],predict:{code:`const kategori = "x' OR '1'='1";
const sql = "SELECT * FROM kurslar WHERE kategori = '" + kategori + "'";
console.log(sql);
// Bu sorgu kaç kurs döndürür?`,options:["0","1","Tüm kurslar","Hata verir"],answer:2,why:"Kullanıcı girdisi SQL'in parçası oldu: WHERE kategori = 'x' OR '1'='1' her satır için doğru. Buna SQL enjeksiyonu denir. Çözüm: değeri asla metne yapıştırma, parametre olarak gönder (?)."},example:{title:"Parametreli sorgu",db:a,code:`// Bu derste sorgu() ve calistir() hazır, arkada gerçek bir SQLite var.
const kategori = "x' OR '1'='1";

const guvenli = sorgu("SELECT id, ad FROM kurslar WHERE kategori = ?", [kategori]);
console.log("parametreli:", guvenli.length, "satır");

const sonuc = calistir("INSERT INTO kurslar (ad, kategori, sure, fiyat) VALUES (?, ?, ?, ?)", ["Go", "backend", 22, 1300]);
console.log(sonuc);
console.log(sorgu("SELECT ad, fiyat FROM kurslar WHERE id = ?", [sonuc.sonId]));`,steps:[{lines:[4],text:"? yer tutucusuna giden değer veri olarak kalır, SQL olarak yorumlanmaz. Enjeksiyon denemesi 0 satır döndürür."},{lines:[7],text:"calistir(), INSERT/UPDATE/DELETE için: değişen satır sayısını ve son eklenen id'yi döndürür."},{lines:[9],text:'sorgu() satırları nesne dizisi olarak döndürür: [{ ad: "Go", fiyat: 1300 }].'}]},challenges:[{id:"p50c1",kind:"Değiştir",title:"Kursları listele",fn:"kurslariListele",db:a,timeout:15e3,prompt:"`kurslariListele(istek)` → `{ status: 200, body: [{ id, ad, fiyat }, …] }`, id'ye göre sıralı. `istek.sorgu.kategori` varsa o kategoriye süz. Başlangıç kodu çalışıyor ama **SQL enjeksiyonuna açık**; parametreli sorguya çevir.",starter:`function kurslariListele(istek) {
  const { kategori } = istek.sorgu || {};
  let sql = "SELECT id, ad, fiyat FROM kurslar";
  if (kategori) sql += " WHERE kategori = '" + kategori + "'";
  sql += " ORDER BY id";
  return { status: 200, body: sorgu(sql) };
}
`,tests:[{label:"tüm kurslar",expr:"kurslariListele({ sorgu: {} }).body.length",expected:6},{label:"kategoriye göre",expr:'kurslariListele({ sorgu: { kategori: "backend" } })',expected:{status:200,body:[{id:3,ad:"Node.js",fiyat:1400},{id:4,ad:"SQL",fiyat:900}]}},{label:"enjeksiyon denemesi sonuç döndürmez",expr:`kurslariListele({ sorgu: { kategori: "x' OR '1'='1" } }).body.length`,expected:0},{label:"tırnaklı kategori çökertmez",expr:`kurslariListele({ sorgu: { kategori: "o'reilly" } }).status`,expected:200}],hints:["Değeri SQL metnine eklemek yerine yer tutucu kullan.",'sql += " WHERE kategori = ?"; ve parametreleri bir diziye koy.',"return { status: 200, body: sorgu(sql, params) };"],solution:`function kurslariListele(istek) {
  const { kategori } = istek.sorgu || {};
  let sql = "SELECT id, ad, fiyat FROM kurslar";
  const params = [];
  if (kategori) {
    sql += " WHERE kategori = ?";
    params.push(kategori);
  }
  sql += " ORDER BY id";
  return { status: 200, body: sorgu(sql, params) };
}`},{id:"p50c2",kind:"Yaz",title:"Kurs ekle",fn:"kursEkle",db:a,timeout:15e3,prompt:'`kursEkle(istek)`: `istek.govde` = `{ ad, kategori, sure, fiyat }`. Doğrula: `ad` en az 2 karakterli metin, `fiyat` 0 veya daha büyük sayı. Geçersizse `400 { hatalar: [...] }` (mesajlar: `"ad en az 2 karakter"`, `"fiyat 0 veya daha büyük bir sayı olmalı"`). Geçerliyse ekle ve `201 { id, ad, kategori, sure, fiyat }` döndür.',starter:`function kursEkle(istek) {
  const g = istek.govde || {};
  const hatalar = [];
  
}
`,tests:[{label:"geçerli kurs → 201",expr:'kursEkle({ govde: { ad: "Go", kategori: "backend", sure: 22, fiyat: 1300 } })',expected:{status:201,body:{id:7,ad:"Go",kategori:"backend",sure:22,fiyat:1300}}},{label:"veritabanına yazıldı",expr:'sorgu("SELECT ad FROM kurslar WHERE id = 7")',expected:[{ad:"Go"}]},{label:"geçersiz → 400 ve iki hata",expr:'kursEkle({ govde: { ad: "G", fiyat: -5 } })',expected:{status:400,body:{hatalar:["ad en az 2 karakter","fiyat 0 veya daha büyük bir sayı olmalı"]}}},{label:"geçersiz istek yazılmaz",expr:'sorgu("SELECT COUNT(*) AS n FROM kurslar")[0].n',expected:7},{label:"fiyat metin olamaz",expr:'kursEkle({ govde: { ad: "Rust", fiyat: "bedava" } }).status',expected:400}],hints:["Önce tüm hataları topla, sonra karar ver. Hata varsa hiçbir şey yazma.",'typeof g.ad !== "string" || g.ad.length < 2 ve typeof g.fiyat !== "number" || g.fiyat < 0','const r = calistir("INSERT INTO kurslar (ad, kategori, sure, fiyat) VALUES (?, ?, ?, ?)", [g.ad, g.kategori ?? null, g.sure ?? null, g.fiyat]); — 201 gövdesinde id: r.sonId.'],solution:`function kursEkle(istek) {
  const g = istek.govde || {};
  const hatalar = [];
  if (typeof g.ad !== "string" || g.ad.trim().length < 2) hatalar.push("ad en az 2 karakter");
  if (typeof g.fiyat !== "number" || g.fiyat < 0) hatalar.push("fiyat 0 veya daha büyük bir sayı olmalı");
  if (hatalar.length) return { status: 400, body: { hatalar } };
  const kayit = { ad: g.ad, kategori: g.kategori ?? null, sure: g.sure ?? null, fiyat: g.fiyat };
  const r = calistir(
    "INSERT INTO kurslar (ad, kategori, sure, fiyat) VALUES (?, ?, ?, ?)",
    [kayit.ad, kayit.kategori, kayit.sure, kayit.fiyat]
  );
  return { status: 201, body: { id: r.sonId, ...kayit } };
}`},{id:"p50c3",kind:"Yaz",title:"Kurs detayı",fn:"kursDetay",db:a,timeout:15e3,prompt:'`kursDetay(istek)` (`istek.params.id`) → `200 { id, ad, kayitSayisi, ortalamaPuan }`. `ortalamaPuan` bir ondalığa yuvarlanmış, NULL puanlar hariç; hiç puan yoksa `null`. Kurs yoksa `404 { hata: "Kurs bulunamadı" }`. Tek sorguda LEFT JOIN + GROUP BY kullan.',starter:`function kursDetay(istek) {
  const id = Number(istek.params.id);
  
}
`,tests:[{label:"kurs 1",expr:'kursDetay({ params: { id: "1" } })',expected:{status:200,body:{id:1,ad:"JavaScript Temelleri",kayitSayisi:4,ortalamaPuan:76.5}}},{label:"puanı eksik kayıt",expr:'kursDetay({ params: { id: "4" } }).body',expected:{id:4,ad:"SQL",kayitSayisi:3,ortalamaPuan:84}},{label:"kayıtsız kurs",expr:`(calistir("INSERT INTO kurslar (id, ad) VALUES (9, 'Docker')"), kursDetay({ params: { id: "9" } }).body)`,expected:{id:9,ad:"Docker",kayitSayisi:0,ortalamaPuan:null}},{label:"olmayan kurs → 404",expr:'kursDetay({ params: { id: "99" } })',expected:{status:404,body:{hata:"Kurs bulunamadı"}}}],hints:["Kayıtsız kursun da sayılması gerekiyor. Hangi JOIN türü eşleşmeyen satırı korur?","SELECT ku.id, ku.ad, COUNT(k.kurs_id) AS kayitSayisi, ROUND(AVG(k.puan), 1) AS ortalamaPuan FROM kurslar ku LEFT JOIN kayitlar k ON k.kurs_id = ku.id WHERE ku.id = ? GROUP BY ku.id","Satır yoksa 404. COUNT(*) değil COUNT(k.kurs_id): LEFT JOIN'in NULL satırını saymamak için."],solution:`function kursDetay(istek) {
  const id = Number(istek.params.id);
  const [kurs] = sorgu(
    \`SELECT ku.id, ku.ad,
            COUNT(k.kurs_id)     AS kayitSayisi,
            ROUND(AVG(k.puan), 1) AS ortalamaPuan
     FROM kurslar ku
     LEFT JOIN kayitlar k ON k.kurs_id = ku.id
     WHERE ku.id = ?
     GROUP BY ku.id\`,
    [id]
  );
  if (!kurs) return { status: 404, body: { hata: "Kurs bulunamadı" } };
  return { status: 200, body: kurs };
}`}],cards:[{id:"p50k1",q:"SQL enjeksiyonunun tek doğru çözümü?",a:"Parametreli sorgular (yer tutucular). Kaçış karakteri eklemek ya da girdiyi elle temizlemek yeterli değildir."},{id:"p50k2",q:"Bir API uç noktası isteği hangi sırayla işler?",a:"Ayrıştır → doğrula (hata varsa 400) → yetkiyi kontrol et → veritabanı işlemi → doğru durum koduyla yanıt."},{id:"p50k3",q:"LEFT JOIN + GROUP BY ile sayarken neden COUNT(*) yerine COUNT(sag.sutun)?",a:"Eşleşmesi olmayan satır NULL'larla bir kez gelir; COUNT(*) onu 1 sayar, COUNT(sag.sutun) 0 sayar."}]}];window.KD_CURRICULUM=(window.KD_CURRICULUM||[]).concat(t)})();
;
/* assets/js/curriculum-c.js */
(function(){const i=`typedef struct {
  char ad[32];
  int yas;
  double ortalama;
} Ogrenci;
`,a=`typedef struct Dugum {
  int deger;
  struct Dugum *sonraki;
} Dugum;
`,t=`Dugum *basa_ekle(Dugum *bas, int deger) {
  Dugum *d = malloc(sizeof(Dugum));
  if (!d) return bas;
  d->deger = deger;
  d->sonraki = bas;
  return d;
}
`,r=`void liste_sil(Dugum *bas) {
  while (bas) {
    Dugum *sonraki = bas->sonraki;
    free(bas);
    bas = sonraki;
  }
}
`,e="Dugum *l = NULL; l = basa_ekle(l, 3); l = basa_ekle(l, 2); l = basa_ekle(l, 1);",n=s=>Object.assign({lang:"c"},s),l=[{id:"c1",no:1,language:"c",track:"c",title:"İlk program, printf ve değişkenler",short:"printf & değişkenler",goal:"Bir C programının iskeletini, değişken türlerini ve biçimli giriş-çıkışı (printf, scanf) öğren.",concepts:["main ve #include","int, double, char","printf biçim belirteçleri","scanf"],predict:{lang:"c",code:`#include <stdio.h>

int main(void) {
  printf("%d\\n", 7 / 2);
  printf("%.1f\\n", 7 / 2.0);
  return 0;
}`,options:["3.5 ve 3.5","3 ve 3.5","4 ve 3.5","Derleme hatası"],answer:1,why:"İki tam sayının bölümü tam sayıdır: 7 / 2 = 3, kesir atılır. İşlenenlerden biri double olursa (2.0) sonuç da double olur: 3.5. C'de sonucun türünü işlenenlerin türü belirler."},example:{title:"Bir C programının anatomisi",lang:"c",code:`#include <stdio.h>

int main(void) {
  int yas = 21;
  double boy = 1.78;
  char harf = 'K';
  printf("Yaş: %d\\n", yas);
  printf("Boy: %.2f m\\n", boy);
  printf("Baş harf: %c\\n", harf);
  return 0;
}`,steps:[{lines:[1],text:"#include, standart kütüphanenin bir başlık dosyasını ekler. printf ve scanf stdio.h'tedir."},{lines:[3,11],text:"Her C programı main fonksiyonundan başlar. return 0 işletim sistemine 'başarılı bitti' der."},{lines:[4,5,6],text:"C'de her değişkenin türü yazılır: int tam sayı, double ondalıklı sayı, char tek karakter (tek tırnakla)."},{lines:[7,8,9],text:"printf biçim belirteçleri türle eşleşmeli: %d int, %f double (%.2f iki ondalık), %c char. \\n satır sonu."},{lines:[1,11],text:"Çalıştır: kod önce derlenir (clang), sonra çalışır. Derleyici uyarıları konsolda görünür; C'de uyarılar çoğu zaman gerçek hatadır."}]},challenges:[n({id:"c1c1",kind:"Değiştir",title:"Merhaba, C",fn:"main",mode:"stdout",prompt:"Program iki satır yazdırsın: **Merhaba, QUAGEN!** ve altında **C öğreniyorum.**",starter:`#include <stdio.h>

int main(void) {
  printf("Merhaba!\\n");
  return 0;
}
`,tests:[{label:"çıktı iki satır",stdout:`Merhaba, QUAGEN!
C öğreniyorum.`}],hints:["Her satır için ayrı bir printf yazabilirsin.","Satır sonu için metnin sonuna \\n ekle.",'printf("C öğreniyorum.\\n");'],solution:`#include <stdio.h>

int main(void) {
  printf("Merhaba, QUAGEN!\\n");
  printf("C öğreniyorum.\\n");
  return 0;
}`}),n({id:"c1c2",kind:"Yaz",title:"Toplam ve çarpım",fn:"main",mode:"stdout",prompt:"Standart girdiden iki tam sayı oku ve `Toplam: X` ve `Çarpım: Y` satırlarını yazdır.",starter:`#include <stdio.h>

int main(void) {
  int a, b;
  // scanf ile iki sayı oku
  return 0;
}
`,tests:[{label:"girdi: 3 4",stdin:"3 4",stdout:`Toplam: 7
Çarpım: 12`},{label:"girdi: -2 5",stdin:"-2 5",stdout:`Toplam: 3
Çarpım: -10`}],hints:["scanf okuduğu değeri nereye yazacağını bilmeli: değişkenin adresini (&) verirsin.",'scanf("%d %d", &a, &b);','printf("Toplam: %d\\n", a + b);'],solution:`#include <stdio.h>

int main(void) {
  int a, b;
  if (scanf("%d %d", &a, &b) != 2) return 1;
  printf("Toplam: %d\\n", a + b);
  printf("Çarpım: %d\\n", a * b);
  return 0;
}`}),n({id:"c1c3",kind:"Yaz",title:"Sıcaklık çevirici",fn:"main",mode:"stdout",prompt:"Girdiden ondalıklı bir Celsius değeri oku, Fahrenheit karşılığını **bir ondalık basamakla** yazdır. Formül: F = C × 9 / 5 + 32",starter:`#include <stdio.h>

int main(void) {
  
  return 0;
}
`,tests:[{label:"100 → 212.0",stdin:"100",stdout:"212.0"},{label:"36.6 → 97.9",stdin:"36.6",stdout:"97.9"},{label:"-40 → -40.0",stdin:"-40",stdout:"-40.0"}],hints:["double okumak için scanf'te %lf, yazdırmak için printf'te %f kullanılır.","Tam sayı bölmesi tuzağı: 9 / 5 kaç eder? 9.0 / 5 kaç eder?",'printf("%.1f\\n", c * 9.0 / 5 + 32);'],solution:`#include <stdio.h>

int main(void) {
  double c;
  if (scanf("%lf", &c) != 1) return 1;
  printf("%.1f\\n", c * 9.0 / 5 + 32);
  return 0;
}`})],cards:[{id:"c1k1",q:"C'de 7 / 2 neden 3'tür?",a:"İki int'in bölümü int'tir; kesir atılır. Ondalık sonuç için işlenenlerden biri double olmalı (7 / 2.0)."},{id:"c1k2",q:"printf'te int, double ve char için biçim belirteçleri?",a:"%d int, %f double (%.2f iki ondalık), %c char, %s metin."},{id:"c1k3",q:'scanf("%d", &x) içinde & neden gerekli?',a:"scanf değeri değişkenin içine yazabilmek için onun adresine ihtiyaç duyar."}]},{id:"c2",no:2,language:"c",track:"c",title:"Koşullar ve operatörler",short:"Koşullar",goal:"C'de karar vermeyi, mantıksal operatörleri ve C'ye özgü tuzakları (= ile ==) öğren.",concepts:["if / else if","== ve =","&&, ||, !","bool (stdbool.h)"],predict:{lang:"c",code:`#include <stdio.h>

int main(void) {
  int a = 5;
  if (a = 0) printf("sıfır\\n");
  else printf("sıfır değil\\n");
  printf("a = %d\\n", a);
  return 0;
}`,options:["sıfır değil, a = 5","sıfır, a = 0","sıfır değil, a = 0","Derleme hatası"],answer:2,why:"a = 0 bir karşılaştırma değil, atamadır: a'ya 0 yazar ve ifadenin değeri 0 (yanlış) olur. Bu yüzden else çalışır ve a artık 0'dır. Derleyici bunun için uyarı verir; konsoldaki uyarıyı oku."},example:{title:"Not hesaplama",lang:"c",code:`#include <stdio.h>
#include <stdbool.h>

bool gecti_mi(int puan) {
  return puan >= 50;
}

int main(void) {
  int puan = 72;
  if (puan >= 90) printf("Mükemmel\\n");
  else if (puan >= 70) printf("İyi\\n");
  else printf("Geliştirilmeli\\n");
  printf("Geçti mi: %d\\n", gecti_mi(puan));
  return 0;
}`,steps:[{lines:[2,4,5,6],text:"stdbool.h, bool, true ve false'u getirir. C'de mantıksal değer aslında tam sayıdır: 0 yanlış, diğer her şey doğru."},{lines:[10,11,12],text:"else if zinciri yukarıdan aşağı ilk doğru koşulu çalıştırır."},{lines:[13],text:"bool değeri %d ile yazdırılır: true 1, false 0 görünür."}]},challenges:[n({id:"c2c1",kind:"Değiştir",title:"Mutlak değer",fn:"mutlak",prompt:"`int mutlak(int x)` sayının mutlak değerini döndürsün. Başlangıç kodu negatif sayılarda yanlış.",starter:`int mutlak(int x) {
  return x;
}
`,tests:[{label:"mutlak(5)",expr:"mutlak(5)",type:"int",expected:5},{label:"mutlak(-7)",expr:"mutlak(-7)",type:"int",expected:7},{label:"mutlak(0)",expr:"mutlak(0)",type:"int",expected:0}],hints:["Hangi durumda sayının işaretini değiştirmen gerekiyor?","if (x < 0) …","return x < 0 ? -x : x;"],solution:`int mutlak(int x) {
  return x < 0 ? -x : x;
}`}),n({id:"c2c2",kind:"Yaz",title:"Harf notu",fn:"harf_notu",prompt:"`char harf_notu(int puan)`: 90+ → 'A', 80+ → 'B', 70+ → 'C', 60+ → 'D', altı → 'F'.",starter:`char harf_notu(int puan) {
  
}
`,tests:[{label:"harf_notu(95)",expr:"harf_notu(95)",type:"char",expected:"A"},{label:"harf_notu(80)",expr:"harf_notu(80)",type:"char",expected:"B"},{label:"harf_notu(70)",expr:"harf_notu(70)",type:"char",expected:"C"},{label:"harf_notu(61)",expr:"harf_notu(61)",type:"char",expected:"D"},{label:"harf_notu(12)",expr:"harf_notu(12)",type:"char",expected:"F"}],hints:["char tek tırnakla yazılır: 'A'. Çift tırnak bir metindir.","En yüksek eşikten başla.","if (puan >= 90) return 'A'; …"],solution:`char harf_notu(int puan) {
  if (puan >= 90) return 'A';
  if (puan >= 80) return 'B';
  if (puan >= 70) return 'C';
  if (puan >= 60) return 'D';
  return 'F';
}`}),n({id:"c2c3",kind:"Hata Ayıkla",title:"Yanlış artık yıl",fn:"artik_yil",prompt:"Bu fonksiyon 1900'ü artık yıl sayıyor ama değil. Kurallar: 400'e bölünen artıktır; 100'e bölünen (ama 400'e bölünmeyen) değildir; 4'e bölünen artıktır.",starter:`#include <stdbool.h>

bool artik_yil(int y) {
  if (y % 4 == 0) return true;
  else if (y % 100 == 0) return false;
  else if (y % 400 == 0) return true;
  return false;
}
`,tests:[{label:"2024",expr:"artik_yil(2024)",type:"bool",expected:!0},{label:"2023",expr:"artik_yil(2023)",type:"bool",expected:!1},{label:"1900",expr:"artik_yil(1900)",type:"bool",expected:!1},{label:"2000",expr:"artik_yil(2000)",type:"bool",expected:!0}],hints:["1900 hangi satırda true döndürüyor? Koşulların sırasına bak.","En özel kuraldan en genele doğru sırala.","Önce 400, sonra 100, sonra 4."],solution:`#include <stdbool.h>

bool artik_yil(int y) {
  if (y % 400 == 0) return true;
  if (y % 100 == 0) return false;
  return y % 4 == 0;
}`})],cards:[{id:"c2k1",q:"if (a = 0) neden hatalıdır?",a:"= atamadır: a'ya 0 yazar ve ifade 0 (yanlış) olur. Karşılaştırma için == kullanılır."},{id:"c2k2",q:"C'de doğru ve yanlış nasıl temsil edilir?",a:"0 yanlış, sıfır olmayan her değer doğrudur. stdbool.h bool, true, false sağlar."},{id:"c2k3",q:`'A' ile "A" arasındaki fark?`,a:`'A' tek bir char (bir bayt). "A" bir karakter dizisi: 'A' ve sonundaki '\\0' (iki bayt).`}]},{id:"c3",no:3,language:"c",track:"c",title:"Döngüler",short:"Döngüler",goal:"for ve while ile tekrar et; türlerin sınırlarını ve döngü tuzaklarını tanı.",concepts:["for ve while","biriktirici","long ve taşma","noktalı virgül tuzağı"],predict:{lang:"c",code:`#include <stdio.h>

int main(void) {
  int i;
  for (i = 0; i < 5; i++);
  {
    printf("%d\\n", i);
  }
  return 0;
}`,options:["0 1 2 3 4","5","4","Derleme hatası"],answer:1,why:"for satırının sonundaki ; boş bir döngü gövdesidir. Döngü hiçbir şey yapmadan beş kez döner, ardından süslü parantezli blok bir kez çalışır ve i'nin son değeri 5'i yazdırır."},example:{title:"Faktöriyel ve tür sınırları",lang:"c",code:`#include <stdio.h>

int main(void) {
  long sonuc = 1;
  for (int i = 1; i <= 20; i++) {
    sonuc *= i;
  }
  printf("20! = %ld\\n", sonuc);

  int k = 0;
  while (k * k < 50) k++;
  printf("karesi 50'yi geçen ilk sayı: %d\\n", k);
  return 0;
}`,steps:[{lines:[4],text:"int genellikle 32 bittir (yaklaşık ±2,1 milyar). 20! bunu aşar; long (64 bit) gerekir."},{lines:[5,6,7],text:"for: başlangıç; koşul; adım. Döngü değişkenini for içinde tanımlamak (C99) kapsamını döngüyle sınırlar."},{lines:[8],text:"long, %ld ile yazdırılır."},{lines:[10,11],text:"while, kaç tur döneceği önceden bilinmediğinde okunaklıdır."}]},challenges:[n({id:"c3c1",kind:"Değiştir",title:"Büyük faktöriyel",fn:"faktoriyel",prompt:"`long faktoriyel(int n)` n! döndürsün. Başlangıç kodu int kullandığı için büyük sayılarda taşıyor (UBSan yakalar).",starter:`long faktoriyel(int n) {
  int sonuc = 1;
  for (int i = 2; i <= n; i++) sonuc *= i;
  return sonuc;
}
`,tests:[{label:"faktoriyel(0)",expr:"faktoriyel(0)",type:"long",expected:1},{label:"faktoriyel(5)",expr:"faktoriyel(5)",type:"long",expected:120},{label:"faktoriyel(20)",expr:"faktoriyel(20)",type:"long",expected:"2432902008176640000"}],hints:["Hangi değişken büyük değeri tutuyor? Türü yeterli mi?","int yerine long kullan.","long sonuc = 1;"],solution:`long faktoriyel(int n) {
  long sonuc = 1;
  for (int i = 2; i <= n; i++) sonuc *= i;
  return sonuc;
}`}),n({id:"c3c2",kind:"Yaz",title:"Basamak toplamı",fn:"basamak_toplami",prompt:"`int basamak_toplami(int n)` sayının basamaklarının toplamını döndürsün. Negatif sayılarda işareti yok say.",starter:`int basamak_toplami(int n) {
  
}
`,tests:[{label:"1234",expr:"basamak_toplami(1234)",type:"int",expected:10},{label:"0",expr:"basamak_toplami(0)",type:"int",expected:0},{label:"-45",expr:"basamak_toplami(-45)",type:"int",expected:9},{label:"1000000",expr:"basamak_toplami(1000000)",type:"int",expected:1}],hints:["Son basamağı % 10 verir. Son basamağı atmak için?","n / 10 son basamağı atar (tam sayı bölmesi işine yarıyor).","if (n < 0) n = -n; while (n > 0) { t += n % 10; n /= 10; }"],solution:`int basamak_toplami(int n) {
  if (n < 0) n = -n;
  int t = 0;
  while (n > 0) {
    t += n % 10;
    n /= 10;
  }
  return t;
}`}),n({id:"c3c3",kind:"Yaz",title:"Asal mı?",fn:"asal_mi",prompt:"`bool asal_mi(int n)` n asal ise `true` döndürsün. 2.147.483.647 için de hızlı çalışmalı: bölenleri yalnızca **karekökün altına kadar** dene.",starter:`#include <stdbool.h>

bool asal_mi(int n) {
  
}
`,tests:[{label:"1 asal değil",expr:"asal_mi(1)",type:"bool",expected:!1},{label:"2 asal",expr:"asal_mi(2)",type:"bool",expected:!0},{label:"91 asal değil",expr:"asal_mi(91)",type:"bool",expected:!1},{label:"97 asal",expr:"asal_mi(97)",type:"bool",expected:!0},{label:"2147483647 asal (hızlı)",expr:"asal_mi(2147483647)",type:"bool",expected:!0}],hints:["n'in bir böleni varsa, en az biri √n'den küçük ya da ona eşittir.","for (long i = 2; i * i <= n; i++) — i * i taşmasın diye long.","n < 2 ise false; bir bölen bulursan false; döngü biterse true."],solution:`#include <stdbool.h>

bool asal_mi(int n) {
  if (n < 2) return false;
  for (long i = 2; i * i <= n; i++) {
    if (n % i == 0) return false;
  }
  return true;
}`})],cards:[{id:"c3k1",q:"for (...); satırının sonundaki noktalı virgül ne yapar?",a:"Boş bir gövde oluşturur; döngü hiçbir şey yapmadan döner, alttaki blok döngü dışında bir kez çalışır."},{id:"c3k2",q:"int taşınca C'de ne olur?",a:"İşaretli tam sayı taşması tanımsız davranıştır. Daha geniş tür (long) kullan; UBSan bunu yakalar."},{id:"c3k3",q:"Asal kontrolünde neden √n'e kadar bakmak yeter?",a:"n = a·b ise a ve b'den biri √n'den küçük ya da eşittir; o yüzden küçük bölen yoksa büyük de yoktur."}]},{id:"c4",no:4,language:"c",track:"c",title:"Fonksiyonlar ve özyineleme",short:"Fonksiyonlar",goal:"Fonksiyon prototiplerini, değer ile aktarımı ve özyinelemenin çağrı yığınındaki karşılığını öğren.",concepts:["prototip","değer ile aktarım","özyineleme","çağrı yığını"],predict:{lang:"c",code:`#include <stdio.h>

void arttir(int x) {
  x++;
}

int main(void) {
  int a = 5;
  arttir(a);
  printf("%d\\n", a);
  return 0;
}`,options:["5","6","0","Derleme hatası"],answer:0,why:"C'de argümanlar değer ile aktarılır: arttir, a'nın bir kopyasını alır ve kopyayı artırır. a değişmez. Çağıranın değişkenini değiştirmek için adresini (işaretçi) vermek gerekir; Ders 7'de."},example:{title:"Prototip ve özyineleme",lang:"c",code:`#include <stdio.h>

long us(long taban, int ust);   /* prototip */

int main(void) {
  printf("2^10 = %ld\\n", us(2, 10));
  return 0;
}

long us(long taban, int ust) {
  if (ust == 0) return 1;
  long yarim = us(taban, ust / 2);
  return ust % 2 ? yarim * yarim * taban : yarim * yarim;
}`,steps:[{lines:[3],text:"Prototip, fonksiyonun imzasını önceden bildirir; böylece tanımı main'den sonra gelebilir."},{lines:[11],text:"Temel durum: özyinelemenin durduğu yer. Unutulursa çağrı yığını taşar."},{lines:[12,13],text:"Hızlı üs alma: problemi yarıya indirerek O(log n) çağrıyla çözer. 2^10 için yalnızca 5 çağrı."}]},challenges:[n({id:"c4c1",kind:"Yaz",title:"EBOB",fn:"ebob",prompt:"`int ebob(int a, int b)` iki pozitif sayının en büyük ortak bölenini Öklid algoritmasıyla döndürsün: ebob(a, 0) = a, ebob(a, b) = ebob(b, a % b).",starter:`int ebob(int a, int b) {
  
}
`,tests:[{label:"ebob(48, 18)",expr:"ebob(48, 18)",type:"int",expected:6},{label:"ebob(17, 5)",expr:"ebob(17, 5)",type:"int",expected:1},{label:"ebob(9, 0)",expr:"ebob(9, 0)",type:"int",expected:9},{label:"ebob(1071, 462)",expr:"ebob(1071, 462)",type:"int",expected:21}],hints:["Tanım zaten özyinelemeli. Temel durum hangisi?","if (b == 0) return a;","return ebob(b, a % b);"],solution:`int ebob(int a, int b) {
  if (b == 0) return a;
  return ebob(b, a % b);
}`}),n({id:"c4c2",kind:"Değiştir",title:"Hızlı üs",fn:"us",prompt:"`long us(long taban, int ust)` taban^ust döndürsün. Başlangıç kodu doğru ama O(n) çağrı yapıyor; KAM'in anlattığı örnekteki gibi **yarıya bölerek** O(log n) yap.",starter:`long us(long taban, int ust) {
  if (ust == 0) return 1;
  return taban * us(taban, ust - 1);
}
`,tests:[{label:"us(2, 10)",expr:"us(2, 10)",type:"long",expected:1024},{label:"us(3, 0)",expr:"us(3, 0)",type:"long",expected:1},{label:"us(2, 62)",expr:"us(2, 62)",type:"long",expected:"4611686018427387904"},{label:"us(5, 3)",expr:"us(5, 3)",type:"long",expected:125},{label:"O(log n): 'ust - 1' ile azaltmıyor",codeNot:"ust\\s*-\\s*1",codeHint:"üs yarıya bölünmeli"}],hints:["taban^10 = (taban^5)^2. Tek üslerde fazladan bir taban çarpanı kalır.","long yarim = us(taban, ust / 2);","return ust % 2 ? yarim * yarim * taban : yarim * yarim;"],solution:`long us(long taban, int ust) {
  if (ust == 0) return 1;
  long yarim = us(taban, ust / 2);
  return ust % 2 ? yarim * yarim * taban : yarim * yarim;
}`}),n({id:"c4c3",kind:"Hata Ayıkla",title:"Bitmeyen özyineleme",fn:"toplam_n",prompt:"`int toplam_n(int n)` 0'dan n'e kadar sayıların toplamını döndürmeli ama program çöküyor. Önce testleri çalıştır ve sanitizer mesajını oku.",starter:`int toplam_n(int n) {
  return n + toplam_n(n - 1);
}
`,tests:[{label:"toplam_n(0)",expr:"toplam_n(0)",type:"int",expected:0},{label:"toplam_n(10)",expr:"toplam_n(10)",type:"int",expected:55},{label:"toplam_n(1000)",expr:"toplam_n(1000)",type:"int",expected:500500}],hints:["Sanitizer 'stack-overflow' diyor. Bu fonksiyon ne zaman durur?","Her özyinelemenin bir temel durumu olmalı.","if (n <= 0) return 0;"],solution:`int toplam_n(int n) {
  if (n <= 0) return 0;
  return n + toplam_n(n - 1);
}`})],cards:[{id:"c4k1",q:"C'de argümanlar nasıl aktarılır?",a:"Değer ile: fonksiyon bir kopya alır. Çağıranın değişkenini değiştirmek için adresi (işaretçi) verilir."},{id:"c4k2",q:"Fonksiyon prototipi ne işe yarar?",a:"Derleyiciye fonksiyonun adını, dönüş türünü ve parametrelerini önceden bildirir; tanım daha sonra gelebilir."},{id:"c4k3",q:"Temel durumu olmayan özyinelemede ne olur?",a:"Fonksiyon kendini sonsuza dek çağırır, çağrı yığını taşar (stack overflow) ve program çöker."}]},{id:"c5",no:5,language:"c",track:"c",title:"Diziler",short:"Diziler",goal:"Sabit boyutlu dizilerle çalış; dizinin fonksiyona nasıl geçtiğini ve sınır dışı erişimi kavra.",concepts:["dizi tanımı","indeks 0..n−1","diziyi fonksiyona geçirmek","sınır dışı erişim"],predict:{lang:"c",code:`#include <stdio.h>

void boyut_yaz(int d[]) {
  printf("fonksiyonda: %zu\\n", sizeof(d) / sizeof(d[0]));
}

int main(void) {
  int d[10];
  printf("main'de: %zu\\n", sizeof(d) / sizeof(d[0]));
  boyut_yaz(d);
  return 0;
}`,options:["10 ve 10","10 ve 2","40 ve 8","Derleme hatası"],answer:1,why:"main'de d gerçek bir dizidir: 40 bayt / 4 = 10. Fonksiyona geçerken dizi ilk elemanının adresine (işaretçiye) dönüşür; sizeof(d) artık işaretçinin boyutudur (8): 8 / 4 = 2. Bu yüzden C'de dizinin uzunluğu her zaman ayrı bir parametre olarak verilir. Derleyici bu konuda uyarır."},example:{title:"Dizi ve uzunluğu birlikte",lang:"c",code:`#include <stdio.h>

double ortalama(const int *d, int n) {
  if (n == 0) return 0;
  long toplam = 0;
  for (int i = 0; i < n; i++) toplam += d[i];
  return (double)toplam / n;
}

int main(void) {
  int notlar[] = {80, 95, 72, 64};
  int n = sizeof(notlar) / sizeof(notlar[0]);
  printf("%d not, ortalama %.2f\\n", n, ortalama(notlar, n));
  return 0;
}`,steps:[{lines:[3],text:"Dizi parametresi aslında bir işaretçidir. const, fonksiyonun diziyi değiştirmeyeceğini söyler."},{lines:[6],text:"Geçerli indeksler 0..n−1. i <= n yazmak son turda dizinin dışını okur; AddressSanitizer bunu yakalar."},{lines:[7],text:"(double) dönüşümü olmadan toplam / n tam sayı bölmesi olurdu."},{lines:[11,12],text:"sizeof ile uzunluk yalnızca dizinin tanımlandığı yerde doğru hesaplanır."}]},challenges:[n({id:"c5c1",kind:"Değiştir",title:"Dizi toplamı",fn:"dizi_toplam",prompt:"`int dizi_toplam(const int *d, int n)` ilk `n` elemanın toplamını döndürsün.",starter:`int dizi_toplam(const int *d, int n) {
  int toplam = 0;
  // döngüyü yaz
  return toplam;
}
`,tests:[{label:"{1, 2, 3, 4}",setup:"int a[] = {1, 2, 3, 4};",expr:"dizi_toplam(a, 4)",type:"int",expected:10},{label:"{-5, 5, 10}",setup:"int a[] = {-5, 5, 10};",expr:"dizi_toplam(a, 3)",type:"int",expected:10},{label:"n = 0",setup:"int a[] = {7};",expr:"dizi_toplam(a, 0)",type:"int",expected:0}],hints:["0'dan n − 1'e kadar dolaş.","for (int i = 0; i < n; i++)","toplam += d[i];"],solution:`int dizi_toplam(const int *d, int n) {
  int toplam = 0;
  for (int i = 0; i < n; i++) toplam += d[i];
  return toplam;
}`}),n({id:"c5c2",kind:"Yaz",title:"Yerinde ters çevir",fn:"ters_cevir",prompt:"`void ters_cevir(int *d, int n)` diziyi **yerinde** (yeni dizi oluşturmadan) ters çevirsin.",starter:`void ters_cevir(int *d, int n) {
  
}
`,tests:[{label:"{1, 2, 3, 4, 5}",setup:"int a[] = {1, 2, 3, 4, 5}; ters_cevir(a, 5);",expr:'"{%d, %d, %d, %d, %d}", a[0], a[1], a[2], a[3], a[4]',type:"yaz",expected:"{5, 4, 3, 2, 1}"},{label:"çift uzunluk",setup:"int a[] = {1, 2, 3, 4}; ters_cevir(a, 4);",expr:'"{%d, %d, %d, %d}", a[0], a[1], a[2], a[3]',type:"yaz",expected:"{4, 3, 2, 1}"},{label:"tek eleman",setup:"int a[] = {9}; ters_cevir(a, 1);",expr:"a[0]",type:"int",expected:9}],hints:["İki uçtan başlayıp ortada buluşan iki indeks kullan.","i = 0 ve j = n − 1; i < j olduğu sürece takas et.","int t = d[i]; d[i] = d[j]; d[j] = t;"],solution:`void ters_cevir(int *d, int n) {
  for (int i = 0, j = n - 1; i < j; i++, j--) {
    int t = d[i];
    d[i] = d[j];
    d[j] = t;
  }
}`}),n({id:"c5c3",kind:"Hata Ayıkla",title:"İki hatalı en büyük",fn:"en_buyuk",prompt:"`int en_buyuk(const int *d, int n)` iki hata içeriyor: biri sınır dışı okuyor (sanitizer yakalar), diğeri tüm sayılar negatifken yanlış sonuç veriyor.",starter:`int en_buyuk(const int *d, int n) {
  int max = 0;
  for (int i = 0; i <= n; i++) {
    if (d[i] > max) max = d[i];
  }
  return max;
}
`,tests:[{label:"{3, 9, 2}",setup:"int a[] = {3, 9, 2};",expr:"en_buyuk(a, 3)",type:"int",expected:9},{label:"hepsi negatif",setup:"int a[] = {-5, -2, -9};",expr:"en_buyuk(a, 3)",type:"int",expected:-2},{label:"tek eleman",setup:"int a[] = {4};",expr:"en_buyuk(a, 1)",type:"int",expected:4}],hints:["Sanitizer 'stack-buffer-overflow' diyor: hangi indeks dizinin dışında?","i <= n son turda d[n]'i okur. Peki max = 0 başlangıcı negatif dizide ne yapar?","max = d[0] ile başla, döngüyü i < n ile kur."],solution:`int en_buyuk(const int *d, int n) {
  int max = d[0];
  for (int i = 1; i < n; i++) {
    if (d[i] > max) max = d[i];
  }
  return max;
}`})],cards:[{id:"c5k1",q:"Dizi fonksiyona geçince ne olur?",a:"İlk elemanın adresine (işaretçiye) dönüşür; uzunluk bilgisi kaybolur, ayrı parametre olarak verilmeli."},{id:"c5k2",q:"int d[5] dizisinde geçerli indeksler?",a:"0'dan 4'e kadar. d[5] dizinin dışıdır; okumak/yazmak tanımsız davranıştır."},{id:"c5k3",q:"En büyük/küçük ararken başlangıç değeri ne olmalı?",a:"Dizinin ilk elemanı. 0 ile başlamak tüm elemanlar negatifken yanlış sonuç verir."}]},{id:"c6",no:6,language:"c",track:"c",title:"Karakter dizileri",short:"Metinler",goal:"C'de metnin '\\0' ile biten bir char dizisi olduğunu kavra; metin fonksiyonlarını kendin yaz.",concepts:["char dizisi","'\\0' sonlandırıcı","strlen ve sizeof","karakter aritmetiği"],predict:{lang:"c",code:`#include <stdio.h>
#include <string.h>

int main(void) {
  char s[] = "kod";
  printf("%zu %zu\\n", sizeof(s), strlen(s));
  return 0;
}`,options:["3 3","4 3","3 4","8 3"],answer:1,why:`"kod" dizisi 4 bayttır: 'k', 'o', 'd' ve sonu işaretleyen '\\0'. sizeof bayt sayısını (4), strlen '\\0'a kadarki karakter sayısını (3) verir. Metne yer ayırırken '\\0' için +1 unutmak C'nin en sık hatalarındandır.`},example:{title:"Metni karakter karakter dolaşmak",lang:"c",code:`#include <stdio.h>

int sesli_say(const char *s) {
  int n = 0;
  for (int i = 0; s[i] != '\\0'; i++) {
    char c = s[i];
    if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') n++;
  }
  return n;
}

int main(void) {
  printf("%d\\n", sesli_say("merhaba kodera"));
  return 0;
}`,steps:[{lines:[3],text:"Metin, ilk karakterinin adresidir (const char *). Uzunluğu ayrıca verilmez: sonu '\\0' ile bilinir."},{lines:[5],text:"'\\0'a gelene kadar dolaş. Döngü koşulu metnin sonunu bulur."},{lines:[6,7],text:"char aslında küçük bir tam sayıdır; == ile karşılaştırılır. Çıktı: 6."}]},challenges:[n({id:"c6c1",kind:"Yaz",title:"Kendi strlen'in",fn:"uzunluk",prompt:"`size_t uzunluk(const char *s)` metnin karakter sayısını döndürsün. `strlen` kullanma.",starter:`#include <stddef.h>

size_t uzunluk(const char *s) {
  
}
`,tests:[{label:'"kodera"',expr:'uzunluk("kodera")',type:"size",expected:6},{label:"boş metin",expr:'uzunluk("")',type:"size",expected:0},{label:"boşluklu metin",expr:'uzunluk("C dili")',type:"size",expected:6},{label:"strlen kullanılmıyor",codeNot:"strlen",codeHint:"strlen kullanılmamalı"}],hints:["Metnin sonu nasıl anlaşılıyordu?","'\\0' görene kadar sayaç artır.","size_t n = 0; while (s[n] != '\\0') n++; return n;"],solution:`#include <stddef.h>

size_t uzunluk(const char *s) {
  size_t n = 0;
  while (s[n] != '\\0') n++;
  return n;
}`}),n({id:"c6c2",kind:"Yaz",title:"Büyük harfe çevir",fn:"buyut",prompt:"`void buyut(char *s)` metindeki küçük İngilizce harfleri (a–z) **yerinde** büyük harfe çevirsin; diğer karakterlere dokunmasın.",starter:`void buyut(char *s) {
  
}
`,tests:[{label:'"merhaba dunya"',setup:'char b[] = "merhaba dunya"; buyut(b);',expr:"b",type:"str",expected:"MERHABA DUNYA"},{label:"karışık",setup:'char b[] = "C99 ve c11!"; buyut(b);',expr:"b",type:"str",expected:"C99 VE C11!"},{label:"boş",setup:'char b[] = ""; buyut(b);',expr:"b",type:"str",expected:""}],hints:["Karakterler sayıdır: 'a' ile 'A' arasındaki fark her harfte aynı.","if (s[i] >= 'a' && s[i] <= 'z')","s[i] = s[i] - 'a' + 'A';  (ya da ctype.h'deki toupper)"],solution:`void buyut(char *s) {
  for (int i = 0; s[i] != '\\0'; i++) {
    if (s[i] >= 'a' && s[i] <= 'z') s[i] = s[i] - 'a' + 'A';
  }
}`}),n({id:"c6c3",kind:"Yaz",title:"Palindrom mu?",fn:"palindrom_mu",prompt:"`bool palindrom_mu(const char *s)` metin tersten de aynı okunuyorsa `true` döndürsün (büyük/küçük harf duyarlı, boşluklar dahil).",starter:`#include <stdbool.h>
#include <string.h>

bool palindrom_mu(const char *s) {
  
}
`,tests:[{label:'"kayak"',expr:'palindrom_mu("kayak")',type:"bool",expected:!0},{label:'"abba"',expr:'palindrom_mu("abba")',type:"bool",expected:!0},{label:'"kod"',expr:'palindrom_mu("kod")',type:"bool",expected:!1},{label:"boş metin",expr:'palindrom_mu("")',type:"bool",expected:!0}],hints:["İki uçtan karşılaştır: algoritmalar parkurundaki iki işaretçi fikri.","size_t n = strlen(s); i = 0, j = n − 1 … ama n = 0 iken n − 1 ne olur? (size_t işaretsizdir!)","for (size_t i = 0, j = n; i < j; i++) { j--; if (s[i] != s[j]) return false; }"],solution:`#include <stdbool.h>
#include <string.h>

bool palindrom_mu(const char *s) {
  size_t n = strlen(s);
  for (size_t i = 0, j = n; i < j; i++) {
    j--;
    if (i >= j) break;
    if (s[i] != s[j]) return false;
  }
  return true;
}`})],cards:[{id:"c6k1",q:"C'de bir metin nasıl saklanır?",a:"'\\0' (sıfır baytı) ile biten bir char dizisi olarak. Uzunluk ayrıca tutulmaz."},{id:"c6k2",q:'char s[] = "kod" için sizeof ve strlen?',a:"sizeof 4 (sonlandırıcı dahil), strlen 3."},{id:"c6k3",q:"size_t ile n − 1 yazarken neye dikkat edilir?",a:"size_t işaretsizdir; n = 0 iken n − 1 çok büyük bir sayıya döner. Döngü sınırlarını buna göre kur."}]},{id:"c7",no:7,language:"c",track:"c",title:"İşaretçiler",short:"İşaretçiler",goal:"Adresleri, & ve * operatörlerini ve fonksiyonların çağıranın değişkenini nasıl değiştirdiğini öğren.",concepts:["adres (&)","dolaylı erişim (*)","çıktı parametresi","NULL"],predict:{lang:"c",code:`#include <stdio.h>

int main(void) {
  int a = 5;
  int *p = &a;
  *p = 9;
  printf("%d\\n", a);
  return 0;
}`,options:["5","9","a'nın adresi","Derleme hatası"],answer:1,why:"p, a'nın adresini tutar. *p 'p'nin gösterdiği yer' demektir; *p = 9, a'nın kendisine 9 yazar. Bir işaretçi böylece başka bir değişkeni adresinden okuyup değiştirebilir."},example:{title:"İşaretçiyle iki değer döndürmek",lang:"c",code:`#include <stdio.h>

void bol(int a, int b, int *bolum, int *kalan) {
  *bolum = a / b;
  *kalan = a % b;
}

int main(void) {
  int q, r;
  bol(17, 5, &q, &r);
  printf("17 = 5 * %d + %d\\n", q, r);
  return 0;
}`,steps:[{lines:[3],text:"int *bolum: bir int'in adresini alan parametre. C'de birden fazla sonuç böyle 'çıktı parametresi' ile döndürülür."},{lines:[4,5],text:"*bolum = … adresin gösterdiği yere yazar: çağıranın q değişkenine."},{lines:[10],text:"&q, q'nun adresidir. scanf'teki & ile aynı fikir."}]},challenges:[n({id:"c7c1",kind:"Değiştir",title:"Takas",fn:"takas",prompt:"`void takas(int *a, int *b)` çağıranın iki değişkeninin değerlerini değiş tokuş etsin. Başlangıç kodu yalnızca işaretçileri takas ediyor.",starter:`void takas(int *a, int *b) {
  int *t = a;
  a = b;
  b = t;
}
`,tests:[{label:"1 ve 2",setup:"int x = 1, y = 2; takas(&x, &y);",expr:'"x = %d, y = %d", x, y',type:"yaz",expected:"x = 2, y = 1"},{label:"aynı değerler",setup:"int x = 7, y = 7; takas(&x, &y);",expr:'"x = %d, y = %d", x, y',type:"yaz",expected:"x = 7, y = 7"},{label:"negatif",setup:"int x = -3, y = 4; takas(&x, &y);",expr:'"x = %d, y = %d", x, y',type:"yaz",expected:"x = 4, y = -3"}],hints:["İşaretçilerin kendisini değiştirmek kopyaları değiştirir. Göstedikleri yeri değiştirmen gerek.","Değerlere *a ve *b ile eriş.","int t = *a; *a = *b; *b = t;"],solution:`void takas(int *a, int *b) {
  int t = *a;
  *a = *b;
  *b = t;
}`}),n({id:"c7c2",kind:"Yaz",title:"En küçük ve en büyük",fn:"min_max",prompt:"`void min_max(const int *d, int n, int *enk, int *enb)` dizinin en küçük ve en büyük elemanını çıktı parametrelerine yazsın (n ≥ 1).",starter:`void min_max(const int *d, int n, int *enk, int *enb) {
  
}
`,tests:[{label:"{4, -1, 9, 3}",setup:"int a[] = {4, -1, 9, 3}; int k, b; min_max(a, 4, &k, &b);",expr:'"en küçük = %d, en büyük = %d", k, b',type:"yaz",expected:"en küçük = -1, en büyük = 9"},{label:"tek eleman",setup:"int a[] = {5}; int k, b; min_max(a, 1, &k, &b);",expr:'"en küçük = %d, en büyük = %d", k, b',type:"yaz",expected:"en küçük = 5, en büyük = 5"}],hints:["Başlangıç değerini dizinin ilk elemanı yap.","*enk = *enb = d[0];","Döngüde d[i] < *enk ise *enk = d[i]; aynısı büyük için."],solution:`void min_max(const int *d, int n, int *enk, int *enb) {
  *enk = *enb = d[0];
  for (int i = 1; i < n; i++) {
    if (d[i] < *enk) *enk = d[i];
    if (d[i] > *enb) *enb = d[i];
  }
}`}),n({id:"c7c3",kind:"Yaz",title:"Elemanı bul",fn:"bul",prompt:"`int *bul(int *d, int n, int hedef)` hedefe eşit **ilk** elemanın adresini, yoksa `NULL` döndürsün. Dönen işaretçiyle eleman değiştirilebilmeli.",starter:`#include <stddef.h>

int *bul(int *d, int n, int hedef) {
  
}
`,tests:[{label:"konum",setup:"int a[] = {4, 7, 7, 1}; int *p = bul(a, 4, 7);",expr:"p ? (int)(p - a) : -1",type:"int",expected:1},{label:"yoksa NULL",setup:"int a[] = {4, 7}; int *p = bul(a, 2, 9);",expr:"p == NULL",type:"bool",expected:!0},{label:"dönen adresle yazmak",setup:"int a[] = {4, 7, 1}; *bul(a, 3, 1) = 0;",expr:"a[2]",type:"int",expected:0}],hints:["d[i] elemanının adresi nedir?","&d[i] ya da d + i","Döngü biterse return NULL;"],solution:`#include <stddef.h>

int *bul(int *d, int n, int hedef) {
  for (int i = 0; i < n; i++) {
    if (d[i] == hedef) return &d[i];
  }
  return NULL;
}`})],cards:[{id:"c7k1",q:"& ve * operatörleri ne yapar?",a:"&x, x'in adresini verir. *p, p'nin gösterdiği yerdeki değere erişir (okur ya da yazar)."},{id:"c7k2",q:"Bir fonksiyon çağıranın değişkenini nasıl değiştirir?",a:"Değişkenin adresini (işaretçi) parametre olarak alıp *p = … ile yazar."},{id:"c7k3",q:"p - a (ikisi de aynı dizide) neyi verir?",a:"İki işaretçi arasındaki eleman sayısını, yani indeksi."}]},{id:"c8",no:8,language:"c",track:"c",title:"Struct'lar",short:"Struct",goal:"İlişkili verileri struct ile bir araya getir; kopyalama ve işaretçiyle erişim farkını kavra.",concepts:["struct ve typedef","nokta ve ok (->)","değer kopyası","struct dizileri"],predict:{lang:"c",code:`#include <stdio.h>

typedef struct { int x; } Nokta;

int main(void) {
  Nokta a = {1};
  Nokta b = a;
  b.x = 2;
  printf("%d\\n", a.x);
  return 0;
}`,options:["1","2","0","Derleme hatası"],answer:0,why:"C'de struct ataması tüm alanları kopyalar: b, a'nın bağımsız bir kopyasıdır. Aynı struct'ı paylaşmak istersen adresini tutan bir işaretçi kullanırsın."},example:{title:"Struct, işaretçi ve ok operatörü",lang:"c",code:`#include <stdio.h>
#include <string.h>

typedef struct {
  char ad[32];
  int yas;
} Kisi;

void yas_al(Kisi *k) {
  k->yas++;
}

int main(void) {
  Kisi k;
  strcpy(k.ad, "Deniz");
  k.yas = 21;
  yas_al(&k);
  printf("%s %d\\n", k.ad, k.yas);
  return 0;
}`,steps:[{lines:[4,5,6,7],text:"typedef struct { … } Kisi; yeni bir tür tanımlar. char ad[32] metni struct'ın içinde saklar."},{lines:[9,10,11],text:"İşaretçi üzerinden alana ok ile erişilir: k->yas, (*k).yas'ın kısaltmasıdır."},{lines:[15,16,17],text:"Değişkende nokta: k.yas. Metin dizilere = ile atanamaz; strcpy (ya da snprintf) gerekir."}]},challenges:[n({id:"c8c1",kind:"Yaz",title:"Öğrenci oluştur",fn:"ogrenci_olustur",prompt:"`Ogrenci ogrenci_olustur(const char *ad, int yas)` verilen ad ve yaşla, ortalaması 0 olan bir öğrenci döndürsün. Ad 31 karakterden uzunsa kırpılsın (taşma olmasın).",starter:i+`#include <string.h>

Ogrenci ogrenci_olustur(const char *ad, int yas) {
  Ogrenci o;
  
  return o;
}
`,tests:[{label:"ad",setup:'Ogrenci o = ogrenci_olustur("Ece", 24);',expr:"o.ad",type:"str",expected:"Ece"},{label:"yaş ve ortalama",setup:'Ogrenci o = ogrenci_olustur("Ece", 24);',expr:'"yas = %d, ortalama = %.0f", o.yas, (double)o.ortalama',type:"yaz",expected:"yas = 24, ortalama = 0"},{label:"uzun ad kırpılır",setup:'Ogrenci o = ogrenci_olustur("Bu ad otuz bir karakterden çok daha uzun", 30);',expr:"strlen(o.ad) <= 31",type:"bool",expected:!0}],hints:["Metni struct'taki diziye kopyalamalısın; = ile olmaz.","Taşmayı önlemek için hedefin boyutunu bilen bir fonksiyon kullan.",'snprintf(o.ad, sizeof o.ad, "%s", ad); o.yas = yas; o.ortalama = 0;'],solution:i+`#include <stdio.h>
#include <string.h>

Ogrenci ogrenci_olustur(const char *ad, int yas) {
  Ogrenci o;
  snprintf(o.ad, sizeof o.ad, "%s", ad);
  o.yas = yas;
  o.ortalama = 0;
  return o;
}`}),n({id:"c8c2",kind:"Yaz",title:"Sınıf ortalaması",fn:"sinif_ortalamasi",prompt:"`double sinif_ortalamasi(const Ogrenci *d, int n)` öğrencilerin `ortalama` alanlarının ortalamasını döndürsün; n = 0 ise 0.",starter:i+`
double sinif_ortalamasi(const Ogrenci *d, int n) {
  
}
`,tests:[{label:"üç öğrenci",setup:'Ogrenci s[3] = {{"A", 20, 80.0}, {"B", 21, 90.0}, {"C", 22, 70.5}};',expr:"sinif_ortalamasi(s, 3)",type:"double",expected:80.16666666666667},{label:"boş sınıf",setup:'Ogrenci s[1] = {{"A", 20, 50.0}};',expr:"sinif_ortalamasi(s, 0)",type:"double",expected:0}],hints:["Struct dizisinde i'nci öğrencinin alanı: d[i].ortalama","double toplam = 0; ile başla.","n == 0 ise sıfıra bölme yapma."],solution:i+`
double sinif_ortalamasi(const Ogrenci *d, int n) {
  if (n == 0) return 0;
  double toplam = 0;
  for (int i = 0; i < n; i++) toplam += d[i].ortalama;
  return toplam / n;
}`}),n({id:"c8c3",kind:"Yaz",title:"Yaşa göre sırala",fn:"yasa_gore_sirala",prompt:"`void yasa_gore_sirala(Ogrenci *d, int n)` öğrencileri yaşa göre küçükten büyüğe **yerinde** sıralasın (eklemeli sıralama yeterli).",starter:i+`
void yasa_gore_sirala(Ogrenci *d, int n) {
  
}
`,tests:[{label:"yaşlar",setup:'Ogrenci s[4] = {{"A", 30, 0}, {"B", 19, 0}, {"C", 25, 0}, {"D", 22, 0}}; yasa_gore_sirala(s, 4);',expr:'"%d, %d, %d, %d", s[0].yas, s[1].yas, s[2].yas, s[3].yas',type:"yaz",expected:"19, 22, 25, 30"},{label:"adlar yaşlarıyla birlikte taşınır",setup:'Ogrenci s[3] = {{"Can", 30, 0}, {"Ece", 19, 0}, {"Ali", 25, 0}}; yasa_gore_sirala(s, 3);',expr:"s[0].ad",type:"str",expected:"Ece"}],hints:["Struct'lar bütün olarak atanabilir ve kopyalanabilir: Ogrenci t = d[j];","Eklemeli sıralama: her elemanı solundaki sıralı kısımda doğru yere kaydır.","for (int i = 1; i < n; i++) { Ogrenci k = d[i]; int j = i - 1; while (j >= 0 && d[j].yas > k.yas) { d[j + 1] = d[j]; j--; } d[j + 1] = k; }"],solution:i+`
void yasa_gore_sirala(Ogrenci *d, int n) {
  for (int i = 1; i < n; i++) {
    Ogrenci k = d[i];
    int j = i - 1;
    while (j >= 0 && d[j].yas > k.yas) {
      d[j + 1] = d[j];
      j--;
    }
    d[j + 1] = k;
  }
}`})],cards:[{id:"c8k1",q:"Struct ataması (b = a) ne yapar?",a:"Tüm alanları kopyalar; b bağımsız bir kopyadır."},{id:"c8k2",q:"p->alan ile (*p).alan farkı?",a:"Fark yok; -> işaretçi üzerinden alan erişiminin kısaltmasıdır."},{id:"c8k3",q:"Struct içindeki char ad[32]'ye metin nasıl yazılır?",a:'= ile değil; strcpy ya da taşmaya karşı güvenli snprintf(ad, sizeof ad, "%s", kaynak) ile.'}]},{id:"c9",no:9,language:"c",track:"c",title:"Dinamik bellek",short:"malloc & free",goal:"Çalışma anında bellek ayır, büyüt ve geri ver; sızıntıyı ve taşmayı sanitizer ile yakala.",concepts:["malloc ve free","NULL kontrolü","realloc ile büyütme","bellek sızıntısı"],predict:{lang:"c",code:`#include <stdlib.h>

int main(void) {
  int *p = malloc(100 * sizeof(int));
  p = malloc(200 * sizeof(int));
  free(p);
  return 0;
}`,options:["Hiçbir sorun yok","İlk blok sızdı","İkinci blok sızdı","Çift free"],answer:1,why:"p ikinci malloc'un adresiyle ezildiğinde ilk bloğun adresi kayboldu; artık onu free edemezsin. Buna bellek sızıntısı denir. Uzun çalışan programlarda bellek giderek tükenir. Her malloc'un tam bir free'si olmalı."},example:{title:"Büyüyen dizi (vector) fikri",lang:"c",code:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
  int kapasite = 2, boyut = 0;
  int *veri = malloc(kapasite * sizeof *veri);
  if (!veri) return 1;
  for (int i = 1; i <= 5; i++) {
    if (boyut == kapasite) {
      kapasite *= 2;
      int *yeni = realloc(veri, kapasite * sizeof *veri);
      if (!yeni) { free(veri); return 1; }
      veri = yeni;
    }
    veri[boyut++] = i * i;
  }
  for (int i = 0; i < boyut; i++) printf("%d ", veri[i]);
  printf("(kapasite %d)\\n", kapasite);
  free(veri);
  return 0;
}`,steps:[{lines:[6,7],text:"malloc bayt sayısı ister; sizeof *veri eleman boyutudur. malloc başarısız olabilir: NULL kontrolü şart."},{lines:[9,10,11],text:"Dolunca kapasiteyi ikiye katla. realloc mevcut veriyi koruyarak bloğu büyütür (gerekirse taşır)."},{lines:[12,13],text:"realloc başarısız olursa eski blok hâlâ geçerlidir; sonucu önce geçici değişkene al, yoksa eski adresi kaybedersin."},{lines:[19],text:"İş bitince free. İkiye katlama, ekleme başına ortalama O(1) maliyet sağlar."}]},challenges:[n({id:"c9c1",kind:"Yaz",title:"Aralık dizisi",fn:"aralik",prompt:"`int *aralik(int bas, int son)` `bas`'tan `son`'a kadar (son hariç) sayıları içeren, **malloc ile ayrılmış** bir dizi döndürsün. Belleği çağıran free eder.",starter:`#include <stdlib.h>

int *aralik(int bas, int son) {
  return NULL;
}
`,tests:[{label:"aralik(3, 7)",setup:"int *p = aralik(3, 7);",expr:'"{%d, %d, %d, %d}", p[0], p[1], p[2], p[3]',type:"yaz",expected:"{3, 4, 5, 6}"},{label:"büyük aralık",setup:"int *p = aralik(0, 10000);",expr:"p[9999]",type:"int",expected:9999},{label:"fazladan ayırma yok",setup:"long once = kd_ayrilan; int *p = aralik(0, 100); free(p);",expr:"kd_ayrilan - once",type:"long",expected:0}],hints:["Kaç eleman gerekiyor? Kaç bayt?","int *p = malloc((son - bas) * sizeof *p); if (!p) return NULL;","for (int i = 0; i < son - bas; i++) p[i] = bas + i;"],solution:`#include <stdlib.h>

int *aralik(int bas, int son) {
  int n = son - bas;
  int *p = malloc(n * sizeof *p);
  if (!p) return NULL;
  for (int i = 0; i < n; i++) p[i] = bas + i;
  return p;
}`}),n({id:"c9c2",kind:"Hata Ayıkla",title:"Metin birleştir",fn:"birlestir",prompt:"`char *birlestir(const char *a, const char *b)` iki metni yeni ayrılmış bir metinde birleştirmeli. Bu sürüm bazen çöküyor; sanitizer'ın ne dediğini oku ve düzelt.",starter:`#include <stdlib.h>
#include <string.h>

char *birlestir(const char *a, const char *b) {
  char *s = malloc(strlen(a) + strlen(b));
  strcpy(s, a);
  strcat(s, b);
  return s;
}
`,tests:[{label:'"QUA" + "GEN"',setup:'char *s = birlestir("QUA", "GEN");',expr:"s",type:"str",expected:"QUAGEN"},{label:"boş metinler",setup:'char *s = birlestir("", "");',expr:"s",type:"str",expected:""},{label:"sızıntı yok",setup:'long once = kd_ayrilan; char *s = birlestir("a", "b"); free(s);',expr:"kd_ayrilan - once",type:"long",expected:0}],hints:["Sanitizer 'heap-buffer-overflow' diyor. Yeni metin için kaç bayt gerekiyor?","Metnin sonundaki '\\0' da bir bayt yer kaplar.","malloc(strlen(a) + strlen(b) + 1) ve NULL kontrolü."],solution:`#include <stdlib.h>
#include <string.h>

char *birlestir(const char *a, const char *b) {
  size_t la = strlen(a), lb = strlen(b);
  char *s = malloc(la + lb + 1);
  if (!s) return NULL;
  memcpy(s, a, la);
  memcpy(s + la, b, lb + 1);
  return s;
}`}),n({id:"c9c3",kind:"Yaz",title:"Dinamik dizi",fn:"dizi_ekle",prompt:"`dizi_ekle(Dizi *d, int x)` diziyi gerekirse **iki katına** büyüterek (ilk kapasite 4) sona eklesin. `dizi_temizle(Dizi *d)` belleği geri verip alanları sıfırlasın.",starter:`#include <stdlib.h>

typedef struct {
  int *veri;
  int boyut;
  int kapasite;
} Dizi;

void dizi_ekle(Dizi *d, int x) {
  
}

void dizi_temizle(Dizi *d) {
  
}
`,tests:[{label:"1000 ekleme",setup:"Dizi d = {0}; for (int i = 0; i < 1000; i++) dizi_ekle(&d, i);",expr:'"boyut = %ld, son eleman = %d", (long)d.boyut, d.veri[999]',type:"yaz",expected:"boyut = 1000, son eleman = 999"},{label:"ikiye katlama",setup:"Dizi d = {0}; for (int i = 0; i < 1000; i++) dizi_ekle(&d, i);",expr:"d.kapasite",type:"int",expected:1024},{label:"temizle ve sızıntı yok",setup:"long once = kd_ayrilan; Dizi d = {0}; for (int i = 0; i < 50; i++) dizi_ekle(&d, i); dizi_temizle(&d);",expr:'"geri verilmeyen = %ld, veri = %s, boyut = %ld, kapasite = %ld", kd_ayrilan - once, d.veri == NULL ? "NULL" : "NULL değil", (long)d.boyut, (long)d.kapasite',type:"yaz",expected:"geri verilmeyen = 0, veri = NULL, boyut = 0, kapasite = 0"}],hints:["Önce yer var mı diye bak: boyut == kapasite ise büyüt.","int yeni_kap = d->kapasite ? d->kapasite * 2 : 4; int *y = realloc(d->veri, yeni_kap * sizeof *y);","Temizle: free(d->veri); d->veri = NULL; d->boyut = d->kapasite = 0;"],solution:`#include <stdlib.h>

typedef struct {
  int *veri;
  int boyut;
  int kapasite;
} Dizi;

void dizi_ekle(Dizi *d, int x) {
  if (d->boyut == d->kapasite) {
    int yeni_kap = d->kapasite ? d->kapasite * 2 : 4;
    int *y = realloc(d->veri, yeni_kap * sizeof *y);
    if (!y) return;
    d->veri = y;
    d->kapasite = yeni_kap;
  }
  d->veri[d->boyut++] = x;
}

void dizi_temizle(Dizi *d) {
  free(d->veri);
  d->veri = NULL;
  d->boyut = d->kapasite = 0;
}`})],cards:[{id:"c9k1",q:"malloc'tan sonra neden NULL kontrolü yapılır?",a:"Bellek ayrılamazsa malloc NULL döndürür; kontrol etmeden kullanmak programı çökertir."},{id:"c9k2",q:"Bellek sızıntısı nedir?",a:"Ayrılan bir bloğun adresini kaybedip free edememek. Program çalıştıkça bellek tükenir."},{id:"c9k3",q:"p = realloc(p, n) neden riskli?",a:"realloc başarısız olursa NULL döner ve p'nin eski adresi kaybolur (sızıntı). Sonucu önce geçici bir değişkene al."}]},{id:"c10",no:10,language:"c",track:"c",title:"Mini proje: bağlı liste",short:"Bağlı liste",goal:"İşaretçiler, struct'lar ve dinamik belleği birleştirerek sızıntısız bir bağlı liste kütüphanesi yaz.",concepts:["öz-referanslı struct","düğüm ekleme","listeyi serbest bırakma","yerinde ters çevirme"],predict:{lang:"c",code:`#include <stdio.h>
#include <stdlib.h>

typedef struct Dugum { int deger; struct Dugum *sonraki; } Dugum;

int main(void) {
  Dugum *bas = malloc(sizeof(Dugum));
  bas->deger = 1;
  bas->sonraki = NULL;
  free(bas);
  printf("%d\\n", bas->deger);
  return 0;
}`,options:["1 yazar, sorun yok","0 yazar","free edilmiş belleğe erişim (hata)","Derleme hatası"],answer:2,why:"free'den sonra bas hâlâ eski adresi tutar ama o bellek artık senin değil. Okumak tanımsız davranıştır; bazen 1 yazar, bazen çöker. AddressSanitizer bunu 'heap-use-after-free' olarak yakalar. Çalıştır ve raporu oku."},example:{title:"Listeyi dolaşmak",lang:"c",code:`#include <stdio.h>
#include <stdlib.h>

typedef struct Dugum {
  int deger;
  struct Dugum *sonraki;
} Dugum;

int main(void) {
  Dugum c = {3, NULL}, b = {2, &c}, a = {1, &b};
  for (Dugum *d = &a; d != NULL; d = d->sonraki) {
    printf("%d ", d->deger);
  }
  printf("\\n");
  return 0;
}`,steps:[{lines:[4,5,6,7],text:"Öz-referanslı struct: düğüm, kendi türünden bir sonrakine işaretçi tutar. İçeride struct Dugum adını kullanmak gerekir."},{lines:[10],text:"Burada düğümler yığında; gerçek listede malloc ile ayrılır ve sayısı çalışma anında değişir."},{lines:[11,12,13],text:"Algoritmalar parkurundaki bağlı listenin aynısı; bu kez belleği sen yönetiyorsun."}]},challenges:[n({id:"c10c1",kind:"Yaz",title:"Başa ekle",fn:"basa_ekle",prompt:"`Dugum *basa_ekle(Dugum *bas, int deger)` malloc ile yeni bir düğüm oluşturup listenin başına eklesin ve yeni başı döndürsün.",starter:`#include <stdlib.h>

`+a+`
Dugum *basa_ekle(Dugum *bas, int deger) {
  
}
`,tests:[{label:"1 → 2 → 3",setup:e,expr:'"%d → %d → %d", l->deger, l->sonraki->deger, l->sonraki->sonraki->deger',type:"yaz",expected:"1 → 2 → 3"},{label:"son düğüm NULL'a bakar",setup:e,expr:"l->sonraki->sonraki->sonraki == NULL",type:"bool",expected:!0},{label:"her düğüm için bir malloc",setup:"long once = kd_ayrilan; "+e,expr:"kd_ayrilan - once",type:"long",expected:3}],hints:["Yeni düğümün sonraki'si eski baş olmalı.","Dugum *d = malloc(sizeof(Dugum)); if (!d) return bas;","d->deger = deger; d->sonraki = bas; return d;"],solution:`#include <stdlib.h>

`+a+`
`+t}),n({id:"c10c2",kind:"Yaz",title:"Uzunluk ve silme",fn:"liste_sil",prompt:"`int uzunluk(const Dugum *bas)` düğüm sayısını döndürsün. `void liste_sil(Dugum *bas)` tüm düğümleri free etsin; **hiç sızıntı** kalmasın ve free edilmiş belleğe dokunulmasın.",starter:`#include <stdlib.h>

`+a+`
`+t+`
int uzunluk(const Dugum *bas) {
  
}

void liste_sil(Dugum *bas) {
  
}
`,tests:[{label:"uzunluk(1 → 2 → 3)",setup:e,expr:"uzunluk(l)",type:"int",expected:3},{label:"boş liste",expr:"uzunluk(NULL)",type:"int",expected:0},{label:"silince sızıntı yok",setup:"long once = kd_ayrilan; "+e+" liste_sil(l);",expr:"kd_ayrilan - once",type:"long",expected:0},{label:"boş listeyi silmek güvenli",setup:"liste_sil(NULL);",expr:"1",type:"int",expected:1}],hints:["Bir düğümü free etmeden önce neyi saklaman gerekir?","free(bas)'tan sonra bas->sonraki okumak 'use-after-free' olur.","Dugum *sonraki = bas->sonraki; free(bas); bas = sonraki;"],solution:`#include <stdlib.h>

`+a+`
`+t+`
int uzunluk(const Dugum *bas) {
  int n = 0;
  for (; bas; bas = bas->sonraki) n++;
  return n;
}

`+r}),n({id:"c10c3",kind:"Yaz",title:"Yerinde ters çevir",fn:"ters_cevir",prompt:"`Dugum *ters_cevir(Dugum *bas)` listeyi yeni düğüm ayırmadan **yerinde** ters çevirip yeni başı döndürsün.",starter:`#include <stdlib.h>

`+a+`
`+t+`
`+r+`
Dugum *ters_cevir(Dugum *bas) {
  
}
`,tests:[{label:"1 → 2 → 3 ⇒ 3 → 2 → 1",setup:e+" l = ters_cevir(l);",expr:'"%d → %d → %d", l->deger, l->sonraki->deger, l->sonraki->sonraki->deger',type:"yaz",expected:"3 → 2 → 1"},{label:"boş liste",expr:"ters_cevir(NULL) == NULL",type:"bool",expected:!0},{label:"yeni düğüm ayrılmıyor, silince sızıntı yok",setup:"long once = kd_ayrilan; "+e+" long sonra = kd_ayrilan; l = ters_cevir(l); long fark = kd_ayrilan - sonra; liste_sil(l);",expr:'"yeni ayrılan = %ld, geri verilmeyen = %ld", fark, kd_ayrilan - once',type:"yaz",expected:"yeni ayrılan = 0, geri verilmeyen = 0"}],hints:["Algoritmalar parkurundaki ters çevirmeyle aynı fikir: üç işaretçi.","Dugum *onceki = NULL; while (bas) { … }","Dugum *sonraki = bas->sonraki; bas->sonraki = onceki; onceki = bas; bas = sonraki; — sonunda onceki'yi döndür."],solution:`#include <stdlib.h>

`+a+`
`+t+`
`+r+`
Dugum *ters_cevir(Dugum *bas) {
  Dugum *onceki = NULL;
  while (bas) {
    Dugum *sonraki = bas->sonraki;
    bas->sonraki = onceki;
    onceki = bas;
    bas = sonraki;
  }
  return onceki;
}`})],cards:[{id:"c10k1",q:"Bir bağlı listeyi free ederken doğru sıra?",a:"Önce sonraki düğümün adresini sakla, sonra mevcut düğümü free et, sonra saklanan adrese geç."},{id:"c10k2",q:"use-after-free nedir?",a:"free edilmiş belleği okumak ya da yazmak. Tanımsız davranıştır; AddressSanitizer yakalar."},{id:"c10k3",q:"Öz-referanslı struct nasıl tanımlanır?",a:"typedef struct Dugum { int deger; struct Dugum *sonraki; } Dugum; — içeride struct Dugum adı kullanılır."}]}];window.KD_CURRICULUM=(window.KD_CURRICULUM||[]).concat(l)})();
;
/* assets/js/curriculum-c2.js */
(function(){const e=d=>Object.assign({lang:"c"},d),t=`#include <stdlib.h>
#include <string.h>

#define KOVA 64

typedef struct Girdi {
  char *anahtar;
  int deger;
  struct Girdi *sonraki;
} Girdi;

typedef struct {
  Girdi *kovalar[KOVA];
  int boyut;
} Tablo;
`,r=`
unsigned long djb2(const char *s) {
  unsigned long h = 5381;
  for (; *s; s++) h = h * 33 + (unsigned char)*s;
  return h;
}
`,l=`
int *tablo_al(Tablo *t, const char *anahtar) {
  for (Girdi *g = t->kovalar[djb2(anahtar) % KOVA]; g; g = g->sonraki)
    if (strcmp(g->anahtar, anahtar) == 0) return &g->deger;
  return NULL;
}

void tablo_koy(Tablo *t, const char *anahtar, int deger) {
  int *v = tablo_al(t, anahtar);
  if (v) { *v = deger; return; }
  Girdi *g = malloc(sizeof *g);
  if (!g) return;
  g->anahtar = malloc(strlen(anahtar) + 1);
  if (!g->anahtar) { free(g); return; }
  strcpy(g->anahtar, anahtar);
  g->deger = deger;
  unsigned long k = djb2(anahtar) % KOVA;
  g->sonraki = t->kovalar[k];
  t->kovalar[k] = g;
  t->boyut++;
}
`,n=`#include <stdlib.h>
#include <stdbool.h>

typedef struct Dal {
  int deger;
  struct Dal *sol, *sag;
} Dal;
`,i=`
Dal *ekle(Dal *kok, int deger) {
  if (!kok) {
    Dal *d = malloc(sizeof *d);
    if (!d) return NULL;
    d->deger = deger;
    d->sol = d->sag = NULL;
    return d;
  }
  if (deger < kok->deger) kok->sol = ekle(kok->sol, deger);
  else if (deger > kok->deger) kok->sag = ekle(kok->sag, deger);
  return kok;
}
`,a="Dal *k = NULL; int s[] = {5, 3, 8, 1, 4}; for (int i = 0; i < 5; i++) k = ekle(k, s[i]);",s=[{id:"c11",no:11,language:"c",track:"c2",title:"Bit işlemleri",short:"Bitler",goal:"Sayıların ikili gösterimiyle doğrudan çalış: maskeler, bayraklar ve bit sayma.",concepts:["& | ^ ~","<< ve >>","bit maskesi","işaretsiz türler"],predict:{lang:"c",code:`#include <stdio.h>

int main(void) {
  printf("%d %d %d\\n", 6 & 3, 6 | 3, 6 ^ 3);
  return 0;
}`,options:["2 7 5","9 9 3","2 7 4","0 7 5"],answer:0,why:"6 = 110, 3 = 011. VE (&): yalnızca ikisinde de 1 olan bit → 010 = 2. VEYA (|): herhangi birinde 1 → 111 = 7. ÖZEL VEYA (^): yalnızca birinde 1 → 101 = 5."},example:{title:"İzin bayrakları",lang:"c",code:`#include <stdio.h>

enum { OKU = 1 << 0, YAZ = 1 << 1, CALISTIR = 1 << 2 };

int main(void) {
  unsigned izin = OKU;
  izin |= YAZ;                 /* biti aç */
  printf("yazabilir mi: %d\\n", (izin & YAZ) != 0);
  izin &= ~YAZ;                /* biti kapat */
  izin ^= CALISTIR;            /* biti tersine çevir */
  printf("izin = %u\\n", izin);
  return 0;
}`,steps:[{lines:[3],text:"Her izin tek bir bit: 001, 010, 100. 1 << n, n'inci biti 1 olan sayıdır."},{lines:[7],text:"|= biti açar; diğer bitlere dokunmaz."},{lines:[8],text:"& ile maskeleyip sıfırdan farklı mı diye bakarak bitin açık olup olmadığını sınarsın."},{lines:[9,10],text:"&= ~MASKE biti kapatır, ^= tersine çevirir. Sonuç: OKU | CALISTIR = 5."}]},challenges:[e({id:"c11c1",kind:"Değiştir",title:"İkinin kuvveti mi?",fn:"ikinin_kuvveti_mi",prompt:"`bool ikinin_kuvveti_mi(unsigned x)` x, 2'nin bir kuvvetiyse `true` döndürsün. Başlangıç kodu döngüyle çalışıyor; **döngüsüz, tek bir bit işlemiyle** yaz.",starter:`#include <stdbool.h>

bool ikinin_kuvveti_mi(unsigned x) {
  if (x == 0) return false;
  while (x % 2 == 0) x /= 2;
  return x == 1;
}
`,tests:[{label:"1",expr:"ikinin_kuvveti_mi(1)",type:"bool",expected:!0},{label:"1024",expr:"ikinin_kuvveti_mi(1024)",type:"bool",expected:!0},{label:"6",expr:"ikinin_kuvveti_mi(6)",type:"bool",expected:!1},{label:"0",expr:"ikinin_kuvveti_mi(0)",type:"bool",expected:!1},{label:"2147483648",expr:"ikinin_kuvveti_mi(2147483648u)",type:"bool",expected:!0},{label:"döngü yok",codeNot:"\\b(for|while)\\b",codeHint:"döngü kullanılmamalı"}],hints:["2'nin kuvvetlerinin ikili gösteriminde kaç tane 1 vardır?","x − 1, en sağdaki 1'i sıfırlar ve sağındaki tüm bitleri 1 yapar. x & (x − 1) ne verir?","return x != 0 && (x & (x - 1)) == 0;"],solution:`#include <stdbool.h>

bool ikinin_kuvveti_mi(unsigned x) {
  return x != 0 && (x & (x - 1)) == 0;
}`}),e({id:"c11c2",kind:"Yaz",title:"Bit sayacı",fn:"bit_say",prompt:"`int bit_say(unsigned x)` x'in ikili gösteriminde kaç tane 1 olduğunu döndürsün. Hazır fonksiyon (`__builtin_popcount`) kullanma.",starter:`int bit_say(unsigned x) {
  
}
`,tests:[{label:"0",expr:"bit_say(0)",type:"int",expected:0},{label:"7 (111)",expr:"bit_say(7)",type:"int",expected:3},{label:"255",expr:"bit_say(255)",type:"int",expected:8},{label:"4294967295",expr:"bit_say(4294967295u)",type:"int",expected:32},{label:"hazır fonksiyon yok",codeNot:"popcount",codeHint:"kendin say"}],hints:["En sağdaki bit 1 mi? Bunu & ile öğrenebilirsin.","Sonra sayıyı bir bit sağa kaydır (>>) ve tekrarla.","while (x) { n += x & 1; x >>= 1; } — daha hızlısı: while (x) { x &= x - 1; n++; }"],solution:`int bit_say(unsigned x) {
  int n = 0;
  while (x) {
    x &= x - 1;
    n++;
  }
  return n;
}`}),e({id:"c11c3",kind:"Yaz",title:"Bayt ters çevir",fn:"bitleri_ters",prompt:"`unsigned char bitleri_ters(unsigned char b)` bir baytın 8 bitini ters sırada döndürsün: 00000110 → 01100000.",starter:`unsigned char bitleri_ters(unsigned char b) {
  
}
`,tests:[{label:"1 → 128",expr:"bitleri_ters(1)",type:"int",expected:128},{label:"6 → 96",expr:"bitleri_ters(6)",type:"int",expected:96},{label:"255 → 255",expr:"bitleri_ters(255)",type:"int",expected:255},{label:"0 → 0",expr:"bitleri_ters(0)",type:"int",expected:0},{label:"176 → 13",expr:"bitleri_ters(176)",type:"int",expected:13}],hints:["Sonucu bit bit kur: b'nin en sağdaki biti sonucun en soluna gitmeli.","8 tur dön; her turda sonucu sola kaydır, b'nin son bitini ekle, b'yi sağa kaydır.","r = (r << 1) | (b & 1); b >>= 1;"],solution:`unsigned char bitleri_ters(unsigned char b) {
  unsigned char r = 0;
  for (int i = 0; i < 8; i++) {
    r = (unsigned char)((r << 1) | (b & 1));
    b >>= 1;
  }
  return r;
}`})],cards:[{id:"c11k1",q:"Bir biti açmak, kapatmak ve tersine çevirmek için?",a:"Açmak: x |= M. Kapatmak: x &= ~M. Tersine çevirmek: x ^= M."},{id:"c11k2",q:"x & (x − 1) ne yapar?",a:"x'in en sağdaki 1 bitini sıfırlar. Sonuç 0 ise (ve x ≠ 0) x, 2'nin kuvvetidir."},{id:"c11k3",q:"Bit işlemlerinde neden işaretsiz türler tercih edilir?",a:"İşaretli sayıların sağa kaydırılması ve taşması tanımsız ya da uygulamaya bağlıdır; işaretsizlerde davranış kesindir."}]},{id:"c12",no:12,language:"c",track:"c2",title:"Enum, switch ve durum makineleri",short:"Enum & switch",goal:"Sınırlı seçenekleri enum ile adlandır, switch ile dallan ve durum makinesi kur.",concepts:["enum","switch ve break","düşme (fall-through)","durum makinesi"],predict:{lang:"c",code:`#include <stdio.h>

int main(void) {
  int x = 2;
  switch (x) {
    case 1: printf("a");
    case 2: printf("b");
    case 3: printf("c"); break;
    default: printf("d");
  }
  printf("\\n");
  return 0;
}`,options:["b","bc","bcd","abc"],answer:1,why:`switch eşleşen case'e atlar ve break görene kadar alttaki case'leri de çalıştırır (düşme). case 2'den başlar, case 3'ü de çalıştırır, break'te durur: "bc".`},example:{title:"Trafik ışığı durum makinesi",lang:"c",code:`#include <stdio.h>

typedef enum { KIRMIZI, YESIL, SARI } Isik;

const char *ad(Isik i) {
  switch (i) {
    case KIRMIZI: return "kırmızı";
    case YESIL:   return "yeşil";
    case SARI:    return "sarı";
  }
  return "?";
}

int main(void) {
  Isik i = KIRMIZI;
  for (int t = 0; t < 4; t++) {
    printf("%s\\n", ad(i));
    i = (i == KIRMIZI) ? YESIL : (i == YESIL) ? SARI : KIRMIZI;
  }
  return 0;
}`,steps:[{lines:[3],text:"enum sabitlere ad verir: KIRMIZI = 0, YESIL = 1, SARI = 2. Sihirli sayılar yerine okunur adlar."},{lines:[6,7,8,9],text:"return içeren case'lerde break gerekmez. Derleyici, enum'ın tüm değerleri ele alınmadıysa uyarabilir."},{lines:[16,17,18],text:"Durum makinesi: her adımda mevcut durum ve kural bir sonraki durumu belirler."}]},challenges:[e({id:"c12c1",kind:"Hata Ayıkla",title:"Hep pazar",fn:"gun_adi",prompt:'`gun_adi(0)` "Pazartesi" döndürmeli ama her gün için "Pazar" dönüyor. Neden? Düzelt. Geçersiz gün için "Geçersiz".',starter:`const char *gun_adi(int g) {
  const char *ad = "Geçersiz";
  switch (g) {
    case 0: ad = "Pazartesi";
    case 1: ad = "Salı";
    case 2: ad = "Çarşamba";
    case 3: ad = "Perşembe";
    case 4: ad = "Cuma";
    case 5: ad = "Cumartesi";
    case 6: ad = "Pazar";
  }
  return ad;
}
`,tests:[{label:"0",expr:"gun_adi(0)",type:"str",expected:"Pazartesi"},{label:"4",expr:"gun_adi(4)",type:"str",expected:"Cuma"},{label:"6",expr:"gun_adi(6)",type:"str",expected:"Pazar"},{label:"9",expr:"gun_adi(9)",type:"str",expected:"Geçersiz"}],hints:["Tahmin sorusundaki davranışı hatırla: case'ten sonra ne olur?","Her atamadan sonra switch'ten çıkman gerekiyor.",`Her case'in sonuna break; ekle (ya da doğrudan return "…"; yaz).`],solution:`const char *gun_adi(int g) {
  switch (g) {
    case 0: return "Pazartesi";
    case 1: return "Salı";
    case 2: return "Çarşamba";
    case 3: return "Perşembe";
    case 4: return "Cuma";
    case 5: return "Cumartesi";
    case 6: return "Pazar";
    default: return "Geçersiz";
  }
}`}),e({id:"c12c2",kind:"Yaz",title:"Sonraki ışık",fn:"sonraki",prompt:"`Isik sonraki(Isik i)` trafik ışığının bir sonraki durumunu döndürsün: KIRMIZI → YESIL → SARI → KIRMIZI.",starter:`typedef enum { KIRMIZI, YESIL, SARI } Isik;

Isik sonraki(Isik i) {
  
}
`,tests:[{label:"KIRMIZI → YESIL",expr:"sonraki(KIRMIZI) == YESIL",type:"bool",expected:!0},{label:"YESIL → SARI",expr:"sonraki(YESIL) == SARI",type:"bool",expected:!0},{label:"SARI → KIRMIZI",expr:"sonraki(SARI) == KIRMIZI",type:"bool",expected:!0},{label:"üç adım sonra başa döner",expr:"sonraki(sonraki(sonraki(YESIL))) == YESIL",type:"bool",expected:!0}],hints:["Her durum için bir case yaz.","switch (i) { case KIRMIZI: return YESIL; … }","Ya da enum değerleri ardışıksa: return (Isik)((i + 1) % 3);"],solution:`typedef enum { KIRMIZI, YESIL, SARI } Isik;

Isik sonraki(Isik i) {
  switch (i) {
    case KIRMIZI: return YESIL;
    case YESIL: return SARI;
    case SARI: return KIRMIZI;
  }
  return KIRMIZI;
}`}),e({id:"c12c3",kind:"Yaz",title:"Hesap makinesi",fn:"hesapla",prompt:"`int hesapla(int a, char op, int b)` op `+ - * / %` için sonucu döndürsün. Sıfıra bölmede ve bilinmeyen operatörde 0 döndürsün.",starter:`int hesapla(int a, char op, int b) {
  
}
`,tests:[{label:"7 + 5",expr:"hesapla(7, '+', 5)",type:"int",expected:12},{label:"7 - 5",expr:"hesapla(7, '-', 5)",type:"int",expected:2},{label:"7 * 5",expr:"hesapla(7, '*', 5)",type:"int",expected:35},{label:"7 / 2",expr:"hesapla(7, '/', 2)",type:"int",expected:3},{label:"7 % 3",expr:"hesapla(7, '%', 3)",type:"int",expected:1},{label:"sıfıra bölme",expr:"hesapla(7, '/', 0) + hesapla(7, '%', 0)",type:"int",expected:0},{label:"bilinmeyen",expr:"hesapla(7, '^', 2)",type:"int",expected:0}],hints:["switch char değerleriyle de çalışır: case '+':","Bölme ve kalanda önce b == 0 kontrolü.","default: return 0;"],solution:`int hesapla(int a, char op, int b) {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b ? a / b : 0;
    case '%': return b ? a % b : 0;
    default: return 0;
  }
}`})],cards:[{id:"c12k1",q:"switch'te break unutulursa ne olur?",a:"Eşleşen case'ten sonra alttaki case'ler de çalışır (düşme / fall-through)."},{id:"c12k2",q:"enum neden sihirli sayılardan iyidir?",a:"Değerlere anlamlı ad verir, okunurluğu artırır; derleyici eksik case'ler için uyarabilir."},{id:"c12k3",q:"Durum makinesi nedir?",a:"Sistemin sınırlı sayıda durumu ve durumdan duruma geçiş kuralları olan model."}]},{id:"c13",no:13,language:"c",track:"c2",title:"Fonksiyon işaretçileri ve qsort",short:"Fonksiyon işaretçileri",goal:"Fonksiyonları değer gibi aktar; standart qsort ile her türlü veriyi sırala.",concepts:["int (*f)(int)","geri çağırma","qsort","void * ve karşılaştırıcı"],predict:{lang:"c",code:`#include <stdio.h>

int kare(int x) { return x * x; }

int main(void) {
  int (*f)(int) = kare;
  printf("%d\\n", f(f(2)));
  return 0;
}`,options:["4","8","16","Derleme hatası"],answer:2,why:"f, kare fonksiyonunu gösteren bir işaretçi. f(2) = 4, f(4) = 16. Bir fonksiyonu başka bir fonksiyona böyle gönderirsin; qsort karşılaştırma fonksiyonunu bu yolla alır."},example:{title:"qsort ile sıralama",lang:"c",code:`#include <stdio.h>
#include <stdlib.h>

int artan(const void *a, const void *b) {
  int x = *(const int *)a, y = *(const int *)b;
  return (x > y) - (x < y);
}

int main(void) {
  int d[] = {42, 7, 19, 3};
  qsort(d, 4, sizeof d[0], artan);
  for (int i = 0; i < 4; i++) printf("%d ", d[i]);
  printf("\\n");
  return 0;
}`,steps:[{lines:[4],text:"qsort her türü sıralayabilir; bu yüzden karşılaştırıcı void * alır. Sen onu doğru türe dönüştürürsün."},{lines:[6],text:"Negatif: a önce, pozitif: b önce, 0: eşit. (x > y) − (x < y) taşma olmadan −1, 0 ya da 1 verir. x − y yazmak büyük sayılarda taşar."},{lines:[11],text:"qsort(dizi, eleman sayısı, eleman boyutu, karşılaştırıcı). Karşılaştırıcı, fonksiyon işaretçisi olarak geçer."}]},challenges:[e({id:"c13c1",kind:"Değiştir",title:"Her elemana uygula",fn:"uygula",prompt:"`void uygula(int *d, int n, int (*f)(int))` dizinin her elemanını `f` ile dönüştürsün (yerinde). Başlangıç kodu f'yi hiç çağırmıyor. `kare_al` ve `iki_kati` testlerde kullanılıyor; silme.",starter:`int kare_al(int x) { return x * x; }
int iki_kati(int x) { return 2 * x; }

void uygula(int *d, int n, int (*f)(int)) {
  for (int i = 0; i < n; i++) d[i] = d[i];
}
`,tests:[{label:"kare_al",setup:"int a[] = {1, 2, 3}; uygula(a, 3, kare_al);",expr:'"{%d, %d, %d}", a[0], a[1], a[2]',type:"yaz",expected:"{1, 4, 9}"},{label:"iki_kati",setup:"int a[] = {1, 2, 3}; uygula(a, 3, iki_kati);",expr:'"{%d, %d, %d}", a[0], a[1], a[2]',type:"yaz",expected:"{2, 4, 6}"},{label:"iki kez",setup:"int a[] = {3}; uygula(a, 1, iki_kati); uygula(a, 1, kare_al);",expr:"a[0]",type:"int",expected:36}],hints:["f bir fonksiyon; normal bir fonksiyon gibi çağırabilirsin.","f(d[i])","d[i] = f(d[i]);"],solution:`int kare_al(int x) { return x * x; }
int iki_kati(int x) { return 2 * x; }

void uygula(int *d, int n, int (*f)(int)) {
  for (int i = 0; i < n; i++) d[i] = f(d[i]);
}`}),e({id:"c13c2",kind:"Yaz",title:"Azalan karşılaştırıcı",fn:"azalan",prompt:"`int azalan(const void *a, const void *b)` qsort'un tam sayıları **büyükten küçüğe** sıralaması için karşılaştırıcı olsun. Çok büyük ve çok küçük sayılarda da taşma olmamalı.",starter:`int azalan(const void *a, const void *b) {
  
}
`,tests:[{label:"{3, 1, 2, 5}",setup:"int a[] = {3, 1, 2, 5}; qsort(a, 4, sizeof(int), azalan);",expr:'"{%d, %d, %d, %d}", a[0], a[1], a[2], a[3]',type:"yaz",expected:"{5, 3, 2, 1}"},{label:"uç değerler, taşma yok",setup:"int a[] = {-2147483647, 2147483647, 0}; qsort(a, 3, sizeof(int), azalan);",expr:'"{%d, %d, %d}", a[0], a[1], a[2]',type:"yaz",expected:"{2147483647, 0, -2147483647}"}],hints:["Önce void *'ı const int *'a dönüştür ve değeri oku.","y − x yazmak büyük sayılarda taşar (UBSan yakalar).","return (x < y) - (x > y);"],solution:`int azalan(const void *a, const void *b) {
  int x = *(const int *)a, y = *(const int *)b;
  return (x < y) - (x > y);
}`}),e({id:"c13c3",kind:"Yaz",title:"Ürünleri ada göre sırala",fn:"ada_gore",prompt:"`int ada_gore(const void *a, const void *b)` `Urun` struct'larını ada göre alfabetik sıralayan karşılaştırıcı olsun.",starter:`#include <string.h>

typedef struct {
  char ad[20];
  int fiyat;
} Urun;

int ada_gore(const void *a, const void *b) {
  
}
`,tests:[{label:"sıralama",setup:'Urun u[] = {{"kalem", 10}, {"defter", 25}, {"silgi", 5}, {"cetvel", 15}}; qsort(u, 4, sizeof(Urun), ada_gore);',expr:"u[0].ad",type:"str",expected:"cetvel"},{label:"son eleman",setup:'Urun u[] = {{"kalem", 10}, {"defter", 25}, {"silgi", 5}}; qsort(u, 3, sizeof(Urun), ada_gore);',expr:"u[2].ad",type:"str",expected:"silgi"},{label:"fiyatlar adlarıyla birlikte taşınır",setup:'Urun u[] = {{"b", 2}, {"a", 1}}; qsort(u, 2, sizeof(Urun), ada_gore);',expr:'"%s %d, %s %d", u[0].ad, u[0].fiyat, u[1].ad, u[1].fiyat',type:"yaz",expected:"a 1, b 2"}],hints:["Bu kez void * bir Urun'u gösteriyor.","const Urun *x = a, *y = b;","return strcmp(x->ad, y->ad);"],solution:`#include <string.h>

typedef struct {
  char ad[20];
  int fiyat;
} Urun;

int ada_gore(const void *a, const void *b) {
  const Urun *x = a, *y = b;
  return strcmp(x->ad, y->ad);
}`})],cards:[{id:"c13k1",q:"int (*f)(int) ne tanımlar?",a:"int alıp int döndüren bir fonksiyonu gösteren f adlı işaretçi."},{id:"c13k2",q:"qsort karşılaştırıcısı ne döndürmeli?",a:"a, b'den önce gelecekse negatif, sonra gelecekse pozitif, eşitse 0."},{id:"c13k3",q:"Karşılaştırıcıda neden return x − y yazılmaz?",a:"Büyük sayılarda işaretli tam sayı taşması olur (tanımsız davranış). (x > y) − (x < y) güvenlidir."}]},{id:"c14",no:14,language:"c",track:"c2",title:"Önişlemci ve makrolar",short:"Makrolar",goal:"Derlemeden önce çalışan metin değiştiriciyi tanı; makroların tuzaklarını ve güvenli alternatiflerini öğren.",concepts:["#define","parantez kuralı","çift değerlendirme","static inline"],predict:{lang:"c",code:`#include <stdio.h>

#define KARE(x) x * x

int main(void) {
  printf("%d\\n", KARE(1 + 2));
  return 0;
}`,options:["9","5","6","Derleme hatası"],answer:1,why:"Makro, derlemeden önce metni olduğu gibi yerleştirir: KARE(1 + 2) → 1 + 2 * 1 + 2 = 5. Fonksiyon değil, metin değiştirmedir. Bu yüzden her parametre ve tüm ifade paranteze alınır."},example:{title:"Güvenli makro ve inline fonksiyon",lang:"c",code:`#include <stdio.h>

#define DIZI_UZUNLUK(d) (sizeof(d) / sizeof((d)[0]))

static inline int maks(int a, int b) { return a > b ? a : b; }

int main(void) {
  int notlar[] = {70, 85, 92};
  int en = notlar[0];
  for (size_t i = 1; i < DIZI_UZUNLUK(notlar); i++) en = maks(en, notlar[i]);
  printf("%zu not, en yüksek %d\\n", DIZI_UZUNLUK(notlar), en);
  return 0;
}`,steps:[{lines:[3],text:"Parametre (d) ve tüm ifade parantezli. sizeof, makroyla birlikte kullanıldığında derleme anında hesaplanır."},{lines:[5],text:"static inline fonksiyon, makronun hızına yakın ama tür denetimi var ve argümanlar bir kez değerlendirilir."},{lines:[10],text:"DIZI_UZUNLUK yalnızca gerçek dizilerde doğru çalışır; işaretçiye dönüşmüş dizide (Ders 5) yanlış sonuç verir."}]},challenges:[e({id:"c14c1",kind:"Hata Ayıkla",title:"Yanlış kare",fn:"KARE",prompt:"`KARE` makrosu bazı ifadelerde yanlış sonuç veriyor. Parantez kuralını uygulayarak düzelt.",starter:`#define KARE(x) x * x
`,tests:[{label:"KARE(3)",expr:"KARE(3)",type:"int",expected:9},{label:"KARE(1 + 2)",expr:"KARE(1 + 2)",type:"int",expected:9},{label:"100 / KARE(5)",expr:"100 / KARE(5)",type:"int",expected:4}],hints:["KARE(1 + 2) metin olarak neye dönüşüyor? Kâğıda yaz.","Her parametreyi paranteze al: (x) * (x)","100 / KARE(5) için tüm ifadeyi de paranteze al: ((x) * (x))"],solution:"#define KARE(x) ((x) * (x))"}),e({id:"c14c2",kind:"Yaz",title:"Dizi uzunluğu",fn:"DIZI_UZUNLUK",prompt:"`DIZI_UZUNLUK(d)` makrosu bir dizinin eleman sayısını versin.",starter:`#include <stddef.h>

#define DIZI_UZUNLUK(d) 0
`,tests:[{label:"int[7]",setup:"int a[7];",expr:"DIZI_UZUNLUK(a)",type:"size",expected:7},{label:"double[3]",setup:"double b[3];",expr:"DIZI_UZUNLUK(b)",type:"size",expected:3},{label:"char dizisi",setup:'char s[] = "kod";',expr:"DIZI_UZUNLUK(s)",type:"size",expected:4}],hints:["Dizinin toplam bayt boyutunu bir elemanın boyutuna böl.","sizeof(d) / sizeof(d[0])","Parantez kuralını unutma: (sizeof(d) / sizeof((d)[0]))"],solution:`#include <stddef.h>

#define DIZI_UZUNLUK(d) (sizeof(d) / sizeof((d)[0]))`}),e({id:"c14c3",kind:"Yaz",title:"Güvenli maksimum",fn:"maks_guvenli",prompt:"Önce `MAKS(a, b)` makrosunu yaz. Sonra aynı işi yapan `static inline int maks_guvenli(int a, int b)` yaz. Testler, argümanı yan etkili (`i++`) olan çağrıda makronun değil fonksiyonun doğru çalıştığını gösterecek.",starter:`#define MAKS(a, b) 0

static inline int maks_guvenli(int a, int b) {
  return 0;
}
`,tests:[{label:"MAKS(3, 7)",expr:"MAKS(3, 7)",type:"int",expected:7},{label:"MAKS(-1, -5)",expr:"MAKS(-1, -5)",type:"int",expected:-1},{label:"MAKS(2 + 3, 4)",expr:"MAKS(2 + 3, 4)",type:"int",expected:5},{label:"maks_guvenli(i++, 0): i bir kez artar",setup:"int i = 1; int m = maks_guvenli(i++, 0);",expr:'"sonuç = %d, i = %d", m, i',type:"yaz",expected:"sonuç = 1, i = 2"}],hints:["Makroda her parametreyi ve tüm ifadeyi paranteze al.","#define MAKS(a, b) ((a) > (b) ? (a) : (b))","MAKS(i++, 0) yazsaydın i iki kez artardı: makro argümanı iki kez değerlendirir. Fonksiyonda bu olmaz."],solution:`#define MAKS(a, b) ((a) > (b) ? (a) : (b))

static inline int maks_guvenli(int a, int b) {
  return a > b ? a : b;
}`})],cards:[{id:"c14k1",q:"Makrolarda parantez kuralı?",a:"Her parametreyi ve tüm ifadeyi paranteze al: #define KARE(x) ((x) * (x))"},{id:"c14k2",q:"Makronun 'çift değerlendirme' tuzağı?",a:"Parametre makroda birden fazla geçiyorsa MAKS(i++, 0) gibi yan etkili argümanlar birden fazla çalışır."},{id:"c14k3",q:"Makro yerine ne zaman static inline fonksiyon?",a:"Hemen her zaman: tür denetimi var, argümanlar bir kez değerlendirilir, hata ayıklaması kolaydır."}]},{id:"c15",no:15,language:"c",track:"c2",title:"Metin ayrıştırma",short:"Ayrıştırma",goal:"Ham metni adım adım okuyarak sayılara ve parçalara dönüştür: her ayrıştırıcının temeli.",concepts:["karakter sınıfları (ctype.h)","işaret ve basamak","durumlu tarama","char yığını"],predict:{lang:"c",code:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
  printf("%d %d\\n", atoi("42abc"), atoi("abc42"));
  return 0;
}`,options:["42 42","42 0","0 0","Derleme hatası"],answer:1,why:'atoi baştaki boşlukları atlar, isteğe bağlı işareti ve ardından gelen basamakları okur, ilk basamak olmayan karakterde durur. "abc42" basamakla başlamadığı için 0. atoi hata bildiremez; gerçek kodda strtol tercih edilir.'},example:{title:"Kelimeleri saymak: içinde mi, dışında mı?",lang:"c",code:`#include <stdio.h>
#include <ctype.h>
#include <stdbool.h>

int main(void) {
  const char *s = "  yazarak   ogren\\tkodera ";
  int n = 0;
  bool icinde = false;
  for (const char *p = s; *p; p++) {
    if (isspace((unsigned char)*p)) icinde = false;
    else if (!icinde) { icinde = true; n++; }
  }
  printf("%d kelime\\n", n);
  return 0;
}`,steps:[{lines:[8],text:"Durumlu tarama: bir kelimenin içinde miyiz? Bu tek bit bilgi, art arda boşlukları doğru ele almayı sağlar."},{lines:[10],text:"isspace boşluk, sekme ve satır sonunu tanır. ctype.h fonksiyonlarına char'ı unsigned char'a dönüştürerek ver."},{lines:[11],text:"Boşluktan sonra gelen ilk karakter yeni bir kelimenin başlangıcıdır. Çıktı: 3 kelime."}]},challenges:[e({id:"c15c1",kind:"Yaz",title:"Kendi atoi'n",fn:"benim_atoi",prompt:"`int benim_atoi(const char *s)` baştaki boşlukları atla, isteğe bağlı + ya da − işaretini oku, ardından gelen basamakları sayıya çevir; ilk basamak olmayan karakterde dur. `atoi`, `strtol`, `sscanf` kullanma.",starter:`#include <ctype.h>

int benim_atoi(const char *s) {
  
}
`,tests:[{label:'"42"',expr:'benim_atoi("42")',type:"int",expected:42},{label:'"  -17"',expr:'benim_atoi("  -17")',type:"int",expected:-17},{label:'"+8x"',expr:'benim_atoi("+8x")',type:"int",expected:8},{label:'"abc"',expr:'benim_atoi("abc")',type:"int",expected:0},{label:"boş metin",expr:'benim_atoi("")',type:"int",expected:0},{label:"hazır fonksiyon yok",codeNot:"\\b(atoi|strtol|sscanf)\\s*\\(",codeHint:"kendin ayrıştır"}],hints:["Üç aşama: boşlukları atla → işareti oku → basamakları biriktir.","Bir basamağın değeri: c − '0'. Biriktirme: n = n * 10 + (c − '0').","while (isspace((unsigned char)*s)) s++; int isaret = 1; if (*s == '-' || *s == '+') { if (*s == '-') isaret = -1; s++; }"],solution:`#include <ctype.h>

int benim_atoi(const char *s) {
  while (isspace((unsigned char)*s)) s++;
  int isaret = 1;
  if (*s == '-' || *s == '+') {
    if (*s == '-') isaret = -1;
    s++;
  }
  int n = 0;
  while (isdigit((unsigned char)*s)) {
    n = n * 10 + (*s - '0');
    s++;
  }
  return isaret * n;
}`}),e({id:"c15c2",kind:"Yaz",title:"Kelime say",fn:"kelime_say",prompt:"`int kelime_say(const char *s)` boşluk karakterleriyle (boşluk, sekme, satır sonu) ayrılmış kelimeleri saysın.",starter:`#include <ctype.h>
#include <stdbool.h>

int kelime_say(const char *s) {
  
}
`,tests:[{label:'"merhaba dunya"',expr:'kelime_say("merhaba dunya")',type:"int",expected:2},{label:"fazla boşluk",expr:'kelime_say("  cok   bosluk \\t var\\n")',type:"int",expected:3},{label:"boş",expr:'kelime_say("")',type:"int",expected:0},{label:"sadece boşluk",expr:'kelime_say(" \\t\\n ")',type:"int",expected:0}],hints:["KAM'in anlattığı örnekteki 'içinde mi' durumunu kullan.","Bir kelime, boşluk olmayan bir karakterin önceki karakter boşluk olduğunda başlar.","bool icinde = false; her karakter için isspace ise icinde = false; değilse ve !icinde ise n++."],solution:`#include <ctype.h>
#include <stdbool.h>

int kelime_say(const char *s) {
  int n = 0;
  bool icinde = false;
  for (; *s; s++) {
    if (isspace((unsigned char)*s)) icinde = false;
    else if (!icinde) { icinde = true; n++; }
  }
  return n;
}`}),e({id:"c15c3",kind:"Yaz",title:"Dengeli parantez",fn:"parantez_dengeli",prompt:"`bool parantez_dengeli(const char *s)` `()`, `[]`, `{}` doğru iç içe geçiyorsa `true` döndürsün. Yığın olarak en fazla 1000 elemanlı bir char dizisi kullan; daha derin iç içe geçme `false`.",starter:`#include <stdbool.h>

bool parantez_dengeli(const char *s) {
  char yigin[1000];
  int ust = 0;
  
}
`,tests:[{label:'"()[]{}"',expr:'parantez_dengeli("()[]{}")',type:"bool",expected:!0},{label:'"([{}])"',expr:'parantez_dengeli("([{}])")',type:"bool",expected:!0},{label:'"([)]"',expr:'parantez_dengeli("([)]")',type:"bool",expected:!1},{label:'"(("',expr:'parantez_dengeli("((")',type:"bool",expected:!1},{label:'")"',expr:'parantez_dengeli(")")',type:"bool",expected:!1},{label:"kod metni",expr:'parantez_dengeli("int f(int a[]) { return a[0]; }")',type:"bool",expected:!0}],hints:["Algoritmalar parkurundaki çözümün aynısı; bu kez yığını dizi ve indeksle sen yönetiyorsun.","Açılışta yigin[ust++] = c (ust 1000'e ulaştıysa false). Kapanışta ust == 0 ise false; değilse yigin[--ust] eşleşmeli.","Sonunda return ust == 0;"],solution:`#include <stdbool.h>

bool parantez_dengeli(const char *s) {
  char yigin[1000];
  int ust = 0;
  for (; *s; s++) {
    char c = *s;
    if (c == '(' || c == '[' || c == '{') {
      if (ust == 1000) return false;
      yigin[ust++] = c;
    } else if (c == ')' || c == ']' || c == '}') {
      if (ust == 0) return false;
      char a = yigin[--ust];
      if ((c == ')' && a != '(') || (c == ']' && a != '[') || (c == '}' && a != '{')) return false;
    }
  }
  return ust == 0;
}`})],cards:[{id:"c15k1",q:"Bir basamak karakterini sayıya çevirmek?",a:"c − '0'. Biriktirmek için n = n * 10 + (c − '0')."},{id:"c15k2",q:"ctype.h fonksiyonlarına char neden unsigned char olarak verilir?",a:"char işaretliyse ASCII dışı karakterler negatif olur; negatif değer (EOF hariç) tanımsız davranıştır."},{id:"c15k3",q:"atoi yerine neden strtol?",a:"strtol hata ve taşmayı bildirebilir, nerede durduğunu söyler; atoi geçersiz girdide sessizce 0 döndürür."}]},{id:"c16",no:16,language:"c",track:"c2",title:"Hash tablosu",short:"Hash tablosu",goal:"Anahtardan değere hızla ulaşan hash tablosunu kendin kur: hash fonksiyonu, kovalar ve zincirleme.",concepts:["hash fonksiyonu (djb2)","kova ve mod","zincirleme","sahiplik ve free"],predict:{code:`// 64 kovalı bir hash tablosunda iki farklı anahtarın
// hash % 64 değeri aynı çıktı. Ne olur?`,options:["İkinci anahtar birincinin üzerine yazılır","Program çöker","İkisi aynı kovadaki bağlı listede birlikte durur","İkinci anahtar eklenemez"],answer:2,why:"Buna çakışma denir ve normaldir. Zincirlemede her kova bir bağlı listedir; aynı kovaya düşen anahtarlar listeye eklenir. Arama, kovadaki listeyi anahtarları karşılaştırarak dolaşır.",run:!1},example:{title:"djb2 hash fonksiyonu",lang:"c",code:`#include <stdio.h>

unsigned long djb2(const char *s) {
  unsigned long h = 5381;
  for (; *s; s++) h = h * 33 + (unsigned char)*s;
  return h;
}

int main(void) {
  const char *k[] = {"elma", "armut", "muz"};
  for (int i = 0; i < 3; i++) printf("%-6s → kova %lu\\n", k[i], djb2(k[i]) % 64);
  return 0;
}`,steps:[{lines:[4,5],text:"djb2: 5381'den başla, her karakterde 33 ile çarpıp karakteri ekle. Basit, hızlı ve dağılımı iyi."},{lines:[5],text:"unsigned long taşabilir; işaretsiz taşma C'de tanımlıdır (mod 2^64) ve burada istenen davranıştır."},{lines:[11],text:"Kova numarası: hash % kova sayısı. Anahtar ne olursa olsun 0..63 arasına düşer."}]},challenges:[e({id:"c16c1",kind:"Yaz",title:"djb2",fn:"djb2",prompt:"`unsigned long djb2(const char *s)` KAM'in anlattığı örnekteki djb2 hash'ini hesaplasın. KAM'in anlattığı örneğe bakmadan yazmayı dene.",starter:`unsigned long djb2(const char *s) {
  
}
`,tests:[{label:"boş metin",expr:'djb2("")',type:"long",expected:5381},{label:'"a"',expr:'djb2("a")',type:"long",expected:177670},{label:'"ab"',expr:'djb2("ab")',type:"long",expected:5863208},{label:"sıra önemli",expr:'djb2("ab") != djb2("ba")',type:"bool",expected:!0}],hints:["Başlangıç değeri 5381.","Her karakter için h = h * 33 + karakter.","for (; *s; s++) h = h * 33 + (unsigned char)*s;"],solution:`unsigned long djb2(const char *s) {
  unsigned long h = 5381;
  for (; *s; s++) h = h * 33 + (unsigned char)*s;
  return h;
}`}),e({id:"c16c2",kind:"Yaz",title:"Koy ve al",fn:"tablo_koy",prompt:"`tablo_al(t, anahtar)` değerin adresini ya da NULL döndürsün. `tablo_koy(t, anahtar, deger)` anahtar varsa değeri güncellesin, yoksa anahtarın **kopyasını** saklayan yeni bir girdi eklesin ve `boyut`'u artırsın.",starter:t+r+`
int *tablo_al(Tablo *t, const char *anahtar) {
  
}

void tablo_koy(Tablo *t, const char *anahtar, int deger) {
  
}
`,tests:[{label:"koy, güncelle, al",setup:'Tablo t = {0}; tablo_koy(&t, "elma", 3); tablo_koy(&t, "armut", 5); tablo_koy(&t, "elma", 7);',expr:'"elma = %d, armut = %d", *tablo_al(&t, "elma"), *tablo_al(&t, "armut")',type:"yaz",expected:"elma = 7, armut = 5"},{label:"boyut",setup:'Tablo t = {0}; tablo_koy(&t, "elma", 3); tablo_koy(&t, "armut", 5); tablo_koy(&t, "elma", 7);',expr:"t.boyut",type:"int",expected:2},{label:"olmayan anahtar",setup:'Tablo t = {0}; tablo_koy(&t, "elma", 3);',expr:'tablo_al(&t, "muz") == NULL',type:"bool",expected:!0},{label:"anahtarın kopyası saklanır",setup:`Tablo t = {0}; char k[8] = "kod"; tablo_koy(&t, k, 1); k[0] = 'X';`,expr:'tablo_al(&t, "kod") != NULL',type:"bool",expected:!0},{label:"200 anahtar",setup:'Tablo t = {0}; for (int i = 0; i < 200; i++) { char k[16]; snprintf(k, sizeof k, "k%d", i); tablo_koy(&t, k, i); }',expr:'*tablo_al(&t, "k137") + t.boyut',type:"int",expected:337}],hints:["Kova: djb2(anahtar) % KOVA. Al: o kovadaki listeyi strcmp ile dolaş.","Koy: önce tablo_al; bulunduysa değeri güncelle. Bulunamadıysa yeni Girdi'yi malloc'la, anahtar için strlen + 1 bayt ayırıp strcpy ile kopyala.","Yeni girdiyi kovanın başına ekle: g->sonraki = t->kovalar[k]; t->kovalar[k] = g; t->boyut++;"],solution:t+r+l}),e({id:"c16c3",kind:"Yaz",title:"Tabloyu temizle",fn:"tablo_sil",prompt:"`void tablo_sil(Tablo *t)` tablodaki tüm girdileri ve anahtar kopyalarını free etsin, kovaları NULL ve `boyut`'u 0 yapsın. Hiç sızıntı kalmamalı.",starter:t+r+l+`
void tablo_sil(Tablo *t) {
  
}
`,tests:[{label:"sızıntı yok",setup:'long once = kd_ayrilan; Tablo t = {0}; for (int i = 0; i < 200; i++) { char k[16]; snprintf(k, sizeof k, "k%d", i); tablo_koy(&t, k, i); } tablo_sil(&t);',expr:"kd_ayrilan - once",type:"long",expected:0},{label:"tablo boşalır",setup:'Tablo t = {0}; tablo_koy(&t, "a", 1); tablo_sil(&t);',expr:'"boyut = %ld, a = %s", (long)t.boyut, tablo_al(&t, "a") == NULL ? "yok" : "hâlâ var"',type:"yaz",expected:"boyut = 0, a = yok"},{label:"tekrar kullanılabilir",setup:'Tablo t = {0}; tablo_koy(&t, "a", 1); tablo_sil(&t); tablo_koy(&t, "b", 2);',expr:'*tablo_al(&t, "b")',type:"int",expected:2}],hints:["Her girdi için iki free gerekiyor: anahtar kopyası ve girdinin kendisi.","Bağlı listeyi silerken sonraki düğümü önce sakla (C Ders 10).","for (int k = 0; k < KOVA; k++) { Girdi *g = t->kovalar[k]; while (g) { Girdi *s = g->sonraki; free(g->anahtar); free(g); g = s; } t->kovalar[k] = NULL; } t->boyut = 0;"],solution:t+r+l+`
void tablo_sil(Tablo *t) {
  for (int k = 0; k < KOVA; k++) {
    Girdi *g = t->kovalar[k];
    while (g) {
      Girdi *s = g->sonraki;
      free(g->anahtar);
      free(g);
      g = s;
    }
    t->kovalar[k] = NULL;
  }
  t->boyut = 0;
}`})],cards:[{id:"c16k1",q:"Hash tablosunda çakışma nasıl çözülür (zincirleme)?",a:"Her kova bir bağlı listedir; aynı kovaya düşen anahtarlar listede tutulur."},{id:"c16k2",q:"Tabloya anahtar eklerken neden kopyası saklanır?",a:"Çağıranın belleği sonradan değişebilir ya da serbest bırakılabilir; tablo kendi kopyasının sahibi olmalı."},{id:"c16k3",q:"Hash tablosunda ortalama arama süresi?",a:"O(1): dağılım iyi ve doluluk oranı makulse kovalardaki listeler kısa kalır."}]},{id:"c17",no:17,language:"c",track:"c2",title:"İkili arama ağacı",short:"Arama ağacı",goal:"Sıralı veriyi O(log n) ortalamayla eklenip aranabilen bir ağaçta tut; özyinelemeli yapıları sızıntısız yönet.",concepts:["BST kuralı","özyinelemeli ekleme","sıralı gezinti","ağacı serbest bırakma"],predict:{code:`// Boş bir ikili arama ağacına sırayla 1, 2, 3, 4, 5 eklendi.
// Ağacın yüksekliği kaçtır?`,options:["3","5","2","1"],answer:1,why:"Her yeni değer bir öncekinden büyük olduğu için hep sağa eklenir; ağaç bir bağlı listeye dönüşür ve yüksekliği 5 olur. Arama O(n)'e düşer. Dengeli ağaçlar (AVL, kırmızı-siyah) bunu önler.",run:!1},example:{title:"BST kuralı",lang:"c",code:`#include <stdio.h>

typedef struct Dal { int deger; struct Dal *sol, *sag; } Dal;

int main(void) {
  Dal d1 = {1, NULL, NULL}, d4 = {4, NULL, NULL}, d8 = {8, NULL, NULL};
  Dal d3 = {3, &d1, &d4};
  Dal kok = {5, &d3, &d8};
  int aranan = 4, adim = 0;
  for (Dal *d = &kok; d; adim++) {
    if (aranan == d->deger) { printf("%d bulundu, %d adım\\n", aranan, adim + 1); break; }
    d = aranan < d->deger ? d->sol : d->sag;
  }
  return 0;
}`,steps:[{lines:[6,7,8],text:"Kural: her düğümün solundakiler ondan küçük, sağındakiler büyük."},{lines:[12],text:"Her adımda yarısını eler: küçükse sola, büyükse sağa. İkili aramanın ağaç hâli."},{lines:[11],text:"4, üç adımda bulunur: 5 → 3 → 4."}]},challenges:[e({id:"c17c1",kind:"Yaz",title:"Ağaca ekle",fn:"ekle",prompt:"`Dal *ekle(Dal *kok, int deger)` değeri BST kuralına göre ekleyip kökü döndürsün; aynı değer tekrar eklenmesin.",starter:n+`
Dal *ekle(Dal *kok, int deger) {
  
}
`,tests:[{label:"yapı: 5, 3, 8, 1, 4",setup:a,expr:'"kök %d; solda %d, sağda %d; %d altında %d ve %d", k->deger, k->sol->deger, k->sag->deger, k->sol->deger, k->sol->sol->deger, k->sol->sag->deger',type:"yaz",expected:"kök 5; solda 3, sağda 8; 3 altında 1 ve 4"},{label:"tekrar eklenmez",setup:"long once = kd_ayrilan; Dal *k = NULL; k = ekle(k, 2); k = ekle(k, 2);",expr:"kd_ayrilan - once",type:"long",expected:1},{label:"yapraklar NULL",setup:a,expr:"k->sag->sol == NULL && k->sag->sag == NULL",type:"bool",expected:!0}],hints:["Boş ağaca ekleme: yeni düğüm ayır ve onu döndür. Temel durum bu.","Değer küçükse sol alt ağaca, büyükse sağ alt ağaca özyinelemeyle ekle.","kok->sol = ekle(kok->sol, deger); … return kok;"],solution:n+i}),e({id:"c17c2",kind:"Yaz",title:"Ara ve sıralı gez",fn:"ara",prompt:"`bool ara(const Dal *kok, int deger)` değeri bulursa `true` döndürsün. `int sirali(const Dal *kok, int *cikti, int i)` ağacı küçükten büyüğe gezip değerleri `cikti[i]`'den itibaren yazsın ve bir sonraki boş indeksi döndürsün.",starter:n+i+`
bool ara(const Dal *kok, int deger) {
  
}

int sirali(const Dal *kok, int *cikti, int i) {
  
}
`,tests:[{label:"var olan",setup:a,expr:"ara(k, 4)",type:"bool",expected:!0},{label:"olmayan",setup:a,expr:"ara(k, 7)",type:"bool",expected:!1},{label:"boş ağaç",expr:"ara(NULL, 1)",type:"bool",expected:!1},{label:"sıralı gezinti",setup:a+" int o[5]; int n = sirali(k, o, 0);",expr:'"%d değer: %d, %d, %d, %d, %d", n, o[0], o[1], o[2], o[3], o[4]',type:"yaz",expected:"5 değer: 1, 3, 4, 5, 8"}],hints:["ara: KAM'in anlattığı örnekteki döngü ya da özyineleme. Küçükse sola, büyükse sağa.","Sıralı gezinti: önce sol alt ağaç, sonra düğümün kendisi, sonra sağ alt ağaç.","if (!kok) return i; i = sirali(kok->sol, cikti, i); cikti[i++] = kok->deger; return sirali(kok->sag, cikti, i);"],solution:n+i+`
bool ara(const Dal *kok, int deger) {
  while (kok) {
    if (deger == kok->deger) return true;
    kok = deger < kok->deger ? kok->sol : kok->sag;
  }
  return false;
}

int sirali(const Dal *kok, int *cikti, int i) {
  if (!kok) return i;
  i = sirali(kok->sol, cikti, i);
  cikti[i++] = kok->deger;
  return sirali(kok->sag, cikti, i);
}`}),e({id:"c17c3",kind:"Yaz",title:"Yükseklik ve silme",fn:"agac_sil",prompt:"`int yukseklik(const Dal *kok)` en uzun kök-yaprak yolundaki düğüm sayısını (boş ağaç 0) döndürsün. `void agac_sil(Dal *kok)` tüm düğümleri free etsin.",starter:n+i+`
int yukseklik(const Dal *kok) {
  
}

void agac_sil(Dal *kok) {
  
}
`,tests:[{label:"dengeli ağaç",setup:a,expr:"yukseklik(k)",type:"int",expected:3},{label:"sıralı ekleme → liste",setup:"Dal *k = NULL; for (int i = 1; i <= 5; i++) k = ekle(k, i);",expr:"yukseklik(k)",type:"int",expected:5},{label:"boş ağaç",expr:"yukseklik(NULL)",type:"int",expected:0},{label:"sızıntı yok",setup:"long once = kd_ayrilan; Dal *k = NULL; for (int i = 0; i < 100; i++) k = ekle(k, (i * 37) % 101); agac_sil(k);",expr:"kd_ayrilan - once",type:"long",expected:0}],hints:["İkisi de özyinelemeli: alt ağaçlar için çöz, sonucu birleştir.","yukseklik: 1 + max(sol, sağ). Boşsa 0.","agac_sil: önce iki alt ağacı sil, sonra düğümü free et (sonradan sıralı silme; önce düğümü silersen çocuklarına ulaşamazsın)."],solution:n+i+`
int yukseklik(const Dal *kok) {
  if (!kok) return 0;
  int a = yukseklik(kok->sol), b = yukseklik(kok->sag);
  return 1 + (a > b ? a : b);
}

void agac_sil(Dal *kok) {
  if (!kok) return;
  agac_sil(kok->sol);
  agac_sil(kok->sag);
  free(kok);
}`})],cards:[{id:"c17k1",q:"İkili arama ağacının kuralı?",a:"Her düğümün sol alt ağacındaki değerler ondan küçük, sağ alt ağacındakiler büyüktür."},{id:"c17k2",q:"BST'de sıralı (in-order) gezinti ne verir?",a:"Değerleri küçükten büyüğe sıralı olarak."},{id:"c17k3",q:"Ağacı serbest bırakırken neden önce çocuklar?",a:"Düğümü önce free edersen çocuklarının adresine artık güvenle erişemezsin (use-after-free)."}]},{id:"c18",no:18,language:"c",track:"c2",title:"Kuyruk, yığın ve RPN",short:"Kuyruk & yığın",goal:"Sabit boyutlu dairesel kuyruk ve yığın yaz; bir ifade değerlendiricide birleştir.",concepts:["dairesel tampon","mod ile sarma","taşma kontrolü","ters Lehçe gösterimi"],predict:{code:`// Kapasitesi 4 olan dairesel bir kuyruk:
// ekle 1, ekle 2, ekle 3, çıkar, çıkar, ekle 4, ekle 5, ekle 6
// Şimdi sırayla çıkarılırsa ne gelir?`,options:["3 4 5 6","1 2 3 4","4 5 6 3","Kuyruk taşar"],answer:0,why:"1 ve 2 çıktı; içeride 3 kaldı. 4, 5, 6 eklenince kuyruk 4 elemanla doldu: dizinin sonuna gelince indeks mod ile başa sarılır. FIFO sırası korunur: 3 4 5 6.",run:!1},example:{title:"Dizi tabanlı yığın",lang:"c",code:`#include <stdio.h>
#include <stdbool.h>

#define KAP 4
typedef struct { int veri[KAP]; int ust; } Yigin;

bool it(Yigin *y, int x) { if (y->ust >= KAP) return false; y->veri[y->ust++] = x; return true; }
bool cek(Yigin *y, int *x) { if (y->ust == 0) return false; *x = y->veri[--y->ust]; return true; }

int main(void) {
  Yigin y = {0};
  for (int i = 1; i <= 5; i++) printf("it(%d): %s\\n", i, it(&y, i) ? "tamam" : "dolu");
  int x;
  while (cek(&y, &x)) printf("%d ", x);
  printf("\\n");
  return 0;
}`,steps:[{lines:[7],text:"İtmeden önce doluluk kontrolü: ust >= KAP. > yazmak bir eleman fazla yazdırır ve dizinin dışına taşar."},{lines:[8],text:"Çekerken önce ust'yi azalt, sonra oku. Başarıyı bool ile, değeri çıktı parametresiyle döndür."},{lines:[12,14],text:"Beşinci itme reddedilir; çekme ters sırada gelir: 4 3 2 1."}]},challenges:[e({id:"c18c1",kind:"Yaz",title:"Dairesel kuyruk",fn:"kuyruk_ekle",prompt:"8 kapasiteli dairesel kuyruk: `bool kuyruk_ekle(Kuyruk *k, int x)` doluysa `false`; `bool kuyruk_cikar(Kuyruk *k, int *x)` boşsa `false`. Dizi sonuna gelince başa sar (mod).",starter:`#include <stdbool.h>

#define KAP 8
typedef struct {
  int veri[KAP];
  int bas, boyut;
} Kuyruk;

bool kuyruk_ekle(Kuyruk *k, int x) {
  
}

bool kuyruk_cikar(Kuyruk *k, int *x) {
  
}
`,tests:[{label:"8 eklenir, 9. reddedilir",setup:"Kuyruk q = {0}; int ok = 0; for (int i = 0; i < 8; i++) ok += kuyruk_ekle(&q, i);",expr:'"kabul edilen = %d, dokuzuncu %s", ok, kuyruk_ekle(&q, 99) ? "kabul edildi" : "reddedildi"',type:"yaz",expected:"kabul edilen = 8, dokuzuncu reddedildi"},{label:"ilk giren ilk çıkar",setup:"Kuyruk q = {0}; kuyruk_ekle(&q, 1); kuyruk_ekle(&q, 2); kuyruk_ekle(&q, 3); int a, b, c; kuyruk_cikar(&q, &a); kuyruk_cikar(&q, &b); kuyruk_cikar(&q, &c);",expr:'"%d, %d, %d", a, b, c',type:"yaz",expected:"1, 2, 3"},{label:"başa sarma",setup:"Kuyruk q = {0}; for (int i = 0; i < 8; i++) kuyruk_ekle(&q, i); int x, t = 0; for (int i = 0; i < 5; i++) kuyruk_cikar(&q, &x); for (int i = 8; i < 13; i++) kuyruk_ekle(&q, i); while (kuyruk_cikar(&q, &x)) t = t * 2 + x;",expr:"t",type:"int",expected:1522},{label:"boşken çıkarma",setup:"Kuyruk q = {0}; int x = 7;",expr:"kuyruk_cikar(&q, &x) == false && x == 7",type:"bool",expected:!0}],hints:["Başın yeri ve eleman sayısı yeterli: sonun yeri (bas + boyut) % KAP.","Ekle: if (k->boyut == KAP) return false; k->veri[(k->bas + k->boyut) % KAP] = x; k->boyut++;","Çıkar: *x = k->veri[k->bas]; k->bas = (k->bas + 1) % KAP; k->boyut--;"],solution:`#include <stdbool.h>

#define KAP 8
typedef struct {
  int veri[KAP];
  int bas, boyut;
} Kuyruk;

bool kuyruk_ekle(Kuyruk *k, int x) {
  if (k->boyut == KAP) return false;
  k->veri[(k->bas + k->boyut) % KAP] = x;
  k->boyut++;
  return true;
}

bool kuyruk_cikar(Kuyruk *k, int *x) {
  if (k->boyut == 0) return false;
  *x = k->veri[k->bas];
  k->bas = (k->bas + 1) % KAP;
  k->boyut--;
  return true;
}`}),e({id:"c18c2",kind:"Hata Ayıkla",title:"Taşan yığın",fn:"it",prompt:"Bu yığın kapasitesi dolunca da bir eleman daha kabul ediyor ve belleği bozuyor (sanitizer yakalar). Düzelt.",starter:`#include <stdbool.h>

#define KAP 4
typedef struct {
  int veri[KAP];
  int ust;
} Yigin;

bool it(Yigin *y, int x) {
  if (y->ust > KAP) return false;
  y->veri[y->ust++] = x;
  return true;
}

bool cek(Yigin *y, int *x) {
  if (y->ust == 0) return false;
  *x = y->veri[--y->ust];
  return true;
}
`,tests:[{label:"4 kabul, 5. ret",setup:"Yigin y = {0}; int ok = 0; for (int i = 0; i < 5; i++) ok += it(&y, i);",expr:"ok",type:"int",expected:4},{label:"son giren ilk çıkar",setup:"Yigin y = {0}; it(&y, 1); it(&y, 2); it(&y, 3); int a, b; cek(&y, &a); cek(&y, &b);",expr:'"%d, %d", a, b',type:"yaz",expected:"3, 2"}],hints:["Dizinin geçerli indeksleri 0..KAP − 1. ust == KAP olduğunda yazılacak indeks nedir?","Koşul, ust KAP'a eşit olduğunda da reddetmeli.","if (y->ust >= KAP) return false;"],solution:`#include <stdbool.h>

#define KAP 4
typedef struct {
  int veri[KAP];
  int ust;
} Yigin;

bool it(Yigin *y, int x) {
  if (y->ust >= KAP) return false;
  y->veri[y->ust++] = x;
  return true;
}

bool cek(Yigin *y, int *x) {
  if (y->ust == 0) return false;
  *x = y->veri[--y->ust];
  return true;
}`}),e({id:"c18c3",kind:"Yaz",title:"RPN hesap makinesi",fn:"rpn_hesapla",prompt:'`int rpn_hesapla(const char *ifade)` boşlukla ayrılmış ters Lehçe gösterimdeki (`"3 4 + 2 *"`) ifadeyi bir yığınla değerlendirsin. Sayılar negatif olmayan tam sayı; operatörler `+ - * /`.',starter:`#include <ctype.h>

int rpn_hesapla(const char *ifade) {
  int yigin[64];
  int ust = 0;
  
}
`,tests:[{label:'"3 4 + 2 *"',expr:'rpn_hesapla("3 4 + 2 *")',type:"int",expected:14},{label:'"5 1 2 + 4 * + 3 -"',expr:'rpn_hesapla("5 1 2 + 4 * + 3 -")',type:"int",expected:14},{label:'"10 2 /"',expr:'rpn_hesapla("10 2 /")',type:"int",expected:5},{label:'"12 3 - 4 -"',expr:'rpn_hesapla("12 3 - 4 -")',type:"int",expected:5},{label:'"7"',expr:'rpn_hesapla("7")',type:"int",expected:7}],hints:["Sayı görünce yığına it; operatör görünce iki eleman çek, işlemi yap, sonucu it.","Çok basamaklı sayıyı Ders 15'teki gibi biriktir: while (isdigit) n = n * 10 + (*s - '0').","Çekme sırasına dikkat: b = yigin[--ust]; a = yigin[--ust]; sonuç a op b. Sonunda yigin[0] döner."],solution:`#include <ctype.h>

int rpn_hesapla(const char *ifade) {
  int yigin[64];
  int ust = 0;
  for (const char *s = ifade; *s;) {
    if (isdigit((unsigned char)*s)) {
      int n = 0;
      while (isdigit((unsigned char)*s)) n = n * 10 + (*s++ - '0');
      yigin[ust++] = n;
    } else if (*s == '+' || *s == '-' || *s == '*' || *s == '/') {
      int b = yigin[--ust], a = yigin[--ust];
      yigin[ust++] = *s == '+' ? a + b : *s == '-' ? a - b : *s == '*' ? a * b : a / b;
      s++;
    } else s++;
  }
  return yigin[0];
}`})],cards:[{id:"c18k1",q:"Dairesel kuyrukta sonun indeksi nasıl bulunur?",a:"(bas + boyut) % kapasite. Mod, dizinin sonundan başa sarmayı sağlar."},{id:"c18k2",q:"Sabit kapasiteli yığında doluluk koşulu?",a:"ust >= KAP. ust > KAP yazmak bir eleman fazla yazdırır (taşma)."},{id:"c18k3",q:"Ters Lehçe gösterimi neden yığınla kolay değerlendirilir?",a:"Operatör, ihtiyaç duyduğu iki işlenen yığının tepesindeyken gelir; parantez ve öncelik gerekmez."}]},{id:"c19",no:19,language:"c",track:"c2",title:"Matrisler ve bellek düzeni",short:"Matrisler",goal:"İki boyutlu veriyi bellekte yerleştir: satır öncelikli diziler, dinamik matrisler ve yapı hizalaması.",concepts:["satır öncelikli sıra","int ** ve tek blok","matris çarpımı","padding (hizalama)"],predict:{lang:"c",code:`#include <stdio.h>

struct A { char a; int b; char c; };
struct B { int b; char a; char c; };

int main(void) {
  printf("%zu %zu\\n", sizeof(struct A), sizeof(struct B));
  return 0;
}`,options:["6 6","12 8","12 12","8 8"],answer:1,why:"int 4 baytlık sınırda hizalanmak ister. A'da char'dan sonra 3 bayt boşluk, sondaki char'dan sonra yine 3 bayt dolgu: 12. B'de iki char yan yana durur, yalnızca 2 bayt dolgu: 8. Alanların sırası bellek boyutunu değiştirir."},example:{title:"Matrisi tek dizide tutmak",lang:"c",code:`#include <stdio.h>

int main(void) {
  int n = 3;
  int m[9];
  for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++)
      m[i * n + j] = i * 10 + j;
  printf("m[2][1] = %d\\n", m[2 * n + 1]);
  return 0;
}`,steps:[{lines:[5],text:"n × n matris, n² elemanlı tek bir dizide satır satır saklanır (satır öncelikli)."},{lines:[8],text:"(i, j) elemanının indeksi: i * n + j. Bellekte bitişik olduğu için önbelleğe dost ve tek malloc yeter."},{lines:[9],text:"Çıktı: m[2][1] = 21."}]},challenges:[e({id:"c19c1",kind:"Yaz",title:"Dinamik matris",fn:"matris_olustur",prompt:"`int **matris_olustur(int satir, int sutun)` sıfırlarla dolu bir matris ayırsın (`m[i][j]` ile erişilebilir). `void matris_sil(int **m, int satir)` tüm belleği geri versin.",starter:`#include <stdlib.h>

int **matris_olustur(int satir, int sutun) {
  
}

void matris_sil(int **m, int satir) {
  
}
`,tests:[{label:"sıfırla başlar",setup:"int **m = matris_olustur(3, 4);",expr:"m[0][0] + m[2][3]",type:"int",expected:0},{label:"yazılabilir",setup:"int **m = matris_olustur(3, 4); m[2][3] = 7; m[1][0] = 5;",expr:'"m[2][3] = %d, m[1][0] = %d", m[2][3], m[1][0]',type:"yaz",expected:"m[2][3] = 7, m[1][0] = 5"},{label:"sızıntı yok",setup:"long once = kd_ayrilan; int **m = matris_olustur(50, 20); matris_sil(m, 50);",expr:"kd_ayrilan - once",type:"long",expected:0}],hints:["Önce satır işaretçileri için bir dizi, sonra her satır için ayrı bir blok.","int **m = malloc(satir * sizeof *m); her satır: m[i] = calloc(sutun, sizeof **m);","Silerken önce satırları, en son satır dizisini free et."],solution:`#include <stdlib.h>

int **matris_olustur(int satir, int sutun) {
  int **m = malloc(satir * sizeof *m);
  if (!m) return NULL;
  for (int i = 0; i < satir; i++) {
    m[i] = calloc(sutun, sizeof **m);
    if (!m[i]) {
      while (i--) free(m[i]);
      free(m);
      return NULL;
    }
  }
  return m;
}

void matris_sil(int **m, int satir) {
  if (!m) return;
  for (int i = 0; i < satir; i++) free(m[i]);
  free(m);
}`}),e({id:"c19c2",kind:"Yaz",title:"Matris çarpımı",fn:"carp",prompt:"`void carp(const int *a, const int *b, int *c, int n)` n × n matrisleri (satır öncelikli, tek dizi) çarpıp sonucu `c`'ye yazsın.",starter:`void carp(const int *a, const int *b, int *c, int n) {
  
}
`,tests:[{label:"2 × 2",setup:"int a[] = {1, 2, 3, 4}, b[] = {5, 6, 7, 8}, c[4]; carp(a, b, c, 2);",expr:'"{%d, %d, %d, %d}", c[0], c[1], c[2], c[3]',type:"yaz",expected:"{19, 22, 43, 50}"},{label:"birim matris",setup:"int a[] = {1, 0, 0, 0, 1, 0, 0, 0, 1}, b[] = {9, 8, 7, 6, 5, 4, 3, 2, 1}, c[9]; carp(a, b, c, 3);",expr:'"{%d, %d, %d, %d, %d, %d, %d, %d, %d}", c[0], c[1], c[2], c[3], c[4], c[5], c[6], c[7], c[8]',type:"yaz",expected:"{9, 8, 7, 6, 5, 4, 3, 2, 1}"},{label:"c başlangıçta çöp olsa da doğru",setup:"int a[] = {2}, b[] = {3}, c[1] = {99}; carp(a, b, c, 1);",expr:"c[0]",type:"int",expected:6}],hints:["c[i][j] = Σ a[i][k] · b[k][j]. Tek dizide (i, j) → i * n + j.","Üç iç içe döngü; toplamı her (i, j) için sıfırdan başlat.","int t = 0; for (k) t += a[i * n + k] * b[k * n + j]; c[i * n + j] = t;"],solution:`void carp(const int *a, const int *b, int *c, int n) {
  for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++) {
      int t = 0;
      for (int k = 0; k < n; k++) t += a[i * n + k] * b[k * n + j];
      c[i * n + j] = t;
    }
}`}),e({id:"c19c3",kind:"Yaz",title:"Yerinde transpoze",fn:"transpoze",prompt:"`void transpoze(int *m, int n)` n × n matrisin satır ve sütunlarını **yerinde** (ek dizi olmadan) yer değiştirsin.",starter:`void transpoze(int *m, int n) {
  
}
`,tests:[{label:"2 × 2",setup:"int m[] = {1, 2, 3, 4}; transpoze(m, 2);",expr:'"{%d, %d, %d, %d}", m[0], m[1], m[2], m[3]',type:"yaz",expected:"{1, 3, 2, 4}"},{label:"3 × 3",setup:"int m[] = {1, 2, 3, 4, 5, 6, 7, 8, 9}; transpoze(m, 3);",expr:'"{%d, %d, %d, %d, %d, %d, %d, %d, %d}", m[0], m[1], m[2], m[3], m[4], m[5], m[6], m[7], m[8]',type:"yaz",expected:"{1, 4, 7, 2, 5, 8, 3, 6, 9}"},{label:"iki kez transpoze = kendisi",setup:"int m[] = {1, 2, 3, 4, 5, 6, 7, 8, 9}; transpoze(m, 3); transpoze(m, 3);",expr:'"{%d, %d, %d, %d, %d, %d, %d, %d, %d}", m[0], m[1], m[2], m[3], m[4], m[5], m[6], m[7], m[8]',type:"yaz",expected:"{1, 2, 3, 4, 5, 6, 7, 8, 9}"}],hints:["Köşegenin yalnızca bir tarafını dolaş; yoksa her çifti iki kez takas edip başa dönersin.","for (i) for (j = i + 1; j < n; j++) takas(m[i * n + j], m[j * n + i])","int t = m[i * n + j]; m[i * n + j] = m[j * n + i]; m[j * n + i] = t;"],solution:`void transpoze(int *m, int n) {
  for (int i = 0; i < n; i++)
    for (int j = i + 1; j < n; j++) {
      int t = m[i * n + j];
      m[i * n + j] = m[j * n + i];
      m[j * n + i] = t;
    }
}`})],cards:[{id:"c19k1",q:"Satır öncelikli düzende (i, j) elemanının indeksi?",a:"i * sütun_sayısı + j."},{id:"c19k2",q:"struct'ta padding neden oluşur?",a:"İşlemci, türleri kendi boyutlarının katı olan adreslerde okumak ister; derleyici alanlar arasına dolgu baytları ekler."},{id:"c19k3",q:"int ** matrisi ile tek blok matrisin farkı?",a:"int ** her satırı ayrı ayırır (satır başına malloc, bellekte dağınık); tek blok bitişiktir, tek malloc/free ve önbellek dostudur."}]},{id:"c20",no:20,language:"c",track:"c2",title:"Mini proje: metin istatistiği",short:"Metin aracı",goal:"Standart girdiden metin okuyan, sayan ve sıralayan küçük bir komut satırı aracı yaz: wc ve sort'un kardeşi.",concepts:["getchar ve EOF","kelime tablosu","qsort ile sıralama","komut satırı aracı"],predict:{lang:"c",code:`#include <stdio.h>

int main(void) {
  int c, n = 0;
  while ((c = getchar()) != EOF) n++;
  printf("%d\\n", n);
  return 0;
}
/* Girdi yok (boş standart girdi). Çıktı ne olur? */`,options:["0","-1","Program sonsuza dek bekler","Derleme hatası"],answer:0,why:"getchar, girdi bitince EOF döndürür ve döngü hiç dönmez: 0. c'nin int olması önemli: char olsaydı EOF (−1) ile geçerli bir bayt karışabilirdi."},example:{title:"Karakter karakter okumak",lang:"c",code:`#include <stdio.h>
#include <ctype.h>

int main(void) {
  int c, harf = 0, rakam = 0;
  const char *girdi = "QUAGEN 2026, C ile.";
  for (const char *p = girdi; (c = (unsigned char)*p); p++) {
    if (isalpha(c)) harf++;
    else if (isdigit(c)) rakam++;
  }
  printf("%d harf, %d rakam\\n", harf, rakam);
  return 0;
}`,steps:[{lines:[5],text:"Okunan karakteri int'te tut: getchar EOF'u (−1) da döndürebilir."},{lines:[7,8,9],text:"ctype.h ile karakter sınıflandır. Görevlerde aynı döngüyü while ((c = getchar()) != EOF) ile standart girdiden kuracaksın."},{lines:[11],text:"Çıktı: 10 harf, 4 rakam."}]},challenges:[e({id:"c20c1",kind:"Yaz",title:"Kendi wc'n",fn:"main",mode:"stdout",prompt:"Standart girdinin tamamını oku ve üç satır yazdır: `satir: X` (satır sonu sayısı), `kelime: Y` (boşluklarla ayrılmış), `karakter: Z` (bayt sayısı).",starter:`#include <stdio.h>
#include <ctype.h>
#include <stdbool.h>

int main(void) {
  
  return 0;
}
`,tests:[{label:"iki satır",stdin:`merhaba dunya
kodera
`,stdout:`satir: 2
kelime: 3
karakter: 21`},{label:"fazla boşluk",stdin:`  a   b

c
`,stdout:`satir: 3
kelime: 3
karakter: 11`},{label:"boş girdi",stdin:"",stdout:`satir: 0
kelime: 0
karakter: 0`}],hints:["Tek bir while ((c = getchar()) != EOF) döngüsünde üç sayacı birlikte güncelle.","Her karakter: karakter++; '\\n' ise satir++. Kelimeler için Ders 15'teki 'içinde mi' durumu.",'Döngüden sonra printf("satir: %d\\nkelime: %d\\nkarakter: %d\\n", …);'],solution:`#include <stdio.h>
#include <ctype.h>
#include <stdbool.h>

int main(void) {
  int c, satir = 0, kelime = 0, karakter = 0;
  bool icinde = false;
  while ((c = getchar()) != EOF) {
    karakter++;
    if (c == '\\n') satir++;
    if (isspace(c)) icinde = false;
    else if (!icinde) { icinde = true; kelime++; }
  }
  printf("satir: %d\\nkelime: %d\\nkarakter: %d\\n", satir, kelime, karakter);
  return 0;
}`}),e({id:"c20c2",kind:"Yaz",title:"En sık kelime",fn:"main",mode:"stdout",prompt:"Girdideki kelimeleri (yalnızca harf dizileri, küçük harfe çevrilmiş) say ve en sık geçeni `kelime adet` olarak yazdır. Eşitlikte alfabetik olarak önce gelen. Girdide en fazla 1000 farklı kelime, her biri en fazla 31 harf.",starter:`#include <stdio.h>
#include <ctype.h>
#include <string.h>

typedef struct {
  char k[32];
  int n;
} Sayac;

int main(void) {
  static Sayac s[1000];
  int adet = 0;
  
  return 0;
}
`,tests:[{label:"noktalama ve büyük harf",stdin:`Kod yaz. Kod oku, kod test et
`,stdout:"kod 3"},{label:"eşitlikte alfabetik",stdin:`zeytin elma zeytin elma armut
`,stdout:"elma 2"},{label:"tek kelime",stdin:`merhaba
`,stdout:"merhaba 1"}],hints:["Önce kelimeyi bir tampona harf harf topla; harf olmayan karakter kelimeyi bitirir.","Kelime bitince tabloda ara (strcmp); varsa n++, yoksa yeni satır ekle.","Sonunda tabloyu dolaşıp en büyük n'i bul; eşitse strcmp ile alfabetik olarak küçüğü seç. Son kelimeyi EOF'ta da işlemeyi unutma."],solution:`#include <stdio.h>
#include <ctype.h>
#include <string.h>

typedef struct {
  char k[32];
  int n;
} Sayac;

static void ekle(Sayac *s, int *adet, const char *k) {
  for (int i = 0; i < *adet; i++)
    if (strcmp(s[i].k, k) == 0) { s[i].n++; return; }
  if (*adet == 1000) return;
  strcpy(s[*adet].k, k);
  s[*adet].n = 1;
  (*adet)++;
}

int main(void) {
  static Sayac s[1000];
  int adet = 0, c, u = 0;
  char buf[32];
  do {
    c = getchar();
    if (c != EOF && isalpha(c)) {
      if (u < 31) buf[u++] = (char)tolower(c);
    } else if (u > 0) {
      buf[u] = '\\0';
      ekle(s, &adet, buf);
      u = 0;
    }
  } while (c != EOF);
  if (adet == 0) return 0;
  int en = 0;
  for (int i = 1; i < adet; i++)
    if (s[i].n > s[en].n || (s[i].n == s[en].n && strcmp(s[i].k, s[en].k) < 0)) en = i;
  printf("%s %d\\n", s[en].k, s[en].n);
  return 0;
}`}),e({id:"c20c3",kind:"Yaz",title:"İlk üç kelime",fn:"main",mode:"stdout",prompt:"En sık geçen **ilk üç** kelimeyi her satıra `kelime adet` olarak yazdır: adede göre azalan, eşitlikte alfabetik. `qsort` ve bir karşılaştırıcı kullan.",starter:`#include <stdio.h>
#include <stdlib.h>
#include <ctype.h>
#include <string.h>

typedef struct {
  char k[32];
  int n;
} Sayac;

int main(void) {
  static Sayac s[1000];
  int adet = 0;
  
  return 0;
}
`,tests:[{label:"sıralama",stdin:`a b a c b a d
`,stdout:`a 3
b 2
c 1`},{label:"eşitlikler",stdin:`kiraz elma kiraz elma muz armut
`,stdout:`elma 2
kiraz 2
armut 1`},{label:"üçten az kelime",stdin:`Tek tek
`,stdout:"tek 2"},{label:"qsort kullanılmış",codeMatch:"qsort\\s*\\(",codeHint:"qsort"}],hints:["Saymayı önceki görevdeki gibi yap.","Karşılaştırıcı: önce n'e göre azalan, eşitse strcmp ile artan.","int kars(const void *a, const void *b) { const Sayac *x = a, *y = b; if (x->n != y->n) return y->n - x->n; return strcmp(x->k, y->k); } — sonra ilk min(3, adet) satırı yazdır."],solution:`#include <stdio.h>
#include <stdlib.h>
#include <ctype.h>
#include <string.h>

typedef struct {
  char k[32];
  int n;
} Sayac;

static void ekle(Sayac *s, int *adet, const char *k) {
  for (int i = 0; i < *adet; i++)
    if (strcmp(s[i].k, k) == 0) { s[i].n++; return; }
  if (*adet == 1000) return;
  strcpy(s[*adet].k, k);
  s[*adet].n = 1;
  (*adet)++;
}

static int kars(const void *a, const void *b) {
  const Sayac *x = a, *y = b;
  if (x->n != y->n) return (x->n < y->n) - (x->n > y->n);
  return strcmp(x->k, y->k);
}

int main(void) {
  static Sayac s[1000];
  int adet = 0, c, u = 0;
  char buf[32];
  do {
    c = getchar();
    if (c != EOF && isalpha(c)) {
      if (u < 31) buf[u++] = (char)tolower(c);
    } else if (u > 0) {
      buf[u] = '\\0';
      ekle(s, &adet, buf);
      u = 0;
    }
  } while (c != EOF);
  qsort(s, adet, sizeof s[0], kars);
  for (int i = 0; i < adet && i < 3; i++) printf("%s %d\\n", s[i].k, s[i].n);
  return 0;
}`})],cards:[{id:"c20k1",q:"getchar'ın sonucu neden int değişkende tutulur?",a:"EOF (genellikle −1) ile geçerli bayt değerlerini ayırt edebilmek için."},{id:"c20k2",q:"Çok ölçütlü qsort karşılaştırıcısı nasıl yazılır?",a:"Önce birinci ölçütü karşılaştır; eşitse ikinci ölçüte geç (ör. adet azalan, sonra ad artan)."},{id:"c20k3",q:"Akışı okurken son kelimeyi kaçırmamak için?",a:"EOF'ta da 'bekleyen kelime var mı' kontrolü yap (do-while ya da döngü sonrası ek işlem)."}]}];window.KD_CURRICULUM=(window.KD_CURRICULUM||[]).concat(s)})();
;
/* assets/js/curriculum-py.js */
(function(){const e=(r,...l)=>String.raw(r,...l).replace(/^\n/,"").replace(/\s+$/,"")+`
`,a=r=>Object.assign({lang:"py"},r),i=[{id:"py1",no:1,language:"py",track:"py",title:"print, değişkenler ve f-string",short:"print & değişkenler",goal:"Ekrana yaz, değerleri isimlerle sakla, kullanıcıdan girdi al ve metinleri f-string ile biçimlendir.",concepts:["print()","değişken ve atama","int, float, str","input() ve int()","f-string"],predict:{lang:"py",code:e`
print("3" + "4", 3 + 4)
`,options:["34 7","7 7","34 34","Hata verir"],answer:0,why:'Tırnak içindeki "3" bir metindir (str); iki metni + ile toplamak onları uç uca ekler: "34". 3 + 4 ise sayı toplamıdır: 7. print, virgülle verilen değerleri arada bir boşlukla yazar.'},example:{title:"Kullanıcıyı selamlayan program",lang:"py",code:e`
ad = "Deniz"
yas = 19
boy = 1.74

print("Merhaba", ad)
print(f"{ad} {yas} yaşında, boyu {boy} m.")
print(f"5 yıl sonra {yas + 5} yaşında olacak.")
print(type(yas).__name__, type(boy).__name__, type(ad).__name__)
`,steps:[{lines:[1,2,3],text:"Değişken, bir değere verilen addır. Türü yazmazsın; Python değerden anlar: metin (str), tam sayı (int), ondalıklı sayı (float)."},{lines:[5],text:"print birden çok değeri virgülle alır ve aralarına boşluk koyar."},{lines:[6,7],text:"f-string: tırnaktan önce f yazarsan süslü parantez içindeki her ifade hesaplanıp metne yerleştirilir."},{lines:[8],text:"type() bir değerin türünü söyler. Çıktı: int float str."}]},challenges:[a({id:"py1c1",kind:"Hata Ayıkla",title:"İlk program",fn:"main",mode:"stdout",prompt:"Program ekrana tam olarak `Merhaba, QUAGEN!` yazmalı ama çalışmıyor. Hatayı bul ve düzelt.",starter:e`
Print("Merhaba, QUAGEN!")
`,tests:[{label:"çıktı",stdin:"",stdout:"Merhaba, QUAGEN!"}],hints:["Hata mesajı hangi ismin tanımlı olmadığını söylüyor?","Python büyük/küçük harfe duyarlıdır: Print ile print farklı isimlerdir.","Yalnızca ilk harfi küçült; tırnakların içindeki metne dokunma."],solution:e`
print("Merhaba, QUAGEN!")
`}),a({id:"py1c2",kind:"Yaz",title:"Yaş hesaplayıcı",fn:"main",mode:"stdout",prompt:"Kullanıcıdan önce adını, sonra yaşını al (`input()`). Ekrana `Merhaba Ece, 10 yıl sonra 30 yaşında olacaksın.` biçiminde yaz.",starter:e`
ad = input()
yas = input()
`,tests:[{label:"Ece, 20",stdin:`Ece
20
`,stdout:"Merhaba Ece, 10 yıl sonra 30 yaşında olacaksın."},{label:"Mert, 7",stdin:`Mert
7
`,stdout:"Merhaba Mert, 10 yıl sonra 17 yaşında olacaksın."}],hints:["input() her zaman metin (str) döndürür. Metne 10 eklemeye çalışırsan ne olur?","Metni sayıya çevirmek için int() kullan: yas = int(input())",'print(f"Merhaba {ad}, 10 yıl sonra {yas + 10} yaşında olacaksın.")'],solution:e`
ad = input()
yas = int(input())
print(f"Merhaba {ad}, 10 yıl sonra {yas + 10} yaşında olacaksın.")
`}),a({id:"py1c3",kind:"Yaz",title:"Ortalama",fn:"ortalama",prompt:"`ortalama(a, b, c)` üç sayının ortalamasını **virgülden sonra 2 basamağa yuvarlanmış** olarak döndürsün (`round`).",starter:e`
def ortalama(a, b, c):
    pass
`,tests:[{label:"ortalama(1, 2, 3)",expr:"ortalama(1, 2, 3)",expected:2},{label:"ortalama(70, 85, 90)",expr:"ortalama(70, 85, 90)",expected:81.67},{label:"ortalama(0.1, 0.2, 0.3)",expr:"ortalama(0.1, 0.2, 0.3)",expected:.2}],hints:["Ortalama: toplam bölü adet.","Python'da / her zaman ondalıklı sonuç verir: 7 / 2 = 3.5.","return round((a + b + c) / 3, 2)"],solution:e`
def ortalama(a, b, c):
    return round((a + b + c) / 3, 2)
`})],cards:[{id:"py1k1",q:"input() hangi türde değer döndürür?",a:"Her zaman str (metin). Sayı gerekiyorsa int() ya da float() ile dönüştürülür."},{id:"py1k2",q:"f-string nedir?",a:'f"..." biçimindeki metin; süslü parantez içindeki ifadeler hesaplanıp yerine konur: f"{a + 1}".'},{id:"py1k3",q:"7 / 2 ve 7 // 2 farkı?",a:"/ ondalıklı bölme (3.5), // tam sayı bölmesi (3)."}]},{id:"py2",no:2,language:"py",track:"py",title:"Koşullar ve doğruluk değerleri",short:"Koşullar",goal:"Programın karar vermesini sağla: if / elif / else, mantıksal işleçler ve Python'un doğruluk kuralları.",concepts:["if, elif, else","and, or, not","karşılaştırma zinciri","doğru/yanlış sayılan değerler","girinti"],predict:{lang:"py",code:e`
print(bool(""), bool("0"), bool([]))
`,options:["False True False","False False False","True True False","False True True"],answer:0,why:`Boş metin, boş liste, 0 ve None yanlış (False) sayılır. "0" ise boş olmayan bir metindir, içeriği önemli değil: True. Bu yüzden if liste: yazmak 'liste boş değilse' demektir.`},example:{title:"Bilet fiyatı",lang:"py",code:e`
yas = 15
ogrenci = True

if yas < 7:
    fiyat = 0
elif 7 <= yas < 18 or ogrenci:
    fiyat = 20
else:
    fiyat = 40

print(f"Bilet: {fiyat} TL")
`,steps:[{lines:[4,5],text:"Koşul satırı iki noktayla (:) biter; altındaki blok 4 boşluk içeride yazılır. Girinti Python'da süs değil, söz dizimidir."},{lines:[6],text:"Python karşılaştırmaları zincirleyebilir: 7 <= yas < 18. or, iki koşuldan biri doğruysa doğrudur."},{lines:[6,8],text:"Koşullar yukarıdan aşağı denenir; ilk doğru olan çalışır, diğerlerine bakılmaz."},{lines:[11],text:"Çıktı: Bilet: 20 TL."}]},challenges:[a({id:"py2c1",kind:"Hata Ayıkla",title:"Herkes D aldı",fn:"harf_notu",prompt:"`harf_notu(puan)` 90+ için A, 80+ B, 70+ C, 60+ D, altı F döndürmeli. 95 alan öğrenciye bile D veriyor. Neden? Düzelt.",starter:e`
def harf_notu(puan):
    if puan >= 60:
        return "D"
    elif puan >= 70:
        return "C"
    elif puan >= 80:
        return "B"
    elif puan >= 90:
        return "A"
    else:
        return "F"
`,tests:[{label:"95",expr:"harf_notu(95)",expected:"A"},{label:"80",expr:"harf_notu(80)",expected:"B"},{label:"79",expr:"harf_notu(79)",expected:"C"},{label:"60",expr:"harf_notu(60)",expected:"D"},{label:"12",expr:"harf_notu(12)",expected:"F"}],hints:["95 için koşullar hangi sırayla denenir? İlk doğru olan hangisi?","Daha dar koşul (>= 90) daha geniş koşuldan (>= 60) önce gelmeli.","Sırayı tersine çevir: önce 90, sonra 80, 70, 60."],solution:e`
def harf_notu(puan):
    if puan >= 90:
        return "A"
    elif puan >= 80:
        return "B"
    elif puan >= 70:
        return "C"
    elif puan >= 60:
        return "D"
    else:
        return "F"
`}),a({id:"py2c2",kind:"Yaz",title:"Artık yıl",fn:"artik_yil",prompt:"`artik_yil(yil)`: 4'e bölünen yıllar artıktır; ama 100'e bölünenler değildir; 400'e bölünenler yine artıktır. True/False döndür.",starter:e`
def artik_yil(yil):
    pass
`,tests:[{label:"2024",expr:"artik_yil(2024)",expected:!0},{label:"2023",expr:"artik_yil(2023)",expected:!1},{label:"1900",expr:"artik_yil(1900)",expected:!1},{label:"2000",expr:"artik_yil(2000)",expected:!0}],hints:["Bölünebilirlik: yil % 4 == 0.","Üç kuralı and / or ile tek ifadede birleştirebilirsin.","return yil % 4 == 0 and (yil % 100 != 0 or yil % 400 == 0)"],solution:e`
def artik_yil(yil):
    return yil % 4 == 0 and (yil % 100 != 0 or yil % 400 == 0)
`}),a({id:"py2c3",kind:"Yaz",title:"FizzBuzz",fn:"fizzbuzz",prompt:'`fizzbuzz(n)`: 3\'e bölünüyorsa `"Fizz"`, 5\'e bölünüyorsa `"Buzz"`, ikisine de bölünüyorsa `"FizzBuzz"`, hiçbirine bölünmüyorsa sayının kendisini metin olarak döndürsün.',starter:e`
def fizzbuzz(n):
    pass
`,tests:[{label:"3",expr:"fizzbuzz(3)",expected:"Fizz"},{label:"10",expr:"fizzbuzz(10)",expected:"Buzz"},{label:"30",expr:"fizzbuzz(30)",expected:"FizzBuzz"},{label:"7",expr:"fizzbuzz(7)",expected:"7"}],hints:["En özel durum (hem 3 hem 5) önce kontrol edilmeli.","15'e bölünmek, hem 3'e hem 5'e bölünmek demektir.","Son durumda str(n) döndür."],solution:e`
def fizzbuzz(n):
    if n % 15 == 0:
        return "FizzBuzz"
    if n % 3 == 0:
        return "Fizz"
    if n % 5 == 0:
        return "Buzz"
    return str(n)
`})],cards:[{id:"py2k1",q:"Python'da yanlış (False) sayılan değerler?",a:'False, None, 0, 0.0, boş metin "", boş liste [], boş sözlük {}, boş küme set().'},{id:"py2k2",q:"if / elif zincirinde koşulların sırası neden önemli?",a:"İlk doğru koşul çalışır, diğerleri denenmez. Dar koşullar geniş olanlardan önce yazılmalı."},{id:"py2k3",q:"Python'da blokları ne belirler?",a:"İki nokta (:) ve ardından gelen girinti (genellikle 4 boşluk). Süslü parantez kullanılmaz."}]},{id:"py3",no:3,language:"py",track:"py",title:"Döngüler: for, range ve while",short:"Döngüler",goal:"Bir işi tekrar ettir: range ile sayarak, while ile koşul bitene kadar; break ve tam sayı bölmesiyle birlikte.",concepts:["for ve range(baş, son, adım)","while","break ve continue","// ve %"],predict:{lang:"py",code:e`
for i in range(1, 10, 3):
    print(i, end=" ")
`,options:["1 4 7","1 4 7 10","1 2 3","3 6 9"],answer:0,why:`range(1, 10, 3): 1'den başla, 3'er artır, 10'a ulaşmadan dur. Bitiş değeri hiçbir zaman dahil değildir: 1, 4, 7. end=" " satır sonu yerine boşluk yazar.`},example:{title:"Bir sayının basamakları",lang:"py",code:e`
n = 4096
basamaklar = 0
while n > 0:
    son = n % 10
    print("son basamak:", son)
    n = n // 10
    basamaklar += 1
print("toplam", basamaklar, "basamak")
`,steps:[{lines:[3],text:"while, koşul doğru olduğu sürece tekrar eder. Koşulu bir gün yanlış yapacak bir şey olmalı; yoksa döngü sonsuza dek sürer."},{lines:[4],text:"n % 10 bölümden kalan: sayının son basamağı."},{lines:[6],text:"n // 10 tam sayı bölmesi: son basamağı atar. / kullansaydın 409.6 gibi ondalıklı sayılar elde ederdin."},{lines:[8],text:"Çıktı sondan başa 6, 9, 0, 4 ve 'toplam 4 basamak'."}]},challenges:[a({id:"py3c1",kind:"Yaz",title:"Faktöriyel",fn:"faktoriyel",prompt:"`faktoriyel(n)` n! = 1 · 2 · … · n değerini bir `for` döngüsüyle hesaplasın. 0! = 1. (`math` modülünü kullanma.)",starter:e`
def faktoriyel(n):
    pass
`,tests:[{label:"0",expr:"faktoriyel(0)",expected:1},{label:"5",expr:"faktoriyel(5)",expected:120},{label:"20",expr:"faktoriyel(20)",expected:243290200817664e4},{label:"math kullanılmadı",codeNot:"math",codeHint:"döngüyle hesapla"}],hints:["Sonucu 1'den başlat; çarpmada etkisiz eleman 1'dir.","range(1, n + 1) 1'den n'ye kadar sayar.","for i in range(2, n + 1): sonuc *= i"],solution:e`
def faktoriyel(n):
    sonuc = 1
    for i in range(2, n + 1):
        sonuc *= i
    return sonuc
`}),a({id:"py3c2",kind:"Hata Ayıkla",title:"Garip basamak toplamı",fn:"basamak_toplami",prompt:"`basamak_toplami(n)` bir sayının basamaklarını toplamalı (1234 → 10), ama sonuç ondalıklı ve yanlış çıkıyor. Düzelt.",starter:e`
def basamak_toplami(n):
    toplam = 0
    while n > 0:
        toplam += n % 10
        n = n / 10
    return toplam
`,tests:[{label:"1234",expr:"basamak_toplami(1234)",expected:10},{label:"9",expr:"basamak_toplami(9)",expected:9},{label:"1000001",expr:"basamak_toplami(1000001)",expected:2},{label:"0",expr:"basamak_toplami(0)",expected:0},{label:"sonuç tam sayı",expr:"type(basamak_toplami(55)).__name__",expected:"int"}],hints:["KAM'in anlattığı örnekteki programla karşılaştır: hangi bölme işleci farklı?","`/` her zaman `float` verir; 123 / 10 = 12.3 olur ve son basamak 2.3 gibi çıkar.","n = n // 10"],solution:e`
def basamak_toplami(n):
    toplam = 0
    while n > 0:
        toplam += n % 10
        n = n // 10
    return toplam
`}),a({id:"py3c3",kind:"Yaz",title:"Asal mı?",fn:"asal_mi",prompt:"`asal_mi(n)` n asal ise True döndürsün. Bölenleri yalnızca √n'e kadar dene; büyük sayılarda da hızlı olmalı.",starter:e`
def asal_mi(n):
    pass
`,tests:[{label:"1",expr:"asal_mi(1)",expected:!1},{label:"2",expr:"asal_mi(2)",expected:!0},{label:"91",expr:"asal_mi(91)",expected:!1},{label:"97",expr:"asal_mi(97)",expected:!0},{label:"1000000007 (hızlı olmalı)",expr:"asal_mi(1000000007)",expected:!0}],hints:["2'den küçük sayılar asal değildir.","n'nin √n'den büyük bir böleni varsa, √n'den küçük bir eşi de vardır.","i = 2; while i * i <= n: if n % i == 0: return False; i += 1 — sonunda return True."],solution:e`
def asal_mi(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True
`})],cards:[{id:"py3k1",q:"range(2, 10, 2) hangi sayıları üretir?",a:"2, 4, 6, 8. Bitiş değeri (10) dahil değildir."},{id:"py3k2",q:"Bir sayının son basamağı ve son basamağı atılmış hâli?",a:"n % 10 ve n // 10."},{id:"py3k3",q:"break ve continue farkı?",a:"break döngüden tamamen çıkar; continue bu turu bırakıp bir sonraki tura geçer."}]},{id:"py4",no:4,language:"py",track:"py",title:"Fonksiyonlar ve parametreler",short:"Fonksiyonlar",goal:"Tekrar eden işi isimlendir: varsayılan ve isimli parametreler, birden fazla değer döndürmek ve değiştirilebilir varsayılan tuzağı.",concepts:["def ve return","varsayılan parametre","isimli argüman","demet (tuple) döndürme","değiştirilebilir varsayılan"],predict:{lang:"py",code:e`
def f(x, y=2):
    return x * y

print(f(3), f(3, y=4))
`,options:["6 12","6 6","5 7","Hata verir"],answer:0,why:"y verilmezse varsayılan değeri 2 kullanılır: 3 · 2 = 6. İkinci çağrıda y=4 isimli argümanla verilmiş: 3 · 4 = 12."},example:{title:"Birden çok değer döndürmek",lang:"py",code:e`
def istatistik(sayilar):
    toplam = sum(sayilar)
    return toplam, toplam / len(sayilar)

t, ort = istatistik([4, 8, 6])
print("toplam:", t, "ortalama:", ort)

def selamla(ad, selam="Merhaba", unlem=True):
    return f"{selam}, {ad}" + ("!" if unlem else ".")

print(selamla("Ada"), selamla("Linus", unlem=False))
`,steps:[{lines:[3],text:"Virgülle ayrılmış değerler bir demet (tuple) olarak döner."},{lines:[5],text:"Demet açma: dönen iki değer iki değişkene sırayla atanır."},{lines:[8],text:"Varsayılan değerli parametreler sona yazılır ve çağrıda atlanabilir."},{lines:[11],text:"İsimli argümanla (unlem=False) aradaki parametreleri atlayabilirsin. Çıktı: Merhaba, Ada! Merhaba, Linus."}]},challenges:[a({id:"py4c1",kind:"Yaz",title:"Esnek selam",fn:"selamla",prompt:'`selamla(ad, selam="Merhaba")` `"Merhaba, Ada!"` biçiminde metin döndürsün. `selam` verilirse onu kullansın.',starter:e`
def selamla(ad):
    pass
`,tests:[{label:'selamla("Ada")',expr:'selamla("Ada")',expected:"Merhaba, Ada!"},{label:'selamla("Ada", "Günaydın")',expr:'selamla("Ada", "Günaydın")',expected:"Günaydın, Ada!"},{label:'selamla(selam="Selam", ad="Can")',expr:'selamla(selam="Selam", ad="Can")',expected:"Selam, Can!"}],hints:["İmzaya ikinci, varsayılan değerli bir parametre ekle.",'def selamla(ad, selam="Merhaba"):','return f"{selam}, {ad}!"'],solution:e`
def selamla(ad, selam="Merhaba"):
    return f"{selam}, {ad}!"
`}),a({id:"py4c2",kind:"Yaz",title:"En küçük ve en büyük",fn:"min_maks",prompt:"`min_maks(sayilar)` boş olmayan bir listenin en küçük ve en büyük elemanını `(en_kucuk, en_buyuk)` demeti olarak döndürsün. `min`, `max` ve `sorted` kullanmadan, listeyi **bir kez** dolaşarak.",starter:e`
def min_maks(sayilar):
    pass
`,tests:[{label:"[3, 1, 4, 1, 5]",expr:"min_maks([3, 1, 4, 1, 5])",expected:[1,5]},{label:"[-2]",expr:"min_maks([-2])",expected:[-2,-2]},{label:"[7, -7, 0]",expr:"min_maks([7, -7, 0])",expected:[-7,7]},{label:"demet döner",expr:"type(min_maks([1, 2])).__name__",expected:"tuple"},{label:"hazır fonksiyon yok",codeNot:"\\b(min|max|sorted)\\s*\\(|\\.sort\\(",codeHint:"tek geçişte kendin bul"}],hints:["İki değişkeni ilk elemanla başlat.","Her elemanı ikisiyle karşılaştır ve gerekirse güncelle.","return kucuk, buyuk"],solution:e`
def min_maks(sayilar):
    kucuk = buyuk = sayilar[0]
    for x in sayilar:
        if x < kucuk:
            kucuk = x
        if x > buyuk:
            buyuk = x
    return kucuk, buyuk
`}),a({id:"py4c3",kind:"Hata Ayıkla",title:"Hafızalı liste",fn:"ekle",prompt:"`ekle(oge, liste=None)` öğeyi listeye ekleyip listeyi döndürmeli; liste verilmezse **yeni** bir liste kullanmalı. Ama iki ayrı çağrı aynı listeyi paylaşıyor. Neden? Düzelt.",starter:e`
def ekle(oge, liste=[]):
    liste.append(oge)
    return liste
`,tests:[{label:"ilk çağrı",expr:"ekle(1)",expected:[1]},{label:"iki ayrı çağrı birbirini etkilemez",setup:`a = ekle(1)
b = ekle(2)`,expr:"[a, b]",expected:[[1],[2]]},{label:"verilen listeye ekler",setup:`x = [9]
ekle(8, x)`,expr:"x",expected:[9,8]}],hints:["Varsayılan değer fonksiyon tanımlanırken bir kez oluşturulur, her çağrıda değil.","Değiştirilebilir (liste, sözlük) varsayılanlar bu yüzden tehlikelidir. Varsayılanı None yap.","if liste is None: liste = []"],solution:e`
def ekle(oge, liste=None):
    if liste is None:
        liste = []
    liste.append(oge)
    return liste
`})],cards:[{id:"py4k1",q:"Fonksiyon return yazmadan biterse ne döner?",a:"None."},{id:"py4k2",q:"def f(x=[]) neden tehlikeli?",a:"Varsayılan liste tanımda bir kez oluşur ve tüm çağrılar onu paylaşır. Varsayılanı None yapıp fonksiyon içinde [] oluştur."},{id:"py4k3",q:"return a, b ne döndürür?",a:"(a, b) demeti; t, u = f() ile açılabilir."}]},{id:"py5",no:5,language:"py",track:"py",title:"Listeler ve dilimleme",short:"Listeler",goal:"Sıralı veri koleksiyonlarıyla çalış: indeks, negatif indeks, dilim, ekleme/çıkarma ve sort ile sorted farkı.",concepts:["indeks ve negatif indeks","dilim [baş:son:adım]","append, insert, pop","sort ve sorted","kopya ve referans"],predict:{lang:"py",code:e`
a = [1, 2, 3, 4, 5]
print(a[-2], a[1:3], a[::-1][0])
`,options:["4 [2, 3] 5","4 [2, 3, 4] 1","2 [1, 2, 3] 5","Hata verir"],answer:0,why:"a[-2] sondan ikinci: 4. a[1:3] 1. indeksten başlar, 3'e ulaşmadan durur: [2, 3]. a[::-1] listenin ters çevrilmiş kopyası; ilk elemanı 5."},example:{title:"Liste işlemleri",lang:"py",code:e`
notlar = [70, 95, 60]
notlar.append(85)
notlar.insert(0, 100)
cikan = notlar.pop()
print(notlar, "çıkan:", cikan)

sirali = sorted(notlar)
print(sirali, notlar)
notlar.sort(reverse=True)
print(notlar)

kopya = notlar[:]
ayni = notlar
ayni.append(1)
print(len(kopya), len(notlar))
`,steps:[{lines:[2,3,4],text:"append sona ekler, insert verilen konuma ekler, pop sondaki elemanı çıkarıp döndürür."},{lines:[7,8],text:"sorted yeni bir sıralı liste döndürür, orijinale dokunmaz."},{lines:[9],text:"list.sort listeyi yerinde sıralar ve None döndürür. x = x.sort() yazmak listeyi kaybettirir."},{lines:[12,13,14,15],text:"ayni = notlar kopya değil, aynı listeye ikinci bir addır. [:] dilimi gerçek bir kopya üretir. Çıktı: 4 5."}]},challenges:[a({id:"py5c1",kind:"Yaz",title:"Ters kopya",fn:"ters_cevir",prompt:"`ters_cevir(liste)` listenin ters sıralı **yeni** bir kopyasını döndürsün; orijinal liste değişmemeli.",starter:e`
def ters_cevir(liste):
    liste.reverse()
    return liste
`,tests:[{label:"[1, 2, 3]",expr:"ters_cevir([1, 2, 3])",expected:[3,2,1]},{label:"boş liste",expr:"ters_cevir([])",expected:[]},{label:"orijinal değişmez",setup:`a = [1, 2, 3]
b = ters_cevir(a)`,expr:"a",expected:[1,2,3]}],hints:["reverse() listeyi yerinde değiştirir; çağıranın listesi de değişir.","Dilimleme yeni bir liste üretir.","return liste[::-1]"],solution:e`
def ters_cevir(liste):
    return liste[::-1]
`}),a({id:"py5c2",kind:"Yaz",title:"İkinci en büyük",fn:"ikinci_buyuk",prompt:"`ikinci_buyuk(liste)` listedeki **farklı** değerler arasında ikinci en büyüğü döndürsün. Böyle bir değer yoksa `None`.",starter:e`
def ikinci_buyuk(liste):
    pass
`,tests:[{label:"[3, 9, 7]",expr:"ikinci_buyuk([3, 9, 7])",expected:7},{label:"[5, 5, 3] (tekrar)",expr:"ikinci_buyuk([5, 5, 3])",expected:3},{label:"[4, 4]",expr:"ikinci_buyuk([4, 4])",expected:null},{label:"boş",expr:"ikinci_buyuk([])",expected:null},{label:"negatifler",expr:"ikinci_buyuk([-1, -8, -3])",expected:-3}],hints:["Tekrarları atmak için set() kullanabilirsin.","Farklı değerleri sırala; iki elemandan azsa None.","f = sorted(set(liste)); return f[-2] if len(f) >= 2 else None"],solution:e`
def ikinci_buyuk(liste):
    farkli = sorted(set(liste))
    return farkli[-2] if len(farkli) >= 2 else None
`}),a({id:"py5c3",kind:"Yaz",title:"Parçalara böl",fn:"parcala",prompt:"`parcala(liste, n)` listeyi n elemanlık parçalara bölüp parçaların listesini döndürsün. Son parça kısa olabilir.",starter:e`
def parcala(liste, n):
    pass
`,tests:[{label:"[1..5], 2",expr:"parcala([1, 2, 3, 4, 5], 2)",expected:[[1,2],[3,4],[5]]},{label:"[1..6], 3",expr:"parcala([1, 2, 3, 4, 5, 6], 3)",expected:[[1,2,3],[4,5,6]]},{label:"boş",expr:"parcala([], 4)",expected:[]},{label:"n büyük",expr:"parcala([1, 2], 10)",expected:[[1,2]]}],hints:["Parçaların başlangıç indeksleri 0, n, 2n, … — range(0, len(liste), n).","Her başlangıç i için dilim liste[i:i + n]. Dilim liste sonunu aşarsa hata vermez.","return [liste[i:i + n] for i in range(0, len(liste), n)]"],solution:e`
def parcala(liste, n):
    sonuc = []
    for i in range(0, len(liste), n):
        sonuc.append(liste[i:i + n])
    return sonuc
`})],cards:[{id:"py5k1",q:"liste.sort() ile sorted(liste) farkı?",a:"sort listeyi yerinde sıralar ve None döndürür; sorted yeni bir sıralı liste döndürür."},{id:"py5k2",q:"b = a yazmak listeyi kopyalar mı?",a:"Hayır, aynı listeye ikinci bir ad verir. Kopya için a[:], list(a) ya da a.copy()."},{id:"py5k3",q:"a[::-1] ne verir?",a:"Listenin ters çevrilmiş yeni bir kopyasını."}]},{id:"py6",no:6,language:"py",track:"py",title:"Metinler ve metin metotları",short:"Metinler",goal:"Metinleri parçala, birleştir, temizle ve dönüştür; metinlerin değiştirilemez olduğunu kavra.",concepts:["indeks ve dilim","split ve join","strip, upper, lower, replace","in ile arama","değiştirilemezlik"],predict:{lang:"py",code:e`
s = "Quagen"
print(s[0], s[-1], s.upper()[1:3], len(s))
`,options:["Q n UA 6","Q n ua 6","Q e UA 5","Hata verir"],answer:0,why:'Metinler de liste gibi indekslenir: s[0] = Q, s[-1] = n. upper() büyük harfli YENİ bir metin döndürür: "QUAGEN"; [1:3] → "UA". len 6.'},example:{title:"Metni temizlemek ve parçalamak",lang:"py",code:e`
satir = "  elma, armut ,muz  "
parcalar = [p.strip() for p in satir.split(",")]
print(parcalar)
print(" | ".join(parcalar))

isim = "ada"
buyuk = isim.capitalize()
print(isim, buyuk, "d" in isim)
print("kod yaz".replace("kod", "test").title())
`,steps:[{lines:[2],text:"split metni ayraçtan böler ve liste döndürür; strip baştaki ve sondaki boşlukları atar."},{lines:[4],text:"join, split'in tersidir: ayraç.join(liste)."},{lines:[7,8],text:"Metinler değiştirilemez: capitalize isim'i değiştirmez, yeni bir metin döndürür. in alt metin arar."},{lines:[9],text:"Metotlar zincirlenebilir. Çıktı: Test Yaz."}]},challenges:[a({id:"py6c1",kind:"Yaz",title:"Baş harfler",fn:"bas_harfler",prompt:'`bas_harfler(cumle)` her kelimenin ilk harfini büyük harfle birleştirip döndürsün: `"kod yazarak öğren"` → `"KYÖ"`. Fazla boşluklar sorun olmamalı.',starter:e`
def bas_harfler(cumle):
    pass
`,tests:[{label:'"kod yazarak öğren"',expr:'bas_harfler("kod yazarak öğren")',expected:"KYÖ"},{label:"fazla boşluk",expr:'bas_harfler("  türkiye   büyük  millet meclisi ")',expected:"TBMM"},{label:"boş",expr:'bas_harfler("")',expected:""}],hints:["split() argümansız çağrılırsa tüm boşluklardan böler ve boş parçaları atar.","Her kelimenin ilk harfi: kelime[0].",'return "".join(k[0] for k in cumle.split()).upper()'],solution:e`
def bas_harfler(cumle):
    return "".join(kelime[0] for kelime in cumle.split()).upper()
`}),a({id:"py6c2",kind:"Yaz",title:"Palindrom",fn:"palindrom_mu",prompt:"`palindrom_mu(s)` büyük/küçük harf, boşluk ve noktalamayı yok sayarak metin tersten de aynı okunuyorsa True döndürsün.",starter:e`
def palindrom_mu(s):
    pass
`,tests:[{label:'"Ey Edip Adanada pide ye"',expr:'palindrom_mu("Ey Edip Adanada pide ye")',expected:!0},{label:'"QUAGEN"',expr:'palindrom_mu("QUAGEN")',expected:!1},{label:"noktalama",expr:'palindrom_mu("Ana, naber? Rebana na")',expected:!0},{label:"boş",expr:'palindrom_mu("")',expected:!0}],hints:["Önce yalnızca harf ve rakamları al: c.isalnum().","Sonra hepsini küçük harfe çevir ve tersiyle karşılaştır.",'t = "".join(c.lower() for c in s if c.isalnum()); return t == t[::-1]'],solution:e`
def palindrom_mu(s):
    temiz = "".join(c.lower() for c in s if c.isalnum())
    return temiz == temiz[::-1]
`}),a({id:"py6c3",kind:"Yaz",title:"Sezar şifresi",fn:"sezar",prompt:"`sezar(metin, kaydir)` İngiliz alfabesindeki **küçük** harfleri (a–z) alfabede `kaydir` kadar ileri kaydırsın (z'den sonra a gelir). Diğer karakterler aynen kalsın.",starter:e`
def sezar(metin, kaydir):
    pass
`,tests:[{label:'"abc", 1',expr:'sezar("abc", 1)',expected:"bcd"},{label:'"xyz", 3 (başa sarar)',expr:'sezar("xyz", 3)',expected:"abc"},{label:'"merhaba dunya!", 13',expr:'sezar("merhaba dunya!", 13)',expected:"zreunon qhaln!"},{label:"geri al",expr:'sezar(sezar("kodera", 7), -7)',expected:"kodera"}],hints:["ord(c) karakterin sayı kodunu, chr(n) koddan karakteri verir.",'Harfin alfabedeki sırası: ord(c) - ord("a"). Kaydır ve % 26 ile başa sar.','chr((ord(c) - ord("a") + kaydir) % 26 + ord("a"))'],solution:e`
def sezar(metin, kaydir):
    sonuc = []
    for c in metin:
        if "a" <= c <= "z":
            sonuc.append(chr((ord(c) - ord("a") + kaydir) % 26 + ord("a")))
        else:
            sonuc.append(c)
    return "".join(sonuc)
`})],cards:[{id:"py6k1",q:'split() ile split(" ") farkı?',a:'Argümansız split tüm boşluk türlerinden böler ve boş parçaları atar; split(" ") her tek boşluktan böler, boş parçalar kalır.'},{id:"py6k2",q:"s.upper() s'yi değiştirir mi?",a:"Hayır. Metinler değiştirilemez; yeni bir metin döner: s = s.upper()."},{id:"py6k3",q:"Bir listeyi metne birleştirmek?",a:'"ayraç".join(liste). Elemanlar metin olmalı.'}]},{id:"py7",no:7,language:"py",track:"py",title:"Sözlükler ve kümeler",short:"Sözlük & küme",goal:"Anahtarla erişilen veriyi sözlükte, benzersiz elemanları kümede tut; sayma ve gruplama kalıplarını öğren.",concepts:["dict[anahtar] ve get","items ile dolaşma","setdefault","set ve küme işlemleri"],predict:{lang:"py",code:e`
d = {"a": 1}
d["b"] = d.get("a", 0) + 1
print(len(d), d["b"], len({1, 2, 2, 3}))
`,options:["2 2 3","2 1 4","1 2 3","Hata verir"],answer:0,why:'d.get("a", 0) anahtar varsa değerini (1), yoksa 0 verir; d["b"] = 2 olur ve sözlükte 2 anahtar vardır. Küme tekrarları atar: {1, 2, 3} → 3 eleman.'},example:{title:"Sayma ve gruplama",lang:"py",code:e`
meyveler = ["elma", "muz", "elma", "kiraz", "muz", "elma"]

sayac = {}
for m in meyveler:
    sayac[m] = sayac.get(m, 0) + 1
print(sayac)

for meyve, adet in sayac.items():
    print(f"{meyve:<6} {'#' * adet}")

a, b = {1, 2, 3}, {2, 3, 4}
print(a & b, a | b, a - b)
`,steps:[{lines:[5],text:"Sayma kalıbı: get ile mevcut değeri al (yoksa 0), bir artır. Doğrudan sayac[m] += 1 yazsaydın ilk görüşte KeyError alırdın."},{lines:[8,9],text:"items() anahtar-değer çiftlerini verir. Sözlükler ekleme sırasını korur."},{lines:[11,12],text:"Küme işlemleri: kesişim (&), birleşim (|), fark (-)."}]},challenges:[a({id:"py7c1",kind:"Yaz",title:"Kelime sayacı",fn:"kelime_say",prompt:"`kelime_say(metin)` metindeki kelimeleri (boşluklardan bölünmüş, küçük harfe çevrilmiş) sayıp `{kelime: adet}` sözlüğü döndürsün.",starter:e`
def kelime_say(metin):
    pass
`,tests:[{label:'"kod yaz kod oku"',expr:'kelime_say("kod yaz kod oku")',expected:{kod:2,yaz:1,oku:1}},{label:"büyük/küçük harf",expr:'kelime_say("Elma elma ELMA")',expected:{elma:3}},{label:"boş",expr:'kelime_say("")',expected:{}}],hints:["metin.lower().split() kelimeleri verir.","KAM'in anlattığı örnekteki sayma kalıbını kullan.","d[k] = d.get(k, 0) + 1"],solution:e`
def kelime_say(metin):
    sayac = {}
    for kelime in metin.lower().split():
        sayac[kelime] = sayac.get(kelime, 0) + 1
    return sayac
`}),a({id:"py7c2",kind:"Yaz",title:"Ortak öğrenciler",fn:"ortak",prompt:"`ortak(a, b)` iki listede de bulunan elemanları, tekrarsız ve **sıralı** bir liste olarak döndürsün. Kümelerle O(n) çalışmalı.",starter:e`
def ortak(a, b):
    sonuc = []
    for x in a:
        if x in b and x not in sonuc:
            sonuc.append(x)
    return sonuc
`,tests:[{label:"isimler",expr:'ortak(["ece", "can", "ali"], ["ali", "zeynep", "ece"])',expected:["ali","ece"]},{label:"tekrarlar",expr:"ortak([3, 1, 3, 2], [2, 3, 3])",expected:[2,3]},{label:"hiç ortak yok",expr:"ortak([1], [2])",expected:[]},{label:"büyük listeler (hızlı)",setup:`a = list(range(0, 60000, 2))
b = list(range(0, 60000, 3))`,expr:"len(ortak(a, b))",expected:1e4}],hints:["Listede in araması her seferinde listeyi baştan tarar: O(n). İç içe olunca O(n²).","Kümelerde in ve kesişim çok hızlıdır.","return sorted(set(a) & set(b))"],solution:e`
def ortak(a, b):
    return sorted(set(a) & set(b))
`}),a({id:"py7c3",kind:"Hata Ayıkla",title:"İlk harfe göre grupla",fn:"grupla",prompt:'`grupla(kelimeler)` kelimeleri ilk harflerine göre gruplamalı: `{"a": ["ada", "ali"], …}` (sıra korunarak). KeyError veriyor. Düzelt.',starter:e`
def grupla(kelimeler):
    gruplar = {}
    for k in kelimeler:
        gruplar[k[0]].append(k)
    return gruplar
`,tests:[{label:"isimler",expr:'grupla(["ada", "bora", "ali", "ceren", "berk"])',expected:{a:["ada","ali"],b:["bora","berk"],c:["ceren"]}},{label:"boş",expr:"grupla([])",expected:{}}],hints:["İlk kez görülen harf için sözlükte henüz bir liste yok.","Önce anahtar yoksa boş liste koy, sonra ekle.","gruplar.setdefault(k[0], []).append(k)"],solution:e`
def grupla(kelimeler):
    gruplar = {}
    for k in kelimeler:
        gruplar.setdefault(k[0], []).append(k)
    return gruplar
`})],cards:[{id:"py7k1",q:'d["x"] ile d.get("x") farkı?',a:'Anahtar yoksa d["x"] KeyError verir; d.get("x") None (ya da verilen varsayılanı) döndürür.'},{id:"py7k2",q:"Listede ve kümede x in ... aramasının karmaşıklığı?",a:"Listede O(n), kümede ve sözlükte ortalama O(1)."},{id:"py7k3",q:"setdefault ne yapar?",a:"Anahtar yoksa verilen varsayılanı koyar; her durumda anahtarın değerini döndürür. Gruplama kalıbında kullanılır."}]},{id:"py8",no:8,language:"py",track:"py",title:"Kavramalar, lambda ve sıralama anahtarı",short:"Kavramalar",goal:"Dönüştürme ve süzmeyi tek ifadede yaz: liste/sözlük kavramaları, lambda ve sorted'ın key parametresi.",concepts:["liste kavraması","koşullu kavrama","sözlük kavraması","lambda","sorted(key=...)"],predict:{lang:"py",code:e`
print([x * x for x in range(5) if x % 2 == 0])
`,options:["[0, 4, 16]","[0, 1, 4, 9, 16]","[4, 16]","[1, 9]"],answer:0,why:"range(5) → 0..4. Koşul çiftleri seçer: 0, 2, 4. Her birinin karesi alınır: [0, 4, 16]."},example:{title:"Döngüden kavramaya",lang:"py",code:e`
fiyatlar = {"kalem": 12, "defter": 45, "silgi": 6}

ucuzlar = []
for urun, fiyat in fiyatlar.items():
    if fiyat < 20:
        ucuzlar.append(urun)

ucuzlar2 = [u for u, f in fiyatlar.items() if f < 20]
kdvli = {u: round(f * 1.2, 2) for u, f in fiyatlar.items()}

print(ucuzlar == ucuzlar2, kdvli)
print(sorted(fiyatlar, key=lambda u: fiyatlar[u], reverse=True))
`,steps:[{lines:[3,4,5,6],text:"Klasik kalıp: boş liste, döngü, koşul, append."},{lines:[8],text:"Aynısı tek satırda: [ifade for öğe in kaynak if koşul]."},{lines:[9],text:"Sözlük kavraması: {anahtar: değer for ...}."},{lines:[12],text:"key, her elemanın neye göre sıralanacağını söyleyen fonksiyondur. lambda tek satırlık isimsiz fonksiyondur. Çıktı: ['defter', 'kalem', 'silgi']."}]},challenges:[a({id:"py8c1",kind:"Değiştir",title:"Tek satırda kareler",fn:"tek_kareler",prompt:"`tek_kareler(n)` 1..n arasındaki **tek** sayıların karelerini liste olarak döndürüyor. Döngüyü ve append'i kaldırıp bir liste kavramasıyla yaz.",starter:e`
def tek_kareler(n):
    sonuc = []
    for x in range(1, n + 1):
        if x % 2 == 1:
            sonuc.append(x * x)
    return sonuc
`,tests:[{label:"n = 7",expr:"tek_kareler(7)",expected:[1,9,25,49]},{label:"n = 0",expr:"tek_kareler(0)",expected:[]},{label:"kavrama kullanılmış",codeMatch:"\\[[^\\]]*\\bfor\\b[^\\]]*\\]",codeHint:"[... for ... in ...]"},{label:"append yok",codeNot:"append",codeHint:"append kullanılmamalı"}],hints:["Kalıp: [ifade for x in kaynak if koşul].","İfade x * x, kaynak range(1, n + 1), koşul x % 2 == 1.","return [x * x for x in range(1, n + 1) if x % 2 == 1]"],solution:e`
def tek_kareler(n):
    return [x * x for x in range(1, n + 1) if x % 2 == 1]
`}),a({id:"py8c2",kind:"Yaz",title:"Sözlüğü ters çevir",fn:"ters_sozluk",prompt:"`ters_sozluk(d)` anahtarlarla değerlerin yer değiştirdiği yeni bir sözlük döndürsün. Sözlük kavraması kullan.",starter:e`
def ters_sozluk(d):
    pass
`,tests:[{label:'{"a": 1, "b": 2}',expr:'ters_sozluk({"a": 1, "b": 2})',expected:{1:"a",2:"b"}},{label:"anahtar türü korunur",expr:'list(ters_sozluk({"x": 10}).keys())[0] + 1',expected:11},{label:"kavrama kullanılmış",codeMatch:"\\{[^}]*:[^}]*\\bfor\\b",codeHint:"{v: k for ...}"}],hints:["items() ile anahtar-değer çiftlerini al.","{yeni_anahtar: yeni_değer for ... in ...}","return {v: k for k, v in d.items()}"],solution:e`
def ters_sozluk(d):
    return {v: k for k, v in d.items()}
`}),a({id:"py8c3",kind:"Yaz",title:"Sıralama tablosu",fn:"siralama",prompt:"`siralama(ogrenciler)` `(ad, puan)` demetlerini **puana göre azalan**, puanlar eşitse **ada göre alfabetik** sıralayıp yalnızca adların listesini döndürsün.",starter:e`
def siralama(ogrenciler):
    pass
`,tests:[{label:"karışık",expr:'siralama([("can", 70), ("ada", 90), ("ece", 70), ("bora", 85)])',expected:["ada","bora","can","ece"]},{label:"eşitlik",expr:'siralama([("zeki", 50), ("ayla", 50)])',expected:["ayla","zeki"]},{label:"boş",expr:"siralama([])",expected:[]}],hints:["key bir demet döndürebilir; demetler sırayla karşılaştırılır.","Azalan puan için puanın negatifini kullan: (-puan, ad).","return [ad for ad, p in sorted(ogrenciler, key=lambda t: (-t[1], t[0]))]"],solution:e`
def siralama(ogrenciler):
    sirali = sorted(ogrenciler, key=lambda t: (-t[1], t[0]))
    return [ad for ad, puan in sirali]
`})],cards:[{id:"py8k1",q:"Liste kavramasının genel biçimi?",a:"[ifade for öğe in kaynak if koşul]. Koşul isteğe bağlıdır."},{id:"py8k2",q:"Birden çok ölçütle sıralamak?",a:"key'in bir demet döndürmesi: key=lambda x: (-x.puan, x.ad). Azalan sayısal ölçüt için eksi işareti."},{id:"py8k3",q:"lambda nedir?",a:"Tek ifadelik isimsiz fonksiyon: lambda x: x * 2."}]},{id:"py9",no:9,language:"py",track:"py",title:"Hatalar ve istisnalar",short:"İstisnalar",goal:"Hatalarla programı çökertmeden başa çık: try/except/else/finally, istisna fırlatmak ve doğru istisnayı yakalamak.",concepts:["try / except","else ve finally","raise","belirli istisnayı yakalamak","EAFP"],predict:{lang:"py",code:e`
try:
    x = int("12a")
except ValueError:
    print("hata")
else:
    print("tamam")
finally:
    print("bitti")
`,options:["hata bitti","hata tamam bitti","tamam bitti","Program çöker"],answer:0,why:'int("12a") ValueError fırlatır ve except bloğu çalışır. else yalnızca hata OLMAZSA çalışır. finally her durumda çalışır. Çıktı iki satır: hata, bitti.'},example:{title:"Güvenli sayı okuma",lang:"py",code:e`
def sayi_oku(metin):
    try:
        return int(metin)
    except ValueError:
        print(f"'{metin}' bir sayı değil")
        return None

def yas_ayarla(yas):
    if yas < 0:
        raise ValueError("yaş negatif olamaz")
    return yas

print(sayi_oku("42"), sayi_oku("kırk"))
try:
    yas_ayarla(-3)
except ValueError as e:
    print("yakalandı:", e)
`,steps:[{lines:[2,3,4],text:"Hata çıkabilecek kodu try'a koy; except yalnızca beklediğin hata türünü yakalasın. Çıplak except: tüm hataları (yazım hatalarını bile) yutar."},{lines:[10],text:"raise ile kendi kuralını bozan durumda istisna fırlatırsın; çağıran karar verir."},{lines:[16],text:"as e ile istisna nesnesine ve mesajına erişirsin."}]},challenges:[a({id:"py9c1",kind:"Yaz",title:"Güvenli bölme",fn:"guvenli_bol",prompt:"`guvenli_bol(a, b)` a / b sonucunu döndürsün; b sıfırsa çökmesin, `None` döndürsün. `if b == 0` yerine try/except kullan.",starter:e`
def guvenli_bol(a, b):
    return a / b
`,tests:[{label:"10 / 4",expr:"guvenli_bol(10, 4)",expected:2.5},{label:"1 / 0",expr:"guvenli_bol(1, 0)",expected:null},{label:"try kullanılmış",codeMatch:"\\btry\\s*:",codeHint:"try / except"},{label:"yalnızca ZeroDivisionError yakalanır",codeMatch:"except\\s+ZeroDivisionError",codeHint:"except ZeroDivisionError:"}],hints:["Sıfıra bölme hangi istisnayı fırlatır? Hata mesajında yazar.","try: return a / b","except ZeroDivisionError: return None"],solution:e`
def guvenli_bol(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None
`}),a({id:"py9c2",kind:"Yaz",title:"Yaş doğrulama",fn:"yas_dogrula",prompt:"`yas_dogrula(metin)` metni tam sayıya çevirip döndürsün. Sayı değilse ya da 0–150 aralığında değilse `ValueError` fırlatsın.",starter:e`
def yas_dogrula(metin):
    pass
`,tests:[{label:'"42"',expr:'yas_dogrula("42")',expected:42},{label:'" 7 " (boşluklu)',expr:'yas_dogrula(" 7 ")',expected:7},{label:'"kırk"',expr:'yas_dogrula("kırk")',throws:"ValueError"},{label:'"-1"',expr:'yas_dogrula("-1")',throws:"ValueError"},{label:'"200"',expr:'yas_dogrula("200")',throws:"ValueError"}],hints:["int() geçersiz metinde zaten ValueError fırlatır; boşlukları da tolere eder.","Aralık kontrolü için kendin raise et.",'y = int(metin); if not 0 <= y <= 150: raise ValueError("aralık dışı"); return y'],solution:e`
def yas_dogrula(metin):
    yas = int(metin)
    if not 0 <= yas <= 150:
        raise ValueError("yaş 0 ile 150 arasında olmalı")
    return yas
`}),a({id:"py9c3",kind:"Yaz",title:"Kirli veriyi topla",fn:"temiz_toplam",prompt:"`temiz_toplam(degerler)` metin listesindeki tam sayıya çevrilebilen değerleri toplasın, çevrilemeyenleri atlasın. `(toplam, atlanan_sayisi)` döndürsün.",starter:e`
def temiz_toplam(degerler):
    pass
`,tests:[{label:'["3", "x", "4"]',expr:'temiz_toplam(["3", "x", "4"])',expected:[7,1]},{label:"boşluk ve eksi",expr:'temiz_toplam([" 10", "-2", "", "3.5"])',expected:[8,2]},{label:"boş",expr:"temiz_toplam([])",expected:[0,0]}],hints:["Her değeri try içinde int() ile çevir.","ValueError olursa atlanan sayacını artır ve devam et.","return toplam, atlanan"],solution:e`
def temiz_toplam(degerler):
    toplam, atlanan = 0, 0
    for d in degerler:
        try:
            toplam += int(d)
        except ValueError:
            atlanan += 1
    return toplam, atlanan
`})],cards:[{id:"py9k1",q:"try/except'te else ve finally ne zaman çalışır?",a:"else yalnızca hata olmazsa, finally her durumda (hata olsa da olmasa da)."},{id:"py9k2",q:"Neden çıplak except: yazılmaz?",a:"Tüm hataları yutar; yazım hatalarını ve Ctrl+C'yi bile gizler. Beklediğin istisnayı adıyla yakala."},{id:"py9k3",q:"Kendi kuralın bozulduğunda ne yaparsın?",a:'raise ValueError("açıklama") gibi uygun bir istisna fırlatırsın.'}]},{id:"py10",no:10,language:"py",track:"py",title:"Mini proje: komut satırı programları",short:"Mini proje",goal:"Öğrendiklerini birleştir: girdiyi satır satır oku, komutları ayrıştır, durumu tut ve biçimli çıktı üret.",concepts:["sys.stdin ile satır satır okuma","komut ayrıştırma","durum tutan program","biçimli çıktı"],predict:{lang:"py",code:e`
satir = "ekle  süt al "
komut, _, arg = satir.strip().partition(" ")
print(komut, "|", arg.strip())
`,options:["ekle | süt al","ekle | süt","ekle süt al |","Hata verir"],answer:0,why:'strip baştaki/sondaki boşlukları atar: "ekle  süt al". partition(" ") ilk boşluktan ikiye böler: ("ekle", " ", " süt al"). arg.strip() → "süt al".'},example:{title:"Satır satır okuyan program",lang:"py",stdin:`elma 3
muz 5
elma 2
`,code:e`
import sys

stok = {}
for satir in sys.stdin:
    satir = satir.strip()
    if not satir:
        continue
    urun, adet = satir.split()
    stok[urun] = stok.get(urun, 0) + int(adet)

for urun, adet in sorted(stok.items()):
    print(f"{urun}: {adet}")
`,steps:[{lines:[4],text:"sys.stdin üzerinde döngü, girdinin her satırını sırayla verir; girdi bitince döngü biter. Kaç satır geleceğini bilmen gerekmez."},{lines:[5,6,7],text:"Satır sonunu ve boş satırları temizle."},{lines:[8],text:'Demet açma: "elma 3".split() → ["elma", "3"].'},{lines:[11,12],text:"Çıktıyı sıralı ve biçimli yaz. Çıktı: elma: 5, muz: 5."}]},challenges:[a({id:"py10c1",kind:"Yaz",title:"Not raporu",fn:"main",mode:"stdout",prompt:"İlk satırda öğrenci sayısı n, sonraki n satırda `ad puan` var. Üç satır yazdır:\n`Ortalama: 72.50` (2 basamak), `En yüksek: Ece (90)`, `Geçen: 3/4` (50 ve üzeri geçer).",starter:e`
n = int(input())
`,tests:[{label:"dört öğrenci",stdin:`4
Ali 45
Ece 90
Can 75
Ada 80
`,stdout:`Ortalama: 72.50
En yüksek: Ece (90)
Geçen: 3/4`},{label:"tek öğrenci",stdin:`1
Zeynep 49
`,stdout:`Ortalama: 49.00
En yüksek: Zeynep (49)
Geçen: 0/1`}],hints:["n kez input() ile satır oku; ad, puan = input().split()","Puanları listede, en yüksek olanı ayrıca tut.",'f"Ortalama: {ortalama:.2f}" iki basamak yazar.'],solution:e`
n = int(input())
kayitlar = []
for _ in range(n):
    ad, puan = input().split()
    kayitlar.append((ad, int(puan)))

ortalama = sum(p for _, p in kayitlar) / n
en_ad, en_puan = max(kayitlar, key=lambda k: k[1])
gecen = sum(1 for _, p in kayitlar if p >= 50)
print(f"Ortalama: {ortalama:.2f}")
print(f"En yüksek: {en_ad} ({en_puan})")
print(f"Geçen: {gecen}/{n}")
`}),a({id:"py10c2",kind:"Yaz",title:"Yapılacaklar listesi",fn:"main",mode:"stdout",prompt:"Girdi bitene kadar komut oku: `ekle <iş>` işi listeye ekler, `bitir <no>` o işi tamamlandı işaretler (1'den başlar), `liste` her işi `1. [x] süt al` / `2. [ ] ekmek` biçiminde yazar. Geçersiz numarada `Geçersiz numara` yaz.",starter:e`
import sys

isler = []
for satir in sys.stdin:
    pass
`,tests:[{label:"temel akış",stdin:`ekle süt al
ekle ekmek
bitir 1
liste
`,stdout:`1. [x] süt al
2. [ ] ekmek`},{label:"geçersiz numara",stdin:`ekle kod yaz
bitir 5
liste
`,stdout:`Geçersiz numara
1. [ ] kod yaz`},{label:"iki kez liste",stdin:`ekle a
liste
bitir 1
liste
`,stdout:`1. [ ] a
1. [x] a`}],hints:["Her işi [metin, bitti_mi] gibi bir çift olarak tut.",'komut, _, arg = satir.strip().partition(" ")',"bitir için: i = int(arg) - 1; 0 <= i < len(isler) değilse 'Geçersiz numara'. enumerate(isler, 1) numaralı dolaşır."],solution:e`
import sys

isler = []
for satir in sys.stdin:
    komut, _, arg = satir.strip().partition(" ")
    if komut == "ekle":
        isler.append([arg.strip(), False])
    elif komut == "bitir":
        i = int(arg) - 1
        if 0 <= i < len(isler):
            isler[i][1] = True
        else:
            print("Geçersiz numara")
    elif komut == "liste":
        for no, (metin, bitti) in enumerate(isler, 1):
            print(f"{no}. [{'x' if bitti else ' '}] {metin}")
`}),a({id:"py10c3",kind:"Yaz",title:"Banka hesabı",fn:"main",mode:"stdout",prompt:"Bakiye 0 ile başlar. Komutlar: `yatir <tutar>`, `cek <tutar>` (bakiye yetmezse `Yetersiz bakiye` yaz ve işlemi yapma), `bakiye` (`Bakiye: 70 TL` yaz). Tutar pozitif tam sayı değilse `Geçersiz tutar` yaz.",starter:e`
import sys

bakiye = 0
for satir in sys.stdin:
    pass
`,tests:[{label:"yatır, çek, bakiye",stdin:`yatir 100
cek 30
bakiye
`,stdout:"Bakiye: 70 TL"},{label:"yetersiz bakiye",stdin:`yatir 20
cek 50
bakiye
`,stdout:`Yetersiz bakiye
Bakiye: 20 TL`},{label:"geçersiz tutar",stdin:`yatir abc
yatir -5
yatir 5
bakiye
`,stdout:`Geçersiz tutar
Geçersiz tutar
Bakiye: 5 TL`}],hints:["Önce komutu ve argümanı ayır.","Tutarı try/except ValueError ile int'e çevir; ayrıca tutar <= 0 da geçersiz.","Geçersizse 'Geçersiz tutar' yazıp continue; sonra komuta göre işlem yap."],solution:e`
import sys

bakiye = 0
for satir in sys.stdin:
    parcalar = satir.split()
    if not parcalar:
        continue
    komut = parcalar[0]
    if komut == "bakiye":
        print(f"Bakiye: {bakiye} TL")
        continue
    try:
        tutar = int(parcalar[1])
        if tutar <= 0:
            raise ValueError
    except (ValueError, IndexError):
        print("Geçersiz tutar")
        continue
    if komut == "yatir":
        bakiye += tutar
    elif komut == "cek":
        if tutar > bakiye:
            print("Yetersiz bakiye")
        else:
            bakiye -= tutar
`})],cards:[{id:"py10k1",q:"Girdiyi satır sayısını bilmeden sonuna kadar okumak?",a:"for satir in sys.stdin: — girdi bitince döngü biter."},{id:"py10k2",q:'f"{x:.2f}" ne yapar?',a:"x'i virgülden sonra 2 basamakla yazar (72.5 → 72.50)."},{id:"py10k3",q:"enumerate(liste, 1) ne verir?",a:"(1, ilk), (2, ikinci), … biçiminde numara-eleman çiftleri."}]}];window.KD_CURRICULUM=(window.KD_CURRICULUM||[]).concat(i)})();
;
/* assets/js/curriculum-py2.js */
(function(){const e=(r,...l)=>String.raw(r,...l).replace(/^\n/,"").replace(/\s+$/,"")+`
`,a=r=>Object.assign({lang:"py"},r),i=[{id:"py11",no:11,language:"py",track:"py2",title:"Sınıflar ve nesneler",short:"Sınıflar",goal:"Veriyi ve onu değiştiren davranışı bir arada tut: class, __init__, self, nesne ve sınıf özellikleri.",concepts:["class ve __init__","self","metotlar","nesne özelliği / sınıf özelliği","başvuru (referans)"],predict:{lang:"py",code:e`
class Kopek:
    def __init__(self, ad):
        self.ad = ad

a = Kopek("Karabaş")
b = a
b.ad = "Pamuk"
print(a.ad)
`,options:["Pamuk","Karabaş","Hata verir","None"],answer:0,why:"b = a yeni bir köpek oluşturmaz; aynı nesneye ikinci bir ad verir. b üzerinden yapılan değişiklik a'da da görünür. Yeni nesne yalnızca Kopek(...) çağrısıyla oluşur."},example:{title:"Bir sınıf tanımlamak",lang:"py",code:e`
class Sayac:
    toplam_sayac = 0              # sınıf özelliği: tüm nesneler paylaşır

    def __init__(self, ad):
        self.ad = ad              # nesne özelliği: her nesnenin kendi değeri
        self.deger = 0
        Sayac.toplam_sayac += 1

    def artir(self, adim=1):
        self.deger += adim
        return self.deger

adim = Sayac("adım")
kalori = Sayac("kalori")
adim.artir(); adim.artir(5)
kalori.artir(120)
print(adim.ad, adim.deger, kalori.deger, Sayac.toplam_sayac)
`,steps:[{lines:[4],text:"__init__ nesne oluşturulurken çalışır. self, oluşturulan nesnenin kendisidir."},{lines:[5,6],text:"self.x = ... nesneye özel bir özellik oluşturur."},{lines:[2,7],text:"Sınıf gövdesine yazılan özellik tüm nesnelerce paylaşılır."},{lines:[14,15],text:"adim.artir(5) aslında Sayac.artir(adim, 5) demektir; self otomatik geçer. Çıktı: adım 6 120 2."}]},challenges:[a({id:"py11c1",kind:"Yaz",title:"Banka hesabı sınıfı",fn:"Hesap",prompt:"`Hesap(sahip)` sınıfı yaz: `bakiye` 0 ile başlar; `yatir(tutar)` ve `cek(tutar)` bakiyeyi güncelleyip yeni bakiyeyi döndürür. Tutar pozitif değilse ya da çekilecek tutar bakiyeyi aşıyorsa `ValueError` fırlatır.",starter:e`
class Hesap:
    pass
`,tests:[{label:"yatır ve çek",setup:`h = Hesap("Ada")
h.yatir(100)
h.cek(30)`,expr:"[h.sahip, h.bakiye]",expected:["Ada",70]},{label:"yeni bakiye döner",setup:'h = Hesap("Can")',expr:"h.yatir(50)",expected:50},{label:"fazla çekim",setup:`h = Hesap("Ece")
h.yatir(10)`,expr:"h.cek(11)",throws:"ValueError"},{label:"negatif yatırma",setup:'h = Hesap("Ece")',expr:"h.yatir(-5)",throws:"ValueError"},{label:"hesaplar birbirinden bağımsız",setup:`a = Hesap("a")
b = Hesap("b")
a.yatir(5)`,expr:"b.bakiye",expected:0}],hints:["__init__(self, sahip) içinde self.sahip ve self.bakiye özelliklerini oluştur.","Her metot ilk parametre olarak self alır.","def cek(self, tutar): if tutar <= 0 or tutar > self.bakiye: raise ValueError(...)"],solution:e`
class Hesap:
    def __init__(self, sahip):
        self.sahip = sahip
        self.bakiye = 0

    def yatir(self, tutar):
        if tutar <= 0:
            raise ValueError("tutar pozitif olmalı")
        self.bakiye += tutar
        return self.bakiye

    def cek(self, tutar):
        if tutar <= 0 or tutar > self.bakiye:
            raise ValueError("geçersiz tutar ya da yetersiz bakiye")
        self.bakiye -= tutar
        return self.bakiye
`}),a({id:"py11c2",kind:"Yaz",title:"Dikdörtgen",fn:"Dikdortgen",prompt:"`Dikdortgen(en, boy)` sınıfı: `alan()`, `cevre()` ve `kare_mi()` metotları olsun. `olcekle(k)` en ve boyu k ile çarpıp **nesnenin kendisini** döndürsün (zincirlenebilsin).",starter:e`
class Dikdortgen:
    def __init__(self, en, boy):
        self.en = en
        self.boy = boy
`,tests:[{label:"alan ve çevre",setup:"d = Dikdortgen(3, 4)",expr:"[d.alan(), d.cevre()]",expected:[12,14]},{label:"kare mi",expr:"[Dikdortgen(2, 2).kare_mi(), Dikdortgen(2, 3).kare_mi()]",expected:[!0,!1]},{label:"zincirleme",expr:"Dikdortgen(1, 2).olcekle(3).olcekle(2).alan()",expected:72}],hints:["Metotlar self.en ve self.boy'u kullanır.","Zincirleme için olcekle return self yapmalı.","def olcekle(self, k): self.en *= k; self.boy *= k; return self"],solution:e`
class Dikdortgen:
    def __init__(self, en, boy):
        self.en = en
        self.boy = boy

    def alan(self):
        return self.en * self.boy

    def cevre(self):
        return 2 * (self.en + self.boy)

    def kare_mi(self):
        return self.en == self.boy

    def olcekle(self, k):
        self.en *= k
        self.boy *= k
        return self
`}),a({id:"py11c3",kind:"Hata Ayıkla",title:"Ortak sepet",fn:"Sepet",prompt:"Her müşterinin kendi sepeti olmalı, ama birine eklenen ürün herkesin sepetinde görünüyor. Neden? Düzelt.",starter:e`
class Sepet:
    urunler = []

    def ekle(self, urun):
        self.urunler.append(urun)
        return len(self.urunler)
`,tests:[{label:"sepetler ayrı",setup:`a = Sepet()
b = Sepet()
a.ekle("elma")`,expr:"b.urunler",expected:[]},{label:"ekle sayıyı döndürür",setup:`a = Sepet()
a.ekle("x")`,expr:'a.ekle("y")',expected:2}],hints:["urunler sınıf gövdesinde tanımlanmış: sınıf özelliği mi, nesne özelliği mi?","Tek bir liste tüm nesneler arasında paylaşılıyor (Ders 4'teki varsayılan liste tuzağının kuzeni).","__init__ içinde self.urunler = [] oluştur."],solution:e`
class Sepet:
    def __init__(self):
        self.urunler = []

    def ekle(self, urun):
        self.urunler.append(urun)
        return len(self.urunler)
`})],cards:[{id:"py11k1",q:"self nedir?",a:"Metodu çağrılan nesnenin kendisi. a.f(x), Sinif.f(a, x) ile aynıdır."},{id:"py11k2",q:"Sınıf gövdesinde tanımlanan liste neden tehlikelidir?",a:"Sınıf özelliğidir; tüm nesneler aynı listeyi paylaşır. Nesneye özel liste __init__ içinde self.x = [] ile oluşturulur."},{id:"py11k3",q:"Metot zincirlemesi nasıl sağlanır?",a:"Metot return self ile nesnenin kendisini döndürür: d.olcekle(2).olcekle(3)."}]},{id:"py12",no:12,language:"py",track:"py2",title:"Özel metotlar ve veri modeli",short:"Özel metotlar",goal:"Kendi türlerini Python'un yerleşik türleri gibi davranır hâle getir: yazdırma, karşılaştırma, toplama, kümede kullanma.",concepts:["__repr__ ve __str__","__eq__ ve __hash__","__lt__ ve sıralama","__add__","__len__"],predict:{lang:"py",code:e`
class V:
    def __init__(self, x):
        self.x = x
    def __add__(self, o):
        return V(self.x + o.x)

print((V(2) + V(3)).x)
`,options:["5","23","Hata verir","None"],answer:0,why:"a + b yazdığında Python a.__add__(b) çağırır. __add__ yeni bir V(5) döndürür; .x ile değeri 5."},example:{title:"Para türü",lang:"py",code:e`
class Para:
    def __init__(self, kurus):
        self.kurus = kurus

    def __repr__(self):
        return f"Para({self.kurus / 100:.2f} TL)"

    def __add__(self, diger):
        return Para(self.kurus + diger.kurus)

    def __eq__(self, diger):
        return isinstance(diger, Para) and self.kurus == diger.kurus

    def __lt__(self, diger):
        return self.kurus < diger.kurus

print(Para(150) + Para(275))
print(Para(100) == Para(100), sorted([Para(500), Para(20)]))
`,steps:[{lines:[5,6],text:"__repr__ nesnenin metin gösterimidir; print ve liste içinde görünür. Yazılmasaydı <__main__.Para object at 0x…> görürdün."},{lines:[8,9],text:"__add__ + işlecini tanımlar."},{lines:[11,12],text:"__eq__ olmadan iki ayrı nesne, değerleri aynı olsa bile eşit sayılmaz (kimlik karşılaştırılır)."},{lines:[14,15,18],text:"__lt__ (küçüktür) tanımlanınca sorted bu türü sıralayabilir."}]},challenges:[a({id:"py12c1",kind:"Yaz",title:"Kesir",fn:"Kesir",prompt:"`Kesir(pay, payda)` her zaman sadeleşmiş tutulsun (`math.gcd`). `repr` `3/4` biçiminde olsun; `+` ve `==` çalışsın.",starter:e`
import math

class Kesir:
    def __init__(self, pay, payda):
        self.pay = pay
        self.payda = payda
`,tests:[{label:"sadeleşir",expr:"repr(Kesir(6, 8))",expected:"3/4"},{label:"toplama",expr:"repr(Kesir(1, 2) + Kesir(1, 3))",expected:"5/6"},{label:"eşitlik",expr:"Kesir(2, 4) == Kesir(1, 2)",expected:!0},{label:"eşit değil",expr:"Kesir(1, 3) == Kesir(1, 2)",expected:!1},{label:"tam sayıya iner",expr:"repr(Kesir(1, 2) + Kesir(1, 2))",expected:"1/1"}],hints:["__init__ içinde ebob = math.gcd(pay, payda) ile ikisini de böl.","a/b + c/d = (a·d + c·b) / (b·d); sonucu Kesir(...) olarak döndür, sadeleşme __init__'te olur.","__eq__: pay ve payda eşit mi? (zaten sadeleşmiş oldukları için yeterli)"],solution:e`
import math

class Kesir:
    def __init__(self, pay, payda):
        ebob = math.gcd(pay, payda)
        self.pay = pay // ebob
        self.payda = payda // ebob

    def __repr__(self):
        return f"{self.pay}/{self.payda}"

    def __add__(self, o):
        return Kesir(self.pay * o.payda + o.pay * self.payda, self.payda * o.payda)

    def __eq__(self, o):
        return isinstance(o, Kesir) and self.pay == o.pay and self.payda == o.payda
`}),a({id:"py12c2",kind:"Hata Ayıkla",title:"Kümeye girmeyen nokta",fn:"Nokta",prompt:"`Nokta` sınıfına `__eq__` eklendi ama artık kümede ve sözlük anahtarında kullanılamıyor (`TypeError: unhashable type`). Düzelt: eşit noktalar kümede tek eleman sayılmalı.",starter:e`
class Nokta:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __eq__(self, o):
        return isinstance(o, Nokta) and (self.x, self.y) == (o.x, o.y)
`,tests:[{label:"kümede tekrar yok",expr:"len({Nokta(1, 2), Nokta(1, 2), Nokta(2, 1)})",expected:2},{label:"sözlük anahtarı",setup:'d = {Nokta(0, 0): "merkez"}',expr:"d[Nokta(0, 0)]",expected:"merkez"},{label:"eşitlik",expr:"Nokta(3, 4) == Nokta(3, 4)",expected:!0}],hints:["__eq__ tanımlayan sınıfın __hash__'i Python tarafından kaldırılır.","Eşit nesnelerin hash'i de eşit olmalı.","def __hash__(self): return hash((self.x, self.y))"],solution:e`
class Nokta:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __eq__(self, o):
        return isinstance(o, Nokta) and (self.x, self.y) == (o.x, o.y)

    def __hash__(self):
        return hash((self.x, self.y))
`}),a({id:"py12c3",kind:"Yaz",title:"Sıralanabilir oyuncular",fn:"Oyuncu",prompt:"`Oyuncu(ad, puan)` nesneleri `sorted()` ile **puana göre artan**, eşitse ada göre sıralanabilsin (`__lt__`). `len(oyuncu)` adın uzunluğunu versin (`__len__`).",starter:e`
class Oyuncu:
    def __init__(self, ad, puan):
        self.ad = ad
        self.puan = puan
`,tests:[{label:"sıralama",expr:'[o.ad for o in sorted([Oyuncu("ece", 30), Oyuncu("ali", 10), Oyuncu("can", 30)])]',expected:["ali","can","ece"]},{label:"min ve max da çalışır",expr:'max([Oyuncu("a", 1), Oyuncu("b", 9)]).ad',expected:"b"},{label:"len",expr:'len(Oyuncu("zeynep", 0))',expected:6}],hints:["sorted, min ve max yalnızca < işlecine ihtiyaç duyar.","Demetlerin karşılaştırmasından yararlan: (puan, ad).","def __lt__(self, o): return (self.puan, self.ad) < (o.puan, o.ad)"],solution:e`
class Oyuncu:
    def __init__(self, ad, puan):
        self.ad = ad
        self.puan = puan

    def __lt__(self, o):
        return (self.puan, self.ad) < (o.puan, o.ad)

    def __len__(self):
        return len(self.ad)
`})],cards:[{id:"py12k1",q:"__repr__ ne işe yarar?",a:"Nesnenin geliştiriciye yönelik metin gösterimi; print, hata ayıklama ve liste içinde görünür."},{id:"py12k2",q:"__eq__ tanımlayınca neden __hash__ de gerekir?",a:"Python __eq__ tanımlanan sınıfın hash'ini kaldırır; eşit nesnelerin hash'i eşit olmalı. hash((alanlar)) ile tanımlanır."},{id:"py12k3",q:"sorted bir sınıfı sıralamak için hangi metoda ihtiyaç duyar?",a:"__lt__ (küçüktür)."}]},{id:"py13",no:13,language:"py",track:"py2",title:"collections: Counter, defaultdict, deque",short:"collections",goal:"Standart kütüphanenin hazır veri yapılarıyla sayma, gruplama ve kuyruk işlerini kısa ve hızlı yap.",concepts:["Counter ve most_common","defaultdict","deque ve maxlen","namedtuple"],predict:{lang:"py",code:e`
from collections import Counter
c = Counter("kodera kod")
print(c["k"], c["z"], c.most_common(1)[0][1])
`,options:["2 0 2","2 KeyError","1 0 2","2 None 2"],answer:0,why:"Counter her karakteri sayar: k 2 kez. Olmayan anahtar için hata vermez, 0 döndürür. most_common(1) en sık elemanı (karakter, adet) olarak verir; adet 2."},example:{title:"Kısa ve hızlı kalıplar",lang:"py",code:e`
from collections import Counter, defaultdict, deque

oylar = ["python", "c", "python", "js", "python", "c"]
print(Counter(oylar).most_common(2))

sehirlere_gore = defaultdict(list)
for ad, sehir in [("ada", "izmir"), ("can", "ankara"), ("ece", "izmir")]:
    sehirlere_gore[sehir].append(ad)
print(dict(sehirlere_gore))

son_uc = deque(maxlen=3)
for olay in ["giriş", "ara", "sepet", "ödeme"]:
    son_uc.append(olay)
print(list(son_uc))
`,steps:[{lines:[4],text:"Counter, Ders 7'deki get(..., 0) + 1 kalıbının hazır hâli. most_common sıralı sonuç verir."},{lines:[6,8],text:"defaultdict(list) olmayan anahtara ilk erişimde otomatik boş liste koyar; setdefault'a gerek kalmaz."},{lines:[11,13],text:"deque iki uçtan O(1) ekleme/çıkarma yapar; maxlen dolunca en eski eleman düşer. Çıktı: ['ara', 'sepet', 'ödeme']."}]},challenges:[a({id:"py13c1",kind:"Yaz",title:"En sık kelimeler",fn:"en_sik",prompt:"`en_sik(metin, n)` metindeki (küçük harfe çevrilmiş, boşluktan bölünmüş) en sık n kelimeyi `[(kelime, adet), …]` olarak döndürsün. Counter kullan.",starter:e`
from collections import Counter

def en_sik(metin, n):
    pass
`,tests:[{label:"ilk iki",expr:'en_sik("a b a c b a", 2)',expected:[["a",3],["b",2]]},{label:"büyük harf",expr:'en_sik("Kod kod KOD test", 1)',expected:[["kod",3]]},{label:"Counter kullanılmış",codeMatch:"Counter\\(",codeHint:"Counter(...)"}],hints:["Counter'a kelime listesini ver.","most_common(n) tam istenen biçimi döndürür.","return Counter(metin.lower().split()).most_common(n)"],solution:e`
from collections import Counter

def en_sik(metin, n):
    return Counter(metin.lower().split()).most_common(n)
`}),a({id:"py13c2",kind:"Yaz",title:"Anagram grupları",fn:"anagram_gruplari",prompt:"`anagram_gruplari(kelimeler)` aynı harflerden oluşan kelimeleri gruplasın. Her grubun içi alfabetik, gruplar ilk elemanlarına göre alfabetik sıralı bir liste döndür.",starter:e`
from collections import defaultdict

def anagram_gruplari(kelimeler):
    pass
`,tests:[{label:"klasik",expr:'anagram_gruplari(["kalem", "melak", "sel", "les", "kemal"])',expected:[["kalem","kemal","melak"],["les","sel"]]},{label:"tek kelimeler",expr:'anagram_gruplari(["b", "a"])',expected:[["a"],["b"]]},{label:"boş",expr:"anagram_gruplari([])",expected:[]}],hints:["İki kelime anagramsa harflerini sıraladığında aynı metni elde edersin.",'Anahtar: "".join(sorted(kelime)); gruplar = defaultdict(list).',"return sorted(sorted(g) for g in gruplar.values())"],solution:e`
from collections import defaultdict

def anagram_gruplari(kelimeler):
    gruplar = defaultdict(list)
    for k in kelimeler:
        gruplar["".join(sorted(k))].append(k)
    return sorted(sorted(g) for g in gruplar.values())
`}),a({id:"py13c3",kind:"Yaz",title:"Kayan ortalama",fn:"kayan_ortalama",prompt:"`kayan_ortalama(sayilar, k)` her konumda son k sayının ortalamasını (ilk k − 1 konum hariç) liste olarak döndürsün. `deque(maxlen=k)` ve süren bir toplam kullan; her adımda yeniden toplama.",starter:e`
from collections import deque

def kayan_ortalama(sayilar, k):
    pass
`,tests:[{label:"[1..6], 3",expr:"kayan_ortalama([1, 2, 3, 4, 5, 6], 3)",expected:[2,3,4,5]},{label:"k = 1",expr:"kayan_ortalama([4, 8], 1)",expected:[4,8]},{label:"yetersiz veri",expr:"kayan_ortalama([1, 2], 3)",expected:[]},{label:"büyük veri (hızlı)",setup:"s = list(range(200000))",expr:"kayan_ortalama(s, 1000)[-1]",expected:199499.5}],hints:["Pencere dolunca yeni eleman eklemeden önce düşecek elemanı toplamdan çıkar.","if len(pencere) == k: toplam -= pencere[0]","Ekle, toplama kat; len(pencere) == k ise toplam / k sonuca eklenir."],solution:e`
from collections import deque

def kayan_ortalama(sayilar, k):
    pencere = deque(maxlen=k)
    toplam = 0
    sonuc = []
    for x in sayilar:
        if len(pencere) == k:
            toplam -= pencere[0]
        pencere.append(x)
        toplam += x
        if len(pencere) == k:
            sonuc.append(toplam / k)
    return sonuc
`})],cards:[{id:"py13k1",q:"Counter'da olmayan bir anahtara erişince ne olur?",a:"Hata vermez, 0 döner."},{id:"py13k2",q:"defaultdict(list) ne sağlar?",a:"Olmayan anahtara ilk erişimde otomatik boş liste oluşturur: d[k].append(x) doğrudan çalışır."},{id:"py13k3",q:"Listenin başından eleman çıkarmak neden yavaştır, alternatifi?",a:"list.pop(0) tüm elemanları kaydırır: O(n). deque.popleft() O(1)."}]},{id:"py14",no:14,language:"py",track:"py2",title:"Yineleyiciler ve üreteçler",short:"Üreteçler",goal:"Değerleri ihtiyaç anında üret: yield, tembel değerlendirme, sonsuz diziler ve itertools.",concepts:["yield","tembel (lazy) değerlendirme","yield from","üreteç ifadesi","itertools.islice"],predict:{lang:"py",code:e`
def say():
    print("başla")
    yield 1
    yield 2

g = say()
print("önce")
print(next(g))
`,options:["önce başla 1","başla önce 1","önce 1","başla 1 2"],answer:0,why:"yield içeren fonksiyon çağrılınca gövdesi hemen çalışmaz; bir üreteç nesnesi döner. Gövde ancak next() istendiğinde, ilk yield'e kadar çalışır. Bu yüzden önce 'önce', sonra 'başla' ve 1."},example:{title:"Tembel boru hattı",lang:"py",code:e`
from itertools import islice

def kareler():
    n = 1
    while True:
        yield n * n
        n += 1

ciftler = (x for x in kareler() if x % 2 == 0)
print(list(islice(ciftler, 5)))

toplam = sum(x for x in range(1_000_000))
print(toplam)
`,steps:[{lines:[3,4,5,6,7],text:"Sonsuz bir dizi: while True ama sorun yok, çünkü değerler yalnızca istendiği kadar üretilir."},{lines:[9],text:"Üreteç ifadesi: köşeli değil yuvarlak parantez. Liste oluşturmaz, eleman eleman akıtır."},{lines:[10],text:"islice ilk 5 elemanı alır ve durur. Çıktı: [4, 16, 36, 64, 100]."},{lines:[12],text:"sum'a üreteç vermek milyon elemanlık bir liste oluşturmadan toplar: bellek sabit kalır."}]},challenges:[a({id:"py14c1",kind:"Yaz",title:"Fibonacci üreteci",fn:"fibonacci",prompt:"`fibonacci()` 0, 1, 1, 2, 3, 5, … dizisini **sonsuza kadar** üreten bir üreteç olsun (`yield`).",starter:e`
def fibonacci():
    pass
`,tests:[{label:"ilk 10",setup:"from itertools import islice",expr:"list(islice(fibonacci(), 10))",expected:[0,1,1,2,3,5,8,13,21,34]},{label:"100. eleman",setup:"from itertools import islice",expr:"next(islice(fibonacci(), 100, None))",expected:3542248481792619e5},{label:"üreteç",expr:"type(fibonacci()).__name__",expected:"generator"}],hints:["İki değişken tut: a, b = 0, 1.","Sonsuz döngüde a'yı yield et, sonra kaydır.","while True: yield a; a, b = b, a + b"],solution:e`
def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b
`}),a({id:"py14c2",kind:"Yaz",title:"Kayan pencereler",fn:"pencereler",prompt:"`pencereler(dizi, n)` ardışık n elemanlık pencereleri **demet** olarak tek tek üretsin: `[1, 2, 3, 4], 2` → `(1, 2), (2, 3), (3, 4)`.",starter:e`
def pencereler(dizi, n):
    pass
`,tests:[{label:"n = 2",expr:"list(pencereler([1, 2, 3, 4], 2))",expected:[[1,2],[2,3],[3,4]]},{label:"n = 3, metin",expr:'list(pencereler("kod", 3))',expected:[["k","o","d"]]},{label:"n büyük",expr:"list(pencereler([1], 2))",expected:[]},{label:"demet üretir",expr:"type(next(pencereler([1, 2], 1))).__name__",expected:"tuple"},{label:"yield kullanılmış",codeMatch:"\\byield\\b",codeHint:"yield"}],hints:["Başlangıç indeksleri 0'dan len(dizi) − n'e kadar.","Her başlangıçta dilimi demete çevir: tuple(dizi[i:i + n]).","for i in range(len(dizi) - n + 1): yield tuple(dizi[i:i + n])"],solution:e`
def pencereler(dizi, n):
    for i in range(len(dizi) - n + 1):
        yield tuple(dizi[i:i + n])
`}),a({id:"py14c3",kind:"Yaz",title:"İç içe listeyi düzleştir",fn:"duzlestir",prompt:"`duzlestir(veri)` her derinlikte iç içe listelerdeki elemanları sırayla üretsin. Özyinelemeli bir üreteç ve `yield from` kullan.",starter:e`
def duzlestir(veri):
    pass
`,tests:[{label:"derin",expr:"list(duzlestir([1, [2, [3, [4]], 5], [], 6]))",expected:[1,2,3,4,5,6]},{label:"metinler bölünmez",expr:'list(duzlestir(["ab", ["cd"]]))',expected:["ab","cd"]},{label:"boş",expr:"list(duzlestir([]))",expected:[]},{label:"yield from kullanılmış",codeMatch:"yield\\s+from",codeHint:"yield from"}],hints:["Her eleman ya bir listedir ya da değildir: isinstance(x, list).","Listeyse onu da düzleştir ve ürettiklerini aynen aktar.","if isinstance(x, list): yield from duzlestir(x) else: yield x"],solution:e`
def duzlestir(veri):
    for x in veri:
        if isinstance(x, list):
            yield from duzlestir(x)
        else:
            yield x
`})],cards:[{id:"py14k1",q:"yield içeren fonksiyon çağrılınca ne olur?",a:"Gövde çalışmaz; bir üreteç nesnesi döner. Gövde next() ile ilk yield'e kadar ilerler."},{id:"py14k2",q:"[x for x in s] ile (x for x in s) farkı?",a:"İlki tüm listeyi bellekte oluşturur; ikincisi değerleri tek tek, ihtiyaç anında üretir."},{id:"py14k3",q:"yield from ne yapar?",a:"Başka bir yinelenebilirin tüm değerlerini olduğu gibi aktarır."}]},{id:"py15",no:15,language:"py",track:"py2",title:"Kapanışlar ve dekoratörler",short:"Dekoratörler",goal:"Fonksiyonları değer gibi kullan: fonksiyon döndüren fonksiyonlar, nonlocal ve davranış ekleyen dekoratörler.",concepts:["birinci sınıf fonksiyonlar","kapanış (closure)","nonlocal","dekoratör ve @","functools.wraps"],predict:{lang:"py",code:e`
def sayac():
    n = 0
    def artir():
        nonlocal n
        n += 1
        return n
    return artir

s = sayac()
s()
print(s())
`,options:["2","1","0","Hata verir"],answer:0,why:"artir, tanımlandığı ortamdaki n'yi hatırlar (kapanış). sayac() bittikten sonra bile n yaşar. İki çağrıdan sonra 2. nonlocal olmasaydı n += 1 UnboundLocalError verirdi."},example:{title:"Süre ölçen dekoratör",lang:"py",code:e`
import functools, time

def zamanla(f):
    @functools.wraps(f)
    def sarmalayici(*args, **kwargs):
        bas = time.perf_counter()
        sonuc = f(*args, **kwargs)
        sure = (time.perf_counter() - bas) * 1000
        print(f"{f.__name__} {sure:.1f} ms sürdü")
        return sonuc
    return sarmalayici

@zamanla
def topla(n):
    return sum(range(n))

print(topla(100_000), topla.__name__)
`,steps:[{lines:[3,11],text:"Dekoratör, bir fonksiyon alıp yeni bir fonksiyon döndüren fonksiyondur."},{lines:[5,7],text:"*args, **kwargs her türlü argümanı alıp orijinal fonksiyona aynen iletir."},{lines:[4],text:"functools.wraps, sarmalayıcıya orijinal fonksiyonun adını ve belgesini kopyalar."},{lines:[13,14],text:"@zamanla yazmak, topla = zamanla(topla) yazmakla aynıdır."}]},challenges:[a({id:"py15c1",kind:"Yaz",title:"Çarpan üreticisi",fn:"carpan",prompt:"`carpan(k)` aldığı sayıyı k ile çarpan **bir fonksiyon** döndürsün: `ikiyle = carpan(2); ikiyle(5)` → 10.",starter:e`
def carpan(k):
    pass
`,tests:[{label:"carpan(2)(5)",expr:"carpan(2)(5)",expected:10},{label:"bağımsız kapanışlar",setup:`uc = carpan(3)
on = carpan(10)`,expr:"[uc(4), on(4)]",expected:[12,40]},{label:"map ile",expr:"list(map(carpan(-1), [1, 2]))",expected:[-1,-2]}],hints:["İç içe bir fonksiyon tanımla ve onu (çağırmadan) döndür.","İç fonksiyon k'yi dış ortamdan hatırlar.","def ic(x): return x * k; return ic  — ya da return lambda x: x * k"],solution:e`
def carpan(k):
    def ic(x):
        return x * k
    return ic
`}),a({id:"py15c2",kind:"Yaz",title:"Çağrı sayan dekoratör",fn:"sayan",prompt:"`sayan` dekoratörü, süslediği fonksiyonun kaç kez çağrıldığını sarmalayıcının `cagri` özelliğinde tutsun. Fonksiyonun adı korunmalı (`functools.wraps`).",starter:e`
import functools

def sayan(f):
    return f
`,tests:[{label:"sayar",setup:`@sayan
def kare(x):
    return x * x
kare(2)
kare(3)`,expr:"kare.cagri",expected:2},{label:"sonuç değişmez",setup:`@sayan
def kare(x):
    return x * x`,expr:"kare(7)",expected:49},{label:"ad korunur",setup:`@sayan
def kare(x):
    return x * x`,expr:"kare.__name__",expected:"kare"},{label:"her fonksiyonun sayacı ayrı",setup:`@sayan
def a():
    pass
@sayan
def b():
    pass
a()
a()
b()`,expr:"[a.cagri, b.cagri]",expected:[2,1]}],hints:["Sarmalayıcı fonksiyon da bir nesnedir; ona özellik ekleyebilirsin: sarmalayici.cagri = 0.","Sarmalayıcının içinde sarmalayici.cagri += 1, sonra orijinal fonksiyonu çağır.","@functools.wraps(f) satırını sarmalayıcının üstüne ekle."],solution:e`
import functools

def sayan(f):
    @functools.wraps(f)
    def sarmalayici(*args, **kwargs):
        sarmalayici.cagri += 1
        return f(*args, **kwargs)
    sarmalayici.cagri = 0
    return sarmalayici
`}),a({id:"py15c3",kind:"Yaz",title:"Önbellek dekoratörü",fn:"onbellek",prompt:"`onbellek` dekoratörü, aynı argümanlarla yapılan çağrıların sonucunu bir sözlükte saklayıp tekrar hesaplamasın. Testler naif özyinelemeli fibonacci'yi hızlandıracak. (`functools.cache` kullanma.)",starter:e`
def onbellek(f):
    return f
`,tests:[{label:"fib(80) hızlı",setup:`@onbellek
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)`,expr:"fib(80)",expected:0x533163ef0321e4},{label:"aynı argüman bir kez hesaplanır",setup:`hesap = []
@onbellek
def kare(x):
    hesap.append(x)
    return x * x
kare(4)
kare(4)
kare(5)`,expr:"hesap",expected:[4,5]},{label:"hazır önbellek yok",codeNot:"lru_cache|functools\\.cache|@cache",codeHint:"kendin yaz"}],hints:["Dekoratörün içinde bir sözlük oluştur; kapanış sayesinde çağrılar arasında yaşar.","Anahtar olarak argüman demetini kullan: args.","if args not in sakli: sakli[args] = f(*args); return sakli[args]"],solution:e`
import functools

def onbellek(f):
    sakli = {}
    @functools.wraps(f)
    def sarmalayici(*args):
        if args not in sakli:
            sakli[args] = f(*args)
        return sakli[args]
    return sarmalayici
`})],cards:[{id:"py15k1",q:"Kapanış (closure) nedir?",a:"Tanımlandığı ortamdaki değişkenleri, o ortam sona erdikten sonra da hatırlayan iç fonksiyon."},{id:"py15k2",q:"@dekorator yazmak neyle eşdeğerdir?",a:"f = dekorator(f)."},{id:"py15k3",q:"functools.wraps neden kullanılır?",a:"Sarmalayıcıya orijinal fonksiyonun adını (__name__) ve belgesini kopyalar; hata ayıklama ve araçlar doğru adı görür."}]},{id:"py16",no:16,language:"py",track:"py2",title:"CSV ve JSON ile veri",short:"CSV & JSON",goal:"Gerçek dünyanın iki veri biçimini oku ve yaz: csv modülüyle tablolar, json modülüyle iç içe yapılar.",concepts:["csv.DictReader / DictWriter","io.StringIO","json.loads / json.dumps","tür dönüşümü"],predict:{lang:"py",code:e`
import json
veri = json.loads('{"ad": "Ada", "puanlar": [90, 85], "aktif": true}')
print(veri["aktif"], sum(veri["puanlar"]), type(veri).__name__)
`,options:["True 175 dict","true 175 dict","True 175 str","Hata verir"],answer:0,why:"json.loads JSON metnini Python yapısına çevirir: nesne → dict, dizi → list, true → True, null → None."},example:{title:"CSV'den okumak",lang:"py",code:e`
import csv, io, json

metin = """ad,sehir,puan
Ada,İzmir,90
Can,Ankara,72
Ece,İzmir,85
"""
satirlar = list(csv.DictReader(io.StringIO(metin)))
print(satirlar[0])

izmir = [s for s in satirlar if s["sehir"] == "İzmir"]
ortalama = sum(int(s["puan"]) for s in izmir) / len(izmir)
print(json.dumps({"sehir": "İzmir", "ortalama": ortalama}, ensure_ascii=False))
`,steps:[{lines:[9],text:"DictReader ilk satırı başlık sayar; her satırı {sütun: değer} sözlüğü olarak verir. io.StringIO metni dosya gibi okutur."},{lines:[12],text:"CSV'deki her değer metindir; sayı olarak kullanmak için int() / float() gerekir."},{lines:[13],text:"json.dumps Python yapısını JSON metnine çevirir. ensure_ascii=False Türkçe karakterleri olduğu gibi yazar."}]},challenges:[a({id:"py16c1",kind:"Yaz",title:"Sütun toplamı",fn:"sutun_toplami",prompt:"`sutun_toplami(csv_metni, sutun)` başlıklı CSV metnindeki verilen sütunun sayısal toplamını (float) döndürsün. Boş hücreler atlansın.",starter:e`
import csv, io

def sutun_toplami(csv_metni, sutun):
    pass
`,tests:[{label:"fiyatlar",expr:'sutun_toplami("urun,fiyat\\nkalem,12.5\\ndefter,30\\n", "fiyat")',expected:42.5},{label:"boş hücre",expr:'sutun_toplami("a,b\\n1,2\\n3,\\n", "b")',expected:2},{label:"tırnaklı virgül",expr:'sutun_toplami("ad,tutar\\n\\"Yılmaz, Ali\\",5\\nCan,7\\n", "tutar")',expected:12},{label:"csv modülü kullanılmış",codeMatch:"csv\\.",codeHint:"csv.DictReader"}],hints:["csv.DictReader(io.StringIO(csv_metni)) satırları sözlük olarak verir.",'Elle split(",") yapma: tırnak içindeki virgülleri csv modülü doğru işler.',"return sum(float(s[sutun]) for s in okuyucu if s[sutun])"],solution:e`
import csv, io

def sutun_toplami(csv_metni, sutun):
    okuyucu = csv.DictReader(io.StringIO(csv_metni))
    return sum(float(s[sutun]) for s in okuyucu if s[sutun])
`}),a({id:"py16c2",kind:"Yaz",title:"JSON özeti",fn:"json_ozet",prompt:'`json_ozet(metin)` kullanıcı listesi içeren JSON metnini okuyup `{"adet": …, "ortalama_yas": … (1 basamak), "sehirler": [sıralı, tekrarsız]}` sözlüğü döndürsün.',starter:e`
import json

def json_ozet(metin):
    pass
`,tests:[{label:"üç kullanıcı",expr:`json_ozet('[{"ad": "Ada", "yas": 30, "sehir": "İzmir"}, {"ad": "Can", "yas": 25, "sehir": "Ankara"}, {"ad": "Ece", "yas": 28, "sehir": "İzmir"}]')`,expected:{adet:3,ortalama_yas:27.7,sehirler:["Ankara","İzmir"]}},{label:"tek kullanıcı",expr:`json_ozet('[{"ad": "Bora", "yas": 19, "sehir": "Van"}]')`,expected:{adet:1,ortalama_yas:19,sehirler:["Van"]}}],hints:["json.loads(metin) bir sözlük listesi verir.",'Ortalama: sum(k["yas"] for k in liste) / len(liste), sonra round(…, 1).','Şehirler: sorted({k["sehir"] for k in liste})'],solution:e`
import json

def json_ozet(metin):
    kullanicilar = json.loads(metin)
    adet = len(kullanicilar)
    return {
        "adet": adet,
        "ortalama_yas": round(sum(k["yas"] for k in kullanicilar) / adet, 1),
        "sehirler": sorted({k["sehir"] for k in kullanicilar}),
    }
`}),a({id:"py16c3",kind:"Yaz",title:"CSV yaz",fn:"csv_yaz",prompt:"`csv_yaz(kayitlar, sutunlar)` sözlük listesini başlıklı CSV metnine çevirsin (satır sonu `\\n`). Virgül içeren değerler tırnaklanmalı; bunu `csv.DictWriter` halleder.",starter:e`
import csv, io

def csv_yaz(kayitlar, sutunlar):
    pass
`,tests:[{label:"iki kayıt",expr:'csv_yaz([{"ad": "Ada", "puan": 90}, {"ad": "Can", "puan": 72}], ["ad", "puan"])',expected:`ad,puan
Ada,90
Can,72
`},{label:"virgüllü değer",expr:'csv_yaz([{"ad": "Yılmaz, Ali", "puan": 1}], ["ad", "puan"])',expected:`ad,puan
"Yılmaz, Ali",1
`},{label:"geri okunabilir",setup:'m = csv_yaz([{"a": "x,y", "b": ""}], ["a", "b"])',expr:'list(csv.DictReader(io.StringIO(m)))[0]["a"]',expected:"x,y"}],hints:["Çıktıyı bir io.StringIO'ya yaz, sonunda .getvalue() ile metni al.",'csv.DictWriter(tampon, fieldnames=sutunlar, lineterminator="\\n")',"writeheader(), sonra writerows(kayitlar)."],solution:e`
import csv, io

def csv_yaz(kayitlar, sutunlar):
    tampon = io.StringIO()
    yazici = csv.DictWriter(tampon, fieldnames=sutunlar, lineterminator="\n")
    yazici.writeheader()
    yazici.writerows(kayitlar)
    return tampon.getvalue()
`})],cards:[{id:"py16k1",q:`CSV'yi neden split(",") ile değil csv modülüyle okumalı?`,a:"Tırnak içindeki virgülleri, kaçışları ve satır sonlarını csv modülü doğru işler."},{id:"py16k2",q:"JSON ↔ Python tür eşlemesi?",a:"nesne ↔ dict, dizi ↔ list, true/false ↔ True/False, null ↔ None, sayı ↔ int/float."},{id:"py16k3",q:"io.StringIO ne işe yarar?",a:"Bir metni dosya gibi okutur ya da yazılanları bellekte toplar."}]},{id:"py17",no:17,language:"py",track:"py2",title:"Düzenli ifadeler (re)",short:"Düzenli ifadeler",goal:"Metinde kalıp ara, ayıkla, doğrula ve dönüştür: karakter sınıfları, nicelikler, gruplar ve re.sub.",concepts:['ham metin r"..."',"\\d \\w \\s ve nicelikler","findall ve fullmatch","gruplar ve re.sub"],predict:{lang:"py",code:e`
import re
print(re.findall(r"\d+", "a1b22c333"))
`,options:["['1', '22', '333']","[1, 22, 333]","['1', '2', '2', '3', '3', '3']","['a', 'b', 'c']"],answer:0,why:"\\d bir rakam, + 'bir ya da daha fazla' demektir; findall örtüşmeyen tüm eşleşmeleri metin olarak döndürür. Sayıya çevirmek senin işin."},example:{title:"Ayıklama ve dönüştürme",lang:"py",code:e`
import re

log = "2026-11-09 hata: disk dolu; 2026-11-10 uyarı: yavaş"
tarihler = re.findall(r"\d{4}-\d{2}-\d{2}", log)
print(tarihler)

m = re.search(r"(\w+): (\w+)", log)
print(m.group(1), "→", m.group(2))

print(re.sub(r"(\d{4})-(\d{2})-(\d{2})", r"\3.\2.\1", log))
print(bool(re.fullmatch(r"[a-z]{3,8}", "kodera")))
`,steps:[{lines:[4],text:'{4} tam 4 tekrar demek. Kalıpları r"..." ham metniyle yaz; yoksa ters bölüleri Python yorumlar.'},{lines:[7,8],text:"Parantezler grup oluşturur; eşleşmenin parçalarına group(n) ile erişirsin."},{lines:[10],text:"re.sub'da \\1, \\2 gruplara gönderme yapar: tarih biçimi değişir."},{lines:[11],text:"fullmatch metnin TAMAMI kalıba uyuyorsa eşleşir; doğrulama için doğru araç budur."}]},challenges:[a({id:"py17c1",kind:"Yaz",title:"E-posta ayıkla",fn:"epostalar",prompt:"`epostalar(metin)` metindeki e-posta adreslerini (`ad@alan.uzantı`, ad kısmında harf, rakam, nokta, alt çizgi, artı, eksi olabilir) geçtikleri sırayla liste olarak döndürsün.",starter:e`
import re

def epostalar(metin):
    pass
`,tests:[{label:"iki adres",expr:'epostalar("Bana ada@quagen.dev ya da destek.ekip@ornek.com.tr adresinden yaz.")',expected:["ada@quagen.dev","destek.ekip@ornek.com.tr"]},{label:"artı işaretli",expr:'epostalar("x+test@mail.org!")',expected:["x+test@mail.org"]},{label:"yok",expr:'epostalar("@ işareti tek başına adres değil")',expected:[]}],hints:["Ad kısmı: [\\w.+-]+","Alan: [\\w-]+ ve ardından bir ya da daha fazla (\\.[\\w-]+) parçası. Grup kullanırsan findall grupları döndürür; (?:...) yakalamayan gruptur.",'re.findall(r"[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+", metin)'],solution:e`
import re

def epostalar(metin):
    return re.findall(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+", metin)
`}),a({id:"py17c2",kind:"Yaz",title:"Tarih biçimi çevir",fn:"tarih_cevir",prompt:"`tarih_cevir(metin)` metindeki tüm `YYYY-AA-GG` tarihlerini `GG.AA.YYYY` biçimine çevirsin; metnin geri kalanı aynen kalsın.",starter:e`
import re

def tarih_cevir(metin):
    pass
`,tests:[{label:"tek tarih",expr:'tarih_cevir("Teslim: 2026-11-09")',expected:"Teslim: 09.11.2026"},{label:"iki tarih",expr:'tarih_cevir("2025-01-31 ile 2025-02-01 arası")',expected:"31.01.2025 ile 01.02.2025 arası"},{label:"tarih yok",expr:'tarih_cevir("sürüm 1-2-3")',expected:"sürüm 1-2-3"}],hints:["Yılı, ayı ve günü ayrı gruplarla yakala.","re.sub'ın değiştirme metninde \\3 üçüncü grup demektir.",'re.sub(r"(\\d{4})-(\\d{2})-(\\d{2})", r"\\3.\\2.\\1", metin)'],solution:e`
import re

def tarih_cevir(metin):
    return re.sub(r"(\d{4})-(\d{2})-(\d{2})", r"\3.\2.\1", metin)
`}),a({id:"py17c3",kind:"Yaz",title:"Telefon doğrula",fn:"telefon_gecerli",prompt:"`telefon_gecerli(s)` metin tam olarak `05XX XXX XX XX` biçimindeyse (X rakam) True döndürsün. Baştaki ve sondaki boşluklar kabul edilmesin.",starter:e`
import re

def telefon_gecerli(s):
    return re.search(r"05\d{2} \d{3} \d{2} \d{2}", s) is not None
`,tests:[{label:"geçerli",expr:'telefon_gecerli("0532 123 45 67")',expected:!0},{label:"eksik hane",expr:'telefon_gecerli("0532 123 45 6")',expected:!1},{label:"fazladan karakter",expr:'telefon_gecerli("0532 123 45 678")',expected:!1},{label:"önünde metin",expr:'telefon_gecerli("tel: 0532 123 45 67")',expected:!1},{label:"boşluksuz",expr:'telefon_gecerli("05321234567")',expected:!1}],hints:["search metnin herhangi bir yerinde eşleşme bulursa yeter; fazlalıkları görmez.","Metnin tamamının uymasını isteyen fonksiyon hangisi?","re.fullmatch(...)"],solution:e`
import re

def telefon_gecerli(s):
    return re.fullmatch(r"05\d{2} \d{3} \d{2} \d{2}", s) is not None
`})],cards:[{id:"py17k1",q:"re.search, re.match ve re.fullmatch farkı?",a:"search her yerde arar, match yalnızca başta, fullmatch metnin tamamının uymasını ister."},{id:"py17k2",q:'Kalıplar neden r"..." ile yazılır?',a:"Ham metinde ters bölü (\\) Python tarafından yorumlanmaz, olduğu gibi re'ye ulaşır."},{id:"py17k3",q:"(?:...) ne işe yarar?",a:"Yakalamayan grup: gruplar ama findall sonucuna ayrı grup olarak girmez."}]},{id:"py18",no:18,language:"py",track:"py2",title:"Tarihler ve dataclass",short:"Tarih & dataclass",goal:"Zamanla doğru hesap yap (date, timedelta) ve veri taşıyan sınıfları @dataclass ile kısaca tanımla.",concepts:["date ve fromisoformat","timedelta","weekday ve strftime","@dataclass ve field"],predict:{lang:"py",code:e`
from datetime import date
print((date(2026, 3, 1) - date(2026, 2, 1)).days)
`,options:["28","30","29","31"],answer:0,why:"İki tarihin farkı bir timedelta'dır; .days gün sayısını verir. 2026 artık yıl değil, Şubat 28 gün. Ayların uzunluğunu kendin hesaplamaya çalışma: datetime bilir."},example:{title:"Teslim tarihi ve sipariş kaydı",lang:"py",code:e`
from dataclasses import dataclass, field
from datetime import date, timedelta

@dataclass
class Siparis:
    musteri: str
    tutar: float
    tarih: date = field(default_factory=date.today)

    def teslim(self, gun=3):
        return self.tarih + timedelta(days=gun)

s = Siparis("Ada", 249.9, date(2026, 12, 30))
print(s)
print(s.teslim(), s.teslim().strftime("%d.%m.%Y"))
print(Siparis("Can", 10, date(2026, 1, 1)) == Siparis("Can", 10, date(2026, 1, 1)))
`,steps:[{lines:[4,5,6,7],text:"@dataclass, alan listesinden __init__, __repr__ ve __eq__'i otomatik yazar."},{lines:[8],text:"Değiştirilebilir ya da her seferinde yeni olması gereken varsayılanlar için field(default_factory=...)."},{lines:[11],text:"Tarihe timedelta eklemek ay ve yıl sınırlarını doğru geçer: 30 Aralık + 3 gün = 2 Ocak."},{lines:[16],text:"__eq__ hazır geldiği için aynı alanlara sahip nesneler eşittir: True."}]},challenges:[a({id:"py18c1",kind:"Yaz",title:"Kaç gün kaldı?",fn:"gun_farki",prompt:'`gun_farki(bas, son)` `"YYYY-AA-GG"` biçimindeki iki tarih arasındaki gün farkını döndürsün (son, baştan önceyse negatif).',starter:e`
from datetime import date

def gun_farki(bas, son):
    pass
`,tests:[{label:"yılbaşına",expr:'gun_farki("2026-11-09", "2027-01-01")',expected:53},{label:"artık yıl",expr:'gun_farki("2024-02-28", "2024-03-01")',expected:2},{label:"geriye",expr:'gun_farki("2026-01-10", "2026-01-01")',expected:-9}],hints:['date.fromisoformat("2026-11-09") metni tarihe çevirir.',"İki tarihin farkı timedelta'dır.","return (date.fromisoformat(son) - date.fromisoformat(bas)).days"],solution:e`
from datetime import date

def gun_farki(bas, son):
    return (date.fromisoformat(son) - date.fromisoformat(bas)).days
`}),a({id:"py18c2",kind:"Yaz",title:"Haftanın günü",fn:"hafta_gunu",prompt:'`hafta_gunu(tarih)` `"YYYY-AA-GG"` tarihinin Türkçe gün adını döndürsün (`Pazartesi` … `Pazar`). Hazır yerel ayar kullanma; `weekday()` ile.',starter:e`
from datetime import date

GUNLER = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"]

def hafta_gunu(tarih):
    pass
`,tests:[{label:"2026-11-09",expr:'hafta_gunu("2026-11-09")',expected:"Pazartesi"},{label:"2023-10-29",expr:'hafta_gunu("2023-10-29")',expected:"Pazar"},{label:"2000-01-01",expr:'hafta_gunu("2000-01-01")',expected:"Cumartesi"}],hints:["weekday() Pazartesi için 0, Pazar için 6 döndürür.","Listeyi bu sayıyla indeksle.","return GUNLER[date.fromisoformat(tarih).weekday()]"],solution:e`
from datetime import date

GUNLER = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"]

def hafta_gunu(tarih):
    return GUNLER[date.fromisoformat(tarih).weekday()]
`}),a({id:"py18c3",kind:"Yaz",title:"Ürün dataclass'ı",fn:"Urun",prompt:"`@dataclass Urun(ad: str, fiyat: float, adet: int = 1, etiketler: list = …)` tanımla. Her ürünün etiket listesi **ayrı** olsun. `toplam()` fiyat × adet döndürsün.",starter:e`
from dataclasses import dataclass, field

class Urun:
    pass
`,tests:[{label:"toplam",expr:'Urun("kalem", 12.5, 4).toplam()',expected:50},{label:"varsayılan adet",expr:'Urun("defter", 30).adet',expected:1},{label:"eşitlik hazır",expr:'Urun("a", 1) == Urun("a", 1)',expected:!0},{label:"repr hazır",expr:'repr(Urun("a", 2.0))',expected:"Urun(ad='a', fiyat=2.0, adet=1, etiketler=[])"},{label:"etiket listeleri ayrı",setup:`a = Urun("a", 1)
b = Urun("b", 1)
a.etiketler.append("indirim")`,expr:"b.etiketler",expected:[]}],hints:["Sınıfın üstüne @dataclass yaz ve alanları ad: tür biçiminde sırala.","Liste varsayılanı doğrudan [] olamaz: field(default_factory=list).","def toplam(self): return self.fiyat * self.adet"],solution:e`
from dataclasses import dataclass, field

@dataclass
class Urun:
    ad: str
    fiyat: float
    adet: int = 1
    etiketler: list = field(default_factory=list)

    def toplam(self):
        return self.fiyat * self.adet
`})],cards:[{id:"py18k1",q:"İki tarih arasındaki gün sayısı?",a:"(son - bas).days; fark bir timedelta'dır."},{id:"py18k2",q:"@dataclass hangi metotları otomatik yazar?",a:"__init__, __repr__ ve __eq__ (istenirse sıralama ve hash de)."},{id:"py18k3",q:"dataclass'ta liste varsayılanı nasıl verilir?",a:"field(default_factory=list); her nesneye yeni bir liste oluşturur."}]},{id:"py19",no:19,language:"py",track:"py2",title:"Algoritmalar Python'da: heapq, bisect, BFS",short:"Algoritmalar",goal:"Standart kütüphanenin algoritmik araçlarıyla verimli çözümler: öncelik kuyruğu, ikili arama ve graf üzerinde genişlik öncelikli arama.",concepts:["heapq","bisect","deque ile BFS","karmaşıklık seçimi"],predict:{lang:"py",code:e`
import heapq
h = [5, 1, 4, 2]
heapq.heapify(h)
print(heapq.heappop(h), h[0])
`,options:["1 2","5 1","1 4","1 5"],answer:0,why:"heapify listeyi bir min-yığına dönüştürür: en küçük eleman her zaman h[0]'dadır. heappop onu çıkarır (1); sonra kalanlar arasından en küçük (2) başa gelir."},example:{title:"Üç araç",lang:"py",code:e`
import heapq, bisect
from collections import deque

gorevler = [(3, "rapor"), (1, "acil hata"), (2, "toplantı")]
heapq.heapify(gorevler)
print([heapq.heappop(gorevler)[1] for _ in range(3)])

notlar = [45, 60, 72, 88, 95]
print(bisect.bisect_left(notlar, 72), bisect.bisect_left(notlar, 80))

agac = {"a": ["b", "c"], "b": ["d"], "c": ["d"], "d": []}
kuyruk, gorulen = deque(["a"]), {"a"}
while kuyruk:
    dugum = kuyruk.popleft()
    print(dugum, end=" ")
    for k in agac[dugum]:
        if k not in gorulen:
            gorulen.add(k)
            kuyruk.append(k)
`,steps:[{lines:[4,5,6],text:"Demetler ilk elemana göre karşılaştırılır; yığın en düşük öncelikliyi önce verir."},{lines:[9],text:"bisect_left sıralı listede bir değerin girmesi gereken konumu O(log n)'de bulur: 72 → 2, 80 → 3."},{lines:[12,13,14],text:"BFS: kuyruktan çıkar, komşuları ekle. gorulen kümesi aynı düğümü iki kez işlemeyi önler."},{lines:[15],text:"Düğümler katman katman gezilir: a b c d."}]},challenges:[a({id:"py19c1",kind:"Yaz",title:"En küçük k eleman",fn:"en_kucuk_k",prompt:"`en_kucuk_k(sayilar, k)` en küçük k sayıyı artan sırada döndürsün. Büyük listede tüm listeyi sıralamadan, `heapq` ile.",starter:e`
import heapq

def en_kucuk_k(sayilar, k):
    pass
`,tests:[{label:"küçük örnek",expr:"en_kucuk_k([7, 2, 9, 1, 5], 3)",expected:[1,2,5]},{label:"k sıfır",expr:"en_kucuk_k([3], 0)",expected:[]},{label:"büyük liste",setup:"s = [(i * 7919) % 100003 for i in range(300000)]",expr:"en_kucuk_k(s, 4)",expected:[0,0,0,1]},{label:"heapq kullanılmış",codeMatch:"heapq\\.",codeHint:"heapq"}],hints:["heapq.nsmallest(k, dizi) tam olarak bunu yapar: O(n log k).","Ya da k elemanlık bir max-yığın tut (değerlerin negatifini koyarak).","return heapq.nsmallest(k, sayilar)"],solution:e`
import heapq

def en_kucuk_k(sayilar, k):
    return heapq.nsmallest(k, sayilar)
`}),a({id:"py19c2",kind:"Yaz",title:"İkili arama",fn:"ikili_ara",prompt:"`ikili_ara(sirali, x)` sıralı listede x'in **ilk** geçtiği indeksi, yoksa -1 döndürsün. O(log n) olmalı: `in`, `.index` ya da doğrusal döngü yok (`bisect` serbest).",starter:e`
def ikili_ara(sirali, x):
    pass
`,tests:[{label:"var",expr:"ikili_ara([1, 3, 5, 7, 9], 7)",expected:3},{label:"yok",expr:"ikili_ara([1, 3, 5], 4)",expected:-1},{label:"tekrarlarda ilki",expr:"ikili_ara([2, 2, 2, 3], 2)",expected:0},{label:"boş",expr:"ikili_ara([], 1)",expected:-1},{label:"milyon eleman",setup:"s = list(range(0, 2_000_000, 2))",expr:"[ikili_ara(s, 1_999_998), ikili_ara(s, 7)]",expected:[999999,-1]},{label:"doğrusal arama yok",codeNot:"\\.index\\(|\\bin\\s+sirali\\b",codeHint:"ikili arama"}],hints:["bisect.bisect_left, x'in girmesi gereken en soldaki konumu verir.","O konum listenin içindeyse ve oradaki eleman x ise bulunmuştur.","i = bisect.bisect_left(sirali, x); return i if i < len(sirali) and sirali[i] == x else -1"],solution:e`
import bisect

def ikili_ara(sirali, x):
    i = bisect.bisect_left(sirali, x)
    return i if i < len(sirali) and sirali[i] == x else -1
`}),a({id:"py19c3",kind:"Yaz",title:"En kısa yol",fn:"en_kisa_yol",prompt:"`en_kisa_yol(graf, bas, son)` komşuluk sözlüğüyle verilen ağırlıksız grafta bas'tan son'a en az kaç kenarla gidildiğini, yol yoksa -1 döndürsün (BFS).",starter:e`
from collections import deque

def en_kisa_yol(graf, bas, son):
    pass
`,tests:[{label:"metro",expr:'en_kisa_yol({"a": ["b", "c"], "b": ["d"], "c": ["d", "e"], "d": ["f"], "e": ["f"], "f": []}, "a", "f")',expected:3},{label:"aynı düğüm",expr:'en_kisa_yol({"a": []}, "a", "a")',expected:0},{label:"ulaşılamaz",expr:'en_kisa_yol({"a": ["b"], "b": [], "c": []}, "a", "c")',expected:-1},{label:"döngülü graf",expr:"en_kisa_yol({1: [2], 2: [1, 3], 3: [2, 4], 4: []}, 1, 4)",expected:3}],hints:["Kuyrukta (düğüm, uzaklık) çiftleri tut.","Çıkardığın düğüm hedefse uzaklığı döndür; değilse görülmemiş komşuları uzaklık + 1 ile ekle.","Döngülü graflar için görülen kümesi şart; kuyruk biterse -1."],solution:e`
from collections import deque

def en_kisa_yol(graf, bas, son):
    kuyruk = deque([(bas, 0)])
    gorulen = {bas}
    while kuyruk:
        dugum, uzaklik = kuyruk.popleft()
        if dugum == son:
            return uzaklik
        for komsu in graf.get(dugum, []):
            if komsu not in gorulen:
                gorulen.add(komsu)
                kuyruk.append((komsu, uzaklik + 1))
    return -1
`})],cards:[{id:"py19k1",q:"heapq varsayılan olarak hangi yığını kurar?",a:"Min-yığın: en küçük eleman h[0]'dadır. Max için değerlerin negatifi kullanılır."},{id:"py19k2",q:"bisect_left ne döndürür?",a:"Sıralı listede x'in, sırayı bozmadan girebileceği en soldaki konumu (O(log n))."},{id:"py19k3",q:"Ağırlıksız grafta en kısa yol için hangi arama?",a:"BFS (genişlik öncelikli): düğümleri uzaklık sırasıyla gezer. deque ve görülen kümesiyle."}]},{id:"py20",no:20,language:"py",track:"py2",title:"Mini proje: veri raporu aracı",short:"Veri raporu",goal:"Standart girdiden CSV okuyan, gruplayan, sıralayan ve biçimli rapor yazan bir komut satırı aracı yaz.",concepts:["sys.stdin + csv","gruplama ve toplama","çok ölçütlü sıralama","hizalı tablo çıktısı"],predict:{lang:"py",code:e`
print(f"|{'Ada':<6}|{90:>5}|{3.14159:.2f}|")
`,options:["|Ada   |   90|3.14|","|   Ada|90   |3.14|","|Ada|90|3.14|","|Ada   |90   |3.14159|"],answer:0,why:"Biçim belirteçleri: <6 sola yaslı 6 karakter, >5 sağa yaslı 5 karakter, .2f iki ondalık. Tablo hizalamanın temeli budur."},example:{title:"Hizalı rapor",lang:"py",code:e`
satislar = [("Ada", "İzmir", 1200.5), ("Can", "Ankara", 860.0), ("Ece", "İzmir", 2310.25)]

toplamlar = {}
for _, sehir, tutar in satislar:
    toplamlar[sehir] = toplamlar.get(sehir, 0) + tutar

print(f"{'Şehir':<8}{'Toplam':>10}")
print("-" * 18)
for sehir, toplam in sorted(toplamlar.items(), key=lambda t: -t[1]):
    print(f"{sehir:<8}{toplam:>10.2f}")
`,steps:[{lines:[3,4,5],text:"Gruplayıp topla: şehir → toplam."},{lines:[7,8],text:"Başlığı aynı genişliklerle yaz ki sütunlar hizalansın."},{lines:[9,10],text:"Toplama göre azalan sırala ve sayıları sağa yaslı, iki ondalıkla yaz."}]},challenges:[a({id:"py20c1",kind:"Yaz",title:"Kayıt özeti",fn:"main",mode:"stdout",prompt:"Standart girdiden `ad,sehir,puan` başlıklı CSV oku. Yazdır: `Kayıt: 4` ve `Ortalama: 81.25` (2 ondalık). Hiç kayıt yoksa `Kayıt: 0` ve `Ortalama: -`.",starter:e`
import sys, csv
`,tests:[{label:"dört kayıt",stdin:`ad,sehir,puan
Ada,İzmir,90
Can,Ankara,72
Ece,İzmir,85
Bora,Van,78
`,stdout:`Kayıt: 4
Ortalama: 81.25`},{label:"boş veri",stdin:`ad,sehir,puan
`,stdout:`Kayıt: 0
Ortalama: -`}],hints:["csv.DictReader(sys.stdin) satırları sözlük olarak verir.","Puanları int'e çevirip listede topla.",`print(f"Ortalama: {ort:.2f}") — kayıt yoksa '-' yaz.`],solution:e`
import sys, csv

puanlar = [int(s["puan"]) for s in csv.DictReader(sys.stdin)]
print(f"Kayıt: {len(puanlar)}")
if puanlar:
    print(f"Ortalama: {sum(puanlar) / len(puanlar):.2f}")
else:
    print("Ortalama: -")
`}),a({id:"py20c2",kind:"Yaz",title:"Şehir raporu",fn:"main",mode:"stdout",prompt:"Aynı CSV'yi oku ve her şehir için bir satır yaz: `İzmir: 2 kişi, ortalama 87.50`. Şehirleri **ortalamaya göre azalan**, eşitse şehir adına göre sırala.",starter:e`
import sys, csv
from collections import defaultdict
`,tests:[{label:"üç şehir",stdin:`ad,sehir,puan
Ada,İzmir,90
Can,Ankara,72
Ece,İzmir,85
Bora,Van,78
`,stdout:`İzmir: 2 kişi, ortalama 87.50
Van: 1 kişi, ortalama 78.00
Ankara: 1 kişi, ortalama 72.00`},{label:"eşit ortalamalar",stdin:`ad,sehir,puan
A,Rize,50
B,Bursa,50
`,stdout:`Bursa: 1 kişi, ortalama 50.00
Rize: 1 kişi, ortalama 50.00`}],hints:["defaultdict(list) ile şehir → puan listesi.","Her şehir için (şehir, kişi sayısı, ortalama) üçlüsü oluştur.","sorted(..., key=lambda t: (-t[2], t[0]))"],solution:e`
import sys, csv
from collections import defaultdict

gruplar = defaultdict(list)
for s in csv.DictReader(sys.stdin):
    gruplar[s["sehir"]].append(int(s["puan"]))

ozet = [(sehir, len(p), sum(p) / len(p)) for sehir, p in gruplar.items()]
for sehir, adet, ort in sorted(ozet, key=lambda t: (-t[2], t[0])):
    print(f"{sehir}: {adet} kişi, ortalama {ort:.2f}")
`}),a({id:"py20c3",kind:"Yaz",title:"Liderlik tablosu",fn:"main",mode:"stdout",prompt:"En yüksek puanlı **ilk 3** kişiyi hizalı tablo olarak yaz: başlık `#  Ad      Puan`, sonra `1  Ada       90` gibi satırlar. Biçim: sıra 3 karakter sola yaslı, ad 8 karakter sola yaslı, puan 4 karakter sağa yaslı. Eşit puanda ada göre.",starter:e`
import sys, csv
`,tests:[{label:"dört kayıt",stdin:`ad,sehir,puan
Ada,İzmir,90
Can,Ankara,72
Ece,İzmir,85
Bora,Van,85
`,stdout:`#  Ad      Puan
1  Ada       90
2  Bora      85
3  Ece       85`},{label:"iki kayıt",stdin:`ad,sehir,puan
Ze,X,1
Al,Y,2
`,stdout:`#  Ad      Puan
1  Al         2
2  Ze         1`}],hints:[`Başlık satırı da aynı biçimle: f"{'#':<3}{'Ad':<8}{'Puan':>4}".`,"Sırala: key=lambda s: (-puan, ad); ilk 3'ü dilimle.","enumerate(ilk3, 1) ile sıra numarası."],solution:e`
import sys, csv

kayitlar = [(s["ad"], int(s["puan"])) for s in csv.DictReader(sys.stdin)]
ilk3 = sorted(kayitlar, key=lambda t: (-t[1], t[0]))[:3]
print(f"{'#':<3}{'Ad':<8}{'Puan':>4}")
for sira, (ad, puan) in enumerate(ilk3, 1):
    print(f"{sira:<3}{ad:<8}{puan:>4}")
`})],cards:[{id:"py20k1",q:"f-string'de sola/sağa yaslama ve genişlik?",a:"{x:<8} sola, {x:>8} sağa, {x:^8} ortaya; sayı genişliktir."},{id:"py20k2",q:"Standart girdiden CSV okumak?",a:"csv.DictReader(sys.stdin) — sys.stdin dosya gibi davranır."},{id:"py20k3",q:"İlk 3'ü almak için tüm listeyi sıralamak şart mı?",a:"Hayır; büyük veride heapq.nlargest(3, ...) O(n log 3)'tür. Küçük veride sorted(...)[:3] okunaklıdır."}]}];window.KD_CURRICULUM=(window.KD_CURRICULUM||[]).concat(i)})();
;
/* assets/js/engine.js */
window.KD=window.KD||{},function(n){n.statik=!!window.QUAGEN_STATIK,n.bulut=!!window.QUAGEN_BULUT_HAZIR,n.adres=s=>s+(window.QUAGEN_SURUM?"?v="+window.QUAGEN_SURUM:""),n.hesapYok=n.statik&&!n.bulut,n.portfoyUrl=s=>n.statik?new URL("portfolyo.html?u="+encodeURIComponent(s),location.href).href:location.origin+"/p/"+encodeURIComponent(s),n.LANGS=[{id:"js",ad:"JavaScript",kisa:"JS",aciklama:"Web'in dili. Tarayıcıdan sunucuya, React'ten algoritmalara beş parkur.",key:"kd-nextgen-v1"},{id:"c",ad:"C",kisa:"C",aciklama:"Bilgisayarın nasıl çalıştığını öğreten dil: bellek, işaretçiler, derleyici.",key:"kd-nextgen-c"},{id:"py",ad:"Python",kisa:"Py",aciklama:"Okunaklı ve çok yönlü: otomasyon, veri işleme ve yapay zekânın dili. Tarayıcında gerçek Python 3.12.",key:"kd-nextgen-py"}],n.paths=[...n.LANGS,{id:"linux",ad:"Linux",kisa:">_",key:"kd-nextgen-linux",aciklama:"Terminal, dosyalar, Bash ve sistem yönetimi. Tüm dillerden bağımsız tek eğitim yolu."}];const v=n.LANGS.map(s=>s.id);let b=null;const x=v.includes(window.KD_FORCE_LANG)?window.KD_FORCE_LANG:null;try{b=x||new URLSearchParams(location.search).get("dil")}catch{}const d=!x&&b==="linux"&&/nextgen\.html$/.test(location.pathname);if(!v.includes(b))try{b=localStorage.getItem("kd-lang")}catch{}if(v.includes(b)||(b="js"),d&&(b="linux"),!x&&!d)try{localStorage.setItem("kd-lang",b)}catch{}n.lang=b,n.langInfo=(s=b)=>n.paths.find(f=>f.id===s);const _=s=>!!s&&typeof s=="object"&&!Array.isArray(s),h=s=>{try{const f=JSON.parse(localStorage.getItem(s)||"null");return _(f)?f:null}catch{return null}};n.readLangState=s=>{const f=n.langInfo(s).key;let r=null;try{r=localStorage.getItem(f)}catch{}return h(f)||(r?h(f+"-yedek"):null)},n.readProfile=()=>h("kd-profile")||{},n.kayitlariSil=()=>{for(const s of n.paths)for(const f of["","-yedek","-bozuk"])localStorage.removeItem(s.key+f);localStorage.removeItem("quagen-mat"),localStorage.removeItem("quagen-mat-tur"),localStorage.removeItem("quagen-mat-yer")},n.kayitOnar=(s,f)=>{const r=Object.assign({},f,_(s)?s:{});for(const l of Object.keys(f)){const y=f[l];y!==null&&(Array.isArray(y)?!Array.isArray(r[l]):_(y)?!_(r[l]):typeof y=="number"?!Number.isFinite(r[l]):typeof r[l]!=typeof y)&&(r[l]=y)}return r.phases=Object.fromEntries(Object.entries(r.phases).filter(([,l])=>_(l)).map(([l,y])=>{const O=Object.assign({predict:null,viewed:!1},y);for(const M of["passed","attempts","hintsUsed","explain"])_(O[M])||(O[M]={});return[l,O]})),r.cards=Object.fromEntries(Object.entries(r.cards).filter(([,l])=>_(l))),r.daily=Object.fromEntries(Object.entries(r.daily).filter(([,l])=>Number.isFinite(l))),Number.isFinite(r.streak.count)||(r.streak=Object.assign({},r.streak,{count:0})),r}}(window.KD),function(n){const v=n.langInfo().key,b=["name","theme","font"],x=()=>({xp:0,streak:{count:0,last:null,best:0},phases:{},cards:{},code:{},mix:0,daily:{},stats:{reviews:0,hintless:0},badges:{},skills:{},calib:[],placed:{},placement:null,prefs:{name:"",goal:50,theme:"system",font:14,level:"",onboarded:!1}}),d=v+"-yedek",_=v+"-bozuk",h=i=>{try{return localStorage.getItem(i)}catch{return null}};let s,f="";{const i=h(v),w=n.readLangState(n.lang);let t=!i;try{const a=JSON.parse(i);t=t||!!a&&typeof a=="object"&&!Array.isArray(a)}catch{}if(s=n.kayitOnar(w,x()),t){if(s.updatedAt&&i!==h(d))try{localStorage.setItem(d,i)}catch{}}else{f=w?"yedekten":"sifirdan";try{localStorage.setItem(_,i)}catch{}}}const r=(i=new Date)=>i.toLocaleDateString("sv");function l(i){try{(!i?.sessiz||!s.updatedAt)&&(s.updatedAt=Date.now());const w=JSON.stringify(s);try{localStorage.setItem(v,w)}catch{localStorage.removeItem(_),localStorage.removeItem(d),localStorage.setItem(v,w)}n.kayitHatasi=!1;const t=n.readProfile();for(const a of b)t[a]=s.prefs[a];n.lang!=="linux"&&(t.lastLang=n.lang),localStorage.setItem("kd-profile",JSON.stringify(t))}catch{n.kayitHatasi||(n.kayitHatasi=!0,n.onKayitHatasi&&n.onKayitHatasi())}!(i&&i.sessiz)&&n.onSave&&n.onSave()}function y(i){return s.phases[i]||(s.phases[i]={predict:null,viewed:!1,passed:{},attempts:{},hintsUsed:{},explain:{}})}function O(i){const w=r(),t=new Date;return t.setDate(t.getDate()-2),!!s.prefs.protect&&i.last===r(t)&&i.count>=3&&(!i.used||Date.parse(w)-Date.parse(i.used)>=7*864e5)}const M=(i=s.streak)=>i&&(i.last===r()||i.last===r(new Date(Date.now()-864e5))||O(i))&&i.count||0;function k(){const i=r(),w=s.streak;if(w.last===i)return;const t=r(new Date(Date.now()-864e5)),a=O(w);a&&(w.used=i),w.count=w.last===t||a?w.count+1:1,w.last=i,w.best=Math.max(w.best||0,w.count)}function E(i){s.xp+=i,k();const w=r();s.daily[w]=(s.daily[w]||0)+i,l(),n.emit&&n.emit("xp",i)}const e=x();for(const i of["daily","stats","badges","prefs","skills","placed"])s[i]=Object.assign({},e[i],s[i]||{});Array.isArray(s.calib)||(s.calib=[]);const c=n.readProfile();for(const i of b)c[i]!==void 0&&c[i]!==""&&(s.prefs[i]=c[i]);s.streak=Object.assign({best:0},s.streak),s.streak.best=Math.max(s.streak.best||0,s.streak.count||0),n.store={get state(){return s},onarim:f,save:l,phase:y,addXP:E,day:r,seri:M,replace(i,w){s=n.kayitOnar(i,x());const t=n.readProfile();for(const a of b)t[a]!==void 0&&t[a]!==""&&(s.prefs[a]=t[a]);l(w)},reset(){try{localStorage.removeItem(d),localStorage.removeItem(_)}catch{}const{prefs:i,mat:w}=s;s=x(),s.resetAt=Date.now(),s.prefs=i,w&&(s.mat=w),l()}}}(window.KD),function(n){const v="kd-hesap-sahibi",b="kd-son-kullanici",x=function(t){try{if(!arguments.length){const a=JSON.parse(localStorage.getItem(b)||"null");return a&&a.id?a:null}t?localStorage.setItem(b,JSON.stringify(t)):localStorage.removeItem(b)}catch{}return null},d=t=>t.json().catch(()=>({})),_=(t,a="GET",o)=>fetch(t,{method:a,credentials:"same-origin",headers:o?{"Content-Type":"application/json"}:{},body:o?JSON.stringify(o):void 0});n.mergeLinux=function(a,o){if(!a?.linuxLab?.version)return o;if(!o?.linuxLab?.version)return a;const[u,g]=a.updatedAt>o.updatedAt?[o,a]:[a,o],p=u.linuxLab,m=g.linuxLab,S={...p,...m,repairs:{...p.repairs,...m.repairs},done:{...p.done,...m.done},earned:{...p.earned,...m.earned},mistakes:{...p.mistakes,...m.mistakes},review:{},reviewAt:{},resume:{},resetAt:{}};for(const L of new Set([...Object.keys(p.resume||{}),...Object.keys(m.resume||{})])){const A=p.resetAt?.[L]||0,z=m.resetAt?.[L]||0;(A||z)&&(S.resetAt[L]=Math.max(A,z)),S.resume[L]=S.done[L]?0:Math.max(A>=z&&p.resume?.[L]||0,z>=A&&m.resume?.[L]||0)}for(const L of new Set([...Object.keys(p.review||{}),...Object.keys(m.review||{}),...Object.keys(p.reviewAt||{}),...Object.keys(m.reviewAt||{})])){const A=p.reviewAt?.[L]||0,z=m.reviewAt?.[L]||0;(A||z)&&(S.reviewAt[L]=Math.max(A,z)),(A||z?(A>z?p:m).review?.[L]:p.review?.[L]||m.review?.[L])&&(S.review[L]=!0)}for(const L of["exam","previousExam"])(p[L]?.score??-1)>(m[L]?.score??-1)&&(S[L]=p[L]);(p.bestPrediction!=null||m.bestPrediction!=null)&&(S.bestPrediction=Math.max(p.bestPrediction||0,m.bestPrediction||0));const j={...u.daily,...g.daily};for(const L of Object.keys(j))j[L]=Math.max(u.daily?.[L]||0,g.daily?.[L]||0);const N=n.mergeLabs(u.lab,g.lab);return{...g,daily:j,lab:N,linuxLab:S,xp:5*Object.keys(S.earned).length}};const h=new Map;async function s(t,a){const o=e.kullanici.id+"/"+t,u=await _("/api/ilerleme/"+t,"PUT",{durum:a,base:h.get(o)});if(u.ok){const g=await d(u);g.guncelleme&&h.set(o,g.guncelleme)}return u}const f=t=>JSON.stringify(t,(a,o)=>o&&typeof o=="object"&&!Array.isArray(o)?Object.fromEntries(Object.entries(o).sort(([u],[g])=>u.localeCompare(g))):o),r=(t,a)=>Object.keys({...t,...a}),l=(t,a,o)=>Object.fromEntries(r(t,a).map(u=>[u,o(t?.[u],a?.[u],u)])),y=(t,a)=>Math.max(t||0,a||0);function O(t=[],a=[],o=500){return[...new Map([...t,...a].map(g=>[g.id||f(g),g])).values()].sort((g,p)=>String(g.date||"").localeCompare(String(p.date||""))||(g.at||0)-(p.at||0)||f(g).localeCompare(f(p))).slice(-o)}n.mergeLabs=(t,a)=>l(t,a,(o={},u={})=>{const g=(o.resetAt||0)>(u.resetAt||0)?o:u,p=(o.resetAt||0)===(u.resetAt||0);return{...g,adim:p?y(o.adim,u.adim):g.adim||0,bitti:!!(p?o.bitti||u.bitti:g.bitti),kazanildi:!!(o.kazanildi||u.kazanildi),...o.tarih||u.tarih?{tarih:[o.tarih,u.tarih].filter(Boolean).sort()[0]}:{}}}),n.mergeMat=function(t,a){const o=p=>p&&typeof p=="object"&&!Array.isArray(p)?p:{};t=o(t),a=o(a);const u={},g=(a.provaAn||0)>(t.provaAn||0)?a:t;for(const p of r(t,a)){if(p.startsWith("prova")){p in g&&(u[p]=g[p]);continue}const m=o(t[p]),S=o(a[p]);if(p==="takil"){u[p]=l(m,S,(j,N)=>(N?.n||0)>(j?.n||0)?N:j||N);continue}u[p]={adim:{...o(m.adim),...o(S.adim)},dogru:{...o(m.dogru),...o(S.dogru)}},(m.tekrar||S.tekrar)&&(u[p].tekrar=l(o(m.tekrar),o(S.tekrar),(j,N)=>(N?.n||0)>(j?.n||0)?N:j||N)),(m.puan!=null||S.puan!=null)&&(u[p].puan=y(m.puan,S.puan))}return u};const M=t=>{let a=null;try{a=JSON.parse(localStorage.getItem("quagen-mat")||"null")}catch{}return a&&Object.keys(a).length?{...t,mat:n.mergeMat(a,t?.mat)}:t};n.mergeProgress=function(t,a){const o=k(t,a);return o&&(t?.mat||a?.mat)?{...o,mat:n.mergeMat(t?.mat,a?.mat)}:o};function k(t,a){if(!t||!a)return t||a;if((t.updatedAt||0)>(a.updatedAt||0)&&([t,a]=[a,t]),(a.resetAt||0)!==(t.resetAt||0))return(a.resetAt||0)>(t.resetAt||0)?a:t;const o={...t,...a,xp:y(t.xp,a.xp),daily:l(t.daily,a.daily,y)};for(const u of["cards","badges","skills","code","placed"])(t[u]||a[u])&&(o[u]={...t[u],...a[u]});if(o.phases=l(t.phases,a.phases,(u={},g={})=>({...u,...g,viewed:!!(u.viewed||g.viewed),passed:{...u.passed,...g.passed},attempts:l(u.attempts,g.attempts,y),hintsUsed:{...u.hintsUsed,...g.hintsUsed},explain:{...u.explain,...g.explain}})),(t.lab||a.lab)&&(o.lab=n.mergeLabs(t.lab,a.lab)),t.study||a.study){const u=t.study||{},g=a.study||{},p=l(u.points,g.points,y),m=S=>Object.values(S||{}).reduce((j,N)=>j+N,0);o.xp=y((t.xp||0)-m(u.points),(a.xp||0)-m(g.points))+m(p),o.study={...u,...g,earned:{...u.earned,...g.earned},points:p,events:O(u.events,g.events),history:O(u.history,g.history,100)}}if(t.cFinal||a.cFinal){const u=t.cFinal||{},g=a.cFinal||{},p=o.cFinal={...u,...g,markAt:l(u.markAt,g.markAt,y),marks:l(u.marks,g.marks,(m,S,j)=>(u.markAt?.[j]||0)>(g.markAt?.[j]||0)?m:S??m),exams:l(u.exams,g.exams,(m,S)=>!m||!S?m||S:(m.started||0)!==(S.started||0)?(m.started||0)>(S.started||0)?m:S:m.finished?m:S.finished?S:{...m,...S,answers:{...m.answers,...S.answers}}),rounds:O(u.rounds,g.rounds,20),archive:O(u.archive,g.archive,30)};p.round&&p.rounds.some(m=>m.at===p.round.at)&&delete p.round,(u.lab||g.lab)&&(p.lab={...u.lab,...g.lab,...Object.fromEntries(["review","stars","notes","errors"].map(m=>[m,{...u.lab?.[m],...g.lab?.[m]}]))})}return o}const E=new Set,e={kullanici:null,portfoy:null,durum:"yerel",dinle(t){return E.add(t),()=>E.delete(t)},yay(){E.forEach(t=>{try{t(e)}catch{}})},cevrimdisi:!1,son:()=>{try{return n.bulut&&!localStorage.getItem("quagen-oturum")?null:x()||null}catch{return null}},async ben(){if(n.hesapYok)return e.kullanici=null,e.yay(),null;let t=!1;try{let a=0;const o=await Promise.race([_("/api/auth/ben"),new Promise((u,g)=>{a=setTimeout(()=>g(new Error("zaman aşımı")),6e3)})]).finally(()=>clearTimeout(a));if(o.ok){const u=await d(o);e.kullanici=u.kullanici,e.portfoy=u.portfoy||null}else e.kullanici=null,t=o.status===0||o.status>=500}catch{e.kullanici=null,t=!0}return e.kullanici?x(e.kullanici):t?e.kullanici=x():x(null),e.cevrimdisi=t&&!!e.kullanici,e.cevrimdisi&&(e.durum="cevrimdisi"),e.yay(),e.kullanici},async kayit(t){if(n.hesapYok)throw Object.assign(new Error("Bu demo sürümünde hesaplar kapalı. İlerlemen bu tarayıcıda saklanıyor."),{alanlar:{}});const a=await _("/api/auth/kayit","POST",t),o=await d(a);if(!a.ok)throw Object.assign(new Error(o.error||"Kayıt başarısız."),{alanlar:o.alanlar||{},status:a.status});return e.kullanici=o.kullanici,e.yay(),o.kullanici},async giris(t){if(n.hesapYok)throw Object.assign(new Error("Bu demo sürümünde hesaplar kapalı. İlerlemen bu tarayıcıda saklanıyor."),{alanlar:{}});const a=await _("/api/auth/giris","POST",t),o=await d(a);if(!a.ok)throw Object.assign(new Error(o.error||"Giriş başarısız."),{status:a.status});return e.kullanici=o.kullanici,e.yay(),o.kullanici},async cikis(){if(x(null),clearTimeout(e.zamanlayici),await e.esitle(),e.durum!=="esitlendi")return window.alert("İlerlemen henüz gönderilemedi. Kayıtların bu cihazda kaldı. Bağlantını kontrol edip çıkışı yeniden dene."),!1;try{if(!(await _("/api/auth/cikis","POST",{})).ok)throw new Error}catch{return window.alert("Çıkış yapılamadı. Tekrar dene."),!1}try{n.kayitlariSil(),localStorage.removeItem(v)}catch{}return e.kullanici=null,e.yay(),!0},async esitle(t=!0){if(!e.kullanici||e.cevrimdisi)return e.durum="cevrimdisi",!1;e.durum="esitleniyor",e.yay();let a=null;try{a=localStorage.getItem(v)}catch{}if(a&&a!==e.kullanici.id){n.store.replace({},{sessiz:!0});try{n.kayitlariSil()}catch{}}try{localStorage.setItem(v,e.kullanici.id)}catch{}try{const o=await _("/api/ilerleme");if(!o.ok)throw new Error;const u=(await d(o)).ilerleme||{};let g=!1;for(const p of n.paths){h.set(e.kullanici.id+"/"+p.id,u[p.id]?.guncelleme||0);const m=n.readLangState(p.id),S=u[p.id]&&u[p.id].durum;if(!m&&!S&&!(p.id==="js"&&M(null)))continue;const j=p.id==="linux"?n.mergeLinux(m,S):n.mergeProgress(p.id==="js"?M(m):m,S);if(j&&(f(j)!==f(m)&&(p.id===n.lang?(n.store.replace(j,{sessiz:!0}),g=!0):localStorage.setItem(p.key,JSON.stringify(j))),f(j)!==f(S))){const N=await s(p.id,j);if(t&&N.status===409)return e.esitle(!1);if(!N.ok)throw new Error("Kayıt bekliyor")}}return e.durum="esitlendi",e.yay(),g}catch{return e.durum="hata",e.yay(),!1}},zamanlayici:null,planla(){e.kullanici&&(clearTimeout(e.zamanlayici),e.durum="esitleniyor",e.yay(),e.zamanlayici=setTimeout(()=>e.yukleSimdi().catch(()=>{e.durum="hata",e.yay()}),n.lang==="linux"?350:1500))},async yukleSimdi(){if(!e.kullanici||!n.store)return;clearTimeout(e.zamanlayici),e.zamanlayici=null;let t;if(!h.has(e.kullanici.id+"/"+n.lang))return n.store.save({sessiz:!0}),e.esitle();try{if(t=await s(n.lang,n.store.state),t.status===409)return e.esitle()}catch{t={ok:!1,status:0}}!t.ok&&(t.status===0||t.status>=500)&&typeof navigator<"u"&&navigator.onLine===!1?(e.cevrimdisi=!0,e.durum="cevrimdisi"):(e.cevrimdisi=!1,e.durum=t.ok?"esitlendi":"hata",t.status===409&&window.KD_APP?.toast("Başka cihazda değişiklik var. Hesap merkezinden eşitle.")),e.yay()},async portfoyKaydet(t){const a=await _("/api/portfoy","PUT",t),o=await d(a);if(!a.ok)throw new Error(o.error||"Portföy kaydedilemedi.");return e.portfoy=o.portfoy,e.yay(),o.portfoy},verim(){const t={};for(const a of n.paths){const o=n.store&&a.id===n.lang?n.store.state:n.readLangState(a.id);o&&(t[a.id]=o)}return{tur:"quagen-verim",surum:1,tarih:new Date().toISOString(),hesap:e.kullanici||null,portfoy:e.portfoy||null,profil:n.readProfile(),ilerleme:t}},verimiYukle(t){const a=g=>!!g&&typeof g=="object"&&!Array.isArray(g);if(!a(t))throw new Error("Dosya okunamadı.");const o=t.tur==="quagen-verim"?t.ilerleme:"phases"in t?{[n.lang]:t}:null,u=a(o)?n.paths.filter(g=>a(o[g.id])&&a(o[g.id].phases)):[];if(!u.length)throw new Error("Bu dosyada QUAGEN ilerlemesi yok.");for(const g of u){const p=Object.assign({},o[g.id],{updatedAt:Date.now()});g.id===n.lang?n.store.replace(p):localStorage.setItem(g.key,JSON.stringify(p))}return u.map(g=>g.id)},async hesapSil(t){const a=await _("/api/hesap","DELETE",{parola:t}),o=await d(a);if(!a.ok)throw new Error(o.error||"Hesap silinemedi.");clearTimeout(e.zamanlayici),e.zamanlayici=null,e.portfoy=null;try{n.kayitlariSil(),localStorage.removeItem(v);for(const u of Object.keys(localStorage))/^(kd-|quagen-)/.test(u)&&localStorage.removeItem(u)}catch{}x(null),e.kullanici=null,e.yay()}};n.hesap=e,n.onSave=()=>e.planla();const c=()=>{if(e.kullanici&&e.durum==="esitleniyor"&&n.store)try{clearTimeout(e.zamanlayici);const t=JSON.stringify({durum:n.store.state,base:h.get(e.kullanici.id+"/"+n.lang)??0});fetch("/api/ilerleme/"+n.lang,{method:"PUT",keepalive:(typeof TextEncoder=="function"?new TextEncoder().encode(t).length:t.length)<=6e4,credentials:"same-origin",headers:{"Content-Type":"application/json"},body:t}).then(async a=>{if(!a.ok)return;const o=await d(a);o.guncelleme&&e.kullanici&&h.set(e.kullanici.id+"/"+n.lang,o.guncelleme)}).catch(()=>{})}catch{}};let i=0;addEventListener("online",w);function w(){!e.kullanici||n.hesapYok||e.ben().then(t=>{if(t&&!e.cevrimdisi)return n.store.save({sessiz:!0}),e.esitle()}).catch(()=>{})}e.dinle(()=>{clearTimeout(i),e.cevrimdisi&&typeof navigator<"u"&&navigator.onLine&&(i=setTimeout(w,2e4),i&&i.unref&&i.unref())}),addEventListener("pagehide",c),addEventListener("visibilitychange",()=>{typeof document<"u"&&document.visibilityState==="hidden"&&c()})}(window.KD),function(n){const v=n.store,b=[.4872,1.4003,3.7145,13.8206,5.1618,1.2298,.8975,.031,1.6474,.1367,1.0461,2.1072,.0793,.3246,1.587,.2272,2.8755],x=-.5,d=19/81,_=.9,h=864e5,s=6e4,f={0:1,3:2,4:3,5:4},r=e=>Math.min(10,Math.max(1,e)),l=(e,c)=>Math.pow(1+d*e/c,x),y=e=>r(b[4]-(e-3)*b[5]),O=e=>Math.min(36500,Math.max(1,Math.round(e/d*(Math.pow(_,1/x)-1))));function M(e){if(!e||e.s!==void 0)return e;const c={s:null,d:null,last:null,due:e.due||Date.now(),reps:e.reps||0,lapses:0};return e.reps>0&&e.interval>0&&(c.s=e.interval,c.d=r(11-(e.ease-1.3)*5),c.last=c.due-e.interval*h),c}function k(e,c,i=Date.now()){const w=f[c]||3,t=Object.assign({},e);if(!t.s)t.s=b[w-1],t.d=y(w);else{const a=Math.max(0,(i-(t.last||i))/h),o=l(a,t.s);t.d=r(b[7]*y(3)+(1-b[7])*(t.d-b[6]*(w-3))),w===1?(t.s=Math.max(.1,b[11]*Math.pow(t.d,-b[12])*(Math.pow(t.s+1,b[13])-1)*Math.exp(b[14]*(1-o))),t.lapses=(t.lapses||0)+1):t.s=t.s*(Math.exp(b[8])*(11-t.d)*Math.pow(t.s,-b[9])*(Math.exp(b[10]*(1-o))-1)*(w===2?b[15]:1)*(w===4?b[16]:1)+1)}return t.reps=(t.reps||0)+1,t.last=i,t.due=w===1?i+10*s:i+O(t.s)*h,t}const E=e=>{const c=e/s;if(c<60)return Math.round(c)+" dk";const i=e/h;return i<30?Math.round(i)+" gün":i<365?Math.round(i/30)+" ay":(i/365).toFixed(1)+" yıl"};for(const e in v.state.cards)v.state.cards[e]=M(v.state.cards[e]);n.srs={enroll(e){let c=!1;e.forEach(i=>{v.state.cards[i]||(v.state.cards[i]={s:null,d:null,last:null,due:Date.now(),reps:0,lapses:0},c=!0)}),c&&v.save()},review(e,c){const i=k(M(v.state.cards[e])||{s:null,reps:0},c);return v.state.cards[e]=i,v.save(),i},preview(e){const c=M(v.state.cards[e])||{s:null},i=Date.now();return Object.fromEntries([0,3,4,5].map(w=>[w,E(k(c,w,i).due-i)]))},retrievability(e){const c=v.state.cards[e];return!c||!c.s||!c.last?null:l((Date.now()-c.last)/h,c.s)},due(e){const c=Date.now();return e.filter(i=>v.state.cards[i.id]&&v.state.cards[i.id].due<=c)},upcoming(e=7){const c=Array(e).fill(0),i=new Date;i.setHours(0,0,0,0);for(const w in v.state.cards){const t=Math.floor((v.state.cards[w].due-i)/h);t>=0&&t<e?c[t]++:t<0&&c[0]++}return c}}}(window.KD),function(n){const v=n.store,b={L0:.15,T:.12,S:.1,G:.2},x=d=>Math.min(.999,Math.max(.001,d));n.bkt={MASTERY:.95,get(d){const _=v.state.skills[d];return _??null},observe(d,_,h=1){let s=v.state.skills[d]==null?b.L0:x(v.state.skills[d]);const f=b.S,r=Math.min(.45,b.G+(1-h)*.25),l=_?s*(1-f)/(s*(1-f)+(1-s)*r):s*f/(s*f+(1-s)*(1-r));return s=l+(1-l)*b.T,v.state.skills[d]=x(Math.round(s*1e3)/1e3),v.save(),s},prior(d,_){v.state.skills[d]=Math.max(v.state.skills[d]||0,_),v.save()}},n.calib={record(d,_){v.state.calib.push({c:d,ok:!!_,t:Date.now()}),v.state.calib.length>400&&v.state.calib.shift(),v.save()},summary(){const d=v.state.calib;if(!d.length)return null;const _=d.reduce((r,l)=>r+Math.pow(l.c-(l.ok?1:0),2),0)/d.length,h=[.3,.6,.9].map(r=>{const l=d.filter(y=>y.c===r);return{c:r,n:l.length,rate:l.length?l.filter(y=>y.ok).length/l.length:null}}),s=d.reduce((r,l)=>r+l.c,0)/d.length,f=d.filter(r=>r.ok).length/d.length;return{n:d.length,brier:_,buckets:h,bias:s-f}}}}(window.KD),function(n){n.TABLO_SRC="console.table=function(v){if(v===null||typeof v!=='object')return console.log(v);var ks=Object.keys(v),bas=[],tek=false,nes=function(x){return x!==null&&typeof x==='object'},yaz=function(x){return x===undefined?'':typeof x==='string'?x:fmt(x)};ks.forEach(function(k){if(nes(v[k]))Object.keys(v[k]).forEach(function(s){if(bas.indexOf(s)<0)bas.push(s)});else tek=true});var l=[['(index)'].concat(bas,tek?['Values']:[])].concat(ks.map(function(k){return[k].concat(bas.map(function(s){return nes(v[k])?yaz(v[k][s]):''}),tek?[nes(v[k])?'':yaz(v[k])]:[])})),en=l[0].map(function(_,i){return Math.max.apply(null,l.map(function(r){return Array.from(r[i]).length}))}),cizgi=function(a,b,c){return a+en.map(function(n){return'─'.repeat(n+2)}).join(b)+c},s=l.map(function(r){return'│'+r.map(function(x,i){return' '+x+' '.repeat(en[i]-Array.from(x).length)+' '}).join('│')+'│'});s.splice(1,0,cizgi('├','┼','┤'));console.log([cizgi('┌','┬','┐')].concat(s,[cizgi('└','┴','┘')]).join(String.fromCharCode(10)))};";const v=`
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
${n.TABLO_SRC}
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
};`;let b=null;n.run=function(x,d={}){return new Promise(_=>{b||(b=URL.createObjectURL(new Blob([v],{type:"text/javascript"})));const h=new Worker(b),s=[],f=d.timeout||3e3,r=setTimeout(()=>{h.terminate(),_({logs:s,timeout:!0,error:"Zaman aşımı: kod "+f/1e3+" saniyede bitmedi. Sonsuz döngü olabilir mi?"})},f);h.onmessage=l=>{const y=l.data;if(y.type==="log"){s.push(y),d.onLog&&d.onLog(y);return}clearTimeout(r),h.terminate(),_(Object.assign({logs:s},y))},h.onerror=l=>{l.preventDefault(),clearTimeout(r),h.terminate(),_({logs:s,error:l.message})},h.postMessage({code:x,fn:d.fn,tests:d.tests,wait:d.wait,mode:d.mode,setup:d.setup,db:d.db})})}}(window.KD),function(n){const v="body{margin:16px;font:15px/1.5 system-ui,-apple-system,sans-serif;color:#121110;background:#fff}",b=`{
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
  }`,x="https://unpkg.com/react@18.3.1/umd/react.development.js",d="https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js",_="https://unpkg.com/@babel/standalone@7.24.7/babel.min.js";let h=null;n.loadBabel=()=>h||(h=new Promise((e,c)=>{if(window.Babel)return e(window.Babel);const i=document.createElement("script");i.src=_,i.onload=()=>e(window.Babel),i.onerror=()=>{h=null,c(new Error("JSX derleyicisi yüklenemedi. İnternet bağlantını kontrol et."))},document.head.appendChild(i)})),n.compileJsx=async e=>{const c=await n.loadBabel(),i=e.replace(/^[ \t]*import\b[^\n]*$/gm,"").replace(/^([ \t]*)export\s+default\s+(?=(function|class)\b)/gm,"$1").replace(/^([ \t]*)export\s+default\s+[A-Za-z_$][\w$]*\s*;?[ \t]*$/gm,"").replace(/^([ \t]*)export\s+(?=(function|const|let|class)\b)/gm,"$1");try{return{code:c.transform(i,{presets:[["react",{runtime:"classic"}]],retainLines:!0,sourceType:"script",filename:"App.jsx"}).code}}catch(w){return{error:"SyntaxError: "+String(w.message||w).split(`
`)[0].replace(/^.*?App\.jsx:\s*/,"").replace(/\s*\(\d+:\d+\)\s*$/,""),line:w.loc?w.loc.line:null}}};const s=`<script>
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
</script>`,f=`<script>
try {
  var __r = document.getElementById("root");
  if (__r && !__r.hasChildNodes() && typeof App === "function") {
    var __root = ReactDOM.createRoot(__r);
    ReactDOM.flushSync(function () { __root.render(React.createElement(App)); });
  }
} catch (e) { window.__kdSend({ type: "error", error: (e && e.name ? e.name + ": " : "") + (e && e.message || e) }); }
</script>`,r="Zaman aşımı: döngü bitmiyor. Sonsuz döngü olabilir mi?",l='if(++window.__kdL>3e6)throw new Error("'+r+'");',y='(++window.__kdL>3e6&&(function(){throw new Error("'+r+'");})())',O=e=>String(e).replace(/\b(?:(?:for|while)\s*\(((?:[^()]|\([^()]*\))*)\)|do)\s*\{/g,c=>c+l).replace(/\bwhile\s*\(((?:[^()]|\([^()]*\))*)\)\s*(?!\{)/g,(c,i)=>`while((${y},(${i.trim()||"false"})))`).replace(/\bfor\s*\(([^;()]*);([^;()]*);((?:[^()]|\([^()]*\))*)\)\s*(?!\{)/g,(c,i,w,t)=>`for(${i};(${y},${w.trim()?"("+w+")":"true"});${t})`);n.guardLoop=O;const M=e=>String(e).replace(/<\/script/gi,"<\\/script");function k(e){return`<script>(function(){
var ID=${JSON.stringify(e)};
function send(m){m.kdRun=ID;parent.postMessage(m,"*");}
function fmt(v){try{if(typeof v==="string")return JSON.stringify(v);if(v===undefined)return"undefined";if(typeof v==="number"&&isNaN(v))return"NaN";if(typeof v==="function")return"[Function "+(v.name||"anonim")+"]";if(v instanceof Element)return"<"+v.tagName.toLowerCase()+">";if(v instanceof Promise)return"Promise {…}";if(v instanceof Error)return v.name+": "+v.message;return JSON.stringify(v);}catch(e){return String(v);}}
window.__kdLogs=[];
["log","info","warn","error"].forEach(function(k){console[k]=function(){var a=[].slice.call(arguments);if(typeof a[0]==="string"&&a[0].indexOf("%")>-1){var f=a.shift();f=f.replace(/%[sdoOc]/g,function(t){if(!a.length)return t;var v=a.shift();return t==="%c"?"":String(v);});a.unshift(f);}var text=a.map(function(x){return typeof x==="string"?x:fmt(x);}).join(" ");window.__kdLogs.push({level:k,text:text});send({type:"log",level:k,text:text});};});${n.TABLO_SRC}
addEventListener("error",function(e){send({type:"error",error:(e.error&&e.error.name?e.error.name+": ":"")+String(e.message).replace(/^Uncaught (\\w+: )?/,""),line:e.lineno});});
addEventListener("unhandledrejection",function(e){send({type:"log",level:"error",text:"Yakalanmamış Promise hatası: "+(e.reason&&e.reason.message||e.reason)});});
addEventListener("submit",function(e){if(!e.defaultPrevented){e.preventDefault();window.__kdNoPrevent=true;console.warn("Form gönderildi ve sayfa yenilenecekti! e.preventDefault() unuttun mu?");}});
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(a&&!e.defaultPrevented){e.preventDefault();}});
/* Zamanlayıcı kısıtlamasından (arka plan sekmesi) etkilenmeyen bekleme: MessageChannel ile olay döngüsüne yol ver */
var __mc=new MessageChannel(),__q=[];__mc.port1.onmessage=function(){var f=__q.shift();if(f)f();};
function __yield(){return new Promise(function(r){__q.push(r);__mc.port2.postMessage(0);});}
window.__kdWait=function(ms){var end=performance.now()+ms;function loop(){return performance.now()>=end?Promise.resolve():__yield().then(loop);}return loop();};
var DB=${b};
function FakeResponse(body,status,url){this.status=status;this.ok=status>=200&&status<300;this.statusText=status===200?"OK":"Not Found";this.url=url;this.headers={get:function(h){return /content-type/i.test(h)?"application/json":null;}};this._b=body;this.bodyUsed=false;}
FakeResponse.prototype.text=function(){this.bodyUsed=true;return Promise.resolve(this._b);};
FakeResponse.prototype.json=function(){this.bodyUsed=true;var b=this._b;return new Promise(function(ok,no){try{ok(JSON.parse(b));}catch(e){no(e);}});};
FakeResponse.prototype.clone=function(){return new FakeResponse(this._b,this.status,this.url);};
window.fetch=function(url){return new Promise(function(r){window.__kdWait(40).then(function(){var u=String(url).replace(/^https?:\\/\\/[^/]+/,"").split("?")[0];var hit=DB[u];r(new FakeResponse(JSON.stringify(hit!==undefined?hit:{hata:"Bulunamadı"}),hit!==undefined?200:404,String(url)));});});};
window.__kdL=0;window.__kdSend=send;window.__kdFmt=fmt;
})();</script>`}function E(e){return`<script>(async function(){
await window.__kdWait(80);
for(var son=performance.now()+2500;performance.now()<son&&!document.documentElement.offsetWidth;)await window.__kdWait(25);
var send=window.__kdSend,fmt=window.__kdFmt;
function eq(a,b){if(Object.is(a,b))return true;if(typeof a!=="object"||typeof b!=="object"||!a||!b)return false;if(Array.isArray(a)!==Array.isArray(b))return false;var ka=Object.keys(a),kb=Object.keys(b);return ka.length===kb.length&&ka.every(function(k){return eq(a[k],b[k]);});}
var tests=${M(JSON.stringify(e||null))};
if(!tests){await window.__kdWait(400);send({type:"done"});return;}
var results=[];
for(var i=0;i<tests.length;i++){var t=tests[i];
  try{var v=(0,eval)(t.check);v=await v;results.push({label:t.label,pass:eq(v,t.expected),got:fmt(v),expected:fmt(t.expected)});}
  catch(err){results.push({label:t.label,pass:false,got:(err&&err.name)+": "+(err&&err.message),expected:fmt(t.expected),error:true});}
}
send({type:"done",results:results});
})();</script>`}n.runWeb=async function(e){let c=null;if(e.lang==="jsx"){try{c=await n.compileJsx(e.code)}catch(i){c={error:i.message}}if(c.error){if(e.host){const i=document.createElement("pre");i.className="preview-error",i.textContent=c.error+(c.line?`
(`+c.line+". satır)":""),e.host.replaceChildren(i)}return{logs:[{level:"error",text:c.error}],error:c.error,line:c.line}}}return new Promise(i=>{const w=Math.random().toString(36).slice(2);let t=`<!doctype html><html lang="tr"><head><meta charset="utf-8"><style>${v}</style>`,a="",o=0;e.lang==="css"?(t+=`<style>${e.code}</style>`,a=e.scaffold||""):e.lang==="html"?a=e.code:e.lang==="jsx"?a=e.scaffold||'<div id="root"></div>':a=e.scaffold||"",e.lang==="jsx"&&(t+=`<script src="${x}"></script><script src="${d}"></script>`);let u=t+k(w)+(e.lang==="jsx"?s:"")+`</head><body>
`+a+`
`;(e.lang==="js"||e.lang==="jsx")&&(u+=`<script>
`,o=u.split(`
`).length,u+=M(O(c?c.code:e.code))+`
</script>
`,e.lang==="jsx"&&(u+=f)),u+=E(e.tests)+"</body></html>";let g=e.host;g||(g=document.getElementById("kd-offscreen")||Object.assign(document.body.appendChild(document.createElement("div")),{id:"kd-offscreen"}),g.style.cssText="position:fixed;left:-10000px;top:0;width:800px;height:600px;");const p=document.createElement("iframe");p.setAttribute("sandbox","allow-scripts allow-forms"),p.title="Önizleme",p.className="preview-frame",g.replaceChildren(p);const m=[];let S=null,j=null,N=!1;const L=R=>{N||(N=!0,clearTimeout(z),removeEventListener("message",A),i(Object.assign({logs:m,error:S,line:j},R)))},A=R=>{const T=R.data;if(!(R.source!==p.contentWindow||!T||T.kdRun!==w)){if(T.type==="log"){m.push(T);return}if(T.type==="error"){m.push({level:"error",text:T.error}),S||(S=T.error,(e.lang==="js"||e.lang==="jsx")&&T.line>=o&&(j=T.line-o+1));return}T.type==="done"&&L({results:T.results})}},z=setTimeout(()=>L({timeout:!0,error:S||"Zaman aşımı: sayfa yanıt vermedi. Sonsuz döngü olabilir mi?"}),e.lang==="jsx"?9e3:5e3);addEventListener("message",A),p.srcdoc=u})}}(window.KD),function(n){const v=['#line 1 "quagen_on.h"',"#include <stdio.h>","#include <stdlib.h>","#include <string.h>","#include <stdbool.h>","#include <stdint.h>","#include <math.h>","#include <ctype.h>","#include <stdarg.h>","static long kd_ayrilan = 0;","static inline const char *kd_yaz(const char *b, ...) { static char m[400]; va_list a; va_start(a, b); vsnprintf(m, sizeof m, b, a); va_end(a); return m; }","#ifdef KD_TARAYICI","#define KD_BAS 16","#define KD_CANLI 0x51A6E7u","#define KD_OLU 0xDEADF0u",'static void kd_dur(const char *tur, void *p) { fprintf(stderr, "QUAGEN bellek denetimi: %s (%p)\\n", tur, p); abort(); }',"static void kd_kontrol(void *p) { unsigned char *b = (unsigned char *)p - KD_BAS; unsigned m = *(unsigned *)(b + 8);",'  if (m == KD_OLU) kd_dur("double-free: ayni bellek iki kez free edildi", p);','  if (m != KD_CANLI) kd_dur("bad-free: malloc ile alinmamis bir adres", p);','  size_t n = *(size_t *)b; for (int i = 0; i < 8; i++) if (b[KD_BAS + n + i] != 0xFD) kd_dur("heap-buffer-overflow: ayrilan blogun sonundan tasildi", p); }',"static void *kd_malloc(size_t n) { unsigned char *b = malloc(KD_BAS + n + 8); if (!b) return NULL;","  *(size_t *)b = n; *(unsigned *)(b + 8) = KD_CANLI; memset(b + KD_BAS, 0xBE, n); memset(b + KD_BAS + n, 0xFD, 8); kd_ayrilan++; return b + KD_BAS; }","static void *kd_calloc(size_t a, size_t c) { if (c && a > (size_t)-1 / c) return NULL; void *p = kd_malloc(a * c); if (p) memset(p, 0, a * c); return p; }","static void kd_free(void *p) { if (!p) return; kd_kontrol(p); unsigned char *b = (unsigned char *)p - KD_BAS;","  *(unsigned *)(b + 8) = KD_OLU; memset(p, 0xDD, *(size_t *)b); kd_ayrilan--; }","static void *kd_realloc(void *p, size_t n) { if (!p) return kd_malloc(n); kd_kontrol(p); size_t eski = *(size_t *)((unsigned char *)p - KD_BAS);","  void *q = kd_malloc(n); if (!q) return NULL; memcpy(q, p, eski < n ? eski : n); kd_free(p); return q; }","#else","static inline void *kd_malloc(size_t n) { void *p = malloc(n); if (p) kd_ayrilan++; return p; }","static inline void *kd_calloc(size_t a, size_t b) { void *p = calloc(a, b); if (p) kd_ayrilan++; return p; }","static inline void *kd_realloc(void *p, size_t n) { void *q = realloc(p, n); if (!p && q) kd_ayrilan++; return q; }","static inline void kd_free(void *p) { if (p) kd_ayrilan--; free(p); }","#endif","#define malloc kd_malloc","#define calloc kd_calloc","#define realloc kd_realloc","#define free kd_free",'#line 1 "main.c"'].join(`
`)+`
`,b={int:k=>`printf("\\n@@KD%d@@%d\\n", __i, (int)(${k}));`,long:k=>`printf("\\n@@KD%d@@%ld\\n", __i, (long)(${k}));`,size:k=>`printf("\\n@@KD%d@@%zu\\n", __i, (size_t)(${k}));`,double:k=>`printf("\\n@@KD%d@@%.9g\\n", __i, (double)(${k}));`,char:k=>`printf("\\n@@KD%d@@%c\\n", __i, (char)(${k}));`,bool:k=>`printf("\\n@@KD%d@@%d\\n", __i, (${k}) ? 1 : 0);`,str:k=>`{ const char *kd_s = (${k}); printf("\\n@@KD%d@@%s\\n", __i, kd_s ? kd_s : "(null)"); }`};b.yaz=k=>b.str(`kd_yaz(${k})`);function x(k){return`
#line 1 "quagen_test.c"
int main(void) {
  setvbuf(stdout, NULL, _IONBF, 0);
${k.map((e,c)=>e.expr?`  { int __i = ${c}; ${e.setup||""}
    ${b[e.type||"int"](e.expr)} }`:"").join(`
`)}
  return 0;
}
`}const d=(k,E)=>E==="str"?JSON.stringify(k):E==="char"?"'"+k+"'":String(k),_=k=>String(k).replace(/\r/g,"").split(`
`).map(E=>E.replace(/\s+$/,"")).join(`
`).replace(/\n+$/,""),h=[[/heap-buffer-overflow/,"Ayrılan bellek bloğunun dışına erişildi: dizi sınırını aştın ya da metnin sonundaki '\\0' için yer ayırmadın."],[/stack-buffer-overflow/,"Yığındaki bir dizinin sınırı aşıldı: indeks 0 ile n − 1 arasında olmalı."],[/global-buffer-overflow/,"Global bir dizinin sınırı aşıldı."],[/heap-use-after-free/,"free edilmiş belleği kullandın. free'den sonra o işaretçiyle işin bitmiş olmalı."],[/double-free/,"Aynı bellek iki kez free edildi."],[/attempting free on address which was not malloc|bad-free/,"malloc ile alınmamış bir adres free edildi."],[/stack-overflow/,"Yığın taştı: özyinelemenin temel durumu eksik ya da hiç ulaşılmıyor."],[/SEGV|segmentation|null pointer|address 0x0+\b/i,"Geçersiz bir adrese erişildi: NULL ya da başlatılmamış bir işaretçi kullanılıyor olabilir."],[/signed integer overflow/,"İşaretli tam sayı taştı: sonuç türün sınırını aştı. Daha geniş bir tür (long) gerekebilir."],[/division by zero/,"Sıfıra bölme yapıldı."],[/index .* out of bounds/,"Dizi indeksi sınırların dışında."],[/shift exponent/,"Geçersiz bit kaydırma miktarı."],[/load of null pointer|member access within null pointer/,"NULL işaretçi üzerinden okuma yapıldı."],[/memory access out of bounds/,"Belleğin geçersiz bir yerine erişildi: dizi sınırı dışı, NULL ya da başlatılmamış bir işaretçi olabilir."],[/call stack|Maximum call stack|stack exhausted/i,"Yığın taştı: özyinelemenin temel durumu eksik ya da hiç ulaşılmıyor."],[/integer divide by zero|divide by zero/,"Sıfıra bölme yapıldı."],[/integer overflow/,"Tam sayı taşması (ya da INT_MIN / -1) oluştu."],[/\[wasm\] unreachable/,"Program tanımsız bir duruma ulaştı ve durduruldu: işaretli tam sayı taşması, dizi sınırı dışına erişim ya da abort() olabilir. Hata satırını bulmak için değişkenlerin değerlerini printf ile yazdır."]];function s(k){if(!k)return null;if(k.timedOut)return{text:"Program 4 saniyede bitmedi. Döngünün bitiş koşulunu ya da özyinelemenin temel durumunu kontrol et.",line:null};const E=k.stderr||"";if(!E&&k.exitCode===0)return null;const e=E.match(/main\.c:(\d+)/),c=e?Number(e[1]):null,i=h.find(([t])=>t.test(E)),w=(E.match(/SUMMARY: [^\n]+/)||E.match(/runtime error: [^\n]+/)||[""])[0];return i?{text:i[1]+(c?` (main.c, ${c}. satır)`:""),line:c,raw:w}:k.signal?{text:`Program ${k.signal} sinyaliyle sonlandı.`,line:c,raw:w}:k.exitCode!==0&&E?{text:"Program hata ile bitti.",line:c,raw:w||E.split(`
`)[0]}:null}n.explainCrash=s;function f(k){const E=String(k||"").split(`
`),e=E.find(w=>/main\.c:\d+:\d+: error/.test(w))||E.find(w=>/error/.test(w))||E[0]||"",c=e.match(/main\.c:(\d+):\d+: (?:fatal )?error: (.*)/),i=E.filter(w=>/main\.c:\d+:\d+: warning/.test(w));return{line:c?Number(c[1]):null,msg:c?c[2]:e,warnings:i}}n.cCompileInfo=f;let r=null;const l=()=>r||(r=fetch("/api/c/token",{cache:"no-store"}).then(k=>{if(!k.ok)throw new Error;return k.json()}).then(k=>k.token).catch(k=>{throw r=null,k})),y=(k,E)=>n.cTarayici?n.cTarayici.calistirHepsi(k,E):Promise.resolve({netError:"C derleyicisi yüklenemedi."});async function O(k,E){if(n.statik)return y(k,E);let e;try{e=await l()}catch{return y(k,E)}try{let c=await fetch("/api/c/run",{method:"POST",headers:{"Content-Type":"application/json","X-Kodera-Token":e},body:JSON.stringify({code:k,runs:E})});c.status===403&&(r=null,e=await l(),c=await fetch("/api/c/run",{method:"POST",headers:{"Content-Type":"application/json","X-Kodera-Token":e},body:JSON.stringify({code:k,runs:E})}));const i=await c.json();return c.ok?i:{netError:i.error||"C çalıştırıcı hata verdi ("+c.status+")."}}catch{return{netError:"C çalıştırıcıya ulaşılamadı. Sunucuyu node server.js ile başlattığından emin ol."}}}n.runC=async function(k,E={}){const e=E.mode||"fn",c=E.tests||null,i=[],w=/\bmain\s*\(/.test(k);let t,a;if(e==="stdout"||!c&&w)t=v+k,a=c?c.filter(m=>!m.codeMatch&&!m.codeNot).map(m=>({stdin:m.stdin||""})):[{stdin:E.stdin||""}];else{const m=c?c.filter(S=>S.expr):[];t=v+k+(c?x(m):`
int main(void) { return 0; }
`),a=[{stdin:""}]}const o=await O(t,a);if(o.netError)return{logs:i,error:o.netError};const u=f(o.compile&&o.compile.output);if(u.warnings.forEach(m=>i.push({level:"warn",text:m.replace(/^.*?main\.c:/,"main.c:")})),!o.compile.ok)return{logs:i,error:"Derleme hatası: "+u.msg,line:u.line,compileOutput:o.compile.output,compileError:!0};const g=m=>s(m);if(!c){const m=o.runs[0];m.stdout&&m.stdout.replace(/\n$/,"").split(`
`).forEach(j=>i.push({level:"log",text:j}));const S=g(m);return S?{logs:i,error:S.text+(S.raw?`
`+S.raw:""),line:S.line}:(!m.stdout&&!w&&i.push({level:"log",text:"Derleme başarılı"+(u.warnings.length?", uyarıları oku.":", uyarı yok.")+" Bu görevde main yok; kodunu testler çağırır."}),{logs:i})}const p=[];if(e==="stdout"){let m=0;for(const S of c){if(S.codeMatch||S.codeNot){p.push(M(S,k));continue}const j=o.runs[m++],N=g(j),L=_(j.stdout),A=_(S.stdout),z=!N&&(S.contains?L.includes(_(S.contains)):L===A);p.push({label:S.label,pass:z,got:N?N.text:JSON.stringify(L),expected:JSON.stringify(S.contains?"…"+_(S.contains)+"…":A),crash:N,line:N&&N.line})}}else{const m=o.runs[0],S={};String(m.stdout).replace(/@@KD(\d+)@@([^\n]*)/g,(A,z,R)=>(S[z]=R,A));const j=String(m.stdout).replace(/\n?@@KD\d+@@[^\n]*\n?/g,`
`).trim();j&&j.split(`
`).forEach(A=>i.push({level:"log",text:A}));const N=g(m);let L=0;for(const A of c){if(A.codeMatch||A.codeNot){p.push(M(A,k));continue}const z=String(L++);if(!(z in S)){p.push({label:A.label,pass:!1,got:N?N.text:"Bu teste gelinemedi.",expected:d(A.expected,A.type),crash:N,line:N&&N.line,error:!0});continue}const R=S[z];let T;A.type==="double"?T=Math.abs(parseFloat(R)-A.expected)<=1e-6*Math.max(1,Math.abs(A.expected)):A.type==="bool"?T=R===(A.expected?"1":"0"):T=R===String(A.expected);const C=A.type==="bool"?String(R==="1"):A.type==="str"?JSON.stringify(R):A.type==="char"?"'"+R+"'":R;p.push({label:A.label,pass:T,got:C,expected:d(A.expected,A.type)})}N&&i.push({level:"error",text:N.text+(N.raw?`
`+N.raw:"")})}return{logs:i,results:p,line:(p.find(m=>m.line)||{}).line}};function M(k,E){const e=E.replace(/\/\/.*$/gm,"").replace(/\/\*[\s\S]*?\*\//g,""),c=k.codeMatch?new RegExp(k.codeMatch).test(e):!new RegExp(k.codeNot).test(e);return{label:k.label,pass:c,got:c?"uygun":k.codeMatch?"bulunamadı":"kullanılmış",expected:k.codeHint||(k.codeMatch?"kodda olmalı":"kullanılmamalı")}}}(window.KD),function(n){let v=null;n.tutor={async available(){if(v!==null)return v;if(n.hesapYok)return v=!1;try{const b=await fetch("/api/health",{cache:"no-store"});v=b.ok?!!(await b.json()).ai:!1}catch{v=!1}return v},dersBaglami(b){const x=(window.KD_CURRICULUM||[]).filter(r=>(r.language||"js")===(b?b.language||"js":n.lang));if(!x.length)return null;const d=window.KD_APP,_=b||d&&d.mastery&&x.find(r=>d.mastery(r)<.66)||x[d&&d.mastery?x.length-1:0],h=[];let s=0;for(const r of x.filter(l=>l.no<_.no).sort((l,y)=>y.no-l.no)){const l=(r.concepts||[]).join(", ");if(s+l.length+3>1e3)break;h.unshift(l),s+=l.length+3}const f=((window.KAM_DERSLER||{})[_.id]||[]).filter(r=>r[0]==="kod").pop();return{baslik:`Ders ${_.no}: ${_.title}`,hedef:_.goal,kavramlar:(_.concepts||[]).join(", "),ogretilenler:h.join(" | "),ornek:b?String(f?f[1]:_.example&&_.example.code||"").slice(0,900):""}},diagnose(b,x){const d=[],_=b.error||"";if(b.timeout?d.push("Kodun bitmedi. Döngünün koşulu bir gün yanlış oluyor mu? Sayaç değişkenini artırıyor musun?"):/SyntaxError/.test(_)?d.push("Söz dizimi hatası"+(b.line?" ("+b.line+". satır civarı)":"")+": parantez, süslü parantez ve tırnakların eşleştiğini kontrol et. Mesaj: "+_):_&&d.push("Kod çalışırken hata oluştu: "+_),x&&x.lang==="c"&&b.compileError){const y=String(b.error),O=/undeclared identifier|use of undeclared/.test(y)?"Tanımlanmamış bir isim kullanıyorsun: yazımı ve değişkenin hangi blokta tanımlandığını kontrol et.":/implicit declaration of function/.test(y)?"Derleyici bu fonksiyonu tanımıyor: ilgili #include eksik olabilir ya da fonksiyonu kullanmadan önce tanımlamadın.":/expected ';'/.test(y)?"Bir ifadenin sonunda noktalı virgül eksik.":/redefinition of 'main'|redefinition/.test(y)?"Aynı isim iki kez tanımlanmış. Bu görevde main yazmana gerek yok; testler kendi main'ini ekler.":/incompatible (pointer|integer)/.test(y)?"Tür uyuşmazlığı: işaretçi ile değeri karıştırıyor olabilirsin (& ve * kullanımını kontrol et).":/expression is not assignable/.test(y)?"Atanamayan bir şeye değer atıyorsun. Karşılaştırma için == kullanılır.":/expected expression|expected '\)'|expected '}'/.test(y)?"Söz dizimi hatası: parantez ve süslü parantezlerin eşleştiğini kontrol et.":null;O&&d.splice(0,d.length,O+" Derleyici: "+y)}const h=(b.results||[]).find(y=>y.crash);if(h)return d.push(h.crash.text+(h.crash.raw?" Sanitizer raporu: "+h.crash.raw.replace(/^SUMMARY: /,""):"")),d;const s=b.results||[];if(!s.length)return d;const f=s.filter(y=>!y.pass);if(!f.length)return d;const r=f[0];/no such (table|column)/.test(r.got)?d.push("Veritabanında böyle bir tablo ya da sütun yok: "+r.got.replace(/^SQL hatası: /,"")+". Şemaya bak ve yazımı kontrol et."):/syntax error/.test(r.got)?d.push("SQL söz dizimi hatası: "+r.got.replace(/^SQL hatası: /,"")+". Anahtar kelimelerin sırası SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT olmalı."):r.slow?d.push("Sonucun doğru ama yavaş: "+r.ms+" ms. İç içe döngü, döngü içinde includes/indexOf ya da gereksiz sıralama var mı? Set, Map veya iki işaretçiyle tek geçişe indirmeyi dene."):/bulunamadı/.test(r.got)?d.push("Fonksiyon adı tam olarak `"+x.fn+"` olmalı. Büyük/küçük harf ve Türkçe karakterlere dikkat."):/is not defined/.test(r.got)?d.push("Tanımlanmamış bir isim kullanıyorsun: "+r.got.replace(/^ReferenceError: /,"")+". Yazım hatası olabilir mi?"):/is not a function/.test(r.got)?d.push("Fonksiyon olmayan bir şeyi çağırıyorsun: "+r.got+". Metot adını doğru yazdın mı?"):/Cannot read prop/.test(r.got)?d.push("undefined/null bir değerin özelliğine erişiliyor. Bu değişken o anda ne içeriyor? console.log ile bak."):x&&x.lang==="py"&&r.got==="None"&&r.expected!=="None"?d.push("Fonksiyonun None döndürüyor. `return` yazmayı unuttun mu? print() ekrana yazar, return değeri geri verir; ikisi aynı şey değildir."):x&&x.lang==="py"&&r.error?d.push(r.got):r.got==="undefined"&&r.expected!=="undefined"?d.push("Fonksiyonun hiçbir şey döndürmüyor (undefined). `return` yazmayı unuttun mu? console.log ile return aynı şey değildir."):r.got==="NaN"?d.push("Sonuç NaN: bir sayıya undefined ya da metin karışıyor olabilir. Döngü sınırlarını ve boş girdiyi kontrol et."):r.got==="Promise {…}"&&d.push("Sonuç bir Promise. Değerine ulaşmak için await kullanmalısın.");let l=null;if(x&&x.lang==="sql")try{const y=JSON.parse(r.expected),O=JSON.parse(r.got);if(Array.isArray(y)&&Array.isArray(O)){const M=y[0]?y[0].length:0,k=O[0]?O[0].length:0;O.length!==y.length?l="Satır sayısı tutmuyor: "+y.length+" satır bekleniyor, sorgun "+O.length+" satır döndürdü. "+(O.length>y.length?"Süzme koşulun (WHERE/HAVING) eksik ya da fazla geniş olabilir.":"Koşulun fazla dar ya da JOIN türü yanlış olabilir."):k!==M?l="Sütun sayısı tutmuyor: "+M+" sütun bekleniyor, sorgun "+k+" sütun döndürdü. SELECT listesini kontrol et.":JSON.stringify(y.slice().sort())===JSON.stringify(O.slice().sort())?l="Satırlar doğru ama sıraları farklı. ORDER BY'ı kontrol et.":l="Satır ve sütun sayısı doğru ama değerler farklı. Sonuç tablosunu Konsol sekmesinde beklenenle karşılaştır."}}catch{}return l&&(d.not=l),d.push(s.length-f.length+"/"+s.length+" test geçti. "+(l?"İlk başarısız test ("+r.label+"): "+l:"İlk başarısız test: "+r.label+" → beklenen "+r.expected+", senin sonucun "+r.got+".")),d},async ask(b){const x=await fetch("/api/tutor",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)});if(!x.ok)throw new Error("Mentor şu an yanıt veremiyor ("+x.status+")");return(await x.json()).reply}}}(window.KD),function(n){const v=h=>String(h).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");n.esc=v;const b=/(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|var|function|return|if|else|for|while|of|in|new|async|await|try|catch|finally|throw|typeof|instanceof)\b|\b(true|false|null|undefined|NaN)\b|\b(\d+(?:\.\d+)?)\b/g;n.hl=h=>v(h).replace(b,(s,f,r,l,y,O)=>f?'<i class="t-c">'+f+"</i>":r?'<i class="t-s">'+r+"</i>":l?'<i class="t-k">'+l+"</i>":y?'<i class="t-l">'+y+"</i>":'<i class="t-n">'+O+"</i>");const x=/(&lt;!--.*?--&gt;)|(&lt;\/?[a-zA-Z][\w-]*)|("[^"]*")|(\s[a-zA-Z_:@-]+)(?==)|(\/?&gt;)/g;n.hlHtml=h=>v(h).replace(x,(s,f,r,l,y,O)=>f?'<i class="t-c">'+f+"</i>":r?'<i class="t-k">'+r+"</i>":l?'<i class="t-s">'+l+"</i>":y?'<i class="t-l">'+y+"</i>":'<i class="t-k">'+O+"</i>"),n.hlCss=h=>v(h).replace(/(\/\*.*?\*\/)|([\w-]+)(?=\s*:)|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|fr|rem|em|%|s)?\b)/g,(s,f,r,l)=>f?'<i class="t-c">'+f+"</i>":r?'<i class="t-l">'+r+"</i>":'<i class="t-n">'+l+"</i>"),n.hlDoc=(h,s)=>{if(s==="css")return h.split(`
`).map(n.hlCss);if(s==="sql")return h.split(`
`).map(n.hlSql);if(s==="c")return h.split(`
`).map(n.hlC);if(s==="jsx")return h.split(`
`).map(r=>n.hl(r).replace(/(&lt;\/?)([A-Za-z][\w.]*)/g,'$1<i class="t-tag">$2</i>').replace(/\/?&gt;/g,'<i class="t-tag">$&</i>'));if(s!=="html")return h.split(`
`).map(n.hl);let f="html";return h.split(`
`).map(r=>f==="html"&&/<script\b/i.test(r)&&!/<\/script>/i.test(r)?(f="js",n.hlHtml(r)):f==="html"&&/<style\b/i.test(r)&&!/<\/style>/i.test(r)?(f="css",n.hlHtml(r)):f!=="html"&&/<\/(script|style)>/i.test(r)?(f="html",n.hlHtml(r)):f==="js"?n.hl(r):f==="css"?n.hlCss(r):n.hlHtml(r))};const d=/(--.*$)|('(?:[^']|'')*')|\b(SELECT|FROM|WHERE|AND|OR|NOT|NULL|IS|IN|AS|ON|JOIN|LEFT|INNER|OUTER|GROUP|BY|ORDER|HAVING|LIMIT|OFFSET|ASC|DESC|DISTINCT|COUNT|SUM|AVG|MIN|MAX|ROUND|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|INDEX|PRIMARY|KEY|REFERENCES|UNIQUE|CHECK|DEFAULT|BEGIN|COMMIT|ROLLBACK|TRANSACTION|BETWEEN|LIKE|CASE|WHEN|THEN|ELSE|END|EXPLAIN|QUERY|PLAN|INTEGER|TEXT|REAL|DROP|ALTER|ADD|COLUMN|IF|EXISTS)\b|\b(\d+(?:\.\d+)?)\b/gi;n.hlSql=h=>v(h).replace(d,(s,f,r,l,y)=>f?'<i class="t-c">'+f+"</i>":r?'<i class="t-s">'+r+"</i>":l?'<i class="t-k">'+l+"</i>":'<i class="t-n">'+y+"</i>");const _=/(\/\/.*$|\/\*.*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(^\s*#\s*\w+.*$)|\b(int|long|short|char|double|float|void|unsigned|signed|const|static|struct|typedef|enum|union|return|if|else|for|while|do|switch|case|default|break|continue|sizeof|size_t|bool|true|false|NULL)\b|\b(\d+(?:\.\d+)?[uUlLfF]*)\b/g;n.hlC=h=>v(h).replace(_,(s,f,r,l,y,O)=>f?'<i class="t-c">'+f+"</i>":r?'<i class="t-s">'+r+"</i>":l?'<i class="t-l">'+l+"</i>":y?'<i class="t-k">'+y+"</i>":'<i class="t-n">'+O+"</i>"),n.degerYaz=(h,s)=>{if(h===void 0)return"";if(s!=="py")return JSON.stringify(h);const f=r=>r===null?"None":r===!0?"True":r===!1?"False":Array.isArray(r)?"["+r.map(f).join(", ")+"]":typeof r=="object"?"{"+Object.entries(r).map(([l,y])=>JSON.stringify(l)+": "+f(y)).join(", ")+"}":JSON.stringify(r);return f(h)},n.goster=h=>{if(!h||!h.isConnected)return;const s=h.getBoundingClientRect(),f=(window.visualViewport?visualViewport.height:innerHeight)-(innerWidth<=800?70:0),r=72,l=s.bottom>f-12||innerWidth<=800&&s.top>f*.6,y=s.top<r&&s.bottom<f*.4?s.top-r:l?s.top-Math.max(r,Math.min(f*.4,f-16-s.height)):0;(l?y>2:y<-2)&&scrollBy({top:y,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})},n.md=h=>v(h).replace(/`` (.+?) ``/g,(s,f)=>"<code>"+f.replace(/`/g,"&#96;")+"</code>").replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/`([^`]+)`/g,"<code>$1</code>")}(window.KD);
;
/* assets/js/kapi.js */
(function(){"use strict";const a=document.documentElement,n=()=>a.classList.remove("kapi-bekle"),o=()=>{const e=(location.pathname.split("/").pop()||"nextgen.html")+location.search+location.hash;location.replace("hesap.html?sonra="+encodeURIComponent(e)+"#giris")};window.KD_KAPI={durum:"bekliyor"};const t=()=>{const e=window.KD;if(!e||!e.hesap||e.hesapYok)return window.KD_KAPI.durum="acik",n();e.hesap.son&&e.hesap.son()&&n(),e.hesap.ben().then(i=>{if(e.hesapYok)return window.KD_KAPI.durum="acik",n();i?(window.KD_KAPI.durum="uye",n()):(window.KD_KAPI.durum="kapali",o())}).catch(()=>{window.KD_KAPI.durum="kapali",o()})};document.readyState!=="complete"?document.addEventListener("DOMContentLoaded",t):t()})();
;
/* assets/js/python.js */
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
;
/* assets/js/rehber-veri.js */
(function(){const a=(e,...i)=>String.raw(e,...i).replace(/^\n/,"").replace(/\s+$/,"").replace(/#\{/g,"${"),r={js:{ad:"JavaScript",kisa:"JS",renk:"#f7df1e"},py:{ad:"Python",kisa:"Py",renk:"#4b8bbe"},c:{ad:"C",kisa:"C",renk:"#a8b9cc"},sql:{ad:"SQL",kisa:"SQL",renk:"#e38c00"},html:{ad:"HTML",kisa:"HTML",renk:"#e34c26"},css:{ad:"CSS",kisa:"CSS",renk:"#2965f1"}},n=a`
CREATE TABLE ogrenciler (id INTEGER PRIMARY KEY, ad TEXT, sehir TEXT, puan INTEGER);
INSERT INTO ogrenciler (ad, sehir, puan) VALUES ('Ada', 'İzmir', 90), ('Can', 'Ankara', 72), ('Ece', 'İzmir', 85), ('Bora', 'Van', 78), ('Deniz', 'Ankara', NULL);
CREATE TABLE kurslar (id INTEGER PRIMARY KEY, ad TEXT);
INSERT INTO kurslar (ad) VALUES ('JavaScript'), ('Python'), ('C');
CREATE TABLE kayitlar (ogrenci_id INTEGER, kurs_id INTEGER);
INSERT INTO kayitlar VALUES (1, 1), (1, 2), (2, 2), (3, 3), (4, 1);
`,l=["Metin","Sayılar","Listeler ve diziler","Sözlük ve nesne","Kontrol akışı","Fonksiyonlar","Değişkenler ve türler","Hatalar","Girdi ve çıktı","Nesne yönelimli","Zaman ve veri biçimleri","Bellek","Web sayfası (HTML)","Görünüm (CSS)","Sayfa etkileşimi (DOM)","Veritabanı (SQL)"],t=[{id:"buyuk-harf",baslik:"Metni büyük harfe çevirmek",kategori:"Metin",niyet:["büyük harf","büyük harfe çevir","harfleri büyüt","hepsini büyük yap","uppercase","majuskül","capslock","büyük harfli yazmak"],diller:{js:{ad:"toUpperCase()",sozdizimi:`metin.toUpperCase()
metin.toLocaleUpperCase("tr")`,aciklama:'Metnin tüm harflerini büyük harfe çevrilmiş **yeni** bir metin döndürür; orijinal metin değişmez. Türkçe metinlerde `i → İ` dönüşümü için `toLocaleUpperCase("tr")` kullan.',ornek:a`
const sehir = "izmir";
console.log(sehir.toUpperCase());              // IZMIR (Türkçe değil)
console.log(sehir.toLocaleUpperCase("tr"));    // İZMİR
console.log(sehir);                            // izmir: değişmedi`,not:"Metinler değiştirilemez: `s.toUpperCase()` tek başına bir şey yapmaz, sonucu bir değişkene ata."},py:{ad:"str.upper()",sozdizimi:"metin.upper()",aciklama:"Tüm harfleri büyük olan yeni bir metin döndürür. Yalnızca baş harfi büyütmek için `capitalize()`, her kelimenin baş harfi için `title()`.",ornek:a`
ad = "ada lovelace"
print(ad.upper())        # ADA LOVELACE
print(ad.capitalize())   # Ada lovelace
print(ad.title())        # Ada Lovelace
print("ı".upper(), "i".upper())  # I I  (Türkçe İ değil)`,not:`Python'un upper() fonksiyonu Türkçe kurallarını bilmez: "i".upper() → "I". Türkçe için önce "i" → "İ" değiştirmesi yapılır: s.replace("i", "İ").upper().`},c:{ad:"toupper()",sozdizimi:`#include <ctype.h>
int toupper(int c);`,aciklama:"Tek bir karakteri büyük harfe çevirir. Bütün bir metni çevirmek için karakter karakter döngü kurulur. Yalnızca İngilizce harflerde çalışır.",ornek:a`
#include <stdio.h>
#include <ctype.h>

int main(void) {
    char s[] = "merhaba quagen";
    for (int i = 0; s[i]; i++)
        s[i] = (char)toupper((unsigned char)s[i]);
    printf("%s\n", s);
    return 0;
}`,not:"char'ı unsigned char'a dönüştürerek ver; negatif değerler tanımsız davranıştır."},sql:{ad:"UPPER()",sozdizimi:"UPPER(sütun)",aciklama:'Sorgu sonucunda metni büyük harfle döndürür; tablodaki veri değişmez. Büyük ve küçük harf karışık yazılmış kayıtları karşılaştırırken işe yarar: iki tarafı da büyütürsen "ada" ile "Ada" eşit sayılır.',ornek:a`
SELECT ad, UPPER(sehir) AS sehir FROM ogrenciler;`},css:{ad:"text-transform: uppercase",sozdizimi:"seçici { text-transform: uppercase; }",aciklama:'Metni yalnızca **görünüşte** büyük harfle gösterir; HTML\'deki metin değişmez (kopyalayınca orijinali gelir). `lang="tr"` verilirse Türkçe kurallar uygulanır.',ornek:a`
<p lang="tr" style="text-transform: uppercase">istanbul, iğdır, izmir</p>
<p style="text-transform: capitalize">her kelimenin baş harfi</p>`,tur:"html"}}},{id:"kucuk-harf",baslik:"Metni küçük harfe çevirmek",kategori:"Metin",niyet:["küçük harf","küçük harfe çevir","harfleri küçült","lowercase","büyük küçük harf duyarsız karşılaştır"],diller:{js:{ad:"toLowerCase()",sozdizimi:`metin.toLowerCase()
metin.toLocaleLowerCase("tr")`,aciklama:"Tüm harfleri küçük olan yeni bir metin döndürür. Büyük/küçük harf duyarsız karşılaştırma için iki tarafı da küçültürsün.",ornek:a`
const giris = "QuAgEn";
console.log(giris.toLowerCase());                 // quagen
console.log("IŞIK".toLocaleLowerCase("tr"));       // ışık
console.log("Ada".toLowerCase() === "ADA".toLowerCase()); // true`},py:{ad:"str.lower()",sozdizimi:`metin.lower()
metin.casefold()`,aciklama:"Küçük harfli yeni metin döndürür. Dil bağımsız karşılaştırma için daha güçlü olan `casefold()` da vardır.",ornek:a`
print("QuAgEn".lower())                 # quagen
print("Ada".lower() == "ADA".lower())   # True`},c:{ad:"tolower()",sozdizimi:`#include <ctype.h>
int tolower(int c);`,aciklama:`Tek bir karakteri küçük harfe çevirir; metin için döngü kurulur. C'de metin, yan yana duran harflerdir; hazır "hepsini küçült" komutu yoktur. Bu yüzden baştan sona gidip her harfi tek tek çevirirsin.`,ornek:a`
#include <stdio.h>
#include <ctype.h>

int main(void) {
    char s[] = "QUAGEN";
    for (char *p = s; *p; p++) *p = (char)tolower((unsigned char)*p);
    printf("%s\n", s);
    return 0;
}`},sql:{ad:"LOWER()",sozdizimi:"LOWER(sütun)",aciklama:"Metni küçük harfle döndürür. Büyük/küçük harf duyarsız arama için sık kullanılır.",ornek:a`
SELECT ad FROM ogrenciler WHERE LOWER(ad) = 'ada';`}}},{id:"metin-uzunlugu",baslik:"Metnin uzunluğunu bulmak",kategori:"Metin",niyet:["metin uzunluğu","kaç karakter","karakter sayısı","harf sayısı","length","uzunluk"],diller:{js:{ad:"length",sozdizimi:"metin.length",aciklama:"Metindeki UTF-16 kod birimi sayısını verir. Fonksiyon değil özelliktir: parantez yazılmaz.",ornek:a`
console.log("QUAGEN".length);   // 6
console.log("".length);         // 0
console.log([..."😀"].length, "😀".length); // 1 2  (emoji iki birim)`},py:{ad:"len()",sozdizimi:"len(metin)",aciklama:"Metindeki karakter sayısını verir. Aynı fonksiyon listelerde, sözlüklerde ve kümelerde de çalışır.",ornek:a`
print(len("QUAGEN"))   # 6
print(len(""))         # 0
print(len("çğış"))     # 4`},c:{ad:"strlen()",sozdizimi:`#include <string.h>
size_t strlen(const char *s);`,aciklama:"Sondaki '\\0' karakterine kadar olan bayt sayısını verir. Türkçe karakterler UTF-8'de 2 bayt olduğu için harf sayısından büyük çıkabilir.",ornek:a`
#include <stdio.h>
#include <string.h>

int main(void) {
    printf("%zu\n", strlen("QUAGEN"));  /* 6 */
    printf("%zu\n", strlen("ç"));       /* 2: UTF-8'de iki bayt */
    return 0;
}`,not:"strlen her çağrıda metni baştan sayar (O(n)). Döngü koşulunda tekrar tekrar çağırma."},sql:{ad:"LENGTH()",sozdizimi:"LENGTH(sütun)",aciklama:'Metnin karakter sayısını döndürür. Boşluklar da sayılır: "Ada Can" 7 karakterdir.',ornek:a`
SELECT ad, LENGTH(ad) AS uzunluk FROM ogrenciler ORDER BY uzunluk DESC;`}}},{id:"metin-bolme",baslik:"Metni parçalara bölmek",kategori:"Metin",niyet:["metni böl","virgülden ayır","kelimelere ayır","split","parçala","ayraçla ayırmak","boşluktan bölmek","satırlara ayır"],diller:{js:{ad:"split()",sozdizimi:"metin.split(ayraç, sınır?)",aciklama:"Metni ayraçtan böler ve bir dizi döndürür. Ayraç düzenli ifade de olabilir.",ornek:a`
console.log("elma,armut,muz".split(","));        // ["elma", "armut", "muz"]
console.log("  çok   boşluk ".trim().split(/\s+/)); // ["çok", "boşluk"]
console.log("abc".split(""));                    // ["a", "b", "c"]`},py:{ad:"str.split()",sozdizimi:"metin.split(ayraç=None, maxsplit=-1)",aciklama:"Ayraçtan böler, liste döndürür. Ayraç verilmezse tüm boşluk türlerinden böler ve boş parçaları atar.",ornek:a`
print("elma,armut,muz".split(","))     # ['elma', 'armut', 'muz']
print("  çok   boşluk ".split())       # ['çok', 'boşluk']
print("a=b=c".split("=", 1))           # ['a', 'b=c']
print("satır1\nsatır2".splitlines())   # ['satır1', 'satır2']`},c:{ad:"strtok()",sozdizimi:`#include <string.h>
char *strtok(char *s, const char *ayraclar);`,aciklama:"Metni ayraçlardan böler; ilk çağrıda metni, sonrakilerde NULL verirsin. Metni yerinde değiştirir (ayraçlara '\\0' yazar).",ornek:a`
#include <stdio.h>
#include <string.h>

int main(void) {
    char s[] = "elma,armut,muz";
    for (char *p = strtok(s, ","); p; p = strtok(NULL, ","))
        printf("[%s]\n", p);
    return 0;
}`,not:'strtok sabit metinlerde ("..." literal) çalışmaz, çünkü onları değiştirir; char dizisi kullan.'}}},{id:"metin-birlestirme",baslik:"Metinleri birleştirmek",kategori:"Metin",niyet:["metin birleştir","yan yana ekle","listeyi metne çevir","join","concat","string birleştirme","virgülle birleştir"],diller:{js:{ad:"join() / + / şablon metni",sozdizimi:"dizi.join(ayraç)\na + b\n`${a} ${b}`",aciklama:"İki metni + ile ya da şablon metniyle (ters tırnak) birleştirirsin. Bir dizinin elemanlarını aralarına ayraç koyarak birleştirmek için join.",ornek:'const ad = "Ada", soyad = "Lovelace";\nconsole.log(ad + " " + soyad);\nconsole.log(`${ad} ${soyad}`);\nconsole.log(["kod", "yaz", "öğren"].join(" → "));'},py:{ad:"str.join() / + / f-string",sozdizimi:`ayraç.join(liste)
a + b
f"{a} {b}"`,aciklama:"join bir listedeki metinleri birleştirir; liste elemanları metin olmalıdır. Döngü içinde += ile birleştirmek yavaştır; parçaları listede toplayıp en sonda join et.",ornek:a`
ad, soyad = "Ada", "Lovelace"
print(ad + " " + soyad)
print(f"{ad} {soyad}")
print(" → ".join(["kod", "yaz", "öğren"]))
print(", ".join(str(n) for n in [1, 2, 3]))`},c:{ad:"snprintf() / strcat()",sozdizimi:'snprintf(hedef, boyut, "%s %s", a, b);',aciklama:"En güvenli yol snprintf: hedef tamponun boyutunu verir, taşmayı önler. strcat hedefin yeterince büyük olduğunu varsayar.",ornek:a`
#include <stdio.h>

int main(void) {
    char tam[32];
    snprintf(tam, sizeof tam, "%s %s", "Ada", "Lovelace");
    printf("%s\n", tam);
    return 0;
}`},sql:{ad:"|| işleci",sozdizimi:"a || ' ' || b",aciklama:"SQLite'ta metinler || ile birleştirilir (bazı veritabanlarında CONCAT()). Sütunların arasına boşluk kendiliğinden gelmez; istiyorsan ' ' diye ayrıca eklersin. Parçalardan biri NULL ise sonuç da NULL olur.",ornek:a`
SELECT ad || ' (' || sehir || ')' AS etiket FROM ogrenciler;`}}},{id:"bosluk-temizleme",baslik:"Baştaki ve sondaki boşlukları silmek",kategori:"Metin",niyet:["boşlukları sil","boşluk temizle","trim","strip","kenar boşluk","satır sonunu sil"],diller:{js:{ad:"trim()",sozdizimi:`metin.trim()
metin.trimStart()
metin.trimEnd()`,aciklama:"Baştaki ve sondaki boşluk, sekme ve satır sonlarını silinmiş yeni metin döndürür. Aradaki boşluklara dokunmaz.",ornek:a`
const giris = "   ada@quagen.dev \n";
console.log("[" + giris.trim() + "]");`},py:{ad:"str.strip()",sozdizimi:"metin.strip(karakterler=None)",aciklama:"Baştaki ve sondaki boşlukları (ya da verilen karakterleri) siler. lstrip yalnızca baştan, rstrip yalnızca sondan.",ornek:a`
print("[" + "   ada \n".strip() + "]")
print("...quagen!!".strip(".!"))   # quagen`},sql:{ad:"TRIM()",sozdizimi:"TRIM(sütun)",aciklama:'Baştaki ve sondaki boşlukları siler. Kelimelerin arasındaki boşluğa dokunmaz. Formdan gelen " Ada " ile "Ada" eşit sayılmadığı için karşılaştırmadan önce temizlenir.',ornek:a`
SELECT '[' || TRIM('   Ada  ') || ']' AS temiz;`}}},{id:"alt-metin-arama",baslik:"Metinde bir şey geçiyor mu?",kategori:"Metin",niyet:["metinde ara","içeriyor mu","geçiyor mu","kelime var mı","includes","contains","indexof","find","alt metin bul"],diller:{js:{ad:"includes() / indexOf()",sozdizimi:`metin.includes(aranan)
metin.indexOf(aranan)`,aciklama:"includes true/false döndürür. indexOf ilk geçtiği konumu, yoksa -1 döndürür.",ornek:a`
const s = "kod yazarak öğren";
console.log(s.includes("yaz"));   // true
console.log(s.indexOf("öğren"));   // 12
console.log(s.indexOf("python"));  // -1`},py:{ad:"in / str.find()",sozdizimi:`aranan in metin
metin.find(aranan)
metin.count(aranan)`,aciklama:"in True/False verir. find konumu, yoksa -1 döndürür (index ise yoksa hata fırlatır). count kaç kez geçtiğini sayar.",ornek:a`
s = "kod yazarak öğren"
print("yaz" in s)        # True
print(s.find("öğren"))   # 12
print(s.count("a"))      # 3`},c:{ad:"strstr()",sozdizimi:`#include <string.h>
char *strstr(const char *metin, const char *aranan);`,aciklama:"Aranan metnin ilk geçtiği yerin adresini, yoksa NULL döndürür. Konum için adresten metnin başını çıkar.",ornek:a`
#include <stdio.h>
#include <string.h>

int main(void) {
    const char *s = "kod yazarak ogren";
    const char *p = strstr(s, "yaz");
    if (p) printf("bulundu, konum %ld\n", (long)(p - s));
    return 0;
}`},sql:{ad:"LIKE / INSTR()",sozdizimi:"sütun LIKE '%aranan%'",aciklama:`LIKE'ta % herhangi sayıda karakter, _ tek karakter demektir. Yani 'A%' A ile başlayanları, '%a' a ile bitenleri, '%an%' içinde "an" geçenleri bulur. INSTR ise parçanın kaçıncı karakterde başladığını söyler; yoksa 0 verir.`,ornek:a`
SELECT ad FROM ogrenciler WHERE ad LIKE '%e%';`}}},{id:"metin-degistirme",baslik:"Metindeki bir parçayı değiştirmek",kategori:"Metin",niyet:["metin değiştir","kelimeyi değiştir","replace","bul ve değiştir","karakteri sil","yerine koy"],diller:{js:{ad:"replaceAll() / replace()",sozdizimi:`metin.replaceAll(eski, yeni)
metin.replace(/kalıp/g, yeni)`,aciklama:"replace yalnızca İLK eşleşmeyi değiştirir (g bayraklı düzenli ifade hariç). Hepsini değiştirmek için replaceAll.",ornek:a`
const s = "a-b-c";
console.log(s.replace("-", "+"));     // a+b-c
console.log(s.replaceAll("-", "+"));  // a+b+c
console.log("0532 123 45 67".replace(/\s/g, "")); // 05321234567`},py:{ad:"str.replace()",sozdizimi:"metin.replace(eski, yeni, sayi=-1)",aciklama:"Varsayılan olarak TÜM eşleşmeleri değiştirir. Kalıplar için re.sub.",ornek:a`
print("a-b-c".replace("-", "+"))      # a+b+c
print("a-b-c".replace("-", "+", 1))   # a+b-c
import re
print(re.sub(r"\s", "", "0532 123 45 67"))`},sql:{ad:"REPLACE()",sozdizimi:"REPLACE(sütun, eski, yeni)",aciklama:"Metinde aradığın parçanın geçtiği her yeri yenisiyle değiştirir ve sonucu gösterir. Tablodaki kayıt aynı kalır; kalıcı olması için UPDATE yazman gerekir.",ornek:a`
SELECT REPLACE(sehir, 'İzmir', 'IZMIR') FROM ogrenciler;`}}},{id:"alt-metin",baslik:"Metnin bir bölümünü almak",kategori:"Metin",niyet:["metnin bir kısmı","ilk 3 harf","son karakter","substring","slice","dilim","metni kes","kırp"],diller:{js:{ad:"slice() / at()",sozdizimi:`metin.slice(baş, son?)
metin.at(-1)`,aciklama:"slice başlangıçtan bitişe kadar (bitiş hariç) olan bölümü verir. Negatif sayılar sondan sayar.",ornek:a`
const s = "QUAGEN";
console.log(s.slice(0, 3));  // QUA
console.log(s.slice(-2));    // EN
console.log(s.at(-1));       // N`},py:{ad:"dilimleme [baş:son:adım]",sozdizimi:`metin[baş:son]
metin[-1]
metin[::-1]`,aciklama:"Köşeli parantezle dilimlenir; son hariçtir. Sınırların dışına taşan dilim hata vermez.",ornek:a`
s = "QUAGEN"
print(s[0:3])   # QUA
print(s[-2:])   # EN
print(s[::2])   # QAE
print(s[:100])  # QUAGEN`},sql:{ad:"SUBSTR()",sozdizimi:"SUBSTR(sütun, başlangıç, uzunluk)",aciklama:"Metnin içinden bir parça alır: nereden başlayacağını ve kaç karakter alacağını söylersin. SQL'de ilk harfin konumu 1'dir; JavaScript ve Python'daki gibi 0 değil.",ornek:a`
SELECT ad, SUBSTR(ad, 1, 2) AS ilk_iki FROM ogrenciler;`}}},{id:"metin-ters",baslik:"Metni tersine çevirmek",kategori:"Metin",niyet:["metni ters çevir","tersten yaz","reverse string","palindrom","tersine"],diller:{js:{ad:'[...s].reverse().join("")',sozdizimi:'[...metin].reverse().join("")',aciklama:'Metinlerin reverse metodu yoktur: önce karakter dizisine yayılır, ters çevrilir, birleştirilir. Adım adım: [...s] metni harflerine ayırır, reverse() harflerin sırasını çevirir, join("") aralarına bir şey koymadan yeniden tek metin yapar.',ornek:a`
const s = "quagen";
console.log([...s].reverse().join(""));  // negauq`},py:{ad:"s[::-1]",sozdizimi:"metin[::-1]",aciklama:"Adımı -1 olan dilim metni tersine çevirir. Dilim [başlangıç:bitiş:adım] diye okunur. Başlangıç ve bitiş boşsa metnin tamamı alınır; adım -1 olunca sondan başa birer birer gidilir.",ornek:a`
s = "quagen"
print(s[::-1])               # negauq
print(s == s[::-1])          # False: tersinden aynı okunmuyor`},c:{ad:"iki işaretçiyle yerinde",sozdizimi:"takas(s[i], s[n - 1 - i])",aciklama:"Baştan ve sondan gelen iki indeksi ortada buluşana kadar takas edersin. İlk harf ile son harf yer değiştirir, sonra ikinci ile sondan ikinci. Ortaya gelince durursun; devam edersen harfler eski yerine döner.",ornek:a`
#include <stdio.h>
#include <string.h>

int main(void) {
    char s[] = "quagen";
    for (size_t i = 0, j = strlen(s) - 1; i < j; i++, j--) {
        char t = s[i]; s[i] = s[j]; s[j] = t;
    }
    printf("%s\n", s);
    return 0;
}`}}},{id:"sayiya-cevirme",baslik:"Metni sayıya çevirmek",kategori:"Metin",niyet:["metni sayıya çevir","string to int","sayıya dönüştür","parseint","int'e çevir","girdiyi sayı yap","float'a çevir"],diller:{js:{ad:"Number() / parseInt() / parseFloat()",sozdizimi:`Number(metin)
parseInt(metin, 10)
parseFloat(metin)`,aciklama:"Number tüm metnin sayı olmasını ister, değilse NaN verir. parseInt baştaki sayıyı okur ve geri kalanı yok sayar.",ornek:a`
console.log(Number("42"), Number("42px"));   // 42 NaN
console.log(parseInt("42px", 10));          // 42
console.log(parseFloat("3.14"));            // 3.14
console.log(Number.isNaN(Number("abc")));    // true`},py:{ad:"int() / float()",sozdizimi:`int(metin)
float(metin)`,aciklama:'Metin geçerli bir sayı değilse ValueError fırlatır; baştaki ve sondaki boşlukları tolere eder. Neden gerekir: input() her zaman metin verir. "7" + "7" 77 yapar, int("7") + int("7") ise 14.',ornek:a`
print(int("42"), float("3.14"), int(" 7 "))
try:
    int("42px")
except ValueError as e:
    print("hata:", e)`},c:{ad:"strtol() / atoi()",sozdizimi:"long strtol(const char *s, char **son, int taban);",aciklama:"strtol okuduğu yerin sonunu bildirir; böylece hatayı anlayabilirsin. atoi hatayı bildiremez.",ornek:a`
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    char *son;
    long n = strtol("42px", &son, 10);
    printf("%ld, kalan: \"%s\"\n", n, son);
    return 0;
}`},sql:{ad:"CAST()",sozdizimi:"CAST(ifade AS INTEGER)",aciklama:"Değeri başka bir türe dönüştürür. Örneğin '12' bir metindir; CAST('12' AS INTEGER) onu hesap yapılabilen 12 sayısına çevirir.",ornek:a`
SELECT CAST('42' AS INTEGER) + 1 AS sonuc;`}}},{id:"bicimli-yazdirma",baslik:"Sayıyı biçimli yazdırmak (ondalık, hizalama)",kategori:"Metin",niyet:["iki ondalık","virgülden sonra 2 basamak","format","biçimlendir","hizala","para birimi","printf","f-string","tofixed","sıfırla doldur"],diller:{js:{ad:"toFixed() / Intl.NumberFormat / padStart()",sozdizimi:`sayi.toFixed(2)
new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY" }).format(sayi)`,aciklama:"toFixed ondalık basamak sayısını sabitler ve metin döndürür. Intl yerel biçimi (binlik ayırıcı, para birimi) uygular.",ornek:a`
const fiyat = 1234.5;
console.log(fiyat.toFixed(2));                         // 1234.50
console.log(new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY" }).format(fiyat));
console.log(String(7).padStart(3, "0"));               // 007`},py:{ad:"f-string biçim belirteçleri",sozdizimi:'f"{x:.2f}"  f"{x:>8}"  f"{x:,}"  f"{n:03d}"',aciklama:'İki noktadan sonra biçim: .2f iki ondalık, > sağa, < sola yaslama, , binlik ayırıcı, 03d sıfırla doldurma. Örneğin f"{3.14159:.2f}" 3.14 yazar. Sayının kendisi değişmez; yalnızca ekranda görünüşü değişir.',ornek:a`
fiyat = 1234.5
print(f"{fiyat:.2f}")        # 1234.50
print(f"{fiyat:,.2f}")       # 1,234.50
print(f"[{'Ada':<6}][{90:>5}]")
print(f"{7:03d}")            # 007
print(f"{0.256:.1%}")        # 25.6%`},c:{ad:"printf biçim belirteçleri",sozdizimi:'printf("%.2f %5d %-8s %03d\\n", ...);',aciklama:"%d tam sayı, %f ondalık, %s metin, %c karakter. Arada genişlik ve hassasiyet: %.2f, %5d (sağa), %-8s (sola), %03d (sıfırla doldur).",ornek:a`
#include <stdio.h>

int main(void) {
    printf("%.2f\n", 1234.5);
    printf("[%-6s][%5d]\n", "Ada", 90);
    printf("%03d\n", 7);
    return 0;
}`}}},{id:"baslar-mi",baslik:"Metin şununla mı başlıyor / bitiyor?",kategori:"Metin",niyet:["ile başlıyor mu","ile bitiyor mu","startswith","endswith","uzantı kontrol","önek","sonek"],diller:{js:{ad:"startsWith() / endsWith()",sozdizimi:`metin.startsWith(önek)
metin.endsWith(sonek)`,aciklama:"startsWith metnin verdiğin parçayla başlayıp başlamadığını, endsWith onunla bitip bitmediğini söyler. Cevap true ya da false olur, yani doğrudan if içinde kullanılır. Büyük ve küçük harf farklı sayılır.",ornek:a`
const dosya = "rapor.pdf";
console.log(dosya.endsWith(".pdf"), dosya.startsWith("rap"));`},py:{ad:"str.startswith() / endswith()",sozdizimi:`metin.startswith(önek)
metin.endswith((".jpg", ".png"))`,aciklama:'startswith metnin verdiğin parçayla başlayıp başlamadığını, endswith onunla bitip bitmediğini söyler. Cevap True ya da False olur. Birden fazla seçeneği parantez içinde verebilirsin: ad.endswith((".jpg", ".png")).',ornek:a`
dosya = "foto.png"
print(dosya.endswith((".jpg", ".png")))   # True
print("https://quagen.dev".startswith("https"))`},c:{ad:"strncmp()",sozdizimi:"strncmp(metin, önek, strlen(önek)) == 0",aciklama:'İlk n karakteri karşılaştırır; 0 eşit demektir. Sonucun 0 olması "fark yok" demektir. Bu yüzden koşula == 0 yazılır; yazmazsan koşul tam tersine çalışır.',ornek:a`
#include <stdio.h>
#include <string.h>

int main(void) {
    const char *url = "https://quagen.dev";
    printf("%d\n", strncmp(url, "https", 5) == 0);
    return 0;
}`}}},{id:"metin-karsilastirma",baslik:"Metinleri karşılaştırmak ve alfabetik sıralamak",kategori:"Metin",niyet:["metin eşit mi","string karşılaştır","alfabetik sırala","strcmp","localecompare","türkçe sıralama"],diller:{js:{ad:"=== / localeCompare()",sozdizimi:`a === b
a.localeCompare(b, "tr")`,aciklama:'Eşitlik için ===. Alfabetik sıralama için localeCompare; "tr" verirsen ç, ğ, ı, ö, ş, ü doğru yere gelir.',ornek:a`
const adlar = ["Zeynep", "Çağla", "Can", "Ömer"];
console.log([...adlar].sort());                                   // ["Can", "Zeynep", "Çağla", "Ömer"]: Ç ve Ö en sona düştü
console.log([...adlar].sort((a, b) => a.localeCompare(b, "tr")));  // ["Can", "Çağla", "Ömer", "Zeynep"]`},py:{ad:"== / sorted()",sozdizimi:`a == b
sorted(liste, key=str.lower)`,aciklama:"== içerik karşılaştırır. Varsayılan sıralama karakter kodlarına göredir; Türkçe harfler sona düşer.",ornek:a`
adlar = ["Zeynep", "Çağla", "Can", "Ömer"]
print(sorted(adlar))
ALFABE = "abcçdefgğhıijklmnoöprsştuüvyz"
print(sorted(adlar, key=lambda s: [ALFABE.find(c) for c in s.lower()]))`},c:{ad:"strcmp()",sozdizimi:"strcmp(a, b)  /* <0, 0, >0 */",aciklama:"== iki metnin ADRESİNİ karşılaştırır, içeriğini değil. İçerik için strcmp: 0 eşit, negatif a önce, pozitif b önce.",ornek:a`
#include <stdio.h>
#include <string.h>

int main(void) {
    char a[] = "kod", b[] = "kod";
    printf("== : %d, strcmp: %d\n", a == b, strcmp(a, b) == 0);
    return 0;
}`}}},{id:"karakter-kodu",baslik:"Karakter ↔ sayı kodu",kategori:"Metin",niyet:["ascii kodu","karakter kodu","harfin sayısı","ord","chr","charcodeat","unicode"],diller:{js:{ad:"charCodeAt() / String.fromCharCode()",sozdizimi:`metin.charCodeAt(i)
String.fromCharCode(kod)
metin.codePointAt(i)`,aciklama:`charCodeAt bir harfin sayı kodunu verir, String.fromCharCode ise koddan harfi. Bilgisayar harfleri sayı olarak saklar: "A" 65'tir, "B" 66. Koda 1 eklemek bu yüzden sonraki harfi verir.`,ornek:a`
console.log("A".charCodeAt(0), String.fromCharCode(66));  // 65 B
console.log("ç".codePointAt(0));                          // 231`},py:{ad:"ord() / chr()",sozdizimi:`ord(karakter)
chr(kod)`,aciklama:`ord karakterin Unicode kodunu, chr koddan karakteri verir. Bilgisayar harfleri sayı olarak saklar: "A" 65'tir, "B" 66. Koda 1 ekleyip chr ile geri çevirirsen sonraki harfi bulursun.`,ornek:a`
print(ord("A"), chr(66))   # 65 B
print(chr(ord("a") + 2))   # c`},c:{ad:"char aritmetiği",sozdizimi:`int kod = c;
char d = 'a' + 2;`,aciklama:"C'de char zaten küçük bir tam sayıdır; doğrudan aritmetik yapılır. Örneğin 'A' + 1, 'B' harfinin kodudur. Rakamı sayıya çevirmek için de '7' - '0' yazılır; rakamların kodları art arda geldiği için sonuç 7 olur.",ornek:a`
#include <stdio.h>

int main(void) {
    printf("%d %c %d\n", 'A', 66, '7' - '0');
    return 0;
}`}}},{id:"yuvarlama",baslik:"Sayıyı yuvarlamak",kategori:"Sayılar",niyet:["yuvarla","aşağı yuvarla","yukarı yuvarla","round","floor","ceil","tam sayıya çevir","kesir kısmını at"],diller:{js:{ad:"Math.round() / floor() / ceil() / trunc()",sozdizimi:`Math.round(x)
Math.floor(x)
Math.ceil(x)
Math.trunc(x)`,aciklama:"round en yakına, floor aşağı, ceil yukarı yuvarlar; trunc ondalık kısmı atar. Ondalık basamakla göstermek için toFixed.",ornek:a`
console.log(Math.round(2.5), Math.floor(2.7), Math.ceil(2.1), Math.trunc(-2.7));
console.log(Math.round(3.14159 * 100) / 100);  // 3.14`},py:{ad:"round() / math.floor() / math.ceil()",sozdizimi:`round(x, basamak=0)
math.floor(x)
math.ceil(x)
int(x)`,aciklama:"round(2.5) → 2: Python 'bankacı yuvarlaması' yapar (eşitlikte çift sayıya). int() ondalık kısmı atar.",ornek:a`
import math
print(round(2.5), round(3.5), round(3.14159, 2))  # 2 4 3.14
print(math.floor(2.7), math.ceil(2.1), int(-2.7))`},c:{ad:"round() / floor() / ceil()",sozdizimi:`#include <math.h>
double round(double x);`,aciklama:"math.h fonksiyonları double döndürür; tam sayı gerekiyorsa dönüştürürsün. round en yakına, floor aşağıya, ceil yukarıya yuvarlar: 2.3 için sırayla 2, 2 ve 3.",ornek:a`
#include <stdio.h>
#include <math.h>

int main(void) {
    printf("%.0f %.0f %.0f\n", round(2.5), floor(2.7), ceil(2.1));
    return 0;
}`},sql:{ad:"ROUND()",sozdizimi:"ROUND(sütun, basamak)",aciklama:"Sayıyı verilen ondalık basamağa yuvarlar. ROUND(3.14159, 2) 3.14 verir. İkinci sayıyı yazmazsan en yakın tam sayıya yuvarlar.",ornek:a`
SELECT ROUND(AVG(puan), 1) AS ortalama FROM ogrenciler;`}}},{id:"rastgele-sayi",baslik:"Rastgele sayı üretmek",kategori:"Sayılar",niyet:["rastgele sayı","random","zar at","rastgele seç","karıştır","shuffle","rasgele"],diller:{js:{ad:"Math.random()",sozdizimi:`Math.random()  // 0 ≤ x < 1
Math.floor(Math.random() * (max - min + 1)) + min`,aciklama:"0 ile 1 arasında (1 hariç) ondalık sayı verir; tam sayı aralığına ölçeklenir. Güvenlik (parola, belirteç) için crypto.getRandomValues kullan.",ornek:a`
const zar = () => Math.floor(Math.random() * 6) + 1;
console.log(zar(), zar(), zar());
const renkler = ["kırmızı", "yeşil", "mavi"];
console.log(renkler[Math.floor(Math.random() * renkler.length)]);`},py:{ad:"random modülü",sozdizimi:`random.randint(a, b)
random.choice(liste)
random.shuffle(liste)
random.random()`,aciklama:"randint iki ucu da dahil eder. Güvenlik için secrets modülü.",ornek:a`
import random
print(random.randint(1, 6))
print(random.choice(["kırmızı", "yeşil", "mavi"]))
l = [1, 2, 3, 4]; random.shuffle(l); print(l)`},c:{ad:"rand() / srand()",sozdizimi:`srand((unsigned)time(NULL));
int x = rand() % 6 + 1;`,aciklama:"rand sözde rastgele sayı üretir; her çalıştırmada farklı olması için srand ile tohumlanır. Tohumlamazsan program her çalıştığında aynı sayılar gelir. Belli bir aralık için kalan işlemi kullanılır: rand() % 6 sonucu 0 ile 5 arasındadır, 1 ekleyince zar olur.",ornek:a`
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main(void) {
    srand((unsigned)time(NULL));
    printf("zar: %d\n", rand() % 6 + 1);
    return 0;
}`}}},{id:"us-karekok",baslik:"Üs almak ve karekök",kategori:"Sayılar",niyet:["üs al","kuvvet","karesi","karekök","sqrt","pow","üssü"],diller:{js:{ad:"** / Math.sqrt()",sozdizimi:`a ** b
Math.sqrt(x)
Math.pow(a, b)`,aciklama:"** üs işlecidir. Büyük tam sayılar için BigInt: 2n ** 100n.",ornek:a`
console.log(2 ** 10, Math.sqrt(144), Math.cbrt(27));
console.log(2n ** 100n);`},py:{ad:"** / math.sqrt()",sozdizimi:`a ** b
math.sqrt(x)
pow(a, b, mod)`,aciklama:"Python tam sayıları sınırsız büyür. pow'un üçüncü argümanı modüler üs alır.",ornek:a`
import math
print(2 ** 10, math.sqrt(144), 2 ** 100)
print(pow(3, 200, 1000))`},c:{ad:"pow() / sqrt()",sozdizimi:`#include <math.h>
pow(a, b)
sqrt(x)`,aciklama:"C'de üs işleci yoktur: ^ özel veya (XOR) işlecidir! pow double döndürür.",ornek:a`
#include <stdio.h>
#include <math.h>

int main(void) {
    printf("%.0f %.0f %d\n", pow(2, 10), sqrt(144), 2 ^ 10);  /* 2 ^ 10 = 8 (XOR) */
    return 0;
}`,not:"2 ^ 10 C'de 1024 değil 8'dir."}}},{id:"bolme-kalan",baslik:"Tam sayı bölmesi ve kalan",kategori:"Sayılar",niyet:["kalan","mod","tek mi çift mi","bölünüyor mu","tam bölme","modulo","yüzde işareti"],diller:{js:{ad:"% / Math.trunc()",sozdizimi:`a % b
Math.trunc(a / b)`,aciklama:"/ her zaman ondalıklı bölmedir. Tam sayı bölmesi için Math.trunc ya da Math.floor. Negatif sayıda % işareti bölünenin işaretini alır.",ornek:a`
console.log(7 / 2, Math.trunc(7 / 2), 7 % 2);   // 3.5 3 1
console.log(10 % 2 === 0 ? "çift" : "tek");
console.log(-7 % 3);                               // -1`},py:{ad:"// ve %",sozdizimi:`a // b
a % b
divmod(a, b)`,aciklama:"// aşağı yuvarlayan tam sayı bölmesidir. % sonucu bölenin işaretini alır, bu yüzden -7 % 3 = 2.",ornek:a`
print(7 / 2, 7 // 2, 7 % 2)     # 3.5 3 1
print(divmod(17, 5))            # (3, 2)
print(-7 // 2, -7 % 3)          # -4 2`},c:{ad:"/ ve %",sozdizimi:`a / b  /* tam sayılarda tam sayı bölmesi */
a % b`,aciklama:"İki tam sayı bölünürse sonuç tam sayıdır (kesir atılır). Ondalık sonuç için birini double yap.",ornek:a`
#include <stdio.h>

int main(void) {
    printf("%d %d %.1f\n", 7 / 2, 7 % 2, 7 / 2.0);
    return 0;
}`}}},{id:"en-buyuk",baslik:"En büyük ve en küçük değeri bulmak",kategori:"Sayılar",niyet:["en büyük","en küçük","maksimum","minimum","max","min","en yüksek puan","en düşük"],diller:{js:{ad:"Math.max() / Math.min()",sozdizimi:`Math.max(...dizi)
Math.min(a, b)`,aciklama:"Dizi doğrudan verilemez; yayma (...) gerekir. Boş dizide -Infinity döner.",ornek:a`
const puanlar = [72, 90, 85];
console.log(Math.max(...puanlar), Math.min(...puanlar));
const enIyi = [{ ad: "Ada", p: 90 }, { ad: "Can", p: 72 }].reduce((a, b) => (b.p > a.p ? b : a));
console.log(enIyi.ad);`},py:{ad:"max() / min()",sozdizimi:`max(dizi, key=None, default=...)
min(a, b)`,aciklama:"key ile neye göre karşılaştırılacağını söylersin. Boş listede default verilmezse ValueError.",ornek:a`
puanlar = [72, 90, 85]
print(max(puanlar), min(puanlar))
ogr = [("Ada", 90), ("Can", 72)]
print(max(ogr, key=lambda t: t[1])[0])
print(max([], default=0))`},c:{ad:"döngüyle",sozdizimi:"int en = d[0]; for (...) if (d[i] > en) en = d[i];",aciklama:"Standart kütüphanede hazır bir dizi maksimumu yoktur; ilk elemanla başlayıp döngüyle bulunur. Şimdiye kadarki en büyüğü bir değişkende tutarsın; daha büyüğünü görünce onu değiştirirsin. 0 ile başlama: bütün sayılar eksi ise sonuç yanlış çıkar.",ornek:a`
#include <stdio.h>

int main(void) {
    int d[] = {72, 90, 85}, n = 3, en = d[0];
    for (int i = 1; i < n; i++) if (d[i] > en) en = d[i];
    printf("%d\n", en);
    return 0;
}`},sql:{ad:"MAX() / MIN()",sozdizimi:"SELECT MAX(sütun) FROM tablo;",aciklama:"MAX bir sütundaki en büyük, MIN en küçük değeri verir. Bütün satırlara bakıp tek bir sonuç üretirler; boş (NULL) olanları hesaba katmazlar.",ornek:a`
SELECT MAX(puan) AS en_yuksek, MIN(puan) AS en_dusuk FROM ogrenciler;`}}},{id:"diziye-ekleme",baslik:"Listeye / diziye eleman eklemek",kategori:"Listeler ve diziler",niyet:["listeye ekle","diziye ekle","sona ekle","başa ekle","push","append","araya ekle","insert"],diller:{js:{ad:"push() / unshift() / splice()",sozdizimi:`dizi.push(x)
dizi.unshift(x)
dizi.splice(i, 0, x)`,aciklama:"push sona, unshift başa ekler; splice istenen konuma. Hepsi diziyi yerinde değiştirir. Değiştirmeden yeni dizi için [...dizi, x].",ornek:a`
const a = [1, 2];
a.push(3); a.unshift(0); a.splice(2, 0, 1.5);
console.log(a);                 // [0, 1, 1.5, 2, 3]
console.log([...a, 4].length);`},py:{ad:"append() / insert() / extend()",sozdizimi:`liste.append(x)
liste.insert(i, x)
liste.extend(diger)`,aciklama:"append tek eleman ekler; bir listeyi eklersen iç içe liste olur. Birden çok eleman için extend.",ornek:a`
l = [1, 2]
l.append(3); l.insert(0, 0); l.extend([4, 5])
print(l)
l.append([6, 7]); print(l[-1])   # [6, 7]: iç içe`},c:{ad:"realloc()",sozdizimi:"p = realloc(p, yeni_boyut * sizeof *p);",aciklama:"C dizilerinin boyutu sabittir. Büyüyen dizi için bellek malloc ile ayrılır, gerektikçe realloc ile büyütülür.",ornek:a`
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 0, kap = 2, *d = malloc(kap * sizeof *d);
    for (int x = 1; x <= 5; x++) {
        if (n == kap) { kap *= 2; d = realloc(d, kap * sizeof *d); }
        d[n++] = x * x;
    }
    for (int i = 0; i < n; i++) printf("%d ", d[i]);
    printf("\n");
    free(d);
    return 0;
}`,not:"Gerçek kodda realloc sonucunu önce geçici bir değişkene al; NULL dönerse eski blok kaybolmasın."}}},{id:"diziden-cikarma",baslik:"Listeden eleman çıkarmak",kategori:"Listeler ve diziler",niyet:["listeden sil","diziden çıkar","eleman sil","pop","remove","splice","sondakini çıkar"],diller:{js:{ad:"pop() / shift() / splice() / filter()",sozdizimi:`dizi.pop()
dizi.splice(i, 1)
dizi.filter(x => x !== deger)`,aciklama:"pop sondan, shift baştan çıkarır; splice konumdan siler. Değere göre silip yeni dizi almak için filter.",ornek:a`
const a = ["a", "b", "c", "d"];
console.log(a.pop(), a);            // d [a, b, c]
a.splice(1, 1); console.log(a);     // [a, c]
console.log(a.filter((x) => x !== "a"));`},py:{ad:"pop() / remove() / del",sozdizimi:`liste.pop(i=-1)
liste.remove(deger)
del liste[i]`,aciklama:"pop konumdan çıkarıp döndürür; remove değere göre ilk eşleşmeyi siler (yoksa ValueError). Kaçıncı sırada olduğunu biliyorsan pop, değerin kendisini biliyorsan remove kullan. del de konuma göre siler ama sildiğini geri vermez.",ornek:a`
l = ["a", "b", "c", "d"]
print(l.pop(), l)        # d ['a', 'b', 'c']
l.remove("a"); del l[0]
print(l)                  # ['c']
print([x for x in [1, 2, 1] if x != 1])`}}},{id:"dizi-uzunlugu",baslik:"Listenin eleman sayısı",kategori:"Listeler ve diziler",niyet:["kaç eleman","eleman sayısı","dizi uzunluğu","liste boyu","length","len","sizeof","boş mu"],diller:{js:{ad:"length",sozdizimi:"dizi.length",aciklama:"Dizinin eleman sayısı. Boş mu kontrolü: dizi.length === 0.",ornek:a`
const a = [3, 1, 4];
console.log(a.length, a.length === 0);`},py:{ad:"len()",sozdizimi:`len(liste)
if not liste:`,aciklama:"Listede kaç eleman olduğunu verir. Sayma 1'den, sıra numaraları 0'dan başlar: 3 elemanlı listenin son elemanı l[2]'dir. Liste boş mu diye bakmak için genellikle if not liste: yazılır, çünkü boş liste yanlış sayılır.",ornek:a`
l = [3, 1, 4]
print(len(l))
if not []:
    print("boş liste")`},c:{ad:"sizeof(d) / sizeof(d[0])",sozdizimi:"size_t n = sizeof d / sizeof d[0];",aciklama:"Yalnızca dizinin tanımlandığı yerde çalışır. Bir fonksiyona geçen dizi işaretçiye dönüşür; boyutu ayrıca parametre olarak verilir.",ornek:a`
#include <stdio.h>

int main(void) {
    int d[] = {3, 1, 4, 1, 5};
    printf("%zu\n", sizeof d / sizeof d[0]);
    return 0;
}`},sql:{ad:"COUNT()",sozdizimi:"SELECT COUNT(*) FROM tablo;",aciklama:"Satır sayısını verir; COUNT(sütun) NULL olmayanları sayar. COUNT(*) bütün satırları sayar. Bu yüzden puanı boş olan bir öğrenci COUNT(*) içinde vardır, COUNT(puan) içinde yoktur.",ornek:a`
SELECT COUNT(*) AS toplam, COUNT(puan) AS puani_olan FROM ogrenciler;`}}},{id:"siralama",baslik:"Listeyi sıralamak",kategori:"Listeler ve diziler",niyet:["sırala","küçükten büyüğe","büyükten küçüğe","sort","sorted","alfabetik sırala","azalan sıra","puana göre sırala"],diller:{js:{ad:"sort() / toSorted()",sozdizimi:`dizi.sort((a, b) => a - b)
dizi.toSorted(karsilastir)`,aciklama:"sort varsayılan olarak elemanları METİN olarak sıralar: [10, 9, 1] → [1, 10, 9]. Sayılar için karşılaştırıcı şart. sort diziyi yerinde değiştirir; toSorted yeni dizi döndürür.",ornek:a`
const s = [10, 9, 1, 100];
console.log([...s].sort());                  // [1, 10, 100, 9]  dikkat!
console.log([...s].sort((a, b) => a - b));   // [1, 9, 10, 100]
console.log([...s].sort((a, b) => b - a));   // [100, 10, 9, 1]
const k = [{ ad: "Can", p: 72 }, { ad: "Ada", p: 90 }];
console.log(k.toSorted((a, b) => b.p - a.p).map((x) => x.ad));`},py:{ad:"sorted() / list.sort()",sozdizimi:`sorted(dizi, key=None, reverse=False)
liste.sort()`,aciklama:"sorted yeni liste döndürür, sort yerinde sıralar ve None döndürür. key ile ölçüt verilir; çok ölçüt için demet.",ornek:a`
s = [10, 9, 1, 100]
print(sorted(s), sorted(s, reverse=True))
ogr = [("Can", 72), ("Ada", 90), ("Ece", 72)]
print(sorted(ogr, key=lambda t: (-t[1], t[0])))`},c:{ad:"qsort()",sozdizimi:"qsort(dizi, n, sizeof dizi[0], karsilastir);",aciklama:"Her türü sıralayabilen standart fonksiyon; karşılaştırıcı void * alır. qsort elemanların türünü bilmez; hangisinin önce geleceğini ona sen söylersin. Karşılaştırıcı eksi verirse ilki önce gelir, artı verirse sonra gelir, 0 verirse eşittir.",ornek:a`
#include <stdio.h>
#include <stdlib.h>

int artan(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

int main(void) {
    int d[] = {10, 9, 1, 100};
    qsort(d, 4, sizeof d[0], artan);
    for (int i = 0; i < 4; i++) printf("%d ", d[i]);
    printf("\n");
    return 0;
}`},sql:{ad:"ORDER BY",sozdizimi:"SELECT ... ORDER BY sütun ASC|DESC, sütun2;",aciklama:"Sonuç satırlarını sıralar. Birden çok sütun virgülle verilir.",ornek:a`
SELECT ad, puan FROM ogrenciler ORDER BY puan DESC, ad;`}}},{id:"donusturme-map",baslik:"Her elemanı dönüştürmek (map)",kategori:"Listeler ve diziler",niyet:["her elemanı dönüştür","her elemana uygula","map","liste kavraması","hepsini iki katına","dizi dönüştür"],diller:{js:{ad:"map()",sozdizimi:"dizi.map((eleman, i) => yeniDeger)",aciklama:"Her eleman için fonksiyonu çağırıp sonuçlardan yeni bir dizi oluşturur; orijinal değişmez. Eleman sayısı hiç değişmez: 5 fiyat girer, 5 sonuç çıkar. Eleman elemek istiyorsan filter kullanılır.",ornek:a`
const fiyatlar = [10, 25, 40];
console.log(fiyatlar.map((f) => f * 1.2));
console.log(["ada", "can"].map((a) => a[0].toUpperCase() + a.slice(1)));`},py:{ad:"liste kavraması / map()",sozdizimi:`[ifade for x in liste]
list(map(fonksiyon, liste))`,aciklama:"Bir listenin her elemanına aynı işi yapıp yeni bir liste kurar. [x * 2 for x in l] şöyle okunur: l içindeki her x için x * 2 hesapla ve listeye koy. map() de aynı işi yapar ama Python'da genellikle bu yazım tercih edilir.",ornek:a`
fiyatlar = [10, 25, 40]
print([f * 1.2 for f in fiyatlar])
print(list(map(str.title, ["ada", "can"])))`}}},{id:"suzme-filter",baslik:"Koşula uyan elemanları seçmek (filter)",kategori:"Listeler ve diziler",niyet:["süz","filtrele","koşula uyanlar","filter","çift sayıları seç","sadece geçenler","eleme"],diller:{js:{ad:"filter()",sozdizimi:"dizi.filter((eleman) => kosul)",aciklama:"Fonksiyonun true döndürdüğü elemanlardan yeni bir dizi oluşturur. Fonksiyon false döndürürse eleman yeni diziye girmez. Orijinal dizi aynı kalır.",ornek:a`
const puanlar = [45, 90, 72, 30];
console.log(puanlar.filter((p) => p >= 50));
console.log([1, 2, 3, 4, 5, 6].filter((n) => n % 2 === 0));`},py:{ad:"koşullu liste kavraması / filter()",sozdizimi:"[x for x in liste if kosul]",aciklama:"Listeden yalnızca koşula uyan elemanları alır. [x for x in l if x > 0] şöyle okunur: l içindeki her x'e bak, 0'dan büyükse listeye koy. Orijinal liste aynı kalır.",ornek:a`
puanlar = [45, 90, 72, 30]
print([p for p in puanlar if p >= 50])`},sql:{ad:"WHERE",sozdizimi:"SELECT ... FROM tablo WHERE kosul;",aciklama:"Koşula uyan satırları seçer. AND, OR, NOT, IN, BETWEEN, IS NULL ile birleştirilir.",ornek:a`
SELECT ad, puan FROM ogrenciler WHERE puan >= 80 AND sehir = 'İzmir';`}}},{id:"toplama-reduce",baslik:"Elemanları toplamak / tek değere indirgemek",kategori:"Listeler ve diziler",niyet:["topla","toplamını bul","dizi toplamı","sayıların toplamı","sum","reduce","ortalama","hepsini çarp","listenin toplamı"],diller:{js:{ad:"reduce()",sozdizimi:"dizi.reduce((birikim, x) => ..., baslangic)",aciklama:"Diziyi tek bir değere indirger. Başlangıç değerini her zaman ver; boş dizide hata almazsın.",ornek:a`
const s = [3, 4, 5];
const toplam = s.reduce((t, x) => t + x, 0);
console.log(toplam, toplam / s.length);
console.log([].reduce((t, x) => t + x, 0));`},py:{ad:"sum() / math.prod()",sozdizimi:`sum(dizi)
math.prod(dizi)
statistics.mean(dizi)`,aciklama:"Toplama ve çarpım için hazır fonksiyonlar vardır; genel indirgeme için functools.reduce. reduce elemanları soldan sağa ikişer ikişer birleştirir: önce ilk ikisini, sonra çıkan sonuçla üçüncüyü.",ornek:a`
import math, statistics
s = [3, 4, 5]
print(sum(s), math.prod(s), statistics.mean(s))`},c:{ad:"döngüyle",sozdizimi:"long t = 0; for (...) t += d[i];",aciklama:"Bir değişkeni 0 yapıp her elemanı sırayla üstüne eklersin. Başta 0 yazmazsan değişkende rastgele bir değer olur ve sonuç yanlış çıkar. Toplam büyüyebilecekse int yerine long long kullan; int'in tutabileceği sayı sınırlıdır.",ornek:a`
#include <stdio.h>

int main(void) {
    int d[] = {3, 4, 5};
    long t = 0;
    for (int i = 0; i < 3; i++) t += d[i];
    printf("%ld %.2f\n", t, t / 3.0);
    return 0;
}`},sql:{ad:"SUM() / AVG()",sozdizimi:"SELECT SUM(sütun), AVG(sütun) FROM tablo;",aciklama:"SUM bir sütunu toplar, AVG ortalamasını alır. İkisi de boş (NULL) değerleri yok sayar. Ortalamada bu önemlidir: puanı boş olan öğrenci sıfır almış gibi sayılmaz, hesaba hiç girmez.",ornek:a`
SELECT SUM(puan) AS toplam, AVG(puan) AS ortalama FROM ogrenciler;`}}},{id:"dizide-arama",baslik:"Listede eleman aramak",kategori:"Listeler ve diziler",niyet:["listede var mı","dizide ara","bul","find","includes","index","konumunu bul","içinde mi"],diller:{js:{ad:"includes() / indexOf() / find()",sozdizimi:`dizi.includes(x)
dizi.indexOf(x)
dizi.find(e => kosul)`,aciklama:`includes var mı, indexOf konum (yoksa -1), find koşula uyan ilk elemanı (yoksa undefined) verir. Yalnızca "var mı?" diye soruyorsan includes yeter. find ise bir koşulu denemek içindir: puanı 90'dan büyük ilk öğrenci gibi.`,ornek:a`
const a = [5, 8, 13];
console.log(a.includes(8), a.indexOf(13), a.find((x) => x > 6));`},py:{ad:"in / index() / next()",sozdizimi:`x in liste
liste.index(x)
next((e for e in liste if kosul), None)`,aciklama:"in True/False verir. index yoksa ValueError fırlatır. Çok arama yapacaksan kümeye (set) çevir: O(1).",ornek:a`
a = [5, 8, 13]
print(8 in a, a.index(13))
print(next((x for x in a if x > 6), None))`},c:{ad:"döngü / bsearch()",sozdizimi:"for (...) if (d[i] == x) ...",aciklama:"Sırasız dizide döngü (O(n)); sıralı dizide ikili arama (bsearch, O(log n)). Sırasız dizide baştan başlayıp tek tek bakmak zorundasın. Sıralı dizide ortaya bakar, aradığın küçükse sol yarıda, büyükse sağ yarıda devam edersin; 1000 elemanda en fazla 10 kadar bakış yeter.",ornek:a`
#include <stdio.h>

int main(void) {
    int d[] = {5, 8, 13}, x = 8, konum = -1;
    for (int i = 0; i < 3; i++) if (d[i] == x) { konum = i; break; }
    printf("%d\n", konum);
    return 0;
}`}}},{id:"tekrarlari-kaldirma",baslik:"Tekrar eden elemanları kaldırmak",kategori:"Listeler ve diziler",niyet:["tekrarları sil","benzersiz","unique","distinct","aynı olanları kaldır","set","kopyaları kaldır"],diller:{js:{ad:"new Set()",sozdizimi:"[...new Set(dizi)]",aciklama:"Set yalnızca benzersiz değerleri tutar ve ekleme sırasını korur. Set dizi değildir; yeniden dizi yapmak için köşeli paranteze yayarsın: [...new Set(dizi)].",ornek:a`
const a = [3, 1, 3, 2, 1];
console.log([...new Set(a)]);   // [3, 1, 2]`},py:{ad:"set() / dict.fromkeys()",sozdizimi:`set(liste)
list(dict.fromkeys(liste))`,aciklama:"set sırayı korumaz; sırayı korumak için dict.fromkeys. Sözlükte bir anahtar yalnızca bir kez bulunabilir; dict.fromkeys tekrarları bu sayede eler. Sonucu list() ile yeniden listeye çevirirsin.",ornek:a`
a = [3, 1, 3, 2, 1]
print(set(a))
print(list(dict.fromkeys(a)))   # [3, 1, 2]`},sql:{ad:"DISTINCT",sozdizimi:"SELECT DISTINCT sütun FROM tablo;",aciklama:"Sonuçtaki tekrar eden satırları kaldırır. Birden çok sütun yazarsan hepsi birlikte aynı olan satırlar tekrar sayılır. Yani DISTINCT ad, sehir yazınca Ankara'daki Ada ile İzmir'deki Ada ayrı kalır.",ornek:a`
SELECT DISTINCT sehir FROM ogrenciler ORDER BY sehir;`}}},{id:"dizi-kopyalama",baslik:"Listeyi kopyalamak",kategori:"Listeler ve diziler",niyet:["kopyala","kopya oluştur","copy","klonla","derin kopya","deep copy","referans sorunu"],diller:{js:{ad:"[...dizi] / structuredClone()",sozdizimi:`const b = [...a];
const derin = structuredClone(a);`,aciklama:"b = a kopya değildir, aynı diziye ikinci addır. Yayma sığ kopyadır; iç içe nesneler için structuredClone.",ornek:a`
const a = [1, [2, 3]];
const ayni = a, sig = [...a], derin = structuredClone(a);
a[1].push(4);
console.log(ayni === a, sig[1], derin[1]);`},py:{ad:"liste[:] / copy.deepcopy()",sozdizimi:`b = a[:]
b = a.copy()
import copy; copy.deepcopy(a)`,aciklama:"b = a aynı listeye ikinci addır. [:] ve copy() sığ kopyadır; iç içe yapılar için deepcopy.",ornek:a`
import copy
a = [1, [2, 3]]
sig, derin = a[:], copy.deepcopy(a)
a[1].append(4)
print(sig[1], derin[1])`},c:{ad:"memcpy()",sozdizimi:"memcpy(hedef, kaynak, n * sizeof *kaynak);",aciklama:"Bayt bayt kopyalar; hedefin yeterli belleği olmalıdır. İşaretçi atamak (b = a) kopyalamaz.",ornek:a`
#include <stdio.h>
#include <string.h>

int main(void) {
    int a[] = {1, 2, 3}, b[3];
    memcpy(b, a, sizeof a);
    a[0] = 99;
    printf("%d %d\n", a[0], b[0]);
    return 0;
}`}}},{id:"dizi-ters",baslik:"Listeyi tersine çevirmek",kategori:"Listeler ve diziler",niyet:["listeyi tersine çevir","diziyi ters çevir","reverse","sondan başa","ters sıra"],diller:{js:{ad:"reverse() / toReversed()",sozdizimi:`dizi.reverse()
dizi.toReversed()`,aciklama:"reverse diziyi yerinde değiştirir ve aynı diziyi döndürür; toReversed orijinale dokunmadan yeni dizi döndürür. Eski sıraya sonra da ihtiyacın varsa toReversed kullan. reverse'ten sonra eski sıra kaybolur.",ornek:a`
const a = [1, 2, 3];
const b = a.toReversed();
console.log(a, b);
a.reverse();
console.log(a);`},py:{ad:"reverse() / reversed() / [::-1]",sozdizimi:`liste.reverse()
liste[::-1]
reversed(liste)`,aciklama:"reverse yerinde çevirir ve None döndürür; [::-1] yeni liste, reversed tembel bir yineleyici verir. Sık yapılan hata: l = l.reverse() yazınca l'nin içinde liste değil None kalır. Doğrusu yalnızca l.reverse() yazmaktır.",ornek:a`
a = [1, 2, 3]
print(a[::-1], list(reversed(a)), a)
a.reverse()
print(a)`},c:{ad:"iki indeksle yerinde takas",sozdizimi:"for (i = 0, j = n - 1; i < j; i++, j--) takas",aciklama:"Baştan ve sondan gelen elemanları ortada buluşana kadar takas edersin. İlk ile son, ikinci ile sondan ikinci yer değiştirir. Takasta üçüncü bir değişken gerekir; yoksa ilk değerin üstüne yazılır ve kaybolur.",ornek:a`
#include <stdio.h>

int main(void) {
    int d[] = {1, 2, 3, 4};
    for (int i = 0, j = 3; i < j; i++, j--) { int t = d[i]; d[i] = d[j]; d[j] = t; }
    printf("%d %d %d %d\n", d[0], d[1], d[2], d[3]);
    return 0;
}`}}},{id:"anahtar-deger",baslik:"Anahtar-değer çiftleri saklamak (sözlük)",kategori:"Sözlük ve nesne",niyet:["sözlük","anahtar değer","dictionary","map","nesne oluştur","object","hash map","eşleme tablosu"],diller:{js:{ad:"nesne {} / Map",sozdizimi:`const o = { anahtar: deger };
const m = new Map([[anahtar, deger]]);`,aciklama:`Basit kayıtlar için nesne; anahtarları her türden olabilen, sık ekleme/silme yapılan eşlemeler için Map. İkisi de sözlük gibidir: bir ada karşılık bir değer tutar. Nesnede ogr.ad, Map'te m.get("ad") diye okursun.`,ornek:a`
const ogr = { ad: "Ada", puan: 90 };
ogr.sehir = "İzmir";
console.log(ogr.ad, ogr["puan"], Object.keys(ogr));
const m = new Map();
m.set("ada", 90).set("can", 72);
console.log(m.get("ada"), m.size);`},py:{ad:"dict",sozdizimi:`d = {"anahtar": deger}
d["anahtar"]
d.get("anahtar", varsayilan)`,aciklama:"Python'un en çok kullanılan yapısıdır; erişim ortalama O(1). Ekleme sırasını korur.",ornek:a`
ogr = {"ad": "Ada", "puan": 90}
ogr["sehir"] = "İzmir"
print(ogr["ad"], ogr.get("yas", "bilinmiyor"), list(ogr))`},c:{ad:"struct",sozdizimi:"struct Ogrenci { char ad[20]; int puan; };",aciklama:"Alanları derleme anında bilinen kayıtlar için struct. Çalışma anında anahtarla erişim için hash tablosunu kendin yazarsın (QUAGEN C Ders 16).",ornek:a`
#include <stdio.h>

typedef struct { const char *ad; int puan; } Ogrenci;

int main(void) {
    Ogrenci o = { "Ada", 90 };
    printf("%s %d\n", o.ad, o.puan);
    return 0;
}`}}},{id:"anahtar-var-mi",baslik:"Sözlükte anahtar var mı?",kategori:"Sözlük ve nesne",niyet:["anahtar var mı","key var mı","özellik var mı","hasown","in operatörü","keyerror önle"],diller:{js:{ad:"in / Object.hasOwn() / Map.has()",sozdizimi:`"ad" in nesne
Object.hasOwn(nesne, "ad")
map.has(anahtar)`,aciklama:"Olmayan özelliğe erişmek hata değil undefined verir; varlığı kesin anlamak için hasOwn. Güvenli erişim için ?. ve ??.",ornek:a`
const o = { ad: "Ada", puan: 0 };
console.log(Object.hasOwn(o, "puan"), o.yas, o.yas ?? "yok");
console.log(o.adres?.sehir);   // undefined, hata yok`},py:{ad:"in / dict.get()",sozdizimi:`"ad" in d
d.get("ad", varsayilan)`,aciklama:"Olmayan anahtara d[...] ile erişmek KeyError verir. in ile kontrol et ya da get kullan.",ornek:a`
d = {"ad": "Ada", "puan": 0}
print("puan" in d, d.get("yas"), d.get("yas", "yok"))`}}},{id:"nesne-dolasma",baslik:"Sözlüğün tüm anahtar ve değerlerini dolaşmak",kategori:"Sözlük ve nesne",niyet:["sözlüğü dolaş","nesneyi döngüyle gez","items","entries","anahtarları listele","değerleri listele"],diller:{js:{ad:"Object.entries() / for...of",sozdizimi:`for (const [k, v] of Object.entries(nesne))
for (const [k, v] of map)`,aciklama:"Bir nesnenin içindekileri tek tek gezmek için önce diziye çevirirsin. Object.keys adları, Object.values değerleri, Object.entries ikisini birlikte verir. Sonra for...of her turda bir tanesini alır.",ornek:a`
const fiyat = { kalem: 12, defter: 45 };
for (const [urun, f] of Object.entries(fiyat)) console.log(urun, f);
console.log(Object.values(fiyat).reduce((a, b) => a + b, 0));`},py:{ad:"dict.items()",sozdizimi:`for k, v in d.items():
d.keys()  d.values()`,aciklama:"items anahtar-değer çiftlerini verir; doğrudan for k in d anahtarları dolaşır. for k, v in d.items(): yazınca her turda k anahtarı, v değeri alır. Yalnızca değerler gerekiyorsa d.values() var.",ornek:a`
fiyat = {"kalem": 12, "defter": 45}
for urun, f in fiyat.items():
    print(urun, f)
print(sum(fiyat.values()))`}}},{id:"sayma",baslik:"Her elemanın kaç kez geçtiğini saymak",kategori:"Sözlük ve nesne",niyet:["kaç kez geçiyor","say","frekans","sıklık","counter","kelime sayısı","tekrar sayısı","en sık"],diller:{js:{ad:"Map ile sayma",sozdizimi:"sayac.set(x, (sayac.get(x) ?? 0) + 1)",aciklama:'Her eleman için mevcut sayıyı al (yoksa 0), bir artır. "Yoksa 0" kısmı önemlidir: bir kelimeyi ilk kez gördüğünde sayısı henüz yoktur (undefined) ve undefined + 1 sayı vermez.',ornek:a`
const kelimeler = "kod yaz kod oku kod".split(" ");
const sayac = new Map();
for (const k of kelimeler) sayac.set(k, (sayac.get(k) ?? 0) + 1);
console.log([...sayac].sort((a, b) => b[1] - a[1]));`},py:{ad:"collections.Counter",sozdizimi:`Counter(dizi)
Counter(dizi).most_common(n)`,aciklama:'Hazır sayaç; olmayan anahtar için 0 döndürür, en sıkları sıralı verir. Counter("elma") harfleri sayar, Counter(liste) elemanları. En çok geçen 3 tanesi için most_common(3) yazılır.',ornek:a`
from collections import Counter
c = Counter("kod yaz kod oku kod".split())
print(c["kod"], c.most_common(2))`},sql:{ad:"GROUP BY + COUNT()",sozdizimi:"SELECT sütun, COUNT(*) FROM tablo GROUP BY sütun;",aciklama:"Satırları gruplara ayırıp her grubu sayar. Şehre göre gruplarsan sonuçta her şehirden tek satır kalır; yanında da o şehirden kaç kişi olduğu yazar.",ornek:a`
SELECT sehir, COUNT(*) AS kisi FROM ogrenciler GROUP BY sehir ORDER BY kisi DESC;`}}},{id:"gruplama",baslik:"Elemanları bir özelliğe göre gruplamak",kategori:"Sözlük ve nesne",niyet:["grupla","gruplara ayır","kategoriye göre","group by","groupby","şehre göre ayır"],diller:{js:{ad:"Object.groupBy()",sozdizimi:"Object.groupBy(dizi, (e) => anahtar)",aciklama:"Her elemanı fonksiyonun döndürdüğü anahtarın altında toplar (modern tarayıcılar). Fonksiyon şehri döndürürse her şehir bir anahtar olur; karşılığında o şehirdekilerin dizisi durur.",ornek:a`
const ogr = [{ ad: "Ada", sehir: "İzmir" }, { ad: "Can", sehir: "Ankara" }, { ad: "Ece", sehir: "İzmir" }];
const g = Object.groupBy(ogr, (o) => o.sehir);
console.log(Object.fromEntries(Object.entries(g).map(([s, l]) => [s, l.map((o) => o.ad)])));`},py:{ad:"collections.defaultdict",sozdizimi:`g = defaultdict(list)
g[anahtar].append(eleman)`,aciklama:'Olmayan anahtara ilk erişimde boş liste oluşturur. Normal sözlükte olmayan anahtara ekleme yapmak hata verir. Burada "önce anahtar var mı?" diye bakmana gerek kalmaz; doğrudan append yazarsın.',ornek:a`
from collections import defaultdict
ogr = [("Ada", "İzmir"), ("Can", "Ankara"), ("Ece", "İzmir")]
g = defaultdict(list)
for ad, sehir in ogr:
    g[sehir].append(ad)
print(dict(g))`},sql:{ad:"GROUP BY",sozdizimi:"SELECT sütun, TOPLAMA(...) FROM tablo GROUP BY sütun HAVING kosul;",aciklama:`Gruplara ayırıp her grup için toplama fonksiyonu uygular; gruplara koşul HAVING ile verilir. WHERE gruplamadan önce satırları eler, HAVING gruplamadan sonra grupları. "Ortalaması 70'ten yüksek şehirler" için bu yüzden HAVING gerekir.`,ornek:a`
SELECT sehir, ROUND(AVG(puan), 1) AS ort FROM ogrenciler GROUP BY sehir HAVING COUNT(*) > 1;`}}},{id:"kosul",baslik:"Koşula göre karar vermek (if)",kategori:"Kontrol akışı",niyet:["eğer","if","koşul","değilse","else","elif","else if","karar","şart"],diller:{js:{ad:"if / else if / else",sozdizimi:"if (kosul) { ... } else if (kosul2) { ... } else { ... }",aciklama:"Koşul parantez içinde, blok süslü parantez içinde yazılır. Karşılaştırmada === kullan (== tür dönüştürür).",ornek:a`
const puan = 72;
if (puan >= 85) console.log("pekiyi");
else if (puan >= 50) console.log("geçti");
else console.log("kaldı");
console.log(0 == "", 0 === "");   // true false`},py:{ad:"if / elif / else",sozdizimi:`if kosul:
    ...
elif kosul2:
    ...
else:
    ...`,aciklama:"Satır sonunda iki nokta, blok girintiyle. else if yerine elif.",ornek:a`
puan = 72
if puan >= 85:
    print("pekiyi")
elif puan >= 50:
    print("geçti")
else:
    print("kaldı")`},c:{ad:"if / else",sozdizimi:"if (kosul) { ... } else { ... }",aciklama:"C'de 0 yanlış, sıfır olmayan her değer doğrudur. if (x = 5) atama yapar ve her zaman doğrudur: karşılaştırma ==.",ornek:a`
#include <stdio.h>

int main(void) {
    int puan = 72;
    if (puan >= 50) printf("geçti\n");
    else printf("kaldı\n");
    return 0;
}`},sql:{ad:"CASE WHEN",sozdizimi:"CASE WHEN kosul THEN deger ... ELSE deger END",aciklama:"Sorgu içinde koşula göre değer üretir. Yukarıdan aşağıya bakar ve ilk tutan WHEN'in değerini alır. Hiçbiri tutmazsa ELSE'e geçer; ELSE yoksa sonuç NULL olur.",ornek:a`
SELECT ad, CASE WHEN puan >= 85 THEN 'pekiyi' WHEN puan >= 50 THEN 'geçti' ELSE 'yok' END AS durum FROM ogrenciler;`}}},{id:"coklu-secim",baslik:"Bir değere göre çok yönlü seçim (switch)",kategori:"Kontrol akışı",niyet:["switch","case","match","çok seçenek","menü seçimi","değere göre dallan"],diller:{js:{ad:"switch",sozdizimi:"switch (deger) { case 1: ...; break; default: ... }",aciklama:`Tek bir değeri birçok seçenekle karşılaştırır ve eşleşen case'ten çalışmaya başlar. break "burada dur" demektir; unutursan alttaki case'ler de çalışır. Hiçbiri eşleşmezse default çalışır.`,ornek:a`
const gun = 6;
switch (gun) {
  case 6:
  case 7: console.log("hafta sonu"); break;
  default: console.log("hafta içi");
}`},py:{ad:"match / sözlük",sozdizimi:`match deger:
    case 1: ...
    case _: ...`,aciklama:"Python 3.10+ match yapısı; düşme (fall-through) yoktur. Basit eşlemeler için sözlük de kullanılır.",ornek:a`
def gun_turu(gun):
    match gun:
        case 6 | 7:
            return "hafta sonu"
        case _:
            return "hafta içi"
print(gun_turu(6), gun_turu(2))`},c:{ad:"switch",sozdizimi:"switch (x) { case 1: ...; break; default: ...; }",aciklama:`Tek bir değeri birçok seçenekle karşılaştırır ve eşleşen case'ten çalışmaya başlar. break "burada dur" demektir; unutursan alttaki case'ler de çalışır. Yalnızca tam sayı ve karakterlerle çalışır, metin karşılaştıramaz.`,ornek:a`
#include <stdio.h>

int main(void) {
    char op = '*';
    switch (op) {
        case '+': printf("topla\n"); break;
        case '*': printf("çarp\n"); break;
        default: printf("bilinmiyor\n");
    }
    return 0;
}`}}},{id:"for-dongusu",baslik:"Belirli sayıda / her eleman için tekrar (for)",kategori:"Kontrol akışı",niyet:["for döngüsü","tekrarla","n kez","döngü kur","her eleman için","range","1'den 10'a kadar","listeyi gez"],diller:{js:{ad:"for / for...of",sozdizimi:`for (let i = 0; i < n; i++) { ... }
for (const x of dizi) { ... }`,aciklama:"Sayaçlı for, n kez tekrarlar; for...of dizinin elemanlarını verir. for...in nesne anahtarları içindir, dizilerde kullanma.",ornek:a`
for (let i = 1; i <= 3; i++) console.log("tur", i);
for (const [i, meyve] of ["elma", "muz"].entries()) console.log(i, meyve);`},py:{ad:"for / range() / enumerate()",sozdizimi:`for i in range(n):
for x in liste:
for i, x in enumerate(liste):`,aciklama:"Python'da for her zaman bir dizinin elemanlarını dolaşır; sayı için range. Konum da gerekiyorsa enumerate.",ornek:a`
for i in range(1, 4):
    print("tur", i)
for i, meyve in enumerate(["elma", "muz"], 1):
    print(i, meyve)`},c:{ad:"for",sozdizimi:"for (başlangıç; koşul; artış) { ... }",aciklama:"Bir işi belli sayıda yinelemek için kullanılır. Parantezin içinde üç bölüm vardır: nereden başla, ne zamana kadar sür, her turun sonunda ne yap. for (int i = 0; i < 3; i++) üç tur döner ve i sırayla 0, 1, 2 olur.",ornek:a`
#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 3; i++) printf("tur %d\n", i);
    return 0;
}`}}},{id:"while-dongusu",baslik:"Koşul sağlandıkça tekrar (while)",kategori:"Kontrol akışı",niyet:["while","koşul doğru oldukça","sonsuz döngü","kullanıcı çıkana kadar","do while","bilinmeyen sayıda tekrar"],diller:{js:{ad:"while / do...while",sozdizimi:`while (kosul) { ... }
do { ... } while (kosul);`,aciklama:"do...while gövdeyi en az bir kez çalıştırır. Koşulu bir gün yanlış yapacak bir değişiklik olmalı.",ornek:a`
let n = 4096, adim = 0;
while (n > 1) { n = n / 2; adim++; }
console.log(adim);`},py:{ad:"while",sozdizimi:`while kosul:
    ...`,aciklama:"Python'da do-while yoktur; while True: ... break kalıbı kullanılır.",ornek:a`
n, adim = 4096, 0
while n > 1:
    n //= 2
    adim += 1
print(adim)`},c:{ad:"while / do...while",sozdizimi:"while (kosul) { ... }",aciklama:"Koşul doğru olduğu sürece tekrarlar; kaç tur döneceğini baştan bilmediğinde kullanılır. while koşula önce bakar, bu yüzden hiç çalışmayabilir. do...while önce işi yapar, sonra bakar; en az bir kez çalışır.",ornek:a`
#include <stdio.h>

int main(void) {
    int n = 4096, adim = 0;
    while (n > 1) { n /= 2; adim++; }
    printf("%d\n", adim);
    return 0;
}`}}},{id:"dongu-kirma",baslik:"Döngüden çıkmak veya turu atlamak",kategori:"Kontrol akışı",niyet:["döngüden çık","break","continue","turu atla","döngüyü durdur","erken çık"],diller:{js:{ad:"break / continue",sozdizimi:`break;
continue;`,aciklama:"break döngüyü tamamen bitirir; continue bu turu bırakıp sonrakine geçer. forEach içinde çalışmazlar; for...of kullan.",ornek:a`
for (const x of [1, 2, 3, 4, 5]) {
  if (x === 2) continue;
  if (x === 4) break;
  console.log(x);
}`},py:{ad:"break / continue / for...else",sozdizimi:`break
continue
for ...:
    ...
else:
    # break olmadıysa`,aciklama:"break döngüden hemen çıkar, continue yalnızca o turu atlar. Döngünün altına yazılan else ise döngü break ile kesilmeden bittiyse çalışır. Aramada işe yarar: bulunca break, hiç bulunamazsa else.",ornek:a`
for x in [1, 3, 5]:
    if x % 2 == 0:
        print("çift bulundu")
        break
else:
    print("hiç çift yok")`},c:{ad:"break / continue",sozdizimi:`break;
continue;`,aciklama:"break döngüden hemen çıkar, continue o turun kalanını atlayıp sonraki tura geçer. İç içe iki döngü varsa break yalnızca içtekinden çıkarır. break ayrıca switch içinde de kullanılır.",ornek:a`
#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; i++) {
        if (i == 2) continue;
        if (i == 4) break;
        printf("%d\n", i);
    }
    return 0;
}`}}},{id:"kosullu-ifade",baslik:"Tek satırda koşullu değer (üçlü işleç)",kategori:"Kontrol akışı",niyet:["tek satır if","ternary","üçlü operatör","soru işareti iki nokta","koşullu ifade","x if c else y"],diller:{js:{ad:"kosul ? a : b",sozdizimi:"const x = kosul ? degerA : degerB;",aciklama:"Değer üreten kısa if. İç içe kullanmak okunurluğu düşürür.",ornek:a`
const puan = 72;
console.log(puan >= 50 ? "geçti" : "kaldı");`},py:{ad:"a if kosul else b",sozdizimi:"x = deger_a if kosul else deger_b",aciklama:'İki değerden birini koşula göre seçer. "geçti" if puan >= 50 else "kaldı" şöyle okunur: puan 50 ya da üstüyse "geçti", değilse "kaldı". Diğer dillerden farkı, doğru durumdaki değerin en başa yazılmasıdır.',ornek:a`
puan = 72
print("geçti" if puan >= 50 else "kaldı")`},c:{ad:"kosul ? a : b",sozdizimi:"int x = kosul ? a : b;",aciklama:"İki değerden birini koşula göre seçer. Soru işaretinden önce koşul vardır; doğruysa ilk değer, yanlışsa iki noktadan sonraki değer alınır. Yani a > b ? a : b ikisinden büyüğünü verir.",ornek:a`
#include <stdio.h>

int main(void) {
    int puan = 72;
    printf("%s\n", puan >= 50 ? "geçti" : "kaldı");
    return 0;
}`}}},{id:"fonksiyon",baslik:"Fonksiyon tanımlamak",kategori:"Fonksiyonlar",niyet:["fonksiyon yaz","fonksiyon tanımla","function","def","metot oluştur","kodu tekrar kullan","ok fonksiyonu"],diller:{js:{ad:"function / ok fonksiyonu",sozdizimi:`function ad(p1, p2) { return ...; }
const ad = (p1, p2) => ...;`,aciklama:"Bir işe ad verip istediğin kadar kullanmanı sağlar. İki yazımı vardır: function kare(x) { return x * x; } ve const kare = (x) => x * x. İkincide süslü parantez yoksa sonuç kendiliğinden döner; süslü parantez açarsan return yazman gerekir.",ornek:a`
function kare(x) { return x * x; }
const kup = (x) => x ** 3;
console.log(kare(4), kup(3));`},py:{ad:"def",sozdizimi:`def ad(p1, p2=varsayilan):
    return ...`,aciklama:'Gövde girintiyle yazılır. return yoksa None döner. Belgelemek için gövdenin ilk satırına """açıklama""".',ornek:a`
def kare(x):
    """x'in karesini döndürür."""
    return x * x

print(kare(4), kare.__doc__)`},c:{ad:"dönüş_türü ad(parametreler)",sozdizimi:"int kare(int x) { return x * x; }",aciklama:"Dönüş ve parametre türleri yazılır. Değer döndürmüyorsa void. Kullanmadan önce tanımlanmalı ya da prototipi bildirilmeli.",ornek:a`
#include <stdio.h>

int kare(int x) { return x * x; }

int main(void) {
    printf("%d\n", kare(4));
    return 0;
}`}}},{id:"return",baslik:"return: fonksiyondan değer döndürmek",kategori:"Fonksiyonlar",niyet:["return ne demek","değer döndür","dönüş değeri","return ile print farkı","fonksiyon sonucu","undefined dönüyor","none dönüyor"],diller:{js:{ad:"return",sozdizimi:"return ifade;",aciklama:"Fonksiyonu bitirir ve değeri çağırana verir. console.log ekrana yazar ama değer döndürmez; return yazılmazsa sonuç undefined olur.",ornek:a`
function yaz(x) { console.log(x * 2); }
function don(x) { return x * 2; }
console.log(yaz(3), don(3));   // undefined 6 (ondan önce yaz, 6 yazar)`},py:{ad:"return",sozdizimi:`return ifade
return a, b`,aciklama:"print ekrana yazar, return değeri geri verir. return yoksa fonksiyon None döndürür. Virgülle birden çok değer (demet) döndürülebilir.",ornek:a`
def yaz(x):
    print(x * 2)

def don(x):
    return x * 2

print(yaz(3), don(3))   # None 6 (ondan önce yaz, 6 yazar)`},c:{ad:"return",sozdizimi:"return ifade;",aciklama:"Dönüş türü void değilse her yolda bir değer döndürülmelidir; main'den 0 dönmek 'başarılı' demektir. return görülünce fonksiyon orada biter; altındaki satırlar çalışmaz.",ornek:a`
#include <stdio.h>

int mutlak(int x) {
    if (x < 0) return -x;
    return x;
}

int main(void) {
    printf("%d\n", mutlak(-5));
    return 0;
}`}}},{id:"varsayilan-parametre",baslik:"Varsayılan ve isimli parametreler",kategori:"Fonksiyonlar",niyet:["varsayılan değer","isteğe bağlı parametre","default parameter","isimli argüman","keyword argument","opsiyonel"],diller:{js:{ad:"varsayılan parametre / nesne parametresi",sozdizimi:`function f(a, b = 10) { }
function g({ x = 1, y = 2 } = {}) { }`,aciklama:'Parametreye = ile bir değer yazarsan, çağıran onu vermediğinde o değer kullanılır. Çok seçenek varsa tek bir nesne almak daha okunaklıdır: ac({ renk: "mavi" }) yazınca hangi değerin ne olduğu görünür ve sıra önemsizleşir.',ornek:a`
function selam(ad, selam = "Merhaba") { return selam + ", " + ad; }
function kutu({ en = 10, boy = 5 } = {}) { return en * boy; }
console.log(selam("Ada"), kutu({ boy: 2 }));`},py:{ad:"varsayılan ve isimli argüman",sozdizimi:"def f(a, b=10, *, sadece_isimle=False):",aciklama:"Parametreye = ile bir değer yazarsan, çağıran onu vermediğinde o değer kullanılır. Varsayılan olarak liste ya da sözlük yazma: bir kez oluşturulur ve bütün çağrılar aynısını paylaşır. Yerine None yazıp içeride yenisini oluştur.",ornek:a`
def selam(ad, selam="Merhaba"):
    return f"{selam}, {ad}"
print(selam("Ada"), selam(selam="Selam", ad="Can"))`}}},{id:"anonim-fonksiyon",baslik:"İsimsiz (anonim) fonksiyon",kategori:"Fonksiyonlar",niyet:["lambda","anonim fonksiyon","isimsiz fonksiyon","arrow function","callback","geri çağırma","fonksiyon işaretçisi"],diller:{js:{ad:"ok fonksiyonu",sozdizimi:"(x) => x * 2",aciklama:'Adı olmayan, yazıldığı yerde kullanılan kısa fonksiyondur. Başka bir fonksiyona "her eleman için bunu yap" demek için verilir: [1, 2].map((x) => x * 2). Okun solunda aldığı değer, sağında verdiği sonuç durur.',ornek:a`
const sayilar = [3, 1, 2];
console.log(sayilar.map((x) => x * 2), [...sayilar].sort((a, b) => a - b));`},py:{ad:"lambda",sozdizimi:"lambda x: x * 2",aciklama:`Tek ifadelik isimsiz fonksiyon; genellikle sorted, max, map gibi fonksiyonlara key olarak verilir. lambda k: k[1] şöyle okunur: k'yı al, k[1]'i ver. sorted'a key olarak verince "ikinci değere göre sırala" demiş olursun.`,ornek:a`
ogr = [("Can", 72), ("Ada", 90)]
print(sorted(ogr, key=lambda t: t[1]))`},c:{ad:"fonksiyon işaretçisi",sozdizimi:"int (*f)(int) = kare;",aciklama:"C'de isimsiz fonksiyon yoktur; adı olan bir fonksiyonun adresi aktarılır. Fonksiyonun adını parantezsiz yazınca adresini vermiş olursun. Örneğin qsort'a karşılaştırıcıyı böyle verirsin; qsort onu gerektikçe kendisi çağırır.",ornek:a`
#include <stdio.h>

int ikiKati(int x) { return 2 * x; }

void uygula(int *d, int n, int (*f)(int)) { for (int i = 0; i < n; i++) d[i] = f(d[i]); }

int main(void) {
    int d[] = {1, 2, 3};
    uygula(d, 3, ikiKati);
    printf("%d %d %d\n", d[0], d[1], d[2]);
    return 0;
}`}}},{id:"ozyineleme",baslik:"Özyineleme (fonksiyonun kendini çağırması)",kategori:"Fonksiyonlar",niyet:["özyineleme","recursion","kendini çağıran fonksiyon","rekürsif","faktöriyel","temel durum"],diller:{js:{ad:"özyinelemeli fonksiyon",sozdizimi:"function f(n) { if (temel) return ...; return f(daha küçük); }",aciklama:"Her özyinelemenin bir temel durumu olmalı ve her çağrı ona yaklaşmalı; yoksa yığın taşar (RangeError). Örneğin 3! hesabı 3 * 2!, o da 2 * 1! diye küçülür. 1'e gelince durulur ve sonuçlar geriye doğru çarpılır.",ornek:a`
function faktoriyel(n) { return n <= 1 ? 1 : n * faktoriyel(n - 1); }
console.log(faktoriyel(5));`},py:{ad:"özyinelemeli fonksiyon",sozdizimi:`def f(n):
    if temel: return ...
    return f(daha_kucuk)`,aciklama:"Python'un varsayılan özyineleme sınırı yaklaşık 1000'dir. Tekrarlanan alt problemleri functools.cache ile hızlandır.",ornek:a`
from functools import cache

@cache
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(80))`},c:{ad:"özyinelemeli fonksiyon",sozdizimi:"long f(int n) { if (n <= 1) return 1; return n * f(n - 1); }",aciklama:"Bir fonksiyonun, işin daha küçük hâli için kendini çağırmasıdır. İki şey şarttır: duracağı bir temel durum ve her çağrıda ona yaklaşmak. Durmazsa her çağrı bellekte yer tuttuğu için yer biter ve program çöker (stack overflow).",ornek:a`
#include <stdio.h>

long faktoriyel(int n) { return n <= 1 ? 1 : n * faktoriyel(n - 1); }

int main(void) {
    printf("%ld\n", faktoriyel(10));
    return 0;
}`}}},{id:"degisken",baslik:"Değişken tanımlamak",kategori:"Değişkenler ve türler",niyet:["değişken tanımla","değişken oluştur","let","const","var","atama","variable","değer sakla"],diller:{js:{ad:"let / const",sozdizimi:`let sayac = 0;
const PI = 3.14;`,aciklama:"Değişmeyecekse const, değişecekse let. var eski ve blok kapsamı olmayan bir biçimdir; kullanma.",ornek:a`
const ad = "Ada";
let yas = 30;
yas += 1;
console.log(ad, yas);`},py:{ad:"atama =",sozdizimi:`ad = deger
a, b = 1, 2`,aciklama:"Anahtar kelime ya da tür yazılmaz; ilk atama değişkeni oluşturur. Birden çok değişkene aynı anda atanabilir.",ornek:a`
ad = "Ada"
yas = 30
yas += 1
a, b = 1, 2
a, b = b, a     # takas
print(ad, yas, a, b)`},c:{ad:"tür ad = değer;",sozdizimi:`int yas = 30;
double boy = 1.74;
char harf = 'A';`,aciklama:"Türü yazmak zorunludur ve sonradan değişmez. İlk değer verilmeyen yerel değişkenin içeriği çöptür.",ornek:a`
#include <stdio.h>

int main(void) {
    int yas = 30;
    double boy = 1.74;
    char harf = 'A';
    printf("%d %.2f %c\n", yas, boy, harf);
    return 0;
}`}}},{id:"sabit",baslik:"Sabit (değişmeyen değer) tanımlamak",kategori:"Değişkenler ve türler",niyet:["sabit","constant","const","define","değişmeyen değer","sihirli sayı"],diller:{js:{ad:"const / Object.freeze()",sozdizimi:`const MAKS = 100;
const AYAR = Object.freeze({ ... });`,aciklama:"const değişkenin YENİDEN ATANMASINI engeller; içindeki nesne yine değişebilir. İçeriği de dondurmak için Object.freeze.",ornek:a`
const LISTE = [1, 2];
LISTE.push(3);          // izinli: içerik değişir
console.log(LISTE);
try { LISTE = []; } catch (e) { console.log(e.name); }`},py:{ad:"BÜYÜK_HARF adlandırma",sozdizimi:"MAKS_DENEME = 3",aciklama:"Python'da gerçek sabit yoktur; büyük harfli ad 'değiştirme' sözleşmesidir. Değişmeyen koleksiyon için demet ya da frozenset.",ornek:a`
MAKS_DENEME = 3
GUNLER = ("Pzt", "Sal", "Çar")
print(MAKS_DENEME, GUNLER[0])`},c:{ad:"const / #define / enum",sozdizimi:`const int MAKS = 100;
#define MAKS 100`,aciklama:"const türü olan salt okunur değişkendir; #define derlemeden önce metin değiştirir. Tür denetimi için const tercih edilir.",ornek:a`
#include <stdio.h>
#define KAPASITE 8

int main(void) {
    const double KDV = 0.20;
    int dizi[KAPASITE];
    printf("%zu %.2f\n", sizeof dizi / sizeof dizi[0], KDV);
    return 0;
}`}}},{id:"tur-ogrenme",baslik:"Bir değerin türünü öğrenmek",kategori:"Değişkenler ve türler",niyet:["türü ne","type","typeof","isinstance","dizi mi","sayı mı","veri tipi","tür kontrolü"],diller:{js:{ad:"typeof / Array.isArray()",sozdizimi:`typeof deger
Array.isArray(deger)`,aciklama:`typeof dizi ve null için "object" der; diziyi Array.isArray, null'u === null ile kontrol et. Yani typeof [] sonucu "array" değildir; en sık yapılan hata budur.`,ornek:a`
console.log(typeof 42, typeof "a", typeof true, typeof undefined);
console.log(typeof [], Array.isArray([]), typeof null);`},py:{ad:"type() / isinstance()",sozdizimi:`type(deger)
isinstance(deger, (int, float))`,aciklama:'type(x) değerin türünü verir, isinstance(x, int) ise "x bir int mi?" diye sorar. Koşulda isinstance daha iyidir, çünkü o türden türetilmiş sınıfları da kabul eder. Şaşırtan bir örnek: isinstance(True, int) doğrudur.',ornek:a`
print(type(42).__name__, type("a").__name__, type([]).__name__)
print(isinstance(3.5, (int, float)), isinstance(True, int))`},c:{ad:"sizeof",sozdizimi:"sizeof(tür)",aciklama:"C'de tür derleme anında bellidir; çalışma anında sorgulanmaz. sizeof bir türün bayt boyutunu verir.",ornek:a`
#include <stdio.h>

int main(void) {
    printf("int %zu, double %zu, char %zu\n", sizeof(int), sizeof(double), sizeof(char));
    return 0;
}`}}},{id:"bos-deger",baslik:"Boş değer: null, undefined, None, NULL",kategori:"Değişkenler ve türler",niyet:["null","undefined","none","boş değer","değer yok","null kontrolü","nullish","?? operatörü","is null"],diller:{js:{ad:"null / undefined / ?? / ?.",sozdizimi:`deger ?? varsayilan
nesne?.alan`,aciklama:`undefined 'henüz değer verilmedi', null 'bilerek boş' demektir. ?? yalnızca null/undefined'da varsayılanı kullanır (|| ise 0 ve ""'de de).`,ornek:a`
const ayar = { sayi: 0 };
console.log(ayar.sayi || 10, ayar.sayi ?? 10);   // 10 0
console.log(ayar.kullanici?.ad ?? "misafir");`},py:{ad:"None",sozdizimi:`if x is None:
x = deger if deger is not None else varsayilan`,aciklama:`None "burada değer yok" demektir; 0 ya da boş metin değildir. Bir şey döndürmeyen fonksiyonun sonucu da None'dır. Kontrol ederken x == None değil x is None yazılır, çünkü programda tek bir None vardır.`,ornek:a`
def bul(ad):
    return None
sonuc = bul("x")
print(sonuc is None, sonuc or "bulunamadı")`},c:{ad:"NULL",sozdizimi:"if (p == NULL) { ... }",aciklama:"Hiçbir yeri göstermeyen işaretçi. malloc ve fopen başarısız olunca NULL döner; her zaman kontrol et. NULL'ı okumak programı çökertir.",ornek:a`
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *p = malloc(sizeof *p);
    if (p == NULL) { printf("bellek yok\n"); return 1; }
    *p = 7; printf("%d\n", *p);
    free(p);
    return 0;
}`},sql:{ad:"NULL / IS NULL / COALESCE",sozdizimi:`WHERE sütun IS NULL
COALESCE(sütun, varsayilan)`,aciklama:`NULL 'bilinmiyor' demektir; = NULL hiçbir zaman doğru olmaz, IS NULL kullanılır. "Bilinmeyen bir şey, bilinmeyen bir şeye eşit mi?" sorusunun cevabı da bilinmez; = bu yüzden işe yaramaz. COALESCE(puan, 0) ise boş olanın yerine 0 koyar.`,ornek:a`
SELECT ad, COALESCE(puan, 0) AS puan FROM ogrenciler WHERE puan IS NULL OR puan > 80;`}}},{id:"hata-yakalama",baslik:"Hataları yakalamak",kategori:"Hatalar",niyet:["hata yakala","try catch","try except","program çökmesin","exception","hata yönetimi","istisna"],diller:{js:{ad:"try / catch / finally",sozdizimi:"try { ... } catch (e) { ... } finally { ... }",aciklama:"Hata nesnesinin name ve message alanları vardır. Asenkron kodda await'i try içine koy.",ornek:a`
try {
  JSON.parse("{bozuk");
} catch (e) {
  console.log("yakalandı:", e.name);
} finally {
  console.log("her durumda çalışır");
}`},py:{ad:"try / except / else / finally",sozdizimi:`try:
    ...
except ValueError as e:
    ...
else:
    ...
finally:
    ...`,aciklama:"Yalnızca beklediğin istisnayı adıyla yakala; çıplak except: tüm hataları yutar. else hata olmazsa çalışır.",ornek:a`
try:
    sayi = int("12a")
except ValueError as e:
    print("geçersiz:", e)
else:
    print("sayı:", sayi)
finally:
    print("bitti")`},c:{ad:"dönüş değeri ve errno",sozdizimi:"if (fonksiyon(...) == HATA) { ... }",aciklama:"C'de istisna yoktur. Fonksiyonlar başarıyı dönüş değeriyle bildirir; her çağrının sonucunu kontrol edersin.",ornek:a`
#include <stdio.h>
#include <stdlib.h>
#include <errno.h>

int main(void) {
    errno = 0;
    char *son;
    long n = strtol("12a", &son, 10);
    if (*son != '\0') printf("geçersiz karakter: %s (okunan %ld)\n", son, n);
    return 0;
}`}}},{id:"hata-firlatma",baslik:"Kendi hatanı fırlatmak",kategori:"Hatalar",niyet:["hata fırlat","throw","raise","kendi hatam","özel hata sınıfı","geçersiz değerde hata ver"],diller:{js:{ad:"throw new Error()",sozdizimi:`throw new Error("mesaj");
class BenimHatam extends Error {}`,aciklama:"Her zaman Error nesnesi fırlat (metin değil): yığın izi taşır. throw görülünce fonksiyon orada durur ve program en yakın catch'e atlar. Yığın izi, hatanın hangi satırda çıktığını gösterir.",ornek:a`
function yasAyarla(y) {
  if (y < 0) throw new RangeError("yaş negatif olamaz");
  return y;
}
try { yasAyarla(-1); } catch (e) { console.log(e.name, e.message); }`},py:{ad:"raise",sozdizimi:`raise ValueError("mesaj")
class BenimHatam(Exception): pass`,aciklama:"Uygun yerleşik istisnayı (ValueError, TypeError, KeyError...) seç ya da Exception'dan türet. raise görülünce fonksiyon orada durur ve program en yakın except'e atlar. Doğru türü seçmek önemlidir; çağıran, except ValueError: yazarak yalnızca o hatayı yakalayabilir.",ornek:a`
class YetersizBakiye(Exception):
    pass

def cek(bakiye, tutar):
    if tutar > bakiye:
        raise YetersizBakiye(f"{tutar} > {bakiye}")
    return bakiye - tutar

try:
    cek(10, 50)
except YetersizBakiye as e:
    print("hata:", e)`}}},{id:"ekrana-yazdirma",baslik:"Ekrana yazdırmak",kategori:"Girdi ve çıktı",niyet:["ekrana yaz","yazdır","print","console.log","printf","çıktı ver","konsola yaz","satır atla"],diller:{js:{ad:"console.log()",sozdizimi:"console.log(deger1, deger2, ...)",aciklama:"Değerleri aralarında boşlukla geliştirici konsoluna yazar. Tablolar için console.table, hatalar için console.error.",ornek:a`
console.log("Merhaba", 42, [1, 2]);
console.table([{ ad: "Ada", puan: 90 }, { ad: "Can", puan: 72 }]);`},py:{ad:"print()",sozdizimi:'print(*degerler, sep=" ", end="\\n")',aciklama:'Verdiğin değerleri ekrana yazar, aralarına birer boşluk koyar ve alt satıra geçer. Aradaki işareti sep, sondakini end değiştirir: print(1, 3, sep=",") 1,3 yazar. print(1, 3) ise 1 3 yazar; virgül yalnızca iki değeri ayırır, ekrana çıkmaz.',ornek:a`
print("Merhaba", 42, [1, 2])
print("a", "b", "c", sep="-")
print("aynı ", end="")
print("satır")`},c:{ad:"printf()",sozdizimi:'printf("biçim\\n", degerler...);',aciklama:"İlk argüman biçim metnidir; %d, %f, %s yer tutucuları sırayla değerlerle doldurulur. Satır sonu için \\n yazılmalı.",ornek:a`
#include <stdio.h>

int main(void) {
    printf("Merhaba %s, %d yaşındasın.\n", "Ada", 30);
    puts("puts satır sonunu kendisi ekler");
    return 0;
}`}}},{id:"kullanicidan-girdi",baslik:"Kullanıcıdan girdi almak",kategori:"Girdi ve çıktı",niyet:["kullanıcıdan al","kullanıcıdan sayı almak","kullanıcıdan veri almak","girdi al","input","klavyeden oku","scanf","prompt","sayı iste","veri girişi"],diller:{js:{ad:"<input> + olay / prompt()",sozdizimi:"const deger = girdi.value;",aciklama:"Web sayfasında girdi bir form alanından okunur. prompt() açılır kutu gösterir ama kullanıcı deneyimi kötüdür.",ornek:a`
<label>Adın <input id="ad" /></label>
<button id="b">Selamla</button>
<p id="cikti"></p>
<script>
  document.getElementById("b").addEventListener("click", () => {
    const ad = document.getElementById("ad").value.trim();
    document.getElementById("cikti").textContent = ad ? "Merhaba " + ad : "Önce adını yaz";
  });
</script>`,tur:"html"},py:{ad:"input()",sozdizimi:`metin = input("Soru: ")
sayi = int(input())`,aciklama:"Bir satır okur ve METİN döndürür; sayı için int()/float() ile dönüştür. QUAGEN'de girdiyi Girdi kutusuna yazarsın.",ornek:a`
ad = input()
yas = int(input())
print(f"Merhaba {ad}, 10 yıl sonra {yas + 10} olacaksın.")`,stdin:`Ada
30
`},c:{ad:"scanf() / fgets()",sozdizimi:`scanf("%d", &sayi);
fgets(tampon, sizeof tampon, stdin);`,aciklama:"scanf'e değişkenin ADRESİNİ (&) verirsin; başarıyla okunan değer sayısını döndürür. Satır okumak için fgets daha güvenlidir.",ornek:a`
#include <stdio.h>

int main(void) {
    int a, b;
    if (scanf("%d %d", &a, &b) == 2) printf("toplam: %d\n", a + b);
    else printf("iki sayı bekleniyordu\n");
    return 0;
}`,stdin:`3 4
`},html:{ad:"<input>",sozdizimi:'<input type="text" name="ad" required />',aciklama:"Form alanı; type ile tür (text, number, email, date, checkbox...) seçilir. Her alana bir <label> bağla.",ornek:a`
<form>
  <label>E-posta <input type="email" required placeholder="ada@ornek.com" /></label>
  <label>Yaş <input type="number" min="0" max="150" /></label>
  <button>Gönder</button>
</form>`}}},{id:"sinif",baslik:"Sınıf (class) tanımlamak",kategori:"Nesne yönelimli",niyet:["sınıf oluştur","class","nesne yönelimli","oop","constructor","yapıcı","init","metot","this","self"],diller:{js:{ad:"class",sozdizimi:`class Ad {
  constructor(x) { this.x = x; }
  metot() { ... }
}`,aciklama:"constructor nesne oluşturulurken çalışır; this oluşturulan nesnedir. # ile başlayan alanlar özeldir.",ornek:a`
class Hesap {
  #bakiye = 0;
  constructor(sahip) { this.sahip = sahip; }
  yatir(t) { this.#bakiye += t; return this; }
  get bakiye() { return this.#bakiye; }
}
const h = new Hesap("Ada").yatir(100).yatir(50);
console.log(h.sahip, h.bakiye);`},py:{ad:"class",sozdizimi:`class Ad:
    def __init__(self, x):
        self.x = x
    def metot(self):
        ...`,aciklama:"__init__ yapıcıdır; self nesnenin kendisidir ve her metodun ilk parametresidir. Yalnızca veri taşıyan sınıflar için @dataclass.",ornek:a`
class Hesap:
    def __init__(self, sahip):
        self.sahip = sahip
        self.bakiye = 0

    def yatir(self, t):
        self.bakiye += t
        return self

h = Hesap("Ada").yatir(100).yatir(50)
print(h.sahip, h.bakiye)`},c:{ad:"struct + fonksiyonlar",sozdizimi:`typedef struct { ... } Tur;
void tur_metot(Tur *t, ...);`,aciklama:"C'de sınıf yoktur; veri struct'ta, davranış struct'a işaretçi alan fonksiyonlarda tutulur. Yani hesap.yatir(50) yerine yatir(&hesap, 50) yazarsın. & işareti asıl hesabı göstermek içindir; koymazsan fonksiyon bir kopyayla çalışır ve asıl hesap değişmez.",ornek:a`
#include <stdio.h>

typedef struct { const char *sahip; long bakiye; } Hesap;

void yatir(Hesap *h, long t) { h->bakiye += t; }

int main(void) {
    Hesap h = { "Ada", 0 };
    yatir(&h, 100); yatir(&h, 50);
    printf("%s %ld\n", h.sahip, h.bakiye);
    return 0;
}`}}},{id:"kalitim",baslik:"Kalıtım (bir sınıftan türetmek)",kategori:"Nesne yönelimli",niyet:["kalıtım","inheritance","extends","türet","alt sınıf","super","üst sınıf","miras"],diller:{js:{ad:"extends / super",sozdizimi:`class Alt extends Ust {
  constructor(...) { super(...); }
}`,aciklama:"Alt sınıf üst sınıfın metotlarını devralır; aynı adlı metot yazarak davranışı değiştirebilir (override). super(...) üst sınıfın kurulumunu çalıştırır. Alt sınıfta constructor yazıyorsan, this kullanmadan önce super'i çağırman gerekir.",ornek:a`
class Hayvan { constructor(ad) { this.ad = ad; } ses() { return "..."; } tanit() { return this.ad + ": " + this.ses(); } }
class Kedi extends Hayvan { ses() { return "miyav"; } }
console.log(new Kedi("Pamuk").tanit());`},py:{ad:"class Alt(Ust) / super()",sozdizimi:`class Alt(Ust):
    def __init__(self, ...):
        super().__init__(...)`,aciklama:"Parantez içinde üst sınıf yazılır. Ortak davranışı paylaşmak için; 'bir ... türüdür' ilişkisi yoksa kalıtım yerine birleştirme (composition) düşün.",ornek:a`
class Hayvan:
    def __init__(self, ad):
        self.ad = ad
    def ses(self):
        return "..."
    def tanit(self):
        return f"{self.ad}: {self.ses()}"

class Kedi(Hayvan):
    def ses(self):
        return "miyav"

print(Kedi("Pamuk").tanit())`}}},{id:"tarih-saat",baslik:"Tarih ve saatle çalışmak",kategori:"Zaman ve veri biçimleri",niyet:["tarih","saat","bugünün tarihi","gün farkı","date","datetime","zaman","kaç gün kaldı","tarih biçimlendir"],diller:{js:{ad:"Date / Intl.DateTimeFormat",sozdizimi:`new Date()
new Date("2026-11-09")
tarih.toLocaleDateString("tr-TR", { ... })`,aciklama:"Aylar 0'dan başlar (Ocak = 0). İki tarih farkı milisaniyedir; güne çevirmek için 86 400 000'e böl.",ornek:a`
const bugun = new Date("2026-11-09");
const yilbasi = new Date("2027-01-01");
console.log(Math.round((yilbasi - bugun) / 864e5), "gün");
console.log(bugun.toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }));`},py:{ad:"datetime",sozdizimi:`from datetime import date, datetime, timedelta
date.today()
date.fromisoformat("2026-11-09")`,aciklama:"Tarih farkı timedelta'dır; .days ile gün sayısı. strftime ile biçimlendirilir.",ornek:a`
from datetime import date, timedelta
bugun = date(2026, 11, 9)
print((date(2027, 1, 1) - bugun).days, "gün")
print((bugun + timedelta(days=30)).strftime("%d.%m.%Y"))`},c:{ad:"time.h",sozdizimi:`time_t t = time(NULL);
strftime(tampon, n, "%d.%m.%Y", localtime(&t));`,aciklama:"time saniye cinsinden zaman damgası verir; strftime biçimlendirir. Zaman damgası 1 Ocak 1970'ten bu yana geçen saniyedir. Bu sayıyı localtime güne, aya ve saate ayırır; strftime da istediğin biçimde yazar.",ornek:a`
#include <stdio.h>
#include <time.h>

int main(void) {
    char t[32];
    time_t simdi = time(NULL);
    strftime(t, sizeof t, "%d.%m.%Y %H:%M", localtime(&simdi));
    printf("%s\n", t);
    return 0;
}`},sql:{ad:"date() / julianday()",sozdizimi:`date('now')
julianday(a) - julianday(b)`,aciklama:"SQLite tarihleri metin olarak saklar ve date/datetime fonksiyonlarıyla hesaplar. İki tarih arasındaki günü bulmak için julianday kullanılır: her tarihi bir gün sayısına çevirir, sonra çıkarırsın.",ornek:a`
SELECT date('2026-11-09', '+30 days') AS sonra, CAST(julianday('2027-01-01') - julianday('2026-11-09') AS INTEGER) AS gun;`}}},{id:"json",baslik:"JSON okumak ve yazmak",kategori:"Zaman ve veri biçimleri",niyet:["json","json parse","json çevir","stringify","dumps","loads","api verisi","nesneyi metne çevir"],diller:{js:{ad:"JSON.parse() / JSON.stringify()",sozdizimi:`JSON.parse(metin)
JSON.stringify(deger, null, 2)`,aciklama:"parse geçersiz JSON'da SyntaxError fırlatır. stringify'ın üçüncü argümanı girintidir.",ornek:a`
const veri = JSON.parse('{"ad": "Ada", "diller": ["js", "py"]}');
console.log(veri.diller[1]);
console.log(JSON.stringify({ ad: "Can", aktif: true }, null, 2));`},py:{ad:"json.loads() / json.dumps()",sozdizimi:`json.loads(metin)
json.dumps(deger, ensure_ascii=False, indent=2)`,aciklama:"ensure_ascii=False Türkçe karakterleri kaçışsız yazar. Dosya için json.load / json.dump.",ornek:a`
import json
veri = json.loads('{"ad": "Ada", "diller": ["js", "py"], "aktif": true}')
print(veri["aktif"], veri["diller"])
print(json.dumps({"şehir": "İzmir"}, ensure_ascii=False))`}}},{id:"bekleme",baslik:"Beklemek, gecikmeli çalıştırmak ve asenkron kod",kategori:"Zaman ve veri biçimleri",niyet:["bekle","gecikme","settimeout","sleep","async await","promise","asenkron","zamanlayıcı","bir saniye sonra"],diller:{js:{ad:"setTimeout / async–await",sozdizimi:`setTimeout(fonksiyon, ms)
await new Promise((r) => setTimeout(r, ms));`,aciklama:"JavaScript beklerken donmaz: zamanlayıcı süresi dolunca fonksiyonu çağırır. async fonksiyon içinde await ile sırayla yazılmış gibi beklenir.",ornek:a`
const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
async function geriSayim() {
  for (let i = 3; i > 0; i--) { console.log(i); await bekle(200); }
  console.log("başla!");
}
geriSayim();`},py:{ad:"time.sleep() / asyncio",sozdizimi:`time.sleep(saniye)
await asyncio.sleep(saniye)`,aciklama:"time.sleep tüm programı durdurur. Aynı anda birçok bekleme için asyncio.",ornek:a`
import time
bas = time.perf_counter()
time.sleep(0.2)
print(f"{time.perf_counter() - bas:.1f} sn geçti")`},c:{ad:"timespec_get() / sleep()",sozdizimi:`timespec_get(&t, TIME_UTC);  /* C11, taşınabilir */
sleep(saniye);              /* POSIX: <unistd.h> */`,aciklama:"Standart C'de bekleme fonksiyonu yoktur; C11'in timespec_get'i ile geçen süre ölçülür. POSIX sistemlerde sleep ve nanosleep programı uyutur.",ornek:a`
#include <stdio.h>
#include <time.h>

static double simdi(void) { struct timespec t; timespec_get(&t, TIME_UTC); return t.tv_sec + t.tv_nsec / 1e9; }

int main(void) {
    double bas = simdi();
    while (simdi() - bas < 0.2) { }   /* 0.2 sn bekle */
    printf("%.1f sn geçti\n", simdi() - bas);
    return 0;
}`}}},{id:"bellek-ayirma",baslik:"Bellek ayırmak ve serbest bırakmak",kategori:"Bellek",niyet:["malloc","free","bellek ayır","dinamik bellek","bellek sızıntısı","memory leak","çöp toplayıcı","heap"],diller:{c:{ad:"malloc() / calloc() / free()",sozdizimi:`T *p = malloc(n * sizeof *p);
...
free(p);`,aciklama:"malloc istenen kadar bayt ayırır (içeriği çöptür), calloc sıfırlar. Her ayrılan blok tam bir kez free edilmelidir; edilmezse sızıntı, iki kez edilirse çökme olur.",ornek:a`
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 5;
    int *d = calloc(n, sizeof *d);
    if (!d) return 1;
    for (int i = 0; i < n; i++) d[i] = i * i;
    printf("%d\n", d[4]);
    free(d);
    d = NULL;
    return 0;
}`,not:"free ettikten sonra işaretçiyi NULL yap; serbest bırakılmış belleğe erişim (use-after-free) en tehlikeli hatalardandır."},js:{ad:"otomatik (çöp toplayıcı)",sozdizimi:"—",aciklama:"JavaScript belleği kendisi yönetir: hiçbir yerden erişilemeyen nesneler çöp toplayıcıyla silinir. Sızıntılar genellikle unutulan olay dinleyicileri ve büyüyen önbelleklerden olur.",ornek:a`
let buyuk = new Array(1e6).fill(0);
console.log(buyuk.length);
buyuk = null;  // artık erişilemez: toplayıcı geri alabilir`},py:{ad:"otomatik (başvuru sayımı)",sozdizimi:"—",aciklama:"Python nesneleri başvuru sayısı sıfıra inince silinir. del bir ADI siler, nesneyi değil.",ornek:a`
import sys
a = [1, 2, 3]
b = a
print(sys.getrefcount(a) - 1)   # 2: a ve b
del a
print(b)`}}},{id:"isaretci",baslik:"İşaretçiler ve başvurular",kategori:"Bellek",niyet:["işaretçi","pointer","adres","& operatörü","yıldız","referans","değer mi referans mı","fonksiyon değişkeni değiştirsin"],diller:{c:{ad:"* ve &",sozdizimi:`int *p = &x;
*p = 5;`,aciklama:"&x x'in adresini verir; *p p'nin gösterdiği yerdeki değerdir. Fonksiyonun çağıranın değişkenini değiştirmesi için adresini alması gerekir.",ornek:a`
#include <stdio.h>

void takas(int *a, int *b) { int t = *a; *a = *b; *b = t; }

int main(void) {
    int x = 1, y = 2;
    takas(&x, &y);
    printf("%d %d\n", x, y);
    return 0;
}`},js:{ad:"başvuru ile paylaşım",sozdizimi:"—",aciklama:"İlkel değerler (sayı, metin) kopyalanır; nesne ve diziler başvuruyla paylaşılır. Fonksiyona verilen nesneyi değiştirmek çağıranın nesnesini de değiştirir.",ornek:a`
function artir(n, nesne) { n++; nesne.n++; }
let sayi = 1; const kutu = { n: 1 };
artir(sayi, kutu);
console.log(sayi, kutu.n);   // 1 2`},py:{ad:"her şey başvuru",sozdizimi:"—",aciklama:"Değişkenler nesnelere verilen adlardır. Değiştirilebilir nesneler (liste, sözlük) fonksiyon içinde değiştirilirse çağıran da görür; sayı ve metin değiştirilemez.",ornek:a`
def ekle(liste):
    liste.append(4)
a = [1, 2, 3]
ekle(a)
print(a, a is a[:])`}}},{id:"baglanti",baslik:"Bağlantı (link) eklemek",kategori:"Web sayfası (HTML)",niyet:["link ekle","bağlantı","a etiketi","href","yeni sekmede aç","sayfaya git"],diller:{html:{ad:"<a href>",sozdizimi:'<a href="adres">metin</a>',aciklama:`href gidilecek adrestir. Yeni sekmede açmak için target="_blank" ve güvenlik için rel="noopener". Bağlantı metni nereye gittiğini anlatmalı ('buraya tıkla' değil).`,ornek:a`
<p><a href="https://developer.mozilla.org/tr/" target="_blank" rel="noopener">MDN belgeleri</a> yeni sekmede açılır.</p>
<p><a href="#alt">Sayfanın altına git</a></p>
<p><a href="mailto:destek@ornek.com">E-posta gönder</a></p>
<h3 id="alt">Alt bölüm</h3>`}}},{id:"resim",baslik:"Resim eklemek",kategori:"Web sayfası (HTML)",niyet:["resim ekle","görsel","img","fotoğraf koy","alt metni","resim boyutu"],diller:{html:{ad:"<img>",sozdizimi:'<img src="adres" alt="açıklama" width="…" height="…" />',aciklama:'alt, görseli göremeyenler (ekran okuyucu, yüklenmeme) için açıklamadır ve zorunlu sayılmalı. width/height sayfanın kaymasını önler; loading="lazy" ekran dışındakileri sonra yükler.',ornek:a`
<img src="https://picsum.photos/seed/quagen/320/180" alt="Rastgele manzara fotoğrafı" width="320" height="180" loading="lazy" />`}}},{id:"html-liste",baslik:"Madde işaretli ve numaralı liste",kategori:"Web sayfası (HTML)",niyet:["liste yap","madde işareti","numaralı liste","ul","ol","li","sıralı liste"],diller:{html:{ad:"<ul> / <ol> / <li>",sozdizimi:`<ul><li>madde</li></ul>
<ol><li>adım</li></ol>`,aciklama:"Sırası önemsiz maddeler için ul, adımlar ve sıralamalar için ol. Her maddeyi li içine yazarsın. ul başlarına nokta, ol sıra numarası koyar; numaraları kendin yazmazsın.",ornek:a`
<h4>Alışveriş</h4>
<ul><li>Süt</li><li>Ekmek</li></ul>
<h4>Kurulum</h4>
<ol><li>İndir</li><li>Kur</li><li>Çalıştır</li></ol>`}}},{id:"html-tablo",baslik:"Tablo oluşturmak",kategori:"Web sayfası (HTML)",niyet:["tablo","table","satır sütun","tr td","veri tablosu"],diller:{html:{ad:"<table>",sozdizimi:"<table><thead><tr><th>…</th></tr></thead><tbody><tr><td>…</td></tr></tbody></table>",aciklama:"Tablo yalnızca tablo verisi içindir, sayfa yerleşimi için değil. Başlık hücreleri th, veri hücreleri td.",ornek:a`
<table border="1" cellpadding="6">
  <caption>Sınav sonuçları</caption>
  <thead><tr><th>Ad</th><th>Puan</th></tr></thead>
  <tbody><tr><td>Ada</td><td>90</td></tr><tr><td>Can</td><td>72</td></tr></tbody>
</table>`}}},{id:"form",baslik:"Form oluşturmak",kategori:"Web sayfası (HTML)",niyet:["form","giriş formu","kayıt formu","buton","gönder","submit","label"],diller:{html:{ad:"<form>",sozdizimi:"<form><label>… <input /></label><button>Gönder</button></form>",aciklama:`Her alanın bir label'ı olmalı. required, type="email", min/max gibi özellikler tarayıcıda doğrulama sağlar.`,ornek:a`
<form onsubmit="event.preventDefault(); this.querySelector('output').textContent = 'Gönderildi: ' + this.eposta.value;">
  <label>E-posta <input name="eposta" type="email" required /></label>
  <label><input type="checkbox" required /> Koşulları kabul ediyorum</label>
  <button>Kayıt ol</button>
  <output></output>
</form>`},js:{ad:"submit olayı",sozdizimi:'form.addEventListener("submit", (e) => { e.preventDefault(); ... });',aciklama:"preventDefault sayfanın yenilenmesini engeller; değerleri FormData ile toplarsın. Tarayıcı form gönderilince sayfayı yeniler ve yazdığın kod sonucu gösteremeden silinir; preventDefault bu yüzden ilk satıra yazılır.",ornek:a`
<form id="f"><input name="ad" placeholder="Ad" /><button>Gönder</button></form>
<p id="o"></p>
<script>
  document.getElementById("f").addEventListener("submit", (e) => {
    e.preventDefault();
    const veri = Object.fromEntries(new FormData(e.target));
    document.getElementById("o").textContent = JSON.stringify(veri);
  });
</script>`,tur:"html"}}},{id:"ortalama",baslik:"Bir öğeyi ortalamak",kategori:"Görünüm (CSS)",niyet:["ortala","ortaya al","yatay ortala","dikey ortala","center","merkeze","div ortalama"],diller:{css:{ad:"flex / grid ile ortalama",sozdizimi:`.kap { display: grid; place-items: center; }
.kap { display: flex; justify-content: center; align-items: center; }`,aciklama:"Kapsayıcıya uygulanır, içindekini ortalar. Grid'de place-items tek satırda iki yönü ortalar. Yalnızca yatay ortalama için margin-inline: auto (genişliği olan blok öğe).",ornek:a`
<style>
  .kap { display: grid; place-items: center; height: 160px; background: #eef2ff; border-radius: 12px; }
  .kutu { padding: 16px 24px; background: #4f46e5; color: white; border-radius: 8px; }
</style>
<div class="kap"><div class="kutu">Tam ortadayım</div></div>`,tur:"html"}}},{id:"izgara",baslik:"Izgara (grid) yerleşimi",kategori:"Görünüm (CSS)",niyet:["grid","ızgara","sütunlara böl","kart düzeni","eşit sütun","yan yana kutular","flexbox"],diller:{css:{ad:"display: grid",sozdizimi:".kap { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 12px; }",aciklama:"repeat(auto-fill, minmax(...)) medya sorgusuz duyarlı bir ızgara verir: ekrana sığdığı kadar sütun. Tek yönlü dizilim için flex.",ornek:a`
<style>
  .izgara { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 10px; }
  .izgara div { background: #fde68a; padding: 18px; border-radius: 8px; text-align: center; }
</style>
<div class="izgara"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div></div>`,tur:"html"}}},{id:"renk",baslik:"Renk ve arka plan vermek",kategori:"Görünüm (CSS)",niyet:["renk ver","arka plan rengi","yazı rengi","background","color","degrade","gradient","hex renk"],diller:{css:{ad:"color / background",sozdizimi:`color: #1f2937;
background: linear-gradient(135deg, #a5b4fc, #fbcfe8);`,aciklama:"color yazı rengidir, background arka plan. Okunabilirlik için yazı ve zemin arasında yeterli kontrast olmalı (en az 4.5:1).",ornek:a`
<div style="background: linear-gradient(135deg, #a5b4fc, #fbcfe8); color: #1e1b4b; padding: 24px; border-radius: 12px; font: 600 18px system-ui;">
  Degrade arka plan, koyu yazı
</div>`,tur:"html"}}},{id:"yazi-tipi",baslik:"Yazı tipi, boyutu ve kalınlığı",kategori:"Görünüm (CSS)",niyet:["yazı tipi","font","yazı boyutu","kalın yaz","font-size","font-weight","satır aralığı"],diller:{css:{ad:"font-family / font-size / font-weight / line-height",sozdizimi:"font: 600 1.125rem/1.6 system-ui, sans-serif;",aciklama:"Boyut için rem kullan (kullanıcının tarayıcı ayarına göre ölçeklenir). Gövde metninde satır yüksekliği 1.5 civarı okunurluğu artırır.",ornek:a`
<p style="font-family: Georgia, serif; font-size: 1.25rem; line-height: 1.6">Okunaklı bir paragraf.</p>
<p style="font: 800 2rem/1.1 system-ui; letter-spacing: -0.02em">Kalın başlık</p>`,tur:"html"}}},{id:"duyarli",baslik:"Ekrana göre değişen tasarım (duyarlı)",kategori:"Görünüm (CSS)",niyet:["mobil uyumlu","duyarlı tasarım","responsive","media query","telefon görünümü","ekran genişliği"],diller:{css:{ad:"@media",sozdizimi:"@media (max-width: 600px) { seçici { ... } }",aciklama:"Belirli ekran koşullarında farklı kurallar uygular. Önce mobil için yazıp geniş ekranlarda (min-width) genişletmek yaygın yaklaşımdır.",ornek:a`
<style>
  .panel { display: flex; gap: 12px; }
  .panel div { flex: 1; padding: 16px; background: #dbeafe; border-radius: 8px; }
  @media (max-width: 500px) { .panel { flex-direction: column; } }
</style>
<div class="panel"><div>Sol</div><div>Sağ</div></div>
<p>Pencereyi daralt: kutular alt alta geçer.</p>`,tur:"html"}}},{id:"animasyon",baslik:"Geçiş ve animasyon",kategori:"Görünüm (CSS)",niyet:["animasyon","geçiş efekti","transition","hover efekti","keyframes","hareket","yumuşak geçiş"],diller:{css:{ad:"transition / @keyframes",sozdizimi:`transition: transform 200ms ease;
@keyframes ad { from { ... } to { ... } }`,aciklama:"transition bir özellik değiştiğinde yumuşak geçiş yapar; @keyframes kendi başına çalışan animasyondur. transform ve opacity'yi canlandır (hızlıdır). Hareket hassasiyeti olanlar için prefers-reduced-motion'a uy.",ornek:a`
<style>
  .btn { padding: 10px 18px; border: 0; border-radius: 10px; background: #111827; color: #fff; transition: transform 180ms ease, box-shadow 180ms ease; }
  .btn:hover { transform: translateY(-3px); box-shadow: 0 8px 20px rgb(0 0 0 / .25); }
  .nabiz { width: 14px; height: 14px; border-radius: 50%; background: #22c55e; animation: nabiz 1.2s infinite; }
  @keyframes nabiz { 50% { transform: scale(1.5); opacity: .4; } }
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
</style>
<button class="btn">Üzerime gel</button> <span class="nabiz" style="display:inline-block"></span>`,tur:"html"}}},{id:"kenar-golge",baslik:"Kenarlık, köşe yuvarlama ve gölge",kategori:"Görünüm (CSS)",niyet:["kenarlık","border","köşeleri yuvarla","yuvarlak köşe","kenarları yuvarlak","daire yap","border-radius","gölge","box-shadow","kart görünümü"],diller:{css:{ad:"border / border-radius / box-shadow",sozdizimi:`border: 1px solid #e5e7eb;
border-radius: 12px;
box-shadow: 0 4px 12px rgb(0 0 0 / .1);`,aciklama:"border kenar çizgisi, border-radius köşe yuvarlaklığı, box-shadow gölge ekler. border-radius: 50% kare bir öğeyi daireye çevirir. Gölgede sayılar sırayla sağa kayma, aşağı kayma ve bulanıklıktır.",ornek:a`
<div style="width: 220px; padding: 16px; border: 1px solid #e5e7eb; border-radius: 14px; box-shadow: 0 10px 24px rgb(15 23 42 / .12); font: 15px system-ui">
  <div style="width: 48px; height: 48px; border-radius: 50%; background: #f59e0b; margin-bottom: 8px"></div>
  Kart bileşeni
</div>`,tur:"html"}}},{id:"oge-secme",baslik:"Sayfadaki bir öğeyi seçmek",kategori:"Sayfa etkileşimi (DOM)",niyet:["öğe seç","elementi bul","queryselector","getelementbyid","dom","butonu seç","html elemanına eriş"],diller:{js:{ad:"querySelector() / querySelectorAll()",sozdizimi:`document.querySelector("css-seçici")
document.querySelectorAll(".sinif")`,aciklama:"CSS seçicisiyle ilk eşleşen öğeyi (yoksa null) ya da hepsini verir. Metni değiştirmek için textContent (innerHTML'e kullanıcı verisi koyma).",ornek:a`
<h3 id="baslik">Eski başlık</h3>
<ul><li class="m">bir</li><li class="m">iki</li></ul>
<script>
  document.querySelector("#baslik").textContent = "Yeni başlık";
  document.querySelectorAll(".m").forEach((li, i) => (li.textContent += " ✓"));
</script>`,tur:"html"}}},{id:"olay-dinleme",baslik:"Tıklama ve diğer olayları dinlemek",kategori:"Sayfa etkileşimi (DOM)",niyet:["tıklanınca","butona tıklama","olay","event","addeventlistener","onclick","klavye olayı","input değişince"],diller:{js:{ad:"addEventListener()",sozdizimi:'oge.addEventListener("click", (e) => { ... });',aciklama:"Bir olay olduğunda çalışacak fonksiyonu bağlar. Sık olaylar: click, input, submit, keydown.",ornek:a`
<button id="b">Tıkla</button> <span id="s">0</span>
<input id="i" placeholder="yaz..." /> <span id="c"></span>
<script>
  let n = 0;
  document.getElementById("b").addEventListener("click", () => (document.getElementById("s").textContent = ++n));
  document.getElementById("i").addEventListener("input", (e) => (document.getElementById("c").textContent = e.target.value.length + " karakter"));
</script>`,tur:"html"}}},{id:"oge-olusturma",baslik:"Sayfaya yeni öğe eklemek",kategori:"Sayfa etkileşimi (DOM)",niyet:["öğe ekle","element oluştur","createelement","append","listeye madde ekle","dinamik html"],diller:{js:{ad:"createElement() / append()",sozdizimi:`const li = document.createElement("li");
li.textContent = metin;
liste.append(li);`,aciklama:"Öğeyi oluştur, içeriğini textContent ile ver, bir ebeveyne ekle. append demeden öğe yalnızca bellekte durur, sayfada görünmez. Kullanıcının yazdığını innerHTML ile değil textContent ile koy; yazdığı şey kod gibi çalışmasın.",ornek:a`
<input id="g" placeholder="Yapılacak iş" /><button id="e">Ekle</button>
<ul id="l"></ul>
<script>
  document.getElementById("e").addEventListener("click", () => {
    const g = document.getElementById("g");
    if (!g.value.trim()) return;
    const li = document.createElement("li");
    li.textContent = g.value.trim();
    document.getElementById("l").append(li);
    g.value = "";
  });
</script>`,tur:"html"}}},{id:"veri-secme",baslik:"Veritabanından veri okumak (SELECT)",kategori:"Veritabanı (SQL)",niyet:["veri çek","select","tablodan oku","sorgu yaz","sütun seç","kayıtları listele"],diller:{sql:{ad:"SELECT … FROM … WHERE … ORDER BY … LIMIT",sozdizimi:"SELECT sütunlar FROM tablo WHERE koşul ORDER BY sütun LIMIT n;",aciklama:"Yalnızca gereken sütunları seç (SELECT * yerine). Yazım sırası: SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT.",ornek:a`
SELECT ad, puan FROM ogrenciler WHERE puan IS NOT NULL ORDER BY puan DESC LIMIT 3;`}}},{id:"tablo-birlestirme",baslik:"İki tabloyu birleştirmek (JOIN)",kategori:"Veritabanı (SQL)",niyet:["iki tabloyu birleştir","join","inner join","left join","ilişkili tablo","tabloları bağla"],diller:{sql:{ad:"JOIN",sozdizimi:"SELECT … FROM a JOIN b ON a.id = b.a_id;",aciklama:"INNER JOIN yalnızca iki tarafta eşleşeni, LEFT JOIN soldaki tüm satırları (eşleşme yoksa NULL'la) getirir. Hangi satırların eşleşeceğini ON söyler: öğrencinin id'si ile kayıttaki ogrenci_id aynıysa yan yana gelirler. Hiç kursa yazılmamış öğrenciyi de görmek istiyorsan LEFT JOIN gerekir.",ornek:a`
SELECT o.ad, k.ad AS kurs
FROM ogrenciler o
LEFT JOIN kayitlar r ON r.ogrenci_id = o.id
LEFT JOIN kurslar k ON k.id = r.kurs_id
ORDER BY o.ad;`}}},{id:"veri-ekleme",baslik:"Veri eklemek, güncellemek ve silmek",kategori:"Veritabanı (SQL)",niyet:["veri ekle","insert","update","delete","kaydı güncelle","satır sil","tabloya ekle"],diller:{sql:{ad:"INSERT / UPDATE / DELETE",sozdizimi:`INSERT INTO t (a, b) VALUES (1, 2);
UPDATE t SET a = 1 WHERE id = 3;
DELETE FROM t WHERE id = 3;`,aciklama:"UPDATE ve DELETE'te WHERE'ı unutursan TÜM satırlar etkilenir. Uygulamada değerleri her zaman parametre olarak ver (SQL enjeksiyonu).",ornek:a`
INSERT INTO ogrenciler (ad, sehir, puan) VALUES ('Zeynep', 'Rize', 88);
UPDATE ogrenciler SET puan = puan + 5 WHERE sehir = 'Ankara' AND puan IS NOT NULL;
DELETE FROM ogrenciler WHERE puan IS NULL;
SELECT ad, sehir, puan FROM ogrenciler ORDER BY id;`}}},{id:"tablo-olusturma",baslik:"Tablo oluşturmak",kategori:"Veritabanı (SQL)",niyet:["tablo oluştur","create table","şema","birincil anahtar","primary key","foreign key","kısıt"],diller:{sql:{ad:"CREATE TABLE",sozdizimi:`CREATE TABLE ad (
  id INTEGER PRIMARY KEY,
  sütun TÜR NOT NULL UNIQUE CHECK (...),
  diger_id INTEGER REFERENCES diger(id)
);`,aciklama:"Kısıtlar (NOT NULL, UNIQUE, CHECK, REFERENCES) bozuk verinin girmesini veritabanı düzeyinde engeller. NOT NULL boş bırakılamaz, UNIQUE tekrar edemez, CHECK yazdığın koşula uymak zorunda, REFERENCES başka tabloda bulunmak zorunda demektir.",ornek:a`
CREATE TABLE urunler (
  id INTEGER PRIMARY KEY,
  ad TEXT NOT NULL UNIQUE,
  fiyat REAL NOT NULL CHECK (fiyat > 0)
);
INSERT INTO urunler (ad, fiyat) VALUES ('kalem', 12.5), ('defter', 45);
SELECT * FROM urunler;`}}},{id:"ilk-n",baslik:"İlk n kaydı almak / sayfalama",kategori:"Veritabanı (SQL)",niyet:["ilk 10","limit","sayfalama","pagination","ilk n eleman","top 3","offset"],diller:{sql:{ad:"LIMIT / OFFSET",sozdizimi:"SELECT … ORDER BY … LIMIT n OFFSET atla;",aciklama:"LIMIT'i her zaman ORDER BY ile kullan; yoksa hangi satırların geleceği belirsizdir. OFFSET baştan kaç satır atlanacağını söyler. LIMIT 10 OFFSET 20, 21. satırdan başlayıp 10 satır getirir; sayfa sayfa listeler böyle yapılır.",ornek:a`
SELECT ad, puan FROM ogrenciler ORDER BY puan DESC LIMIT 2 OFFSET 1;`},js:{ad:"slice()",sozdizimi:`dizi.slice(0, n)
dizi.slice((sayfa - 1) * boyut, sayfa * boyut)`,aciklama:"Dizinin bir bölümünü kopyalar. slice(0, 3) ilk üç elemanı verir: 0'dan başlar, 3'e gelmeden durur. slice(-3) son üçünü verir. Orijinal dizi aynı kalır.",ornek:a`
const d = [10, 20, 30, 40, 50];
console.log(d.slice(0, 3), d.slice(2, 4));`},py:{ad:"dilimleme / heapq.nlargest()",sozdizimi:`liste[:n]
heapq.nlargest(n, liste)`,aciklama:"Sıralı listede dilim; sırasız büyük veride en büyük n için heapq daha hızlıdır. l[:3] ilk üç elemanı verir: baştan başlar, 3. sıraya gelmeden durur. En büyük üç taneyi istiyorsan önce sorted(l, reverse=True) gerekir.",ornek:a`
import heapq
d = [40, 10, 50, 20, 30]
print(sorted(d)[:3], heapq.nlargest(2, d))`}}}],o=[["algoritma","algorithm","Bir problemi çözmek için izlenen, sonlu ve kesin adımlar dizisi."],["API","application programming interface","Bir yazılımın başka bir yazılıma sunduğu kullanım arayüzü: hangi fonksiyonlar ya da adresler, hangi girdiyle, ne döndürür."],["argüman","argument","Bir fonksiyon çağrılırken ona verilen gerçek değer. kare(4) çağrısında 4 argümandır.","fonksiyon"],["asenkron","asynchronous","Bir işin bitmesini beklerken programın durmadan başka işlere devam etmesi. JavaScript'te Promise ve async/await.","bekleme"],["birim testi","unit test","Kodun küçük bir parçasının (çoğunlukla tek fonksiyonun) beklenen sonucu verdiğini otomatik denetleyen test. QUAGEN'deki görev testleri birim testleridir."],["Big-O","big O notation","Bir algoritmanın, girdi büyüdükçe süresinin ya da belleğinin nasıl arttığını gösteren gösterim: O(1) sabit, O(n) doğrusal, O(n²) karesel."],["boolean","boolean","Yalnızca iki değeri olan tür: doğru (true/True) ya da yanlış (false/False).","kosul"],["çöp toplayıcı","garbage collector","Artık erişilemeyen nesnelerin belleğini otomatik olarak geri alan mekanizma (JavaScript, Python).","bellek-ayirma"],["derleyici","compiler","Kaynak kodu çalıştırılmadan önce bütünüyle makine koduna çeviren program (C için clang, gcc)."],["değişken","variable","Bir değere verilen ad. Değer değişebilir; ad aynı kalır.","degisken"],["dizi / liste","array / list","Sıralı eleman koleksiyonu; elemanlara 0'dan başlayan indeksle erişilir.","dizi-uzunlugu"],["döngü","loop","Bir kod bloğunun tekrar tekrar çalıştırılması (for, while).","for-dongusu"],["fonksiyon","function","Bir adı olan, girdi (parametre) alıp bir iş yapan ve sonuç döndürebilen kod bloğu.","fonksiyon"],["hata ayıklama","debugging","Programın beklenenden farklı davranmasının nedenini bulup düzeltme süreci."],["indeks","index","Bir dizideki elemanın konum numarası; çoğu dilde ilk eleman 0'dır."],["istisna","exception","Çalışma sırasında oluşan ve normal akışı kesen hata durumu; yakalanabilir (try).","hata-yakalama"],["işaretçi","pointer","Başka bir değişkenin bellek adresini tutan değişken (C).","isaretci"],["JSON","JavaScript Object Notation","Veriyi metin olarak taşımak için yaygın biçim: nesneler, diziler, metin, sayı, true/false, null.","json"],["kalıtım","inheritance","Bir sınıfın başka bir sınıfın özelliklerini ve davranışlarını devralması.","kalitim"],["kapanış","closure","Tanımlandığı ortamdaki değişkenleri hatırlayan fonksiyon; o ortam sona erse bile."],["karmaşıklık","complexity","Bir algoritmanın zaman ya da bellek gereksinimi; genellikle Big-O ile ifade edilir."],["kütüphane","library","Başkalarının yazdığı, kendi programında kullanabileceğin hazır kod topluluğu."],["metot","method","Bir nesneye ya da sınıfa ait fonksiyon: metin.upper() gibi."],["nesne","object","Veriyi (özellikler) ve o veriyle çalışan davranışı (metotlar) bir arada tutan yapı.","sinif"],["null / None","null","'Değer yok' anlamına gelen özel değer.","bos-deger"],["özyineleme","recursion","Bir fonksiyonun problemi küçültüp kendini yeniden çağırması.","ozyineleme"],["parametre","parameter","Fonksiyon tanımında, çağrıldığında alacağı değer için ayrılan ad. def kare(x) tanımında x parametredir.","fonksiyon"],["refaktör","refactoring","Kodun davranışını değiştirmeden yapısını iyileştirmek (okunurluk, tekrar azaltma)."],["sınıf","class","Aynı türden nesneler için kalıp: hangi özelliklere ve metotlara sahip olacaklarını tanımlar.","sinif"],["söz dizimi","syntax","Bir dilin yazım kuralları; uyulmazsa kod hiç çalışmaz (SyntaxError)."],["sözlük","dictionary / map","Anahtarla değere erişilen koleksiyon.","anahtar-deger"],["tanımsız davranış","undefined behavior","C'de standardın sonucunu tanımlamadığı durum (dizi dışına yazmak gibi); program çalışıyor görünse bile yanlıştır."],["tür","type","Bir değerin çeşidi: tam sayı, ondalıklı sayı, metin, liste...","tur-ogrenme"],["yorumlayıcı","interpreter","Kodu satır satır okuyup doğrudan çalıştıran program (Python, tarayıcıdaki JavaScript motoru)."],["yığın (stack)","stack","Son giren ilk çıkar (LIFO) veri yapısı; ayrıca fonksiyon çağrılarının tutulduğu bellek bölgesi."],["kuyruk","queue","İlk giren ilk çıkar (FIFO) veri yapısı."],["hash tablosu","hash table","Anahtarı bir hash fonksiyonuyla konuma çevirerek ortalama O(1) erişim sağlayan yapı; sözlüklerin temeli.","anahtar-deger"],["SQL enjeksiyonu","SQL injection","Kullanıcı girdisinin sorgu metnine doğrudan eklenmesiyle saldırganın kendi SQL'ini çalıştırması. Parametreli sorgularla önlenir.","veri-ekleme"],["DOM","Document Object Model","Tarayıcının HTML sayfasını JavaScript'ten erişilebilen bir nesne ağacı olarak temsil etmesi.","oge-secme"],["git","git","Kodun sürüm geçmişini tutan ve birlikte çalışmayı sağlayan sürüm kontrol sistemi."]].map(([e,i,s,d])=>({id:e.toLocaleLowerCase("tr").replace(/[çğıöşü]/g,k=>({ç:"c",ğ:"g",ı:"i",ö:"o",ş:"s",ü:"u"})[k]).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),terim:e,ing:i,tanim:s,kavram:d||null}));window.KD_REHBER={DILLER:r,KATEGORILER:l,KAVRAMLAR:t,TERIMLER:o,SQL_DB:n}})();
;
/* assets/js/pratik-uret.js */
(function($){function A(e){let n=e>>>0;return()=>{n|=0,n=n+1831565813|0;let r=Math.imul(n^n>>>15,1|n);return r=r+Math.imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296}}const g=(e,n)=>{const r=e.slice();for(let a=r.length-1;a>0;a--){const t=Math.floor(n()*(a+1));[r[a],r[t]]=[r[t],r[a]]}return r},N=(e,n)=>e[Math.floor(n()*e.length)],G=e=>{let n=2166136261;for(const r of String(e))n=Math.imul(n^r.charCodeAt(0),16777619);return n>>>0},j={js:["return","const","let","for","of","in","if","else","while","function","map","filter","reduce","push","length","includes","slice","split","join","await","async","new","Set","Map","Math","floor","max","min","sort","this","class","throw","try","catch","querySelector","addEventListener","textContent","useState","useEffect","fetch","JSON","Object","keys","entries","has","get","set","find","every","some","SELECT","FROM","WHERE","GROUP","ORDER","JOIN","COUNT","display","grid","flex"],c:["return","int","char","long","double","void","for","while","if","else","sizeof","malloc","free","calloc","realloc","struct","NULL","printf","strlen","strcmp","const","unsigned","size_t","break","switch","case","static","typedef","qsort","bool","true","false"],py:["return","def","for","in","if","elif","else","while","len","range","append","print","input","int","str","split","join","sorted","sum","max","min","enumerate","zip","dict","list","set","self","class","yield","lambda","try","except","raise","None","True","False","not","and","or","import","from","with","items","get","strip","lower","upper","is","pass","break","continue"]},D=(e,n)=>e.lang==="c"?"c":e.lang==="py"?"py":e.lang==="sql"?"sql":e.lang==="html"?"html":e.lang==="css"?"css":e.lang==="jsx"?"jsx":n==="py"?"py":n==="c"?"c":"js",O=e=>/^\s*(\/\/|#(?!include|define)|\/\*|\*|--)/.test(e);function M(e,n,r){let a=e.solution.replace(/\s+$/,"").split(`
`).filter(s=>s.trim()&&!O(s));if(a.length<3)return null;if(a.length>9){const s=Math.max(0,a.findIndex(l=>e.fn&&l.includes(e.fn)));if(a=a.slice(s,s+8),a.length<3)return null}const t=a.map((s,l)=>({id:"s"+l,metin:s}));let i=g(t,r);for(let s=0;s<5&&i.every((l,c)=>l.metin===t[c].metin);s++)i=g(t,r);return{tur:"parsons",anahtar:"parsons:"+e.id,kodDili:D(e,n),soru:"Satırları doğru sıraya diz: "+e.title,ipucu:e.prompt.replace(/`|\*\*/g,"").split(`
`)[0].slice(0,180),parcalar:i,dogru:a,aciklama:"Program yukarıdan aşağıya okunur: bir ad önce oluşur, sonra kullanılır; içeriden başlayan satırlar üstlerindeki bloğa aittir."}}function J(e,n){const r=new Set;for(const a of n)if(a.no<=e.no)for(const t of[a.example&&a.example.code,a.predict&&a.predict.code,JSON.stringify(a.example&&a.example.steps||""),(a.concepts||[]).join(" ")])for(const i of String(t||"").match(/[A-Za-z_]\w*/g)||[])r.add(i);return r}function _(e,n,r,a){const t=j[n]||j.js,i=e.solution.replace(/\s+$/,"").split(`
`),s=[];if(i.forEach((o,d)=>{if(O(o))return;const y=o.replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`/g,u=>" ".repeat(u.length)),p=/[A-Za-z_][A-Za-z0-9_]*/g;let z;for(;z=p.exec(y);)t.includes(z[0])&&(!a||a.has(z[0]))&&s.push({satir:d,bas:z.index,kelime:z[0]})}),!s.length)return null;const l=N(s,r),c=g(t.filter(o=>o!==l.kelime&&!new RegExp("\\b"+o+"\\b").test(i[l.satir])),r),h=(a?[...c.filter(o=>a.has(o)),...c.filter(o=>!a.has(o))]:c).slice(0,3);if(h.length<3)return null;const f=i.map((o,d)=>d===l.satir?o.slice(0,l.bas)+"␣␣␣"+o.slice(l.bas+l.kelime.length):o),k=Math.max(0,l.satir-4),m=g([l.kelime,...h],r);return{tur:"bosluk",anahtar:`bosluk:${e.id}:${l.satir}:${l.kelime}`,kodDili:D(e,n),soru:"Boşluğa hangi kelime gelmeli?",baglam:e.title,kod:f.slice(k,Math.min(f.length,l.satir+5)).join(`
`),secenekler:m,dogru:m.indexOf(l.kelime),aciklama:`Doğru satır: ${i[l.satir].trim()}`}}const q={p9c3:{b:"ortalama([2, 4, 6]) çağrısı 4 vermeli, ama NaN veriyor.",d:"for (let i = 0; i < dizi.length; i++) {",n:["`[2, 4, 6]` dizisinde 3 eleman var ve sıra numaraları 0'dan başlar: 0, 1, 2. Yani 3 numaralı eleman yok.","`i <= dizi.length` koşulu `i` 3 olduğunda da doğrudur (3 ≤ 3). Döngü bu yüzden bir tur fazla döner.","O fazla turda `dizi[3]` okunur ve `undefined` gelir. 12 + `undefined` bir sayı değildir; sonuç `NaN` olur.","`<` yazınca döngü 2 numaralı elemanda durur: 2 + 4 + 6 = 12, 12 / 3 = 4."],k:"Sıra numarası 0'dan başladığı için son eleman `length - 1` numaradadır. Döngüde bu yüzden `<=` değil `<` yazılır."},p21c3:{b:"Bileşen hiç açılmıyor; kod derlenirken duruyor.",n:["HTML'de `<img>` kapatılmadan yazılabilir. JSX'te her etiket kapanmak zorundadır; içi boş olanlar `/>` ile biter.","Aynı satırda ikinci bir hata daha var: `class`. JSX aslında JavaScript'tir ve orada `class` sözcüğü sınıf tanımlamak için ayrılmıştır; bu yüzden `className` yazılır.","Bu satır düzelince sıradaki hata görünür: `return` tek bir öğe verebilir, burada `<img>` ve `<p>` yan yana. İkisini `<>` ile `</>` arasına alman gerekir."],k:"JSX'te her etiket kapanır, `class` yerine `className` yazılır ve `return` tek bir öğe verir."},p44c3:{b:"Şehri boş olan öğrenciler gelmeliydi, ama sorgu hiç satır getirmiyor.",n:["`NULL` “değeri bilinmiyor” demektir; boş yazı ya da sıfır değildir.","`sehir = NULL` sorusu “bu şehir, bilinmeyen bir şeye eşit mi?” diye sorar. Bunun cevabı evet de değildir hayır da: “bilinmiyor”.","`WHERE` yalnızca cevabı “evet” olan satırları alır. Cevap hiçbir satırda “evet” olmadığı için sonuç boş gelir.","`IS NULL` ise doğrudan “değeri yok mu?” diye sorar ve cevabı hep evet ya da hayırdır."],k:"Değerin olmadığını `= NULL` ile değil `IS NULL` ile ararsın; olduğunu da `IS NOT NULL` ile."},c5c3:{b:"{-5, -2, -9} dizisinde en büyük sayı -2, ama fonksiyon 0 verebiliyor.",n:["`max` 0'dan başlıyor. 0 bu dizide yok, ama fonksiyon onu “şimdiye kadarki en büyük” sayıyor.","Sayılar sırayla sorulur: -5 > 0 mı? Hayır. -2 > 0 mı? Hayır. -9 > 0 mı? Hayır. `max` bu sayılarla hiç değişmez.","`int max = d[0];` ile başlarsan ilk değer dizinin kendi elemanı olur: -5. Sonra -2 > -5 doğrudur ve `max` -2 olur.","Kodda ikinci bir hata daha var: döngüdeki `i <= n` dizinin dışındaki bir elemanı da okur. Onun doğrusu `i < n`."],k:"En büyüğü ya da en küçüğü ararken 0'dan değil, dizinin ilk elemanından başla."},c9c2:{b:'"QUA" ile "GEN" birleşirken program bazen çöküyor.',d:"char *s = malloc(strlen(a) + strlen(b) + 1);",n:["`strlen` yalnızca harfleri sayar: 3 + 3 = 6. `malloc` da 6 baytlık yer ayırır.","C'de her yazının sonunda, bittiğini gösteren görünmez bir `'\\0'` karakteri durur. `QUAGEN` bu yüzden 6 değil 7 bayt ister.","`strcat` o yedinci baytı da yazar. Orası sana ayrılmamış bir yerdir: program bazen çalışır, bazen çöker."],k:"Bir yazıya yer ayırırken harf sayısına 1 ekle; o bir bayt sondaki `'\\0'` içindir."},c18c2:{b:"Yığın 4 eleman almalı, ama beşinciyi de kabul ediyor.",n:["`ust` yığında kaç eleman olduğunu tutar. `KAP` 4 olduğu için yerler 0, 1, 2 ve 3 numaralıdır.","Yığın dolunca `ust` 4 olur. Koşul “4 > 4 mü?” diye sorar; cevap hayır olduğu için eleman geri çevrilmez.","Alttaki satır yeni değeri `veri[4]` yerine yazar. Böyle bir yer yoktur; dizinin yanındaki bellek bozulur.","`>=` yazınca soru “4 ≥ 4 mü?” olur, cevap evettir ve dolu yığın yeni elemanı almaz."],k:"Doluluk denetiminde sayı kapasiteye eşit olduğunda da dur: `>=`."},py2c1:{b:"95 alan öğrenciye A yerine D veriyor.",d:"if puan >= 90:",n:["Koşullar yukarıdan aşağıya sorulur ve ilk doğru olan kazanır; altındakilere hiç bakılmaz.","95 için ilk soru “95 ≥ 60 mı?”. Cevap evet olduğu için fonksiyon hemen `D` verir ve biter.","Alttaki 70, 80 ve 90 koşulları doğru yazılmış ama sıra onlara hiç gelmez.","Sırayı çevir: önce 90, sonra 80, 70, 60. O zaman 95 ilk soruda `A` alır; 65 ise 60 koşuluna kadar iner."],k:"Art arda koşullarda en dar olanı üste yaz. Geniş koşul üstte durursa altındakileri yutar."},py3c2:{b:"basamak_toplami(1234) 10 vermeli, ama ondalıklı ve yanlış bir sayı veriyor.",n:["Amaç her turda son basamağı alıp sayıdan silmek: 1234 → 123 → 12 → 1.","İlk turda `1234 % 10` 4 verir; buraya kadar doğru. Ama `1234 / 10` işlemi 123 değil 123.4 verir, çünkü `/` virgülden sonrasını da tutar.","İkinci turda `123.4 % 10` yaklaşık 3.4 olur; toplama 3 yerine 3.4 eklenir ve hata her turda büyür.","`//` bölüp virgülden sonrasını atar: `1234 // 10` tam 123 verir."],k:"Basamakları ayırırken `%` son basamağı verir, `//` onu sayıdan siler."},py4c3:{b:"ekle(1) ve ardından ekle(2) çağrılınca ikinci sonuç [2] yerine [1, 2] oluyor.",n:["`liste=[]` içindeki boş liste her çağrıda değil, fonksiyon tanımlanırken bir kez oluşur.","`ekle(1)` o tek listeye 1 yazar. `ekle(2)` geldiğinde liste hâlâ aynı listedir ve içinde 1 vardır; sonuç `[1, 2]` olur.","`liste=None` yazıp fonksiyonun içinde `if liste is None: liste = []` dersen, liste verilmeyen her çağrıda yeni bir liste oluşur."],k:"Varsayılan değere liste ya da sözlük yazma; `None` yaz ve yenisini fonksiyonun içinde oluştur."},py7c3:{b:"Daha ilk kelimede KeyError hatası veriyor.",n:["`gruplar` başta boş bir sözlüktür: içinde hiç anahtar yok.","İlk kelime `ada` için `k[0]` `a` harfidir. `gruplar['a']` “a anahtarının listesini getir” demektir, ama öyle bir anahtar yok: `KeyError`.","`.append` olan bir listeye ekler, listeyi kendisi oluşturmaz.","`setdefault(k[0], [])` anahtar varsa listesini verir, yoksa önce boş liste koyar. `append` da her seferinde bir liste bulur."],k:"Sözlükte olmayan bir anahtarı köşeli parantezle okuyamazsın; önce başlangıç değerini koy."},py11c3:{b:"Bir müşterinin sepetine eklenen elma, öteki müşterinin sepetinde de görünüyor.",n:["`urunler = []` sınıfın içinde ama bir fonksiyonun dışında duruyor. Bu yüzden tek bir liste oluşur ve bütün sepetler onu paylaşır.","`a.ekle('elma')` o ortak listeye yazar. `b.urunler` de aynı listeye baktığı için elmayı görür.","`__init__` her yeni sepet için ayrıca çalışır. Orada `self.urunler = []` yazarsan her sepetin kendi listesi olur."],k:"Her nesneye ait olması gereken liste `__init__` içinde, `self.` ile oluşturulur."}};function T(e,n,r){if(e.kind!=="Hata Ayıkla")return null;const a=e.starter.replace(/\s+$/,"").split(`
`),t=new Set(e.solution.split(`
`).map(d=>d.trim())),i=a.map((d,y)=>({l:d,i:y})).filter(d=>d.l.trim()&&!t.has(d.l.trim()));if(!i.length||i.length>3)return null;const s=i[0],l=g(a.map((d,y)=>({l:d,i:y})).filter(d=>d.l.trim().length>3&&d.i!==s.i&&t.has(d.l.trim())&&!O(d.l)),r).slice(0,3);if(l.length<2)return null;const c=g([s,...l],r),h=d=>new Set(d.match(/\w+|[^\s\w]/g)||[]),f=h(s.l),k=new Set(a.map(d=>d.trim())),m=[...t].filter(d=>d&&!k.has(d)).map(d=>{const y=h(d);return{l:d,p:[...f].filter(p=>y.has(p)).length/Math.max(f.size,y.size)}}).sort((d,y)=>y.p-d.p)[0],o=q[e.id];return{tur:"hata",anahtar:"hata:"+e.id,...o&&{ipucu:o.b,adim:o.n},kodDili:D(e,n),soru:"Bu kodda hata hangi satırda?",baglam:e.title,kod:e.starter.replace(/\s+$/,""),secenekler:c.map(d=>`${d.i+1}. satır: ${d.l.trim()}`),dogru:c.indexOf(s),bozuk:s.l.trim(),duzgun:o&&o.d||(m&&m.p>=.5?m.l:""),yanlisNeden:c.map(d=>d===s?"":`${d.i+1}. satır doğru yazılmış; sorun orada değil.`),aciklama:o?o.k:[e.hints&&e.hints[1],e.hints&&e.hints[2]?"Doğrusu: "+e.hints[2]:""].filter(Boolean).join(" ")}}function B(e,n){const r=e.predict;return r?{tur:"secim",alt:"tahmin",anahtar:"tahmin:"+e.id,kodDili:r.lang||(n==="js"?"js":n),soru:"Bu kod ne yazdırır?",kod:r.code.replace(/\s+$/,""),secenekler:r.options.slice(),dogru:r.answer,aciklama:r.why}:null}function S(e,n,r){const[,a,t]=/^(.+)k(\d+)$/.exec(e.id)||[],i=(($.KD_KART||{})[a]||[])[t-1],s=($.KD_SIK||{})[e.id],l=i?i[0]:e.a;if(s){const k=($.KD_SIK_DOGRU||{})[e.id]||e.a,m=g([[k,""],...s],r);return{tur:"secim",alt:"kart",yanlisNeden:m.map(o=>o[1]),anahtar:"kart:"+e.id,soru:e.q,secenekler:m.map(o=>o[0]),dogru:m.findIndex(o=>!o[1]),aciklama:[k===e.a&&i?"":e.a,i?i[0]:""].filter(Boolean).join(" ")}}const c=g(n.filter(k=>k.id!==e.id&&k.a!==e.a),r).slice(0,3);if(c.length<3)return null;const h=g([e,...c],r),f=h.map(k=>k.a);return{tur:"secim",alt:"kart",yanlisNeden:h.map(k=>k===e?"":`Bu cümle başka bir sorunun cevabı: “${k.q}”`),anahtar:"kart:"+e.id,soru:e.q,secenekler:f,dogru:f.indexOf(e.a),aciklama:l}}function C(e,n,r,a){if(!n)return null;const t=e==="js"?"js":e,i=n.KAVRAMLAR.filter(c=>c.diller[t]&&c.diller[t].ad.length<=34&&c.kategori!=="Bellek");if(i.length<4)return null;const s=new Set,l=[];for(const c of g(i,r)){const h=c.diller[t].ad;if(s.has(h)||(s.add(h),l.push(c)),l.length===4)break}return l.length<4?null:{tur:"eslestir",anahtar:"eslestir:"+e+":"+a,soru:"Her niyeti doğru yapıyla eşleştir",ciftler:l.map(c=>[c.baslik,c.diller[t].ad]),sag:g(l.map(c=>c.diller[t].ad),r),aciklama:l.map(c=>`${c.baslik} → ${c.diller[t].ad}`).join(" · ")}}function P(e,{mufredat:n=[],rehber:r=null,tohum:a=1}={}){const t=e.language||"js",i=A(G(e.id)^a),s=n.filter(u=>(u.language||"js")===t),l=s.filter(u=>Math.abs(u.no-e.no)<=3),c=(l.length>=3?l:s).flatMap(u=>u.cards||[]),h=[],f=u=>u&&h.push(u);f(B(e,t)),g(e.cards||[],i).slice(0,2).forEach(u=>f(S(u,c,i)));const k=g(e.challenges,i);k.forEach(u=>f(T(u,t,i)));let m=0;for(const u of k){if(m>=2)break;const b=M(u,t,i);b&&(h.push(b),m++)}const o=J(e,s.length?s:[e]);let d=0;for(const u of g(e.challenges,i)){if(d>=3)break;const b=_(u,t,i,o);b&&!h.some(ee=>ee.anahtar===b.anahtar)&&(h.push(b),d++)}f(C(t,r,i,e.id));const y=s.filter(u=>u.no<e.no&&(u.track||"")===(e.track||""));if(y.length){const u=N(y,i),b=N(u.cards||[],i);b&&f(Object.assign(S(b,c,i)||{},{alt:"hatirlatma",hatirlatma:u.title}))}const p=h.filter(u=>u&&u.tur),z={secim:0,eslestir:1,parsons:1,bosluk:2,hata:2};return p.map(u=>({o:u,k:z[u.tur]+i()*1.6})).sort((u,b)=>u.k-b.k).map(u=>u.o).slice(0,12)}function Y(e,{mufredat:n=[],rehber:r=null,tohum:a=1}={}){const t=A(a),i=[];for(const s of e){const[l,c,...h]=s.split(":");let f=null;if(l==="tahmin"){const k=n.find(m=>m.id===c);f=k&&B(k,k.language||"js")}else if(l==="kart"){const k=n.find(m=>(m.cards||[]).some(o=>o.id===c));if(k){const m=n.filter(o=>(o.language||"js")===(k.language||"js")).flatMap(o=>o.cards||[]);f=S(k.cards.find(o=>o.id===c),m,t)}}else{const k=n.find(o=>o.challenges.some(d=>d.id===c)),m=k&&k.challenges.find(o=>o.id===c);if(m){const o=k.language||"js";if(l==="parsons")f=M(m,o,t);else if(l==="hata")f=T(m,o,t);else if(l==="bosluk"){for(let d=0;d<8&&!f;d++){const y=_(m,o,t);y&&y.anahtar===s&&(f=y)}f=f||_(m,o,t)}}}f&&i.push(f)}return i}function Z(e,n){const[r,a]=String(e).split(":");return n.find(t=>r==="tahmin"?t.id===a:r==="kart"?(t.cards||[]).some(i=>i.id===a):/^(parsons|hata|bosluk)$/.test(r)&&(t.challenges||[]).some(i=>i.id===a))||null}function L(e,n){const r=U(e,n),a=r.kabul.length;return a===n.length?null:{no:r.kalan.length?r.kalan[0].no+1:a+1,konan:r.kalan.length?r.kalan[0].s:"",dogrusu:n[a],sira:a}}const R=e=>e.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,'""'),v=e=>/^\s*/.exec(e)[0].length;function w(e){const n=R(e).trim(),r=[];let a;return(a=/^(?:export\s+)?(?:async\s+)?(?:def|function\*?|class)\s+(\w+)\s*(?:\(([^)]*)\))?/.exec(n))?(r.push(a[1]),(a[2]||"").split(",").forEach(t=>{const i=/(\w+)\s*(?::[^=]*)?(?:=.*)?$/.exec(t.trim());i&&r.push(i[1])})):(a=/^(?:const|let|var)\s+(?:[[{]([^\]}]+)[\]}]|(\w+))/.exec(n))?(a[1]||a[2]).split(",").forEach(t=>{const i=/(\w+)\s*$/.exec(t.split("=")[0].trim());i&&r.push(i[1])}):(a=/^for\s*\(?\s*(?:const|let|int|size_t)?\s*([\w, ]+?)\s+(?:in|of)\b/.exec(n))?a[1].split(",").forEach(t=>r.push(t.trim())):(a=/^for\s*\(\s*(?:let|int|size_t)\s+(\w+)/.exec(n))||(a=/^with\b.*\bas\s+(\w+)/.exec(n))?r.push(a[1]):(a=/^(?:from\s+\S+\s+)?import\s+(.+)$/.exec(n))?a[1].split(",").forEach(t=>r.push(t.trim().split(/\s+as\s+/).pop())):(a=/^(?:static\s+)?(?:const\s+)?(?:unsigned\s+|struct\s+)?(?:int|char|double|float|long|size_t|bool|void|[A-Z]\w*)\s+\**\s*(\w+)\s*(\(([^)]*)\)\s*\{)?/.exec(n))?(r.push(a[1]),(a[3]||"").split(",").forEach(t=>{const i=/(\w+)\s*(?:\[\w*\])?$/.exec(t.trim());i&&i[1]!=="void"&&r.push(i[1])})):(a=/^(\w+(?:\s*,\s*\w+)*)\s*(?::[^=]+)?=(?!=)/.exec(n))&&a[1].split(",").forEach(t=>r.push(t.trim())),r.filter(t=>/^[A-Za-zÇĞİÖŞÜçğıöşü_]\w*$/.test(t))}const x=(e,n)=>new RegExp("(^|[^\\w.])"+n+"(?!\\w)").test(e.replace(/\bf("[^"]*"|'[^']*')/g,r=>(r.match(/\{[^}]*\}/g)||[]).join(" ")).replace(/`[^`]*`/g,r=>(r.match(/\$\{[^}]*\}/g)||[]).join(" ")).replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,'""')),I=e=>{const n=R(e).trim(),r=/^(?:const|let|var|int|size_t|double|bool|char|long)?\s*[A-Za-z_]\w*\s*=(?![=>])\s*(.+?);?$/.exec(n);return!!r&&!/\+\+|--|=>|\bawait\b|\bstatic\b/.test(r[1])&&!/[\w\])]\s*\(/.test(r[1].replace(/\bnew (?:Map|Set)\(\)|\b(?:len|set|dict|list)\(\w*\)/g,"0"))&&!/=(?!=)/.test(r[1].replace(/[=!<>]=+/g,""))},K=e=>/^\s+([a-z-]+)\s*:\s*[^;{}]+;$/.exec(e);function F(e,n){if(v(e)!==v(n))return!1;const r=K(e),a=K(n);if(r&&a)return r[1].split("-")[0]!==a[1].split("-")[0];const t=l=>/^\w[\w ]*\**\w+\([^)]*\) \{.*\}$/.test(l),i=w(e),s=w(n);return t(e)&&t(n)?!x(n,i[0])&&!x(e,s[0]):!I(e)||!I(n)?!1:i.length>0&&s.length>0&&!i.some(l=>s.includes(l)||x(n,l))&&!s.some(l=>x(e,l))}function U(e,n){const r=(e||[]).map((t,i)=>({s:t,no:i})),a=[];for(const t of n){const i=r.findIndex(s=>s.s===t);if(i<0||r.slice(0,i).some(s=>!F(s.s,t)))break;a.push(r.splice(i,1)[0].no)}return{kabul:a,kalan:r}}const E=["SELECT","FROM","JOIN","WHERE","GROUP BY","HAVING","ORDER BY","LIMIT"],H=e=>E.findIndex(n=>new RegExp("^(?:LEFT |INNER )?"+n+"\\b","i").test(e));function Q(e,n){const r=L(e,n);if(!r||!r.konan||!r.dogrusu)return"";const a=r.konan,t=r.dogrusu,i=a.trim(),s=t.trim(),l=u=>"`"+u+"`",c=n.indexOf(a,r.sira),h=n.slice(r.sira,c<0?void 0:c),f=u=>/[:{([]$/.test(u.trim());if(/^[)\]}]+[;,)]*$/.test(i))return`${l(i)} bir bloğu kapatır. Kapanış, bloğun içindeki satırlar yazıldıktan sonra gelir.`;const k=H(i),m=H(s);if(k>-1&&m>-1&&k>m)return`SQL sorgusunun bölümleri hep aynı sırayla yazılır: ${E.filter(u=>u!=="JOIN").map(l).join(", ")}. ${l(E[m])} bölümü ${l(E[k])} bölümünden önce gelir.`;const o=u=>/\binput\(|\bscanf\(|\bfgets\(/.test(u);if(o(i)&&o(s))return"Girdiler yazıldıkları sırayla okunur: ilk yazılan değer, ilk okuyan satıra gider. Satırların yeri değişirse değerler de karışır.";if(/^UPDATE\b/i.test(s)||/^SET\b/i.test(s)&&k>-1)return"`UPDATE` komutu hep aynı sırayla yazılır: önce hangi tablo (`UPDATE`), sonra neyin değişeceği (`SET`), en son hangi satırlar (`WHERE`).";const d=u=>/^(?:else )?(?:el)?if \(?(\w+) (>=?|<=?) (\d+)/.exec(u),y=d(i),p=d(s);if(y&&p&&y[1]===p[1]&&y[2]===p[2]&&(y[2][0]===">"?+p[3]>+y[3]:+p[3]<+y[3])){const u=p[2]===">"?+p[3]+1:p[2]==="<"?+p[3]-1:+p[3];return`Koşullar yukarıdan aşağıya denenir ve ilk uyan kazanır. ${l(y[1])} ${u} olsa ${l(y[1]+" "+y[2]+" "+y[3])} koşuluna da uyar; o satır önce gelirse program yanlış dalda biter. Bu yüzden önce ${l(p[1]+" "+p[2]+" "+p[3])} sorulur.`}if(/^(#include|import|from)\b|^#include/.test(s))return`${l(s)} hazır araçları dosyaya katar; onları kullanacak kod sonra gelir, bu yüzden en üste yazılır.`;const z=new Set(n.slice(0,r.sira).flatMap(w));for(const u of h)for(const b of w(u))if(!z.has(b)&&x(a,b)&&!(w(a).includes(b)&&!new RegExp("[=(].*\\b"+b+"\\b").test(R(a))))return`${l(i)} satırı ${l(b)} adını kullanıyor. O ad ${l(u.trim())} satırında oluşur; oluşmadan kullanılamaz.`;return f(t)&&v(a)>v(t)?`${l(i)} satırı içeriden başlıyor, yani bir bloğun içinde. Önce o bloğu açan ${l(s)} gelir.`:/^return\b/.test(i)&&v(a)<=v(t)?"`return` fonksiyonu bitirir; ondan sonraki satırlar hiç çalışmaz. Bu yüzden önce öteki işler yapılır.":v(a)<v(t)?`${l(s)} satırı içeriden başlıyor: üstündeki bloğun parçası. Blok bitmeden dışarıdaki ${l(i)} satırına geçilmez.`:/^<[a-z]/.test(i)&&/^<[a-z]/.test(s)?"Tarayıcı etiketleri yazıldıkları sırayla gösterir: üstte görünmesi istenen etiket önce yazılır.":""}const W=[0,0,1,3,7,16];function V(e,n,r=Date.now()){const a=e?Object.assign({},e):{kutu:0,dogru:0,yanlis:0};return n?(a.kutu=Math.min(5,(a.kutu||0)+1),a.dogru=(a.dogru||0)+1):(a.kutu=1,a.yanlis=(a.yanlis||0)+1),a.zaman=r+W[a.kutu]*864e5,a.ogrenildi=a.kutu>=5,a}function X(e,n){return e.tur==="parsons"?Array.isArray(n)&&n.length===e.dogru.length&&!L(n,e.dogru):e.tur==="eslestir"?Array.isArray(n)&&n.length===e.ciftler.length&&e.ciftler.every(([r,a])=>n.some(([t,i])=>t===r&&i===a)):n===e.dogru}$.KD_PRATIK={kartSorusu:S,anahtarDersi:Z,siraFarki:L,siraNeden:Q,yerlestir:U,dersUret:P,tekrarDersi:Y,leitner:V,kontrol:X,rastgele:A,karistir:g,ANAHTAR:j}})(typeof window<"u"?window:globalThis);
;
/* assets/js/pratik.js */
(function(){const $=window.KD,b=window.KD_PRATIK,A=window.KD_REHBER,M=window.KD_CURRICULUM||[],r=(e,t=document)=>t.querySelector(e),z=(e,t=document)=>[...t.querySelectorAll(e)],u=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),E=matchMedia("(prefers-reduced-motion: reduce)").matches,f=$.store,N=$.lang,re={js:[["js","JavaScript temelleri"],["web","Web temelleri"],["react","React"],["algo","Algoritmalar"],["backend","Backend ve veritabanı"]],c:[["c","C temelleri"],["c2","İleri C ve veri yapıları"]],py:[["py","Python temelleri"],["py2","Python ile veri ve otomasyon"]]},B=M.filter(e=>(e.language||"js")===N),v=()=>{const e=f.state.pratik||(f.state.pratik={});return e.dersler=e.dersler||{},e.defter=e.defter||{},e.gunluk=e.gunluk||{},e.ses===void 0&&(e.ses=!0),e},P=(e=f.day())=>v().gunluk[e]=v().gunluk[e]||{dogru:0,ders:0,kombo:0,tekrar:0,kusursuz:0},S=()=>f.save(),y={alev:'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 2s5 4.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5S9 11 10.5 11C10.5 7 12 2 12 2Z" fill="currentColor"/></svg>',kalp:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3.1 4.5 6.9 4.5c2.2 0 3.6 1.2 5.1 3 1.5-1.8 2.9-3 5.1-3 3.8 0 6 3.9 4.5 7.3C19.5 16.4 12 21 12 21Z" fill="currentColor"/></svg>',yildiz:'<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="m12 2 3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6Z" fill="currentColor"/></svg>',kilit:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>',tik:'<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',oynat:'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5Z" fill="currentColor"/></svg>',x:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',sesAcik:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9Z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',sesKapali:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9Z" fill="currentColor"/><path d="m16 9 5 6m0-6-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',defter:'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 9h6M9 13h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'};let w=null;function C(e){if(v().ses)try{w=w||new(window.AudioContext||window.webkitAudioContext);const t=e==="dogru"?[[660,0],[990,.09]]:e==="yanlis"?[[220,0],[180,.12]]:[[523,0],[659,.1],[784,.2],[1046,.3]];for(const[a,i]of t){const n=w.createOscillator(),l=w.createGain();n.type=e==="yanlis"?"triangle":"sine",n.frequency.value=a,l.gain.setValueAtTime(1e-4,w.currentTime+i),l.gain.exponentialRampToValueAtTime(.08,w.currentTime+i+.02),l.gain.exponentialRampToValueAtTime(1e-4,w.currentTime+i+.18),n.connect(l).connect(w.destination),n.start(w.currentTime+i),n.stop(w.currentTime+i+.2)}}catch{}}const D=e=>v().dersler[e.id]||null,le=e=>{const t=f.state.phases[e.id];return!!(t&&t.passed&&Object.keys(t.passed).length)};function R(e,t){const a=t.indexOf(e);return a<=0?!0:!!D(t[a-1])||le(e)||!!D(e)}const G=()=>Object.entries(v().defter).map(([e,t])=>[e,t,b.anahtarDersi(e,M)]).filter(e=>e[2]);function V(){const e=Date.now();return G().filter(([,t])=>!t.ogrenildi&&t.zaman<=e).map(([t])=>t)}const oe=[{id:"dogru",ad:"15 doğru cevap ver",hedef:15,deger:e=>e.dogru},{id:"ders",ad:"2 ders bitir",hedef:2,deger:e=>e.ders},{id:"kombo",ad:"Üst üste 8 doğru cevap ver",hedef:8,deger:e=>e.kombo},{id:"tekrar",ad:"Hata defterinden 5 soru çöz",hedef:5,deger:e=>e.tekrar},{id:"kusursuz",ad:"Hatasız bir ders bitir",hedef:1,deger:e=>e.kusursuz},{id:"dogru30",ad:"30 doğru cevap ver",hedef:30,deger:e=>e.dogru}];function de(){let e=0;for(const n of f.day())e=e*31+n.charCodeAt(0)>>>0;const t=b.rastgele(e),a=b.karistir(oe,t),i=[a.find(n=>n.id==="ders")||a[0]];for(const n of a){if(i.length>=3)break;!i.includes(n)&&!(n.id==="dogru30"&&i.some(l=>l.id==="dogru"))&&i.push(n)}return i}function H(){r("#dil").innerHTML=$.LANGS.map(a=>`<a role="tab" aria-selected="${a.id===N}" href="pratik.html?dil=${a.id}">${u(a.ad)}</a>`).join("");const e=f.state.daily[f.day()]||0,t=f.state.prefs.goal||50;r("#ust-stat").innerHTML=`<span class="seri ${f.state.streak.last===f.day()?"yandi":""}" title="Seri">${y.alev}<b>${f.seri()}</b></span><span class="gxp" title="Bugünkü XP"><b>${e}</b>/${t} XP</span>`,r("#ses").innerHTML=v().ses?y.sesAcik:y.sesKapali,r("#ses").setAttribute("aria-pressed",String(v().ses))}function j(){const e=(re[N]||[]).map(([n,l])=>({id:n,ad:l,fazlar:B.filter(o=>(o.track||"js")===n).sort((o,m)=>o.no-m.no)})).filter(n=>n.fazlar.length);let t=!1;const a=e.flatMap(n=>n.fazlar.filter(l=>R(l,n.fazlar)&&!D(l)))[0];r("#yol").innerHTML=`
      <section class="yol-bas">
        <p class="kicker">Günde 5 dakika · ${u($.langInfo().ad)}</p>
        <h1>Az ama her gün</h1>
        <p class="lead">Her ders 8–12 kısa sorudan oluşur: kodun ne yazdıracağını tahmin et, karışık satırları sırala, boşluğu doldur, hatayı bul. Yanlış yaparsan nedenini hemen görürsün.</p>
        ${a?`<div class="row"><button class="btn primary" id="hizli">${Object.keys(v().dersler).some(n=>B.some(l=>l.id===n))?"Devam et":"İlk derse başla"}: ${u(a.short||a.title)}</button></div>`:""}
      </section>
      ${e.map((n,l)=>{const o=n.fazlar.filter(d=>D(d)).length,m=!a||n.fazlar.includes(a)||o>0&&o<n.fazlar.length;return`<details class="birim" style="--bi:${l}" ${m?"open":""}>
          <summary class="birim-h"><div><p class="muted small">Bölüm ${l+1}</p><h2>${u(n.ad)}</h2></div><div class="birim-say"><span class="bs-sayi"><b>${o}</b> / ${n.fazlar.length}</span><span class="mini-bar"><i style="width:${o/n.fazlar.length*100}%"></i></span></div></summary>
          <ol class="dugumler">${n.fazlar.map((d,h)=>{const k=D(d),g=R(d,n.fazlar),c=g&&!k&&!t;c&&(t=!0);const p=k?"tamam":c?"aktif":g?"acik":"kilitli",L=n.fazlar[h-1],me=k?`En iyi sonucun %${k.enIyi}`:c?"Sıradaki dersin":g?"Başlayabilirsin":`Önce “${L.short||L.title}” dersini bitir`;return`<li class="dugum ${p}" style="--i:${h}">
              <button data-faz="${d.id}">
                <span class="ic">${k?y.tik:g?`<b>${d.no}</b>`:y.kilit}</span>
                <span class="etiket"><b>${u(d.short||d.title)}</b><small>${u(me)}</small></span>
                ${k?`<span class="yildizlar" role="img" aria-label="${k.yildiz} yıldız">${[1,2,3].map(he=>`<i class="${he<=k.yildiz?"on":""}">${y.yildiz}</i>`).join("")}</span>`:""}
              </button>
            </li>`}).join("")}</ol>
        </details>`}).join("")}`,z(".dugum button").forEach(n=>n.onclick=l=>ce(n.dataset.faz,n,l)),r("#hizli")&&(r("#hizli").onclick=()=>F(a));const i=r(".dugum.aktif");i&&!j.kaydirildi&&(j.kaydirildi=!0,i.getBoundingClientRect().bottom>innerHeight-90&&setTimeout(()=>i.scrollIntoView({block:"center",behavior:E?"auto":"smooth"}),250))}async function F(e){const t=D(e);await ae([e]),Y(b.dersUret(e,{mufredat:M,rehber:A,tohum:(t?t.tamam+1:1)*7919+Date.now()%997}),{faz:e})}async function U(e){await ae(M);const t=b.tekrarDersi(e,{mufredat:M,rehber:A,tohum:Date.now()%1e5});t.length&&Y(t,{tekrar:!0})}function ce(e,t){z(".pop").forEach(d=>d.remove());const a=B.find(d=>d.id===e),i=B.filter(d=>(d.track||"js")===(a.track||"js")).sort((d,h)=>d.no-h.no),n=t.closest(".dugum");if(!R(a,i)){n.classList.remove("salla"),n.offsetWidth,n.classList.add("salla");return}const l=D(a),o=document.createElement("div");o.className="pop",o.innerHTML=`<p class="muted small">Ders ${a.no}</p><h3>${u(a.title)}</h3><p>${u(a.goal)}</p>
      ${l?`<p class="muted small">${l.tamam} kez tamamlandı · en iyi %${l.enIyi}</p>`:""}
      <button class="btn primary blok-btn" id="pop-basla">${l?"Tekrar et":"Başla"} <span class="muted">≈ ${l?20:30} XP</span></button>`,n.append(o),requestAnimationFrame(()=>o.classList.add("in")),r("#pop-basla").onclick=()=>{o.remove(),F(a)};const m=d=>{!o.contains(d.target)&&d.target!==t&&!t.contains(d.target)&&(o.remove(),removeEventListener("pointerdown",m,!0))};setTimeout(()=>addEventListener("pointerdown",m,!0),0)}function I(){const e=P(),t=f.state.daily[f.day()]||0,a=f.state.prefs.goal||50,i=Math.min(1,t/a),n=V(),l=G(),o=l.filter(([,c])=>!c.ogrenildi),m=o.length,d=l.length-m,h=[...o.reduce((c,[,,p])=>c.set(p,(c.get(p)||0)+1),new Map)].sort((c,p)=>p[1]-c[1]).slice(0,3),k=[...Array(7)].map((c,p)=>{const L=new Date(Date.now()-(6-p)*864e5);return{ad:L.toLocaleDateString("tr-TR",{weekday:"short"}),xp:f.state.daily[f.day(L)]||0}}),g=Math.max(a,...k.map(c=>c.xp));r("#yan").innerHTML=`
      <section class="kart hedef">
        <div class="hedef-halka" style="--p:${i}"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" class="hb"/><circle cx="60" cy="60" r="52" class="hf"/></svg><div><b>${t}</b><span>/ ${a} XP</span></div></div>
        <div><h3>Günlük hedef</h3><p class="muted small">${i>=1?"Bugünün hedefi tamam. Seri devam ediyor.":`${a-t} XP kaldı. Bir ders yaklaşık 25 XP.`}</p>
        <p class="seri-b ${f.state.streak.last===f.day()?"yandi":""}">${y.alev}<span>${f.state.streak.best?`<b>${f.seri()} gün</b> seri · en uzun ${f.state.streak.best}`:"Seri ilk dersinle başlar"}</span></p></div>
      </section>
      <section class="kart defter">
        <div class="defter-h">${y.defter}<h3>Hata defteri</h3></div>
        ${m?`<p class="small">${n.length?`<b>${n.length} soru</b> bugün yeniden çözülmeyi bekliyor.`:`Bugün bekleyen soru yok. Defterdeki <b>${m} soru</b> günü gelince burada çıkar.`}${d?` ${d} soruyu öğrendin.`:""}</p>
        <h4>En çok takıldığın dersler</h4>
        <ul class="df-konu">${h.map(([c,p])=>`<li><span><b>${u(c.short||c.title)}</b><small>${p} soru</small></span><a href="nextgen.html?dil=${c.language||"js"}#${c.id}">Derse bak</a></li>`).join("")}</ul>`:`<p class="muted small">${d?`Defterin boş, ${d} sorunun hepsini öğrendin.`:"Defterin boş. Yanlış yaptığın sorular burada toplanır, sonra yeniden çözersin."}</p>`}
        <button class="btn ${n.length?"primary":""} blok-btn" id="tekrar-et" ${n.length?"":"disabled"}>${n.length?`${Math.min(10,n.length)} soruyu yeniden çöz`:"Yeniden çöz"}</button>
        ${m?'<details><summary>Bir soru defterden nasıl çıkar?</summary><p class="muted small">Doğru bildikçe seyrek sorulur: 1, 3, sonra 7 gün arayla. Üst üste 4 kez bilirsen öğrenmiş sayılırsın. Yanlış yaparsan baştan başlar.</p></details>':""}
      </section>
      <section class="kart">
        <h3>Bugünün görevleri</h3>
        <ul class="gorevler">${de().map(c=>{const p=Math.min(c.hedef,c.deger(e));return`<li class="${p>=c.hedef?"bitti":""}"><span class="g-ad">${u(c.ad)}</span><span class="g-bar"><i style="width:${p/c.hedef*100}%"></i></span><span class="g-say">${p}/${c.hedef}</span></li>`}).join("")}</ul>
      </section>
      <section class="kart">
        <h3>Bu hafta</h3>
        <div class="hafta">${k.map((c,p)=>`<div class="gun ${p===6?"bugun":""}"><span class="sutun"><i style="--h:${g?c.xp/g:0};--i:${p}"></i></span><small>${u(c.ad)}</small></div>`).join("")}</div>
      </section>
      <section class="kart bilim">
        <h3>Neden işe yarar?</h3>
        <dl>
          <dt>Kendin hatırlıyorsun</dt><dd>Cevabı aklından bulmaya çalışmak, aynı sayfayı bir daha okumaktan daha kalıcıdır.</dd>
          <dt>Satırları sen diziyorsun</dt><dd>Kodu baştan yazmadan, satırların neden o sırada olduğunu öğrenirsin.</dd>
          <dt>Tam unutacakken soruluyor</dt><dd>Bildiğin soru seyrek, zorlandığın soru sık gelir.</dd>
          <dt>Eski konular araya karışıyor</dt><dd>Her derste önceki derslerden de soru vardır; benzer konuları karıştırmamayı öğretir.</dd>
        </dl>
      </section>`,r("#tekrar-et").onclick=()=>U(b.karistir(V(),b.rastgele(Date.now()%1e5)).slice(0,10))}let s=null;function Y(e,t={}){if(!e.length)return;s={ogeler:e.slice(),i:0,toplam:e.length,can:5,kombo:0,maxKombo:0,dogru:0,yanlis:0,tekrarEdilen:new Set,hatalar:new Map,bas:Date.now(),faz:t.faz||null,tekrar:!!t.tekrar,cevap:null,kontrol:!1};const a=r("#ders");a.hidden=!1,document.body.classList.add("ders-acik"),requestAnimationFrame(()=>a.classList.add("in")),X()}function T(){const e=r("#ders");e.classList.remove("in"),document.body.classList.remove("ders-acik"),setTimeout(()=>{e.hidden=!0,e.innerHTML=""},E?0:260),s=null,H(),j(),I()}const _=()=>Math.min(1,s.dogru/s.toplam);function Z(e,t,a={}){const i=$.hlDoc?$.hlDoc(e,t==="py"?"py":t==="jsx"?"jsx":t):e.split(`
`).map(u);return`<pre class="kod ${a.numarali?"num":""}"><code>${i.map((n,l)=>`<span class="sl">${a.numarali?`<i>${l+1}</i>`:""}${(n||" ").replace(/␣␣␣/,'<span class="slot" id="slot">&nbsp;?&nbsp;</span>')}</span>`).join("")}</code></pre>`}function X(){const e=s.ogeler[s.i];s.cevap=null,s.kontrol=!1,s.esHata=0,s.esYanlis=[];const t=e.tur==="parsons"?"Satırları sırala":e.tur==="bosluk"?"Boşluğu doldur":e.tur==="hata"?"Hatayı bul":e.tur==="eslestir"?"Eşleştir":e.alt==="tahmin"?"Çıktıyı tahmin et":e.alt==="hatirlatma"?"Hatırlatma":"Hatırla";r("#ders").innerHTML=`
      <div class="d-ust">
        <button class="icon-btn" id="d-cik" aria-label="Dersten çık">${y.x}</button>
        <div class="d-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(_()*100)}"><i style="width:${_()*100}%"></i></div>
        <div class="d-can ${s.can<=1?"az":""}" aria-label="${s.can} can">${y.kalp}<b>${s.can}</b></div>
      </div>
      <div class="d-govde" id="d-govde">
        <p class="d-etiket">${u(t)}${e.alt==="hatirlatma"&&e.hatirlatma?` · ${u(e.hatirlatma)}`:""}${s.kombo>=3?`<span class="kombo">${y.alev}${s.kombo} doğru üst üste</span>`:""}</p>
        <h2 class="d-soru">${u(e.soru)}</h2>
        ${e.baglam?`<p class="muted small">${u(e.baglam)}</p>`:""}
        ${e.ipucu?`<p class="muted small d-ipucu">${u(e.ipucu)}</p>`:""}
        <div class="d-alan" id="d-alan"></div>
      </div>
      <footer class="d-alt" id="d-alt"><div class="d-alt-in"><button class="btn ghost" id="d-atla">Bilmiyorum</button><button class="btn kontrol" id="d-kontrol" disabled>Kontrol et</button></div></footer>`;const a=r("#d-alan");if(e.tur==="secim"||e.tur==="hata"||e.tur==="bosluk"){const i=e.secenekler.some(n=>n.length>34);a.innerHTML=`${e.kod?Z(e.kod,e.kodDili||"js",{numarali:e.tur==="hata"}):""}
        <div class="secenekler ${i?"tek":""} ${e.tur==="bosluk"?"token":""}">${e.secenekler.map((n,l)=>`<button class="sec" data-i="${l}" style="--i:${l}"><kbd>${l+1}</kbd><span>${u(n)}</span></button>`).join("")}</div>`,z(".sec",a).forEach(n=>n.onclick=()=>O(Number(n.dataset.i)))}else if(e.tur==="parsons"){a.innerHTML=`<ol class="p-cevap" id="p-cevap" aria-label="Cevabın"><li class="bosyer">Satırlara dokunarak buraya diz</li></ol>
        <div class="p-banka" id="p-banka">${e.parcalar.map((o,m)=>`<button class="p-satir" data-id="${o.id}" style="--i:${m}"><code>${u(o.metin)}</code></button>`).join("")}</div>`;const i=r("#p-cevap"),n=r("#p-banka"),l=()=>{const o=z(".p-satir",i);r(".bosyer",i).hidden=o.length>0,s.cevap=o.map(m=>e.parcalar.find(d=>d.id===m.dataset.id).metin),r("#d-kontrol").disabled=z(".p-satir",n).length>0};a.onclick=o=>{const m=o.target.closest(".p-satir");if(!m||s.kontrol)return;const d=m.getBoundingClientRect();if(m.parentElement===n?i.append(m):n.append(m),!E){const h=m.getBoundingClientRect();m.animate([{transform:`translate(${d.left-h.left}px, ${d.top-h.top}px)`},{transform:"none"}],{duration:260,easing:"cubic-bezier(.22,1,.36,1)"})}l()},l()}else if(e.tur==="eslestir"){a.innerHTML=`<div class="es"><div class="es-sol">${e.ciftler.map(([l],o)=>`<button class="es-b" data-sol="${u(l)}" style="--i:${o}">${u(l)}</button>`).join("")}</div>
        <div class="es-sag">${e.sag.map((l,o)=>`<button class="es-b mono" data-sag="${u(l)}" style="--i:${o+4}">${u(l)}</button>`).join("")}</div></div>`;let i=null;const n=[];a.onclick=l=>{const o=l.target.closest(".es-b");if(!o||o.classList.contains("tamam")||s.kontrol)return;if(o.dataset.sol!==void 0){z(".es-sol .es-b").forEach(d=>d.classList.remove("secili")),o.classList.add("secili"),i=o;return}if(!i){o.classList.add("ipucu"),setTimeout(()=>o.classList.remove("ipucu"),400);return}const m=e.ciftler.find(([d])=>d===i.dataset.sol)[1];o.dataset.sag===m?(i.classList.remove("secili"),i.classList.add("tamam"),o.classList.add("tamam"),n.push([i.dataset.sol,o.dataset.sag]),i=null,C("dogru"),n.length===e.ciftler.length&&(s.cevap=n,q(s.esHata<=1))):(s.esHata++,s.esYanlis.push([i.dataset.sol,o.dataset.sag,m]),C("yanlis"),[i,o].forEach(d=>{d.classList.remove("yanlis"),d.offsetWidth,d.classList.add("yanlis")}))},r("#d-kontrol").hidden=!0}r("#d-cik").onclick=ie,r("#d-atla").onclick=()=>q(!1,!0),r("#d-kontrol").onclick=()=>s.kontrol?se():q()}function O(e){if(s.kontrol)return;const t=s.ogeler[s.i];s.cevap=e,z(".sec").forEach(a=>a.classList.toggle("secili",Number(a.dataset.i)===e)),t.tur==="bosluk"&&r("#slot")&&(r("#slot").textContent=t.secenekler[e],r("#slot").classList.add("dolu")),r("#d-kontrol").disabled=!1}function q(e,t){if(!s||s.kontrol)return;const a=s.ogeler[s.i],i=e!==void 0?e:b.kontrol(a,s.cevap);s.kontrol=!0;const n=v().defter,l=P();if(i)s.dogru++,s.kombo++,s.maxKombo=Math.max(s.maxKombo,s.kombo),l.dogru++,l.kombo=Math.max(l.kombo,s.kombo),(n[a.anahtar]||s.tekrar)&&(n[a.anahtar]=b.leitner(n[a.anahtar],!0),s.tekrar&&l.tekrar++),C("dogru");else{s.yanlis++,s.kombo=0,s.can--,s.hatalar.set(a.anahtar,{o:a,cevap:t?null:s.cevap,es:s.esYanlis}),n[a.anahtar]=b.leitner(n[a.anahtar],!1),s.tekrarEdilen.has(a.anahtar)||(s.tekrarEdilen.add(a.anahtar),s.ogeler.push(a)),C("yanlis");const h=r(".d-can");h&&(h.classList.remove("kirildi"),h.offsetWidth,h.classList.add("kirildi"),r("b",h).textContent=s.can)}if(S(),(a.tur==="secim"||a.tur==="hata"||a.tur==="bosluk")&&(z(".sec").forEach(h=>{const k=Number(h.dataset.i);h.disabled=!0,k===a.dogru?h.classList.add("dogru"):k===s.cevap&&h.classList.add("yanlis")}),a.tur==="bosluk"&&r("#slot")&&(r("#slot").textContent=a.secenekler[a.dogru],r("#slot").classList.add(i?"ok":"duzeltildi"))),a.tur==="parsons"){const h=z("#p-cevap .p-satir"),k=h.map(c=>a.parcalar.find(p=>p.id===c.dataset.id).metin),g=new Set(b.yerlestir(k,a.dogru).kabul);h.forEach((c,p)=>c.classList.add(g.has(p)||k[p]===a.dogru[p]?"dogru":"yanlis"))}r(".d-bar i").style.width=_()*100+"%";const o=a.tur==="secim"||a.tur==="hata"||a.tur==="bosluk"?a.secenekler[a.dogru]:(a.tur==="parsons",null),m=["Harika!","Çok iyi!","Tam isabet!","Doğru!","Süper!"][s.dogru%5],d=r("#d-alt");d.className="d-alt "+(i?"iyi":"kotu"),d.innerHTML=`<div class="d-alt-in">
      <div class="sonuc-m" tabindex="0" role="region" aria-label="Sonuç ve açıklama"><span class="rozet">${i?y.tik:y.x}</span><div>
        <b>${i?s.kombo>=5&&s.kombo%5===0?`Üst üste ${s.kombo} doğru! +5 XP`:m:t?"Sorun değil, doğrusu:":"Doğru cevap:"}</b>
        ${!i&&o?`<p class="mono">${u(o)}</p>`:""}
        ${!i&&a.tur==="parsons"?`<pre class="kod mini"><code>${u(a.dogru.join(`
`))}</code></pre>`:""}
        ${!i&&!t?W(a,s.cevap,s.esYanlis):""}
        ${a.aciklama&&(!i||a.alt==="tahmin"||a.tur==="hata")?`<div class="nd-yer">${a.tur==="eslestir"?Q(a):`<p class="aciklama">${J(a.aciklama)}</p>`}</div>`:""}
      </div></div>
      <button class="btn kontrol" id="d-devam">${s.can<=0?"Bitir":"Devam"}</button></div>`,(a.alt==="tahmin"||a.tur==="hata"||!i&&(a.tur==="bosluk"||a.tur==="hata"||a.yanlisNeden))&&te(r("#d-alt .nd-yer"),a,i||t?-1:s.cevap),!i&&a.tur==="parsons"&&ee(r("#d-alt .nd-yer"),a),r("#d-devam").onclick=se,r("#d-devam").focus({preventScroll:!0})}function W(e,t,a){if(e.tur==="eslestir")return(a||[]).slice(0,4).map(([n,l,o])=>`<p class="fark-s">“${u(n)}” için <code>${u(l)}</code> seçtin, doğrusu <code>${u(o)}</code>.</p>`).join("");const i=e.tur==="parsons"&&Array.isArray(t)&&b.siraFarki(t,e.dogru);return i?`<p class="fark-s">İlk fark ${i.no}. satırda: oraya <code>${u(i.konan.trim()||"boş")}</code> koydun, <code>${u(i.dogrusu.trim())}</code> gelmeliydi.${J(b.siraNeden(t,e.dogru)).replace(/^(?=.)/," ")}</p>`:""}const J=e=>u(e).replace(/`([^`]+)`/g,"<code>$1</code>"),Q=e=>`<ul class="cift">${e.ciftler.map(([t,a])=>`<li><span>${u(t)}</span><code>${u(a)}</code></li>`).join("")}</ul>`;async function ee(e,t){try{if(await Promise.all([x("neden"),x("ifade")]),!e||!e.isConnected)return;const a=window.KD_NEDEN.ornekHtml(t.dogru.join(`
`),t.kodDili,window.KD_IFADE);a&&e.insertAdjacentHTML("beforeend",a.replace("Örnek satır satır ne yapıyor?","Satır satır ne yapıyor?"))}catch{}}function ue({o:e,cevap:t,es:a},i){const n=e.secenekler&&e.dogru!==void 0,l=e.tur==="parsons",o=(k,g,c)=>`<div class="${c}"><dt>${k}</dt><dd>${g}</dd></div>`,m=k=>`<pre class="kod mini"><code>${u(k.join(`
`))}</code></pre>`,d=t==null?"Bilmiyorum dedin":n?u(e.secenekler[t]):l?m(t):"",h=n?u(e.secenekler[e.dogru]):l?m(e.dogru):"";return`<li class="hk"><h4>${i+1}. ${u(e.soru)}</h4>${e.kod?Z(e.kod,e.kodDili||"js",{numarali:e.tur==="hata"}):""}
      ${n||l?`<dl class="hk-cevap">${o("Senin cevabın",d,"yanlis")}${o("Doğrusu",h,"dogru")}</dl>`:""}
      ${W(e,t,a)}<div class="nd-yer" data-hk="${i}">${e.tur==="eslestir"&&(a||[]).length?"":e.tur==="eslestir"?Q(e):`<p class="aciklama">${u(e.aciklama||"")}</p>`}</div></li>`}const ke=e=>/^c\d/.test(e.id)?["sik-c","kart-c"]:/^py/.test(e.id)?["sik-py","kart-py"]:[+e.id.slice(1)>30?"sik-js2":"sik-js","kart-js"],ae=e=>Promise.all([...new Set(e.flatMap(ke))].map(t=>x(t).catch(()=>{}))),K=new Map,x=e=>(K.has(e)||K.set(e,new Promise((t,a)=>{const i=document.createElement("script");i.src=$.adres(`assets/js/${e}.js`),i.onload=t,i.onerror=()=>{K.delete(e),a(new Error(e))},document.head.append(i)})),K.get(e));async function te(e,t,a){const i=String(t.anahtar).replace(/^tahmin:/,"");if(e)try{if(t.alt!=="tahmin"){await Promise.all([x("neden"),t.tur==="hata"&&x("ifade")]);const l=t.tur==="hata"&&a>=0&&a!==t.dogru&&String(t.secenekler[a]).replace(/^\d+\. satır: /,"");e.isConnected&&(e.innerHTML=window.KD_NEDEN.kart({kod:t.tur==="bosluk"?t.kod:"",dil:t.kodDili,beklenen:t.secenekler[t.dogru],sectigi:t.secenekler[a],yanlis:l?window.KD_NEDEN.dogruSatir(l,t.kodDili,window.KD_IFADE):(t.yanlisNeden||[])[a],adim:t.adim,bozuk:t.bozuk,duzgun:t.duzgun,neden:t.aciklama}));return}await Promise.all([x("neden"),x(/^c\d/.test(i)?"acilim-c":/^py/.test(i)?"acilim-py":+i.slice(1)>30?"acilim-js2":"acilim-js")]);const n=(window.KD_ACILIM[i]||{}).t;if(!n||!e.isConnected)return;e.innerHTML=window.KD_NEDEN.kart({adim:n.adim,yanlis:n.yanlis[a],neden:t.aciklama})}catch{}}function se(){if(!s)return;if(s.can<=0)return ne(!1);if(s.i++,s.i>=s.ogeler.length)return ne(!0);const e=r("#d-govde");e&&!E?(e.classList.add("cikis"),setTimeout(X,160)):X()}function ne(e){const t=Math.round((Date.now()-s.bas)/1e3),a=s.dogru+s.yanlis,i=a?Math.round(s.dogru/a*100):0;let n=0;if(e){n=s.dogru*2+Math.floor(s.maxKombo/5)*5+(s.tekrar||s.faz&&D(s.faz)?5:10)+(s.yanlis===0?5:0),f.addXP(n);const k=P();if(k.ders++,s.yanlis===0&&k.kusursuz++,s.faz){const g=v().dersler[s.faz.id]||{tamam:0,yildiz:0,enIyi:0},c=i>=90?3:i>=75?2:1;v().dersler[s.faz.id]={tamam:g.tamam+1,yildiz:Math.max(g.yildiz,c),enIyi:Math.max(g.enIyi,i),son:Date.now()},$.bkt&&$.bkt.observe(s.faz.id,i>=75,.4)}S(),C("bitti")}const l=i>=90?3:i>=75?2:1,o=[...s.hatalar.values()],m=[...s.hatalar.keys()].filter(k=>b.anahtarDersi(k,M));r("#ders").innerHTML=`
      <div class="son ${e?"":"kayip"}">
        ${e&&!E?`<div class="konfeti" aria-hidden="true">${Array.from({length:28},(k,g)=>`<i style="--x:${g*37%100}%;--d:${g%7*70}ms;--r:${g*53%360}deg;--c:${["var(--marker)","var(--pass)","var(--link)","#ff8fb7"][g%4]}"></i>`).join("")}</div>`:""}
        <p class="kicker">${e?s.tekrar?"Tekrar tamam":"Ders tamam":"Canların bitti"}</p>
        <h2>${e?s.yanlis===0?"Kusursuz!":i>=75?"Çok iyi iş çıkardın.":"Bitirdin.":"Bu sefer olmadı, sorun değil."}</h2>
        ${e&&!s.tekrar?`<div class="son-yildiz">${[1,2,3].map(k=>`<span class="${k<=l?"on":""}" style="--i:${k}">${y.yildiz}</span>`).join("")}</div>`:""}
        <div class="son-kutular">
          <div class="sk xp"><small>Kazanılan XP</small><b data-say="${n}">0</b></div>
          <div class="sk"><small>Doğru oranı</small><b>%${i}</b></div>
          <div class="sk"><small>Üst üste doğru</small><b>${s.maxKombo}</b></div>
          <div class="sk"><small>Süre</small><b>${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}</b></div>
        </div>
        <div class="son-btn">${e?"":'<button class="btn" id="tekrar-dene">Dersi baştan dene</button>'}${m.length?'<button class="btn" id="son-tekrar">Yanlışlarımı yeniden çöz</button>':""}<button class="btn kontrol" id="son-devam">Devam</button></div>
        ${o.length?`<section class="son-hata"><h3>Yanlış yaptığın ${o.length} soru</h3><p class="muted small">Acele etme. Önce nedenini oku, sonra yeniden çöz.</p><ol>${o.map(ue).join("")}</ol></section>`:""}
      </div>`;const d=r("[data-say]");if(d){const k=Number(d.dataset.say),g=performance.now(),c=p=>{const L=Math.min(1,(p-g)/900);d.textContent="+"+Math.round(k*(1-Math.pow(1-L,3))),L<1&&!E?requestAnimationFrame(c):d.textContent="+"+k};requestAnimationFrame(c)}const h=s.faz;o.forEach(({o:k,cevap:g},c)=>{const p=r(`[data-hk="${c}"]`);k.secenekler?te(p,k,g??-1):k.tur==="parsons"&&ee(p,k)}),r("#son-tekrar")&&(r("#son-tekrar").onclick=()=>{T(),setTimeout(()=>U(m.slice(0,10)),300)}),r("#son-devam").onclick=T,r("#son-devam").focus(),r("#tekrar-dene")&&(r("#tekrar-dene").onclick=()=>{T(),h&&setTimeout(()=>Y(b.dersUret(h,{mufredat:M,rehber:A,tohum:Date.now()%9973}),{faz:h}),300)})}function ie(){if(!s||s.dogru+s.yanlis===0)return T();const e=document.createElement("div");e.className="cikis-sor",e.innerHTML='<div class="cs-kart"><h3>Dersten çıkılsın mı?</h3><p class="muted">Bu dersteki ilerlemen kaydedilmez; yanlışların hata defterinde kalır.</p><div class="row"><button class="btn kontrol" id="cs-kal">Devam et</button><button class="btn ghost" id="cs-cik">Çık</button></div></div>',r("#ders").append(e),r("#cs-kal").onclick=()=>e.remove(),r("#cs-cik").onclick=T,r("#cs-kal").focus()}addEventListener("keydown",e=>{if(!s||e.target.tagName==="INPUT")return;const t=s.ogeler[s.i];if(/^[1-9]$/.test(e.key)&&t&&t.secenekler&&!s.kontrol&&Number(e.key)<=t.secenekler.length)O(Number(e.key)-1),e.preventDefault();else if(e.key==="Enter"){if(r(".cikis-sor"))return;const a=r("#d-devam"),i=r("#d-kontrol"),n=r("#son-devam");n?n.click():a?a.click():i&&!i.disabled&&!i.hidden&&i.click(),e.preventDefault()}else e.key==="Escape"&&(r(".cikis-sor")?r(".cikis-sor").remove():ie())}),r("#ses").onclick=()=>{v().ses=!v().ses,S(),H(),v().ses&&C("dogru")},r("#tema").onclick=()=>{const e=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=e,f.state.prefs.theme=e,S()},$.hesap&&$.hesap.ben().then(e=>e&&$.hesap.esitle()).then(e=>{e&&(H(),j(),I())}).catch(()=>{}),H(),j(),I()})();
;
/* assets/js/gecis.js */
(function(){const c=matchMedia("(prefers-reduced-motion: reduce)").matches;try{sessionStorage.getItem("kd-gecis")&&(sessionStorage.removeItem("kd-gecis"),document.documentElement.classList.add("varis"))}catch{}function r(e,t){const i=e.getAttribute("href");if(!i||e.hasAttribute("aria-current")&&/index\.html$|^#$/.test(i)&&!/rehber|pratik/.test(location.pathname)||t.metaKey||t.ctrlKey||t.shiftKey||t.button===1||c||e.classList.contains("js-warp"))return;t.preventDefault();const a=/index\.html/.test(i)||i==="./",n=e.getBoundingClientRect(),s=document.createElement("div");s.className="gecis "+(a?"quagen":"nextgen"),s.style.setProperty("--gx",n.left+n.width/2+"px"),s.style.setProperty("--gy",n.top+n.height/2+"px"),s.innerHTML=`<div class="gecis-ic"><span class="kam-av" aria-hidden="true"><b></b><b></b></span><div class="gecis-ad">${a?"QUAGEN":"NextGen"}</div><div class="gecis-alt">${a?"Tanışma ve bilgi":"Dersler, Pratik, Kütüphane"}</div><div class="gecis-cizgi"><i></i></div></div>`,document.body.append(s),requestAnimationFrame(()=>requestAnimationFrame(()=>s.classList.add("ac")));try{sessionStorage.setItem("kd-gecis","1")}catch{}setTimeout(()=>location.href=i,320)}document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest(".dunya a, .quagen-don, .ng-git");t&&r(t,e)}),addEventListener("pageshow",e=>{e.persisted&&document.querySelectorAll(".gecis").forEach(t=>t.remove())})})();
;
/* assets/js/pwa.js */
(function(){"use strict";window.QUAGEN_STATIK&&"serviceWorker"in navigator&&window.isSecureContext&&addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").catch(()=>{})});let e=null;const n=()=>{if(e||!document.body)return;if(!document.getElementById("kd-pwa-stil")){const t=document.createElement("style");t.id="kd-pwa-stil",t.textContent=".kd-cevrimdisi{position:fixed;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:10px;width:max-content;max-width:min(calc(100vw - 32px),420px);box-sizing:border-box;padding:10px 16px;border-radius:980px;background:#1d1d1f;color:#f5f5f7;font:500 13px/1.35 -apple-system,BlinkMacSystemFont,'Inter',sans-serif;box-shadow:0 0 0 1px rgba(210,210,215,.35),0 18px 40px -18px rgba(0,0,0,.6)}.kd-cevrimdisi.kucuk{pointer-events:none;padding:7px 13px;bottom:max(8px,env(safe-area-inset-bottom))}.kd-cevrimdisi i{flex:none;width:8px;height:8px;border-radius:50%;background:#d2d2d7}@media (prefers-reduced-motion:no-preference){.kd-cevrimdisi{animation:kd-cd-gir .25s ease-out}}@keyframes kd-cd-gir{from{opacity:0;transform:translate(-50%,8px)}}",document.head.appendChild(t)}e=document.createElement("div"),e.className="kd-cevrimdisi",e.setAttribute("role","status"),e.innerHTML='<i aria-hidden="true"></i><span>Çevrimdışısın. İlerlemen bu cihazda saklanıyor; bağlanınca eşitlenir.</span>',document.body.appendChild(e);const d=e;setTimeout(()=>{d.lastChild.textContent="Çevrimdışı",d.classList.add("kucuk")},7e3)},a=()=>{e&&(e.remove(),e=null)};addEventListener("offline",n),addEventListener("online",a);const i=()=>{navigator.onLine===!1&&n()};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i):i()})();
;