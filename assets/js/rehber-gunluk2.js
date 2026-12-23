(function(){const i=window.KD_GUNLUK=window.KD_GUNLUK||{},a=String.raw,e=(n,r,l,t)=>{i[n]={ne:r,zaman:l,hata:t}};e("kosul","Programa karar verdirir: “Yağmur yağıyorsa şemsiye al, yağmıyorsa alma.” Soru doğruysa bir yol, değilse öteki yol çalışır; ikisi birden çalışmaz.",["Not 50'den büyükse “geçti” yazdırırken","Şifre yanlışsa uyarı verirken","Kullanıcı 18 yaşından küçükse başka bir sayfa gösterirken"],{js:[a`let yas = 15;
if (yas = 18) console.log("on sekiz"); // yazar!`,a`let yas = 15;
if (yas === 18) console.log("on sekiz"); // yazmaz`,"Tek `=` “değerini 18 yap” demektir; sormaz, değiştirir. Eşit mi diye sormak için `===` yaz."],py:[a`not_ = 90
if not_ >= 50:
    print("geçti")
if not_ >= 85:
    print("pekiyi")  # ikisi de yazar`,a`not_ = 90
if not_ >= 85:
    print("pekiyi")
elif not_ >= 50:
    print("geçti")  # yalnızca pekiyi`,"Ayrı iki `if` ayrı iki sorudur, ikisi de sorulur. Yalnızca biri çalışsın istiyorsan `elif` kullan ve en zor koşulu en üste koy."],c:[a`if (yas >= 18);
    printf("reşit");`,a`if (yas >= 18)
    printf("reşit");`,"`if` satırının sonundaki noktalı virgül “hiçbir şey yapma ve bitir” demektir. Alttaki satır koşuldan kopar ve her durumda çalışır."],sql:[a`SELECT ad, IF puan >= 80 THEN 'iyi' END
FROM ogrenciler;`,a`SELECT ad,
  CASE WHEN puan >= 80 THEN 'iyi' ELSE 'orta' END
FROM ogrenciler;`,"SQL sorgusunun içinde karar `CASE WHEN … THEN … ELSE … END` ile verilir. `END` yazmayı da unutma."]}),e("coklu-secim","Asansör düğmeleri gibidir: 1'e basarsan birinci kat, 2'ye basarsan ikinci kat. Tek bir değere bakıp birçok yoldan birini seçer; uzun `if` zincirinden daha okunur olur.",["Menüde seçilen numaraya göre işlem yaparken","Gün numarasını gün adına çevirirken","Bir oyunda basılan tuşa göre hareket ederken"],{js:[a`switch (1) {
  case 1: console.log("bir");
  case 2: console.log("iki"); // bu da yazar
}`,a`switch (1) {
  case 1: console.log("bir"); break;
  case 2: console.log("iki"); break;
}`,"Eşleşen yere girince program aşağı akmaya devam eder. `break` “buradan çık” demektir; her seçeneğin sonuna yaz."],py:[a`gun = 9
match gun:
    case 1: print("Pazartesi")
# hiçbir şey yazmaz`,a`gun = 9
match gun:
    case 1: print("Pazartesi")
    case _: print("Böyle bir gün yok")`,"Hiçbir seçenek uymazsa Python sessizce geçer. `case _` “geri kalan her şey” demektir; beklenmeyen değerleri yakalar."],c:[a`switch (ad) {
    case "ali": puts("merhaba");
}`,a`if (strcmp(ad, "ali") == 0)
    puts("merhaba");`,"C'de `switch` yalnızca tam sayılarla ve tek harflerle çalışır. Yazılar için `if` ve `strcmp` kullan."]}),e("for-dongusu","Aynı işi belli sayıda tekrarlar. “10 şınav çek” gibi: kaçıncıda olduğunu sayan bir sayaç vardır ve son sayıya gelince durur.",["1'den 10'a kadar yazdırırken","Listedeki her öğrenciye aynı işlemi yaparken","Çarpım tablosu hazırlarken"],{js:[a`const l = ["a", "b"];
for (const x in l) console.log(x); // 0, 1`,a`const l = ["a", "b"];
for (const x of l) console.log(x); // a, b`,"`in` sıra numaralarını, `of` elemanların kendisini verir. Listenin içindekiler için `of` kullan."],py:[a`for i in range(1, 5):
    print(i)  # 1 2 3 4`,a`for i in range(1, 6):
    print(i)  # 1 2 3 4 5`,"`range` son sayıya gelmeden durur. 5 de yazılsın istiyorsan bitişe 6 yazmalısın."],c:[a`for (int i = 0; i < 3; i++);
    printf("merhaba\n"); // 1 kez`,a`for (int i = 0; i < 3; i++)
    printf("merhaba\n"); // 3 kez`,"`for` satırının sonundaki `;` boş bir gövde demektir: döngü boşa döner, alttaki satır yalnızca bir kez çalışır."]}),e("while-dongusu","“Bardak dolana kadar su koy.” Kaç kez tekrarlanacağını önceden bilmezsin; bir koşul doğru kaldıkça sürer. Koşulu bozacak bir şeyi içeride yapmazsan hiç durmaz.",["Kullanıcı doğru şifreyi girene kadar sorarken","Oyun bitene kadar turları döndürürken","Sayıyı 0 olana kadar bölerken"],{js:[a`let i = 0;
while (i < 3) {
  console.log(i);
} // hiç bitmez`,a`let i = 0;
while (i < 3) {
  console.log(i);
  i++;
}`,"`i` hiç artmazsa hep 0 kalır, koşul hep doğrudur ve sayfa donar. Döngünün içinde bitişe yaklaştıran bir satır olmalı."],py:[a`cevap = "evet"
while cevap == "evet":
    print("devam")`,a`cevap = "evet"
while cevap == "evet":
    print("devam")
    cevap = input()`,"Koşuldaki değer içeride hiç değişmezse döngü sonsuza kadar döner. Her turda yeni cevabı sor."],c:[a`int i = 3;
while (i = 1) i--;`,a`int i = 3;
while (i > 1) i--;`,"`i = 1` soru değil atamadır; sonucu 1 olduğu için hep “doğru” sayılır ve döngü bitmez. Karşılaştırma işareti kullan."]}),e("dongu-kirma","`break` “aradığımı buldum, bakmayı bırak” demektir; döngüden tamamen çıkar. `continue` ise “bunu geç, sıradakine bak” der; döngü sürer.",["Aranan kişi bulununca kalanlara boşuna bakmamak için","Boş satırları atlayıp devam ederken","Kullanıcı “çık” yazınca döngüyü bitirirken"],{js:[a`[1, 2, 3].forEach((x) => {
  if (x === 2) break;
});`,a`for (const x of [1, 2, 3]) {
  if (x === 2) break;
  console.log(x); // 1
}`,"`forEach` gerçek bir döngü değildir, içinde `break` yazılamaz. Ortada durman gerekiyorsa `for…of` kullan."],py:[a`i = 0
while i < 3:
    if i == 1:
        continue
    i += 1  # 1'de takılır`,a`i = 0
while i < 3:
    i += 1
    if i == 1:
        continue
    print(i)  # 2 3`,"`continue` altındaki satırları atlar; artırma satırı da atlanırsa `i` hep 1 kalır ve döngü bitmez. Artırmayı önce yap."],c:[a`for (int i = 0; i < 3; i++)
    for (int j = 0; j < 3; j++)
        if (j == 1) break; // dıştaki sürer`,a`int dur = 0;
for (int i = 0; i < 3 && !dur; i++)
    for (int j = 0; j < 3; j++)
        if (j == 1) { dur = 1; break; }`,"`break` yalnızca en içteki döngüden çıkarır. İkisinden birden çıkmak için bir işaret değişkeni tut."]}),e("kosullu-ifade","Kısa bir if-else'i tek satıra sığdırır: “Hava soğuksa mont, değilse tişört.” Yalnızca iki değerden birini seçerken kullan; uzarsa okunmaz olur.",["Düğmenin üstüne “Açık” ya da “Kapalı” yazdırırken","Değer boşsa yerine “yok” yazdırırken","İki sayıdan büyüğünü seçerken"],{js:[a`const yas = 20;
const y = yas >= 18 ? "yetişkin";`,a`const yas = 20;
const y = yas >= 18 ? "yetişkin" : "çocuk";`,"İki yol da yazılmalıdır: soru işareti “öyleyse”, iki nokta “değilse” demektir. İkinciyi yazmazsan `SyntaxError` alırsın."],py:[a`yas = 20
y = yas >= 18 ? "yetişkin" : "çocuk"`,a`yas = 20
y = "yetişkin" if yas >= 18 else "çocuk"`,"Python'da soru işareti kullanılmaz. Cümle gibi yazılır: “yetişkin, eğer 18'den büyükse, değilse çocuk”."],c:[a`printf("%s", yas >= 18 ? "yetişkin" : 0);`,a`printf("%s", yas >= 18 ? "yetişkin" : "çocuk");`,"İki yol da aynı türden bir değer vermeli. `%s` yazı bekler; 0 gelirse olmayan bir yazıyı okumaya çalışır."]}),e("fonksiyon","Yemek tarifi gibidir: bir kez yazarsın, istediğin kadar kullanırsın. Tarifi yazmak yemeği pişirmez; adını söyleyip çağırınca pişer. Malzemeleri de parantez içinde verirsin.",["Aynı satırları üçüncü kez yazdığını fark ettiğinde","Uzun bir programı adları olan küçük parçalara bölerken","KDV hesabı gibi bir kuralı tek yerde tutmak için"],{js:[a`function selam() { console.log("merhaba"); }
selam; // hiçbir şey olmaz`,a`function selam() { console.log("merhaba"); }
selam(); // merhaba`,"Parantezsiz ad yalnızca tarifin kendisini gösterir. Çalıştırmak için parantez aç ve kapat."],py:[a`def topla(a, b):
print(a + b)`,a`def topla(a, b):
    print(a + b)

topla(2, 3)  # 5`,"Python hangi satırların fonksiyona ait olduğunu soldaki boşluktan anlar. Gövdeyi dört boşluk içeri al, yoksa `IndentationError` gelir."],c:[a`int main(void) { printf("%d", topla(2, 3)); }
int topla(int a, int b) { return a + b; }`,a`int topla(int a, int b) { return a + b; }
int main(void) { printf("%d", topla(2, 3)); }`,"C dosyayı yukarıdan aşağı okur; `main`'e geldiğinde `topla`'yı henüz görmemiştir. Fonksiyonu üste yaz ya da üste yalnızca ilk satırını ekle."]}),e("return","Fonksiyonun sana cevabı geri vermesidir. Birini markete yollarsın; `return` getirdiği poşettir. `print` ise yalnızca ekrana yazar, sana bir şey vermez. İkisi en çok karıştırılan konudur.",["Hesabın sonucunu başka bir hesapta kullanacaksan","Koşul sağlanmıyorsa fonksiyondan erken çıkarken","Fonksiyonu test edilebilir yapmak için"],{js:[a`function topla(a, b) { a + b; }
console.log(topla(2, 3)); // undefined`,a`function topla(a, b) { return a + b; }
console.log(topla(2, 3)); // 5`,"Hesap yapıldı ama kimseye verilmedi. `return` yazmazsan fonksiyon `undefined`, yani “bir şey yok” döndürür."],py:[a`def topla(a, b):
    print(a + b)
x = topla(2, 3)
print(x * 2)`,a`def topla(a, b):
    return a + b
x = topla(2, 3)
print(x * 2)  # 10`,"`print` sonucu ekrana yazar, `x`'e koymaz; `x` boş (`None`) kalır ve çarpma hata verir. Sonucu kullanacaksan `return` et."],c:[a`int *yap(void) {
    int x = 5;
    return &x;
}`,a`int yap(void) {
    int x = 5;
    return x;
}`,"Fonksiyon bitince içindeki `x` silinir; adresini verirsen silinmiş bir yeri göstermiş olursun. Değerin kendisini döndür."]}),e("varsayilan-parametre","Kahve siparişinde bir şey söylemezsen “orta şekerli” gelmesi gibidir. Bilgi verilmezse önceden belirlenen değer kullanılır, verilirse seninki geçerli olur.",["Çoğu zaman aynı kalan bir ayarı her seferinde yazmamak için","İsim verilmezse “misafir” demek için","Eski kodu bozmadan fonksiyona yeni bir seçenek eklerken"],{js:[a`function selam(ad) { return "Merhaba " + ad; }
console.log(selam()); // Merhaba undefined`,a`function selam(ad = "misafir") { return "Merhaba " + ad; }
console.log(selam()); // Merhaba misafir`,"Verilmeyen bilgi `undefined` olur ve ekrana öyle yazılır. Parantezin içinde `=` ile yedek değeri belirt."],py:[a`def ekle(x, l=[]):
    l.append(x)
    return l
ekle(1)
print(ekle(2))  # [1, 2]`,a`def ekle(x, l=None):
    if l is None:
        l = []
    l.append(x)
    return l
ekle(1)
print(ekle(2))  # [2]`,"Varsayılan liste yalnızca bir kez, fonksiyon tanımlanırken yapılır ve her çağrı aynı listeyi kullanır. `None` koyup listeyi içeride yarat."]}),e("anonim-fonksiyon","Adı olmayan küçük bir fonksiyondur. Bir kez kullanacağın kısa bir not gibi: ad verip saklamak yerine tam gereken yere yazarsın.",["Listeyi neye göre sıralayacağını söylerken","Düğmeye tıklanınca ne olacağını yazarken","map ve filter içinde kısa bir kural verirken"],{js:[a`setTimeout(console.log("bitti"), 1000); // hemen yazar`,a`setTimeout(() => console.log("bitti"), 1000); // 1 sn sonra`,"Parantezle yazınca iş hemen yapılır ve geriye bekletecek bir şey kalmaz. Başına `() =>` koyarsan “sonra yapılacak iş” olarak verirsin."],py:[a`f = lambda x: return x * 2`,a`f = lambda x: x * 2
print(f(3))  # 6`,"`lambda` tek bir hesap yazar ve sonucunu kendiliğinden döndürür; içine `return` konmaz. Daha uzun bir iş için `def` kullan."],c:[a`qsort(d, n, sizeof(int), (a, b) => a - b);`,a`int artan(const void *a, const void *b) {
    return *(const int *)a - *(const int *)b;
}
qsort(d, n, sizeof(int), artan);`,"C'de adsız fonksiyon yoktur. Küçük bir fonksiyon yazar, parantezsiz adını verirsin."]}),e("ozyineleme","Fonksiyonun kendini çağırmasıdır. İç içe kutular gibi: kutuyu açarsın, içinden küçük bir kutu çıkar, onu da açarsın. En küçük kutuda durman gerekir; durma kuralı yoksa sonu gelmez.",["Klasörün içindeki klasörleri dolaşırken","Faktöriyel gibi kendisiyle tanımlanan hesaplarda","Aile ağacı ya da yorumlara verilen cevaplar gibi iç içe yapılarda"],{js:[a`const f = (n) => n * f(n - 1);
f(3);`,a`const f = (n) => (n <= 1 ? 1 : n * f(n - 1));
console.log(f(3)); // 6`,"Durma kuralı yok: 3, 2, 1, 0, -1… diye sürer ve “Maximum call stack size exceeded” hatası gelir. En küçük durumun cevabını doğrudan ver."],py:[a`def f(n):
    if n <= 1:
        return 1
    n * f(n - 1)
print(f(2))  # None`,a`def f(n):
    if n <= 1:
        return 1
    return n * f(n - 1)
print(f(2))  # 2`,"Alttaki kutudan gelen cevabı yukarı taşımak gerekir. İkinci `return` yazılmazsa sonuç yolda kaybolur."],c:[a`int f(int n) {
    if (n == 1) return 1;
    return n * f(n - 1);
} // f(0) durmaz`,a`int f(int n) {
    if (n <= 1) return 1;
    return n * f(n - 1);
}`,"`f(0)` çağrılırsa 1'e hiç uğramadan eksiye iner ve program çöker. Durma koşulunu `<=` ile geniş tut."]}),e("degisken","Üstünde etiketi olan bir kutudur: içine bir değer koyarsın, adını söyleyince içindekini alırsın. Yeni bir değer koyarsan eskisi gider.",["Kullanıcının adını sonra kullanmak üzere saklarken","Oyunda puanı tutarken","Uzun bir hesabı anlaşılır parçalara bölerken"],{js:[a`const puan = 0;
puan = puan + 1;`,a`let puan = 0;
puan = puan + 1;`,"`const` “bu kutu bir daha değişmeyecek” demektir ve hata verir. Değeri değişecekse `let` kullan."],py:[a`5 = x`,a`x = 5`,"`=` burada eşitlik değil, “sağdakini soldaki kutuya koy” demektir. Bu yüzden kutunun adı hep solda durur."],c:[a`int x;
printf("%d", x);`,a`int x = 0;
printf("%d", x);`,"C yeni kutuyu temizlemez, içinde rastgele bir sayı olabilir. Kullanmadan önce mutlaka bir değer ver."]}),e("sabit","Bir kez yazılır, bir daha değişmez: pi sayısı ya da KDV oranı gibi. Yanlışlıkla değiştirmeni önler ve kodu okuyana “buna dokunma” der.",["KDV oranı, en fazla deneme hakkı gibi kurallarda","Aynı sayıyı birçok yere yazmak yerine tek yerde tutarken","Değişmemesi gereken ayarlarda"],{js:[a`const KDV;
KDV = 0.2;`,a`const KDV = 0.2;`,"Sabit kutuya sonradan değer konamaz; değeri tanımlandığı satırda vermelisin."],py:[a`from typing import Final
KDV: Final = 0.2
KDV = 0.5  # Python durdurmaz`,a`KDV = 0.2  # büyük harf: değiştirme
fiyat = 100 * (1 + KDV)`,"Python'da gerçek sabit yoktur; büyük harf, programcılar arasındaki “buna dokunma” anlaşmasıdır. Kurala sen uyarsın."],c:[a`#define KDV 0.2;
double f = 100 * KDV + 5;`,a`#define KDV 0.2
double f = 100 * KDV + 5;`,"`#define` satırı aynen yapıştırılır, noktalı virgülüyle birlikte. Hesap ortasından bölünür. Sonuna `;` koyma."]}),e("tur-ogrenme","Elindeki değerin sayı mı, yazı mı, liste mi olduğunu söyler. Ekranda ikisi de 5 görünür; ama biri sayı, öteki yazı olabilir. Beklemediğin bir sonuçta ilk bakılacak yer burasıdır.",["“Neden 5 + 3 = 53 oldu?” diye şaşırdığında","Kullanıcıdan gelen değer sayı mı denetlerken","Boş mu, liste mi ayırt ederken"],{js:[a`console.log(typeof [1, 2]); // object`,a`console.log(Array.isArray([1, 2])); // true`,"`typeof` listeler için de “object” der, işine yaramaz. Liste mi diye `Array.isArray` ile sor."],py:[a`x = 5
if type(x) == "int":
    print("sayı")`,a`x = 5
if isinstance(x, int):
    print("sayı")  # sayı`,'`type(x)` bir yazı değil, türün kendisini verir; `"int"` yazısıyla hiç eşleşmez. `isinstance` ile sor.'],c:[a`int x = 5;
printf("%s", typeof(x));`,a`int x = 5;
printf("%zu", sizeof(x)); // çoğu bilgisayarda 4`,"C'de tür yalnızca derlerken bilinir, çalışırken yazdırılamaz. Kaç bayt yer kapladığını `sizeof` ile öğrenebilirsin."]}),e("bos-deger","“Henüz bilinmiyor” ya da “böyle bir şey yok” demenin yoludur. 0 ve boş yazıdan farklıdır: cebinde 0 lira olması başka, cebinde ne olduğunu bilmemek başkadır.",["Kullanıcı telefonunu yazmadıysa","Arama sonucu bulunamadığında","Sınava girmeyen öğrencinin notunda: 0 değil, boş"],{js:[a`const puan = 0;
console.log(puan || "yok"); // yok`,a`const puan = 0;
console.log(puan ?? "yok"); // 0`,"`||` 0'ı da boş sayar ve gerçek bir puanı siler. `??` yalnızca değer hiç yoksa yedeğe geçer."],py:[a`x = None
print(x.upper())`,a`x = None
if x is not None:
    print(x.upper())`,"`None`'ın üstünde işlem yapılamaz, `AttributeError` gelir. Kullanmadan önce boş mu diye bak."],c:[a`int *p = NULL;
printf("%d", *p);`,a`int *p = NULL;
if (p != NULL) printf("%d", *p);`,"`NULL` hiçbir yeri göstermeyen adrestir; oraya bakmaya kalkarsan program çöker. Önce denetle."],sql:[a`SELECT * FROM ogrenciler
WHERE puan <> 90; -- Deniz gelmez`,a`SELECT * FROM ogrenciler
WHERE puan <> 90 OR puan IS NULL;`,"Deniz'in puanı bilinmiyor; “90'dan farklı mı?” sorusunun cevabı da bilinmiyor olur ve satır elenir. Boşları ayrıca iste."]}),e("hata-yakalama","Emniyet kemeri gibidir: kazayı önlemez ama programın tamamen durmasını engeller. “Bunu dene; olmazsa şunu yap” dersin ve kullanıcıya anlaşılır bir ileti gösterirsin.",["Kullanıcı sayı yerine harf yazabilecekse","Dosya yerinde olmayabilecekse","İnternetten veri çekerken bağlantı kopabilecekse"],{js:[a`try {
  JSON.parse("bozuk");
} catch (e) {}`,a`try {
  JSON.parse("bozuk");
} catch (e) {
  console.log("Okunamadı:", e.message);
}`,"Boş `catch` hatayı halının altına süpürür; program yanlış çalışır ama nedenini bulamazsın. En azından iletiyi yazdır."],py:[a`try:
    x = int(input())
except:
    print("hata")`,a`try:
    x = int(input())
except ValueError:
    print("Lütfen sayı yaz")`,"Türü yazılmamış `except` her şeyi yakalar; kendi yazım yanlışını bile gizler. Beklediğin hatanın adını yaz."],c:[a`FILE *f = fopen("a.txt", "r");
fgetc(f);`,a`FILE *f = fopen("a.txt", "r");
if (f == NULL) { perror("a.txt"); return 1; }
fgetc(f);`,"C'de `try` yoktur; işlevler sorunu geri verdikleri değerle bildirir. Dosya açılmazsa `NULL` gelir; bakmadan kullanırsan program çöker."]}),e("hata-firlatma","Yanlış bir şey geldiğinde kırmızı kart göstermektir. Program sessizce yanlış sonuç üretmek yerine durur ve neyin yanlış olduğunu söyler.",["Yaş eksi bir sayı geldiğinde","Hesapta yeterli para yokken çekim istenirse","Fonksiyonunu yanlış kullanan kişiye neyi düzelteceğini söylerken"],{js:[a`throw "yaş eksi olamaz";`,a`throw new Error("yaş eksi olamaz");`,"Düz yazı fırlatırsan hatanın hangi satırda çıktığı bilgisi kaybolur. `new Error` o bilgiyi de taşır."],py:[a`def yas_al(y):
    if y < 0:
        return "hata"
    return y`,a`def yas_al(y):
    if y < 0:
        raise ValueError("yaş eksi olamaz")
    return y`,"“hata” yazısını döndürürsen çağıran onu yaş sanıp hesaba katabilir. `raise` işi orada durdurur ve gözden kaçmaz."]}),e("ekrana-yazdirma","Programın seninle konuşmasıdır. Hesap içeride yapılır; sen yazdırmadıkça göremezsin. Hata ararken de en iyi yardımcıdır: “burada x kaçmış?” diye bakarsın.",["Sonucu göstermek için","Hata ararken değişkenin o anki değerine bakarken","Kullanıcıya ne yazması gerektiğini söylerken"],{js:[a`const ad = "Ada";
console.log("Merhaba ${"$"}{ad}");`,a`const ad = "Ada";
console.log(${"`"}Merhaba ${"$"}{ad}${"`"}); // Merhaba Ada`,"Değişkeni yazının içine koymak yalnızca ters tırnakla çalışır. Normal tırnakta süslü parantez aynen yazılır."],py:[a`print("Yaş: ", 20)  # iki boşluk çıkar`,a`print("Yaş:", 20)  # Yaş: 20`,"Virgül araya kendisi bir boşluk koyar. Yazının sonuna sen de koyarsan iki boşluk olur; alıştırmalarda bu yüzden yanlış sayılabilir."],c:[a`printf("%d\n", 3.5);`,a`printf("%.1f\n", 3.5); // 3.5`,"`%` işaretinden sonraki harf değerin türünü söyler: tam sayı `%d`, ondalıklı `%f`, yazı `%s`. Tutmazsa ekrana anlamsız bir şey gelir."]}),e("kullanicidan-girdi","Programın sana soru sorup cevabını beklemesidir. Klavyeden gelen her şey yazıdır; 20 yazsan bile sayı olarak kullanmak için çevirmen gerekir.",["Kullanıcının adını ya da yaşını sorarken","Menüden seçim yaptırırken","Hesap makinesinde sayıları alırken"],{js:[a`const yas = prompt("Yaşın?");
console.log(yas + 1); // 201`,a`const yas = Number(prompt("Yaşın?"));
console.log(yas + 1); // 21`,'Gelen cevap `"20"` yazısıdır; 1 yanına yapışır. Hesap yapacaksan önce `Number` ile sayıya çevir.'],py:[a`a = int(input())  # 3 5 yazılırsa hata`,a`a, b = map(int, input().split())
print(a + b)`,"Aynı satıra iki sayı yazılırsa `input()` ikisini birden tek yazı olarak alır. Önce `split()` ile ayır, sonra çevir."],c:[a`int x;
scanf("%d", x);`,a`int x;
scanf("%d", &x);`,"`scanf` değeri nereye koyacağını bilmek ister; `&x` “x'in adresi” demektir. `&` olmadan başka bir yere yazmaya kalkar ve çoğu zaman program çöker."],html:[a`<input placeholder="Adın">`,a`<label for="ad">Adın</label>
<input id="ad" name="ad">`,"Soluk örnek yazı, yazmaya başlayınca kaybolur; ekran okuyucu da onu güvenilir okumaz. Kutunun adını `label` ile yaz. `name` yoksa değer gönderilmez."]}),e("sinif","Kurabiye kalıbı gibidir: kalıp bir tanedir, ondan istediğin kadar kurabiye çıkarırsın. Kalıba sınıf, çıkan kurabiyeye nesne denir. Her kurabiyenin süsü kendine aittir.",["Oyunda aynı türden birçok düşman yaratırken","Banka hesabı gibi hem bilgisi hem işlemi olan şeylerde","Birlikte dolaşan üç dört değişkeni tek çatıya toplarken"],{js:[a`class Kedi {
  constructor(ad) { ad = ad; }
}
console.log(new Kedi("Boncuk").ad); // undefined`,a`class Kedi {
  constructor(ad) { this.ad = ad; }
}
console.log(new Kedi("Boncuk").ad); // Boncuk`,"`this` “bu kedi” demektir. Yazmazsan ad yalnızca o an için kullanılır, kedinin üstüne kaydedilmez."],py:[a`class Kedi:
    def selam():
        print("miyav")
Kedi().selam()`,a`class Kedi:
    def selam(self):
        print("miyav")
Kedi().selam()  # miyav`,"Python hangi kediden söz edildiğini ilk bilgi olarak kendisi gönderir. Onu karşılayacak `self`'i yazmazsan `TypeError` alırsın."],c:[a`struct Kedi { char ad[20]; }
int main(void) { return 0; }`,a`struct Kedi { char ad[20]; };
int main(void) { return 0; }`,"C'de sınıf yoktur, yerine `struct` kullanılır. Kapanan süslü parantezden sonra noktalı virgül şarttır; unutulursa hata bir sonraki satırda görünür."]}),e("kalitim","“Kedi de bir hayvandır” demektir. Hayvanın yapabildiği her şeyi kedi hazır bulur; sen yalnızca kediye özel olanı eklersin. Ortak kodu iki kez yazmazsın.",["Öğrenci ve öğretmenin ikisi de “kişi” olduğunda","Hazır bir hata türünden kendi hatanı türetirken","Oyunda ortak özellikli farklı karakterlerde"],{js:[a`class A { constructor() { this.x = 1; } }
class B extends A {
  constructor() { this.y = 2; }
}
new B();`,a`class A { constructor() { this.x = 1; } }
class B extends A {
  constructor() { super(); this.y = 2; }
}
new B();`,"Önce üst sınıfın kurulması gerekir. `super()` çağrılmadan `this` kullanılırsa `ReferenceError` gelir."],py:[a`class Hayvan:
    def __init__(self): self.ad = "?"
class Kedi(Hayvan):
    def __init__(self): self.renk = "sarı"
print(Kedi().ad)`,a`class Hayvan:
    def __init__(self): self.ad = "?"
class Kedi(Hayvan):
    def __init__(self):
        super().__init__()
        self.renk = "sarı"
print(Kedi().ad)  # ?`,"Kendi `__init__`'ini yazınca üsttekinin yerine geçer ve `ad` hiç oluşmaz. `super().__init__()` üsttekini de çalıştırır."]}),e("tarih-saat","Bilgisayarın takvimi ve saatidir. Tarihleri yazı olarak değil, tarih olarak tutarsan aradaki gün sayısını bulmak ya da bir hafta eklemek kolaylaşır.",["Kaydın ne zaman yapıldığını saklarken","Doğum gününden yaşı hesaplarken","Sınava kaç gün kaldığını gösterirken"],{js:[a`const t = new Date(2026, 12, 25);
console.log(t.getFullYear()); // 2027`,a`const t = new Date(2026, 11, 25);
console.log(t.getFullYear()); // 2026`,"JavaScript ayları 0'dan sayar: Ocak 0, Aralık 11. 12 yazarsan bir sonraki yılın Ocak ayına geçer."],py:[a`from datetime import date
print(date.today() + 7)`,a`from datetime import date, timedelta
print(date.today() + timedelta(days=7))`,"Python 7'nin gün mü, saat mi olduğunu bilemez ve `TypeError` verir. `timedelta(days=7)` ile açıkça söyle."],c:[a`struct tm *t = localtime(&simdi);
printf("%d", t->tm_year); // 126`,a`struct tm *t = localtime(&simdi);
printf("%d", t->tm_year + 1900); // 2026`,"C yılı 1900'den, ayı 0'dan sayar. Yıla 1900, aya 1 ekle."],sql:[a`SELECT '25.12.2026' > '01.01.2027';
-- 1 (doğru der, yanlış!)`,a`SELECT '2026-12-25' > '2027-01-01';
-- 0`,"SQLite'ta tarih bir yazıdır ve soldan sağa karşılaştırılır. Yıl başta olursa (YYYY-AA-GG) sıralama doğru çalışır."]}),e("json","Programların birbirine yolladığı mektubun ortak dilidir. Nesne ya da sözlük yola çıkmadan düz yazıya çevrilir, varınca yeniden nesneye dönüşür.",["İnternetten hava durumu gibi bir veri alırken","Ayarları dosyaya ya da tarayıcıya kaydederken","İki farklı dildeki program konuşurken"],{js:[a`localStorage.setItem("k", { ad: "Ada" });
// "[object Object]" kaydedilir`,a`localStorage.setItem("k", JSON.stringify({ ad: "Ada" }));
const k = JSON.parse(localStorage.getItem("k"));`,"Kayıt yeri yalnızca yazı alır; nesneyi verirsen içi kaybolur. Koyarken `stringify`, alırken `parse` kullan."],py:[a`import json
json.loads("{'ad': 'Ada'}")`,a`import json
print(json.loads('{"ad": "Ada"}')["ad"])  # Ada`,"JSON yalnızca çift tırnak kabul eder. Tek tırnaklı yazı Python sözlüğüne benzer ama JSON değildir, okunamaz."]}),e("bekleme","Bir işi sonraya bırakmaktır. Çayı ocağa koyup başka işlere bakman gibi: su kaynayınca haber gelir. Bazı dillerde ise program gerçekten durup bekler.",["Uyarıyı 3 saniye sonra kapatırken","İnternetten cevap gelmesini beklerken","Animasyon ya da geri sayım yaparken"],{js:[a`setTimeout(() => console.log("önce"), 1000);
console.log("sonra"); // ilk bu yazar`,a`await new Promise((ok) => setTimeout(ok, 1000));
console.log("1 saniye geçti");`,"`setTimeout` programı durdurmaz; işi sıraya koyup hemen alta geçer. Gerçekten beklemek için `await` kullan."],py:[a`import time
time.sleep(500)  # 500 saniye!`,a`import time
time.sleep(0.5)  # yarım saniye`,"Python saniye, JavaScript milisaniye sayar. 500 yazarsan sekiz dakikadan uzun beklersin."],c:[a`sleep(0.5); // hiç beklemez`,a`struct timespec t = {0, 500000000};
nanosleep(&t, NULL); // yarım saniye`,"`sleep` tam saniye alır, 0.5 aşağı yuvarlanıp 0 olur. Kısa beklemede saniye ve nanosaniyeyi ayrı ayrı veren `nanosleep` kullanılır."]}),e("bellek-ayirma","Depo kiralamak gibidir: ne kadar yer istediğini söylersin, işin bitince anahtarı geri verirsin. C'de bunu sen yaparsın; JavaScript ve Python kullanılmayan yeri kendisi toplar.",["Kaç eleman geleceğini program çalışırken öğreniyorsan","Fonksiyon bittikten sonra da yaşaması gereken verilerde","Büyük dosya ya da resim okurken"],{c:[a`int *d = malloc(10);
d[9] = 1;`,a`int *d = malloc(10 * sizeof *d);
if (d == NULL) return 1;
d[9] = 1;
free(d);`,"`malloc(10)` 10 sayılık değil 10 baytlık yer verir; bir `int` çoğu bilgisayarda 4 bayttır. Eleman sayısını boyutla çarp, sonunda `free` ile geri ver."],js:[a`const a = new Array(3);
console.log(a[0] + 1); // NaN`,a`const a = new Array(3).fill(0);
console.log(a[0] + 1); // 1`,"`new Array(3)` yalnızca üç boş yer açar, içine 0 koymaz. `fill(0)` ile doldur."],py:[a`a = [[0] * 2] * 2
a[0][0] = 1
print(a)  # [[1, 0], [1, 0]]`,a`a = [[0] * 2 for _ in range(2)]
a[0][0] = 1
print(a)  # [[1, 0], [0, 0]]`,"Dıştaki `* 2` aynı satırı iki kez gösterir; birini değiştirince öteki de değişir. Her satırı ayrı ayrı oluştur."]}),e("isaretci","Evin kendisi değil, adresidir. Adresi bilen herkes aynı eve gider ve orada bir şey değiştirirse herkes değişmiş görür.",["Fonksiyonun, dışarıdaki bir değeri değiştirmesi gerektiğinde","Büyük veriyi kopyalamadan paylaşırken","“Kopyayı değiştirdim, özgünü de değişti” şaşkınlığını anlamak için"],{c:[a`int x = 5;
int *p = &x;
p = 10;`,a`int x = 5;
int *p = &x;
*p = 10; // x artık 10`,"`p` adrestir, `*p` o adresteki evin içidir. İçini değiştirmek için yıldız gerekir."],js:[a`const f = (o) => { o = { ad: "Can" }; };
const k = { ad: "Ada" };
f(k); console.log(k.ad); // Ada`,a`const f = (o) => { o.ad = "Can"; };
const k = { ad: "Ada" };
f(k); console.log(k.ad); // Can`,"`o = …` yalnızca içerideki adı başka bir nesneye bağlar, dışarıdakine dokunmaz. Nesnenin içini değiştirmek için `o.ad` yaz."],py:[a`a = [1, 2]
b = [1, 2]
print(a is b)  # False`,a`a = [1, 2]
b = [1, 2]
print(a == b)  # True`,"`is` “aynı ev mi?”, `==` “içleri aynı mı?” diye sorar. Değerleri karşılaştırırken `==` kullan."]}),e("baglanti","Tıklayınca başka bir yere götüren kapıdır: başka bir site, sitenin başka bir sayfası ya da aynı sayfanın aşağısı olabilir. Kapının üstünde nereye açıldığı yazmalı.",["Sayfalar arasında gezinirken","Kaynak gösterirken","Uzun sayfada başlıklara atlatırken"],{html:[a`<a href="ornek.com">Buraya tıkla</a>`,a`<a href="https://ornek.com">Örnek sitesine git</a>`,"`https://` olmadan tarayıcı bunu kendi sitende bir dosya sanır. “Buraya tıkla” yerine nereye gidildiğini yaz; ekran okuyucu kullananlar bağlantıları tek tek dinler."]}),e("resim","Sayfaya resim yerleştirir. Resmin nerede olduğunu ve görünmezse yerine ne okunacağını yazarsın.",["Ürün fotoğrafı gösterirken","Logoyu sayfaya koyarken","Anlatımı bir şemayla desteklerken"],{html:[a`<img src="C:\Users\ali\kedi.jpg">`,a`<img src="resimler/kedi.jpg" alt="Pencerede oturan sarı kedi" width="400" height="300">`,"`C:\\` ile başlayan yol yalnızca senin bilgisayarında vardır, başkaları resmi göremez. Resmi sitenin klasörüne koy; `alt` ile de ne olduğunu anlat."]}),e("html-liste","Maddeleri alt alta dizer. Sıra önemli değilse noktalı (`ul`), sıra önemliyse numaralı (`ol`) liste kullanılır: alışveriş listesi noktalı, yemek tarifi numaralıdır.",["Özellikleri sıralarken","Adım adım yol tarif ederken","Menüdeki bağlantıları gruplarken"],{html:[a`- Elma<br>
- Armut<br>`,a`<ul>
  <li>Elma</li>
  <li>Armut</li>
</ul>`,"Elle konan tire yalnızca görünüştür. Gerçek liste yazarsan ekran okuyucu “2 maddelik liste” der, uzun satırlar da düzgün hizalanır."]}),e("html-tablo","Satırları ve sütunları olan bilgi içindir: ders programı, fiyat listesi, puan durumu. Sayfayı bölmek için kullanılmaz.",["Ders programı gösterirken","Ürünleri özellikleriyle karşılaştırırken","Puan durumunu yayınlarken"],{html:[a`<table>
  <tr><td><b>Ad</b></td><td><b>Puan</b></td></tr>
  <tr><td>Ada</td><td>90</td></tr>
</table>`,a`<table>
  <tr><th>Ad</th><th>Puan</th></tr>
  <tr><td>Ada</td><td>90</td></tr>
</table>`,"`b` yalnızca kalınlaştırır. `th` “burası sütunun başlığı” der; ekran okuyucu 90'ı okurken yanına “Puan” ekler."]}),e("form","Kullanıcının doldurup gönderdiği kâğıttır: kutular, seçenekler ve bir “Gönder” düğmesi. Tarayıcı boş alanları ve yanlış e-postayı senin için denetleyebilir.",["Üye olma ve giriş ekranlarında","İletişim sayfasında","Anket ya da sipariş alırken"],{html:[a`<form>
  <input type="email" required>
  <div onclick="gonder()">Gönder</div>
</form>`,a`<form>
  <label>E-posta <input type="email" name="eposta" required></label>
  <button>Gönder</button>
</form>`,"`div` düğme değildir: klavyeyle seçilemez, formu denetletmez. `button` kullanırsan Enter tuşu ve boş alan uyarısı kendiliğinden çalışır."],js:[a`form.onsubmit = () => {
  console.log("gönderildi"); // sayfa yenilenir
};`,a`form.onsubmit = (e) => {
  e.preventDefault();
  console.log("gönderildi");
};`,"Form gönderilince tarayıcı sayfayı yeniler ve yazdıkların kaybolur. İşi sen yapacaksan `preventDefault()` ile yenilemeyi durdur."]}),e("ortalama","Bir kutuyu bulunduğu alanın tam ortasına koyar. En rahat yol, dıştaki kutuya “içindekileri ortala” demektir; içtekini iterek ortalamaya çalışmazsın.",["Giriş kutusunu ekranın ortasına koyarken","Düğmenin içindeki yazıyı ve simgeyi hizalarken","Yazı sütununu geniş ekranda ortada tutarken"],{css:[a`.dis { display: grid; place-items: center; }
/* dikeyde ortalanmıyor */`,a`.dis { display: grid; place-items: center; min-height: 100vh; }`,"Dış kutu içindeki kadar yüksekse ortalanacak boş yer yoktur. Ona bir yükseklik ver."]}),e("izgara","Sayfaya görünmez bir kareli kâğıt serer: kaç sütun olacağını söylersin, kutular sırayla yerleşir. Ürün kartlarını düzgün dizmenin en kolay yoludur.",["Ürün ya da fotoğraf kartlarını dizerken","Sayfayı yan menü ve içerik diye bölerken","Takvim gibi satırlı sütunlu görünümlerde"],{css:[a`.kartlar { display: grid; grid-template-columns: 300px 300px 300px; }`,a`.kartlar { display: grid; gap: 16px;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr)); }`,"Üç sabit sütun telefona sığmaz, sayfa yana kayar. `auto-fill` ekrana kaç sütun sığıyorsa o kadar yapar."]}),e("renk","Yazının ve arkasındaki alanın rengini belirler. Güzel görünmesi kadar okunması da önemlidir: açık gri yazı, beyaz zeminde güneşte hiç seçilmez.",["Düğmeyi öne çıkarırken","Hata iletisini ayırt ettirirken","Koyu tema hazırlarken"],{css:[a`p { color: #bbbbbb; background: #ffffff; }`,a`p { color: #444444; background: #ffffff; }`,"İlkinde yazı ile zemin birbirine çok yakın, okumak zorlaşır. Normal yazıda karşıtlık en az 4.5 olmalı; tarayıcının geliştirici araçları bunu gösterir."]}),e("yazi-tipi","Yazının sesini belirler: hangi harf biçimi, ne kadar büyük, ne kadar kalın. Uzun metinde satır aralığı en az harf büyüklüğü kadar önemlidir.",["Başlıkları metinden ayırırken","Uzun yazıyı rahat okunur yaparken","Kodu eş genişlikli harflerle gösterirken"],{css:[a`p { font-size: 12px; line-height: 12px; }`,a`p { font-size: 1rem; line-height: 1.6; }`,"Satırlar birbirine yapışır, küçük yazı telefonda okunmaz. `rem` kullanırsan kullanıcının tarayıcıda seçtiği yazı boyuna da uyar."]}),e("duyarli","Aynı sayfanın telefonda da bilgisayarda da rahat görünmesidir. Su gibi düşün: hangi kaba koyarsan onun biçimini alır.",["Üç sütunu telefonda tek sütuna indirirken","Menüyü küçük ekranda düğmenin arkasına alırken","Resimlerin ekrandan taşmasını önlerken"],{css:[a`@media (max-width: 640px) { .menu { display: none; } }
.menu { display: flex; }`,a`.menu { display: flex; }
@media (max-width: 640px) { .menu { display: none; } }`,"Aynı güçteki iki kuralda sonra yazılan kazanır; ilk örnekte telefonda da menü görünür. Ekran koşulunu genel kuralın altına yaz."]}),e("animasyon","Değişikliğin bir anda değil, yumuşakça olmasını sağlar. Göze “bu şuradan şuraya gitti” der. Kısa tut: 0,2 saniye çoğu yerde yeter.",["Düğmenin üstüne gelince rengini değiştirirken","Açılan menüyü yumuşatırken","Yeni eklenen satıra dikkat çekerken"],{css:[a`.kutu { display: none; transition: 0.3s; }
.kutu.acik { display: block; }`,a`.kutu { opacity: 0; visibility: hidden; transition: 0.3s; }
.kutu.acik { opacity: 1; visibility: visible; }`,"`display` ya vardır ya yoktur, arası olmaz; bu yüzden geçiş görünmez. `opacity` 0'dan 1'e yavaş yavaş gidebilir."]}),e("kenar-golge","Kutunun çerçevesini, köşelerinin yuvarlaklığını ve altındaki gölgeyi ayarlar. Gölge kutuyu sayfadan kalkmış gibi gösterir; az kullanınca etkilidir.",["Kartları arka plandan ayırırken","Düğmelerin köşesini yuvarlarken","Yazılan kutuyu çerçeveyle belli ederken"],{css:[a`.kart { border: 1px #ccc; }`,a`.kart { border: 1px solid #ccc; }`,"Çizginin türünü (`solid`, `dashed`) yazmazsan varsayılan “çizgi yok” geçerli olur ve hiçbir şey görünmez."]}),e("oge-secme","Sayfadaki bir parçayı parmakla göstermektir: “şu düğme”. Üstünde değişiklik yapmadan önce onu bulman gerekir. Adresleme CSS'teki gibidir: # kimlik, . sınıf.",["Bir yazıyı kodla değiştirmeden önce","Kutuya yazılanı okurken","Bütün kartlara aynı işi yaptırırken"],{js:[a`document.querySelector("baslik").textContent = "Yeni";`,a`document.querySelector("#baslik").textContent = "Yeni";`,"İşaretsiz `baslik`, adı “baslik” olan bir etiket arar ve bulamaz; `null` gelir, sonra hata çıkar. Kimlik için `#`, sınıf için `.` koy."]}),e("olay-dinleme","“Biri bu düğmeye basarsa bana haber ver” demektir. Kod beklemede kalır; tıklama olunca verdiğin iş çalışır.",["Düğmeye basınca bir şey yaptırırken","Kullanıcı yazdıkça arama sonuçlarını güncellerken","Klavye kısayolu eklerken"],{js:[a`dugme.addEventListener("click", selam());`,a`dugme.addEventListener("click", selam);`,"Parantezle yazarsan `selam` hemen çalışır, tıklamaya bir şey kalmaz. Yalnızca adını ver; tarayıcı zamanı gelince çağırır."]}),e("oge-olusturma","Sayfaya kodla yeni bir parça ekler. İki adımdır: önce parçayı yaparsın, sonra sayfada bir yere koyarsın. İkincisi unutulursa parça elinde kalır, kimse göremez.",["Yapılacaklar listesine yeni madde eklerken","Gelen her mesaj için bir balon oluştururken","Uyarı kutusu gösterirken"],{js:[a`liste.innerHTML += "<li>" + kullanicininYazdigi + "</li>";`,a`const li = document.createElement("li");
li.textContent = kullanicininYazdigi;
liste.append(li);`,"`innerHTML` yazılanı sayfa kodu sayar; kullanıcının yazdığı bir etiket de sayfada çalışabilir. `textContent` onu yalnızca yazı olarak gösterir."]}),e("veri-secme","Kütüphane görevlisine soru sormak gibidir: hangi bilgileri istediğini (`SELECT`), hangi raftan (`FROM`) ve hangi koşulla (`WHERE`) söylersin. O gidip getirir, raftakine dokunmaz.",["İzmirli öğrencileri listelerken","En yüksek puanlı üç kişiyi bulurken","Rapor hazırlarken"],{sql:[a`SELECT ad FROM ogrenciler
WHERE sehir = "İzmir" OR "Van";`,a`SELECT ad FROM ogrenciler
WHERE sehir = 'İzmir' OR sehir = 'Van';`,"`OR`'un iki yanı da tam bir soru olmalı; `\"Van\"` tek başına soru değildir. Yazı değerleri tek tırnakla yazılır. Kısası: `sehir IN ('İzmir', 'Van')`."]}),e("tablo-birlestirme","İki listeyi ortak bir bilgiden yan yana getirir. Bir kâğıtta öğrenci numaraları ve adlar, ötekinde numaralar ve kurslar var; numarası aynı olanları eşleştirip tek liste yaparsın.",["Siparişi müşterinin adıyla gösterirken","Kimin hangi kursa kayıtlı olduğunu yazarken","Hiç kursu olmayan öğrencileri bulurken (`LEFT JOIN`)"],{sql:[a`SELECT o.ad, k.kurs_id
FROM ogrenciler o JOIN kayitlar k; -- 25 satır`,a`SELECT o.ad, k.kurs_id
FROM ogrenciler o
JOIN kayitlar k ON k.ogrenci_id = o.id; -- 5 satır`,"`ON` neyin neyle eşleşeceğini söyler. Yazmazsan her öğrenci her kayıtla eşleşir: 5 × 5 = 25 satır."]}),e("veri-ekleme","Deftere yeni satır yazmak (`INSERT`), var olanı düzeltmek (`UPDATE`) ve silmek (`DELETE`). Son ikisinde hangi satır olduğunu söylemeyi unutma; yoksa hepsine uygulanır.",["Yeni üye kaydederken","Öğrencinin şehrini düzeltirken","Eski kayıtları silerken"],{sql:[a`UPDATE ogrenciler SET sehir = 'Van'; -- herkes!`,a`UPDATE ogrenciler SET sehir = 'Van'
WHERE id = 2;`,"`WHERE` olmadan bütün öğrencilerin şehri değişir ve geri almak zordur. Önce aynı `WHERE` ile bir `SELECT` çalıştırıp hangi satırların geleceğine bak."]}),e("tablo-olusturma","Boş bir çizelgenin başlık satırını hazırlamaktır: hangi sütunlar var, içlerine sayı mı yazı mı gelecek, hangisi boş kalamaz. Veriler sonra gelir.",["Yeni bir projeye başlarken","Yeni bir tür bilgi saklamak gerektiğinde","Yanlış verinin girmesini baştan önlemek için"],{sql:[a`CREATE TABLE uyeler (ad TEXT, eposta TEXT);`,a`CREATE TABLE uyeler (
  id INTEGER PRIMARY KEY,
  ad TEXT NOT NULL,
  eposta TEXT NOT NULL UNIQUE
);`,"Kimlik olmadan aynı adlı iki üyeyi ayıramazsın. `NOT NULL` boş bırakılmasını, `UNIQUE` aynı e-postanın iki kez yazılmasını engeller."]}),e("ilk-n","Uzun listenin yalnızca bir bölümünü alır. Arama sonuçlarının “1. sayfa, 2. sayfa” diye gelmesi budur: ilk 10'u göster, sonraki 10'a geç.",["En iyi 3 puanı gösterirken","Sonuçları sayfalara bölerken","Büyük bir tabloya hızlıca göz atarken"],{sql:[a`SELECT ad, puan FROM ogrenciler LIMIT 3;`,a`SELECT ad, puan FROM ogrenciler
ORDER BY puan DESC LIMIT 3;`,"`LIMIT` “en iyi” demek değildir, eline ilk gelen üç satırı alır. Önce sırala, sonra kes."],js:[a`const l = [1, 2, 3, 4];
l.splice(0, 2);
console.log(l); // [3, 4]`,a`const l = [1, 2, 3, 4];
console.log(l.slice(0, 2)); // [1, 2]`,"`splice` elemanları listeden söker, `slice` yalnızca kopyasını alır. Adları tek harf farklıdır, işleri çok farklı."],py:[a`l = [1, 2, 3, 4, 5, 6]
print(l[2:2])  # []`,a`l = [1, 2, 3, 4, 5, 6]
sayfa, boy = 2, 2
bas = (sayfa - 1) * boy
print(l[bas:bas + boy])  # [3, 4]`,"Köşeli parantezdeki ikinci sayı kaç tane alınacağı değil, nerede durulacağıdır. Bitişi “başlangıç + boy” diye hesapla."]})})();
