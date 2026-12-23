(function(e){e.KAM_SSS=[["py","py2",/(^|\s)=\s*(ile|ve|mi|,)?\s*==|==.*(^|\s)=(\s|$)|(cift|iki) esittir|esittir.*fark/,"`=` **atama** yapar: sağdaki değeri soldaki isme bağlar. `==` ise **sorar**: iki değer eşit mi? Sonucu `True` ya da `False` olur. Python `if` içinde tek `=` yazarsan hata verir.",`x = 5
print(x == 5)
print(x == 7)`,`True
False`],["py","py5",/b\s*=\s*a\b|kopyalan(m|i)|liste.*kopya|kopya.*liste/,"`b = a` yeni liste **oluşturmaz**; iki ad **aynı** listeyi gösterir. Birinden değiştirince diğerinde de görünür. Gerçek kopya için `b = a.copy()` ya da `b = a[:]` yaz.",`a = [1, 2]
b = a
c = a.copy()
b.append(3)
print(a, c)`,"[1, 2, 3] [1, 2]"],["py","py5",/negatif ind|\[-1\]|eksi ind|son eleman/,"Negatif indeks **sondan** sayar: `-1` son eleman, `-2` sondan ikinci. Uzunluğu hesaplamana gerek kalmaz.",`harfler = ["a", "b", "c"]
print(harfler[-1], harfler[-2])`,"c b"],["py","py5",/(neden|niye|nicin).*(0|sifir).*(basl|say)|ind(eks|ex).*(0|sifir)|(0|sifir).*ind(eks|ex)/,"İndeks, elemanın **baştan uzaklığıdır**: ilk eleman başa 0 adım uzaktadır. Bu yüzden 3 elemanlı listenin son indeksi 2'dir.",`l = [10, 20, 30]
print(l[0], l[len(l) - 1])`,"10 30"],["py","py1",/input.*(int|sayi|metin|str)|(int|sayi).*input|sayi (al|oku)|girdi.*sayi/,"`input()` her zaman **metin** döndürür. Sayı gibi kullanmak için çevir: `int(input())` tam sayı, `float(input())` ondalıklı sayı verir.",`metin = "7"
print(metin + metin, int(metin) + int(metin))`,"77 14"],["py","py4",/print.*return|return.*print/,"`print` değeri **ekrana yazar**, `return` değeri **çağırana geri verir**. Ekranda aynı görünebilirler ama yalnızca `return` edilen değerle hesap yapabilirsin.",`def kare(x):
    return x * x
print(kare(3) + 1)`,"10"],["py","py7",/sozluk.*(olmayan|yoksa|var mi)|olmayan anahtar|\.get\b.*(ne|fark)/,'`d["x"]` anahtar yoksa `KeyError` verir. `d.get("x", 0)` ise hata vermez, ikinci değeri döndürür. Yalnızca varlığını sormak için `"x" in d` yaz.',`d = {"elma": 3}
print(d.get("armut", 0), "elma" in d)`,"0 True"],["py","py2",/girinti|\bindent/,"Python'da bir bloğun nerede başlayıp bittiğini **girinti** belirler; süslü parantez yoktur. `:` ile biten satırdan sonra dört boşluk içeriden yaz ve aynı bloğu aynı hizada tut.",`for i in range(2):
    print("içeride", i)
print("dışarıda")`,`içeride 0
içeride 1
dışarıda`],["py","py5",/liste.*(demet|tuple)|(demet|tuple).*liste/,"Liste `[1, 2]` sonradan **değiştirilebilir**, demet `(1, 2)` değiştirilemez. Büyüyüp küçülecek veriler için liste, sabit bir grup için (koordinat, birden çok dönüş değeri) demet kullan.",`nokta = (3, 4)
x, y = nokta
print(x + y)`,"7"],["py","py1",/(0\.1.*0\.2)|ondalik.*(yanlis|garip)|float.*(yanlis|garip|esit)/,"Bilgisayar ondalık sayıları ikilik tabanda tutar; `0.1` tam karşılığı olmadığı için çok küçük bir sapma kalır. Eşitlik yerine farkın çok küçük olup olmadığına bak ya da yazdırırken `round` kullan.","print(0.1 + 0.2 == 0.3, round(0.1 + 0.2, 2))","False 0.3"],["py","py4",/self olmadan|^(?!.*\bkendi).*fonksiyon.*(cagir|cagr)|parantez.*fonksiyon/,"`topla` yazmak fonksiyonun **kendisidir**, `topla()` yazmak onu **çalıştırır**. Sonuç almak için parantezi ve gereken değerleri unutma.",`def selam():
    return "merhaba"
print(selam())`,"merhaba"],["py","py3",/range.*(neden|niye|dahil|son)|son.*dahil/,"`range(baş, son)` son değeri **dahil etmez**. Böylece `range(5)` tam 5 tur döner: 0, 1, 2, 3, 4. 5'in de gelmesini istersen `range(1, 6)` yaz.","print(list(range(5)), list(range(1, 6)))","[0, 1, 2, 3, 4] [1, 2, 3, 4, 5]"],["py","py11",/\bclass\b.*(nasil|yaz|nedir)|\bsinif.*(nasil|yaz)/,"`class`, aynı türden nesneler için kalıptır: verilerini ve o verilerle çalışan fonksiyonları bir arada tutar. `__init__` nesne oluşurken çalışır, `self` o nesnenin kendisidir."],["c","c2",/(^|\s)=\s*(ile|ve|mi|,)?\s*==|==.*(^|\s)=(\s|$)|(cift|iki) esittir|esittir.*fark/,"`=` **atama** yapar, `==` **eşit mi** diye sorar. C'de `if (x = 0)` hata vermez: önce `x`'e 0 atanır, 0 da yanlış sayıldığı için blok hiç çalışmaz. Bu yüzden sinsi bir hatadır.",`#include <stdio.h>
int main(void) {
  int x = 5;
  printf("%d %d\\n", x == 5, x == 7);
  return 0;
}`,"1 0"],["c","c1",/scanf.*&|&.*scanf|scanf.*(adres|neden|and)/,"`scanf` okuduğu değeri senin değişkenine yazacak; bunun için değişkenin değerini değil **adresini** bilmesi gerekir. `&x`, `x`'in bellekteki adresidir. Dizi adı zaten adres olduğu için `char ad[20]` okurken `&` konmaz."],["c","c5",/n\s*-\s*1|son (eleman|ind)|(neden|niye).*(0|sifir).*(basl|say)|ind(eks|ex).*(0|sifir)/,"İndeksler **0'dan** başlar: `n` elemanlı dizide geçerli olanlar `0` ile `n - 1` arasıdır. `d[n]` dizinin dışındadır; C seni uyarmaz, başka bir belleği okursun.",`#include <stdio.h>
int main(void) {
  int d[3] = {10, 20, 30};
  int n = 3;
  printf("%d %d\\n", d[0], d[n - 1]);
  return 0;
}`,"10 30"],["c","c6",/\\0|sonlandirici|null karakter|nul karakter/,"`'\\0'` metnin **bittiği yeri** gösteren karakterdir. C'de metnin uzunluğu ayrıca tutulmaz; `printf(\"%s\")` ve `strlen` bu işareti görünceye kadar ilerler. Bu yüzden 3 harfli metin 4 yer kaplar.",`#include <stdio.h>
#include <string.h>
int main(void) {
  char s[] = "kod";
  printf("%zu %zu\\n", strlen(s), sizeof s);
  return 0;
}`,"3 4"],["c","c8",/->|ok isareti|ok operator/,"`p->ad`, `(*p).ad` yazmanın kısasıdır: elinde struct'ın **işaretçisi** varsa `->`, struct'ın **kendisi** varsa `.` kullanırsın.",`#include <stdio.h>
struct Nokta { int x; };
int main(void) {
  struct Nokta n = {4};
  struct Nokta *p = &n;
  printf("%d %d\\n", n.x, p->x);
  return 0;
}`,"4 4"],["c","c9",/malloc.*(nedir|ne demek|ne ise|nasil|ogren)|dinamik bellek/,"`malloc`, program çalışırken istediğin kadar bellek ayırır ve adresini verir. Boyutu baştan bilinmeyen veriler için gerekir. İşin bitince `free` ile geri vermelisin."],["c","c7",/\*.*(isareti|ne demek|ne ise|ne yapar)|yildiz isareti|&.*\*|adres ve/,"`&x` değişkenin **adresini** verir, `*p` ise adresin **gösterdiği değere** gider. Tanımdaki `int *p`, `p`'nin bir `int` adresi tuttuğunu söyler.",`#include <stdio.h>
int main(void) {
  int x = 5;
  int *p = &x;
  *p = 9;
  printf("%d\\n", x);
  return 0;
}`,"9"],["c","c1",/%d.*%f|%lf|bicim belirteci|%s.*%c|%d ne/,"Belirteç, değerin türünü söyler: `%d` → `int`, `%f` → `double`, `%c` → tek karakter, `%s` → metin. `scanf`'te `double` için `%lf` gerekir. Yanlış belirteç anlamsız sonuç verir.",`#include <stdio.h>
int main(void) {
  printf("%d %.1f %c %s\\n", 3, 2.5, 'A', "kod");
  return 0;
}`,"3 2.5 A kod"],["c","c1",/#include|stdio|kutuphane.*(neden|ne ise)/,"`#include <stdio.h>`, `printf` ve `scanf` gibi hazır fonksiyonların tanıtımlarını programına ekler. Olmadan derleyici bu isimleri tanımaz."],["c","c1",/return 0|int main|main ne/,"Program `main`'den başlar. Sonundaki `return 0;`, işletim sistemine “sorunsuz bittim” der; 0'dan farklı bir değer hata anlamına gelir."],["c","c1",/noktali virgul|(neden|niye) ;/,"`;` bir ifadenin bittiğini söyler. Unutursan derleyici genellikle bir **sonraki** satırı gösterir. `if`, `for` ve `while` satırlarının sonuna ise konmaz: konursa gövde boş sayılır."],["c","c6",/string.*(karsilastir|esit)|metin.*(karsilastir|esit)|strcmp/,"Metinler `==` ile karşılaştırılmaz: o yalnızca **adreslere** bakar. `strcmp(a, b) == 0` ise içerikleri aynı demektir.",`#include <stdio.h>
#include <string.h>
int main(void) {
  char a[] = "kod";
  char b[] = "kod";
  printf("%d\\n", strcmp(a, b) == 0);
  return 0;
}`,"1"],["js","p2",/===|uc (tane )?esittir|(cift|iki) esittir|(^|\s)=\s*(ile|ve|,)?\s*==/,"`=` atar; `==` ve `===` karşılaştırır. `==` türleri birbirine **çevirerek** bakar, `===` hem değerin hem **türün** aynı olmasını ister. Sürprizle karşılaşmamak için `===` kullan.",'console.log(5 == "5", 5 === "5");',"true false"],["js","p1",/undefined.*null|null.*undefined|undefined (ne|nedir)/,"`undefined` değer **hiç verilmemiş** demektir; `null` ise “bilerek boş bıraktım” anlamında senin yazdığın değerdir. `return` yazmayan fonksiyon da `undefined` döndürür.",`let a;
const b = null;
console.log(a, b);`,"undefined null"],["js","p1",/\bvar\b.*(let|const|nedir|kullan)|(let|const).*\bvar\b/,"`var` eski yazımdır ve blok sınırını tanımaz. Değeri değişmeyecekse `const`, değişecekse `let` kullan; `var`'a ihtiyacın yok."],["js","p6",/^(?!.*\b(at|atmak|sil|temizle|kaldir)).*((nesne|obje|dizi).*kopya|kopya.*(nesne|obje|dizi))|b\s*=\s*a\b/,"Diziler ve nesneler atanınca **kopyalanmaz**; iki isim aynı veriyi gösterir. Yüzeysel kopya için `[...dizi]` ya da `{ ...nesne }` yaz.",`const a = [1];
const b = a;
const c = [...a];
b.push(2);
console.log(a.length, c.length);`,"2 1"],["js","p5",/(neden|niye).*(0|sifir).*(basl|say)|ind(eks|ex).*(0|sifir)|son eleman/,"İndeks elemanın baştan uzaklığıdır, bu yüzden **0'dan** başlar. Son eleman `dizi[dizi.length - 1]` ya da kısaca `dizi.at(-1)`'dir.",`const d = [10, 20, 30];
console.log(d[0], d[d.length - 1], d.at(-1));`,"10 30 30"],["js","p4",/=>|ok fonksiyon|arrow/,"`(x) => x * 2`, kısa yazımlı bir fonksiyondur. Süslü parantez yoksa ifadenin sonucu kendiliğinden döner; süslü parantez açarsan `return` yazmalısın.",`const ikiKat = (x) => x * 2;
console.log(ikiKat(4));`,"8"],["js","p7",/map.*filter|filter.*map/,"`map` her elemanı **dönüştürür**, sonuç aynı uzunluktadır. `filter` koşula uyanları **süzer**, sonuç kısalabilir. İkisi de asıl diziyi değiştirmez.",`const d = [1, 2, 3, 4];
console.log(d.map((x) => x * 10).join(), d.filter((x) => x % 2 === 0).join());`,"10,20,30,40 2,4"],["js","p13",/\bid\b.*class|class.*\bid\b/,"`class` birçok öğede tekrar kullanılabilir ve CSS'te `.ad` ile seçilir. `id` sayfada **bir kez** bulunur ve `#ad` ile seçilir. Biçim vermek için `class` kullan."],["js","p11",/html.*(css|javascript)|^(?!.*secici).*css.*(html|fark)|^html ne/,"HTML sayfanın **iskeletini**, CSS **görünümünü**, JavaScript **davranışını** yazar. Bir düğmenin var olması HTML, rengi CSS, basınca olan şey JavaScript'tir."],["js","p44",/where.*having|having.*where/,"`WHERE` satırları **gruplamadan önce**, `HAVING` grupları **gruplamadan sonra** süzer. `COUNT(*) > 3` gibi bir koşul bu yüzden `HAVING`'e yazılır."],[null,null,/for (mu|ile|ve|yerine) while|while (mi|ile|ve|yerine) for/,"Kaç kez döneceği **belliyse** `for`, bir koşul bozulana kadar dönecekse `while` kullan. İkisiyle de aynı iş yapılabilir; seçim okuyana niyetini anlatır. `while` yazarken koşulu değiştiren satırı unutma."],[null,null,/(kod(um|lar)?|program|ekran)\b.*(calismiyor|bos|cikti yok|hicbir sey)/,"Sırayla bak: **1.** Hata mesajı var mı? Varsa son satırını buraya yapıştır. **2.** Sonucu ekrana yazdırıyor musun? **3.** Fonksiyonu yalnızca tanımladın mı, yoksa çağırdın mı? **4.** Araya bir yazdırma satırı koy; oraya ulaşılıyor mu gör."],[null,null,/(hata|kod).*(nasil|ayikla).*(bul|ayikla|duzelt)|debug/,"Tahmin etme, **izle**: beklediğin değerle gerçek değeri ara satırlarda yazdır. İkisinin ayrıldığı ilk satır hatanın yeridir. Sonra tek şey değiştir ve yeniden çalıştır."],[null,null,/^(?!.*(kurmak|nasil (kur|yaz|yap))).*sonsuz dongu/,"Döngünün koşulu hiç yanlış olmuyorsa döngü durmaz. En sık neden, koşuldaki değişkeni gövdede **değiştirmeyi unutmaktır**; ikincisi yanlış yöne saymaktır. Her tur sonunda o değişkeni yazdır, koşula yaklaşıyor mu gör."],[null,null,/ezber/,"Ezberleme. Söz dizimi kullandıkça oturur; asıl beceri problemi adımlara bölmektir. Takıldığında bakmak ayıp değil, bakıp **kapatıp kendin yazmak** öğretir."],[null,null,/(hangi|once|ilk).*(dil|python|javascript).*(basla|ogren|sec)/,"Hedefine göre seç: genel başlangıç ve veri için **Python**, web sayfaları için **JavaScript**, bilgisayarın içini anlamak ya da üniversite dersi için **C**. Birini bitirmek, üçüne birden başlamaktan iyidir."]];const a=i=>new RegExp("^(?:(?:peki|python|c|js|javascript|react|css|html)(?:'?\\w+)? )?(?:bir |bu )?(?:"+i+")(?:['’]?[a-z]+)?(?:(?: \\S+){0,3} (?:nedir|ne|neden|niye|nasil|kac|anlat|acikla|bulma|yapma)\\b.*|\\s*\\??)$");e.KAM_SSS.push(["py","py5",/^(?!.*birlestir).*(sonuna|basina|araya) .*(ekle|koy)/,"Sona `append(x)`, istediğin sıraya `insert(sira, x)`. Başa eklemek `insert(0, x)`'tir ama uzun listede yavaştır.",`l = [2]
l.append(3)
l.insert(0, 1)
print(l)`,"[1, 2, 3]"],[null,null,/degisken (ad|isim|ismi)\w*/,"Ad, değerin **ne olduğunu** söylemeli: `x` yerine `toplam`, `a1` yerine `ogrenci_sayisi`. Rakamla başlayamaz, boşluk içeremez; büyük ve küçük harf farklı sayılır. Python ve C'de `alt_cizgi`, JavaScript'te `deveYazimi` alışılmıştır."],[null,null,/dongu\w* .*(cik|durdur|bitir|kir)/,"`break` döngüyü hemen bitirir; iç içe döngüdeyse yalnızca **içindekini**. `continue` ise bu turu atlayıp sonrakine geçer. Koşulu baştan doğru kurmak çoğu zaman `break`'ten daha okunaklıdır."],[null,null,/sayi tahmin/,"Parçalara böl: **1)** 1-100 arası rastgele bir sayı tut. **2)** Bilinene kadar dönen bir döngü kur. **3)** Tahmini al, büyük mü küçük mü söyle. **4)** Deneme sayısını tut. Projeler bölümünde bu oyun adım adım denetlenerek yaptırılıyor."],["py","py6",/kelime (say|sayisi)|kac kelime/,"Cümleyi `split()` ile sözcüklere ayır, listenin uzunluğuna bak.",'print(len("bugün hava çok güzel".split()))',"4"],["py","py6",/sesli|unlu harf/,"Harfleri gez, sesli harfler metninde olup olmadığına `in` ile bak. Türkçede sekiz tane: `aeıioöuü`.",`s = "merhaba"
print(sum(1 for h in s if h in "aeıioöuü"))`,"3"],["py","py5",/\bbos (mu|mi)\b/,"`if not liste:` yeterli; boş liste, boş metin ve 0 “yanlış” sayılır. Açık yazmak istersen `len(liste) == 0`.",`l = []
if not l:
    print("boş")`,"boş"],[null,null,/sayinin buyu|buyugunu bul|hangisi buyuk/,"Karşılaştır: `a > b` ise `a`, değilse `b`. Eşit olma durumunu da düşün. Python'da `max(a, b)`, JavaScript'te `Math.max(a, b)` hazırdır; C'de `a > b ? a : b` yazılır."],["py","py2",/\bve veya\b|\band\b.*\bor\b/,"`and` ikisi de doğruysa, `or` biri doğruysa doğrudur; `not` tersine çevirir. Aralık için `1 < x < 5` yazabilirsin. Karışınca parantez kullan; `and`, `or`'dan önce işlenir.",`x = 3
print(x > 1 and x < 5, 1 < x < 5, not x == 3)`,"True True False"],["py","py7",/^key ?error/,'`KeyError`, sözlükte olmayan bir anahtar istedin demektir. Yazımı ve büyük-küçük harfi denetle; olmayabilecek anahtar için `d.get("x", 0)` kullan.',`d = {"elma": 3}
print(d.get("Elma", 0), "elma" in d)`,"0 True"],["py","py2",/harf notu|not hesap/,"Yukarıdan aşağı `elif` zinciri kur; en yüksek sınır en üstte olsun. Üstteki koşul tutmadıysa not zaten daha düşüktür, bu yüzden üst sınırı yazmana gerek kalmaz.",`n = 78
if n >= 85:
    h = "A"
elif n >= 70:
    h = "B"
else:
    h = "C"
print(h)`,"B"],["py","py1",/virgulle ayril|tek satirda.*(al|oku)/,'Satırı bir kez oku, `split` ile böl, her parçayı çevir: `[int(x) for x in input().split(",")]`. Boşlukla ayrılmışsa `split()` boş bırakılır.',`satir = "3,5,8"
print([int(x) for x in satir.split(",")])`,"[3, 5, 8]"],[null,null,/\b(obeb|ebob|ekok|okek|gcd)\b/,"**OBEB** için Öklid yöntemi: `b` sıfır olana kadar `(a, b)` yerine `(b, a % b)` koy; kalan `a` cevaptır. 48 ve 18: (48,18) → (18,12) → (12,6) → (6,0), yani 6. **OKEK** = a × b ÷ OBEB."],[null,null,/basamak\w* .*topla|^(?!.*(yazi|metin|hata)).*rakam\w* .*topla/,"Son basamağı `% 10` ile al, topla, sonra sayıyı 10'a **tam** böl. Sayı 0 olana kadar sürdür. 253: 3, sonra 5, sonra 2; toplam 10. Tam bölme Python'da `//`, C'de tam sayılarla `/`."],["py","py1",/\bikili|binary|onaltili/,'`bin(10)` ikilik yazımı verir, başındaki `0b` işarettir; işaretsiz için `f"{10:b}"`. Tersi: `int("1010", 2)`.','print(bin(10), f"{10:b}", int("1010", 2))',"0b1010 1010 10"],["py","py5",/liste icinde liste|ic ice liste|(iki|2) boyutlu/,"Her elemanı liste olan liste, bir tablodur: `t[satır][sütun]`. Boş tabloyu `[[0] * 3 for _ in range(2)]` ile kur; `[[0] * 3] * 2` aynı satırı iki kez gösterir.",`t = [[1, 2], [3, 4]]
print(t[1][0])
b = [[0] * 2 for _ in range(2)]
b[0][0] = 9
print(b)`,`3
[[9, 0], [0, 0]]`],["py","py18",/data ?class/,"`@dataclass`, yalnızca veri tutan sınıflar için `__init__` ve yazdırmayı senin yerine üretir. Alanları türleriyle yazman yeter.",`from dataclasses import dataclass
@dataclass
class Nokta:
    x: int
    y: int = 0
print(Nokta(3))`,"Nokta(x=3, y=0)"],["py","py8",/\b(any|all)\b/,"`any` en az biri doğruysa, `all` **hepsi** doğruysa `True` verir. Boş listede `any` yanlış, `all` doğrudur.",`l = [2, 4, 5]
print(any(x > 4 for x in l), all(x % 2 == 0 for x in l))`,"True False"],[null,null,/(yazilimci|programci) ol|nereden basla|kariyer/,"Tek bir dille başla ve bırakma. Temel konular bitince küçük bir proje yap, sonra biraz büyüğünü; bitmiş iki üç proje, yarım on kurstan değerlidir. Yol haritaları bölümünde alanlara göre sırayı görebilirsin."],["c","c5",/dizi\w* .*topla/,"Toplamı 0'dan başlat, döngüyle her elemanı ekle. Toplam değişkenine ilk değer vermeyi unutma; yoksa içinde rastgele bir sayı olur.",`#include <stdio.h>
int main(void) {
  int d[] = {4, 5, 6}, t = 0;
  for (int i = 0; i < 3; i++) t += d[i];
  printf("%d\\n", t);
  return 0;
}`,"15"],["c","c7",/adres gonder|referans/,"Fonksiyon değerin **kopyasını** alır; asıl değişkeni değiştirsin istiyorsan adresini gönder: `artir(&x)`. İçeride `(*p)++` ile ona ulaşır. `scanf`'teki `&` bu yüzdendir.",`#include <stdio.h>
void artir(int *p) { (*p)++; }
int main(void) {
  int x = 5;
  artir(&x);
  printf("%d\\n", x);
  return 0;
}`,"6"],["c","c9",/calloc|realloc/,"`malloc(n)` içi belirsiz bellek verir, `calloc(adet, boyut)` **sıfırlanmış** verir. `realloc(p, yeni)` bloğu büyütür ve **taşıyabilir**: sonucu önce ayrı bir işaretçiye al, `NULL` değilse `p`'ye ata."],["c","c8",/struct\w* (pointer|isaretci)/,"Struct'ın adresini tutan işaretçidir; alanlarına `->` ile ulaşırsın. Büyük yapıyı kopyalamadan fonksiyona vermek için kullanılır.",`#include <stdio.h>
struct Kisi { int yas; };
void buyut(struct Kisi *k) { k->yas++; }
int main(void) {
  struct Kisi a = {20};
  buyut(&a);
  printf("%d\\n", a.yas);
  return 0;
}`,"21"],["c",null,/warning|\buyari/,"**Uyarı** programı durdurmaz ama çoğu zaman gerçek bir hatayı gösterir: başlatılmamış değişken, yanlış `%` belirteci, `=` ile `==` karışıklığı. Uyarısız derlenene kadar düzelt."],["c","c1",/implicit declaration/,"Derleyici bu fonksiyonu tanımıyor: ya adı yanlış yazılmış, ya `#include` eksik (`printf` → `<stdio.h>`, `strlen` → `<string.h>`, `malloc` → `<stdlib.h>`), ya da fonksiyonun kullanıldığı yerden **aşağıda** tanımlı."],["js","p10",a("setinterval|set interval"),"`setInterval(f, 1000)`, `f`'yi yaklaşık her saniye çalıştırır; durdurana kadar sürer. Dönen numarayı sakla ve işin bitince `clearInterval(id)` de."],["js","p17",/bubbl|kabarma|stoppropagation/,"**Kabarma**: tıklama önce tıklanan öğede, sonra sırayla üstündeki öğelerde çalışır. Bu sayede listenin kendisine tek dinleyici koyup `olay.target` ile hangisine basıldığını bulabilirsin. Yukarı çıkmasını `stopPropagation()` durdurur."],["js","p14",/flex-? ?wrap/,"`flex-wrap: wrap`, sığmayan öğelerin alt satıra geçmesine izin verir. Yazmazsan hepsi tek satırda sıkışır ve küçülür."],["js","p15",/media quer|@media/,"`@media (min-width: 700px) { … }` içindeki kurallar yalnızca ekran o kadar genişse uygulanır. Önce telefon düzenini yaz, geniş ekran için ekle."],["js","p42",/validation|dogrulama|girdi (denet|kontrol)/,'Girdiyi iki yerde denetle: **tarayıcıda** hızlı geri bildirim için (`required`, `type="email"`), **sunucuda** güvenlik için. Tarayıcıdaki denetim atlanabilir, tek başına yetmez.'],["js","p9",/hata firlat|\bthrow\b/,'`throw new Error("Yaş eksi olamaz")` çalışmayı durdurur ve en yakın `catch`\'e gider. Mesajda neyin yanlış olduğunu yaz. Beklenen durumlar için (aranan bulunamadı gibi) değer döndürmek daha uygundur.',`try {
  throw new Error("olmadı");
} catch (e) {
  console.log(e.message);
}`,"olmadı"],[null,null,/(api|gizli) ?(key|anahtar)/,"API anahtarı **sunucuda**, koddan ayrı bir ortam değişkeninde durur. Tarayıcıya giden koda ve git deposuna yazılmaz; ikisini de herkes okuyabilir. Sızdıysa silmek yetmez, sağlayıcıdan iptal edip yenisini al."],[null,null,a("token|belirtec"),"**Token**, giriş yaptıktan sonra “bu benim” demek için gönderdiğin geçici belgedir; parolayı her istekte yollamazsın. Çalınırsa senin yerine geçilebilir, bu yüzden süresi kısa olmalı. (Derleyicilerde ise token, kodun en küçük parçasıdır.)"],["js","p48",/normalizasyon|normalization/,"**Normalizasyon**, aynı bilgiyi tabloda tekrar tekrar yazmamaktır: müşterinin adresi her siparişte değil, müşteri tablosunda **bir kez** durur; sipariş yalnızca müşterinin kimliğini taşır. Değişince tek yer güncellenir."],["js","p41",a("crud"),"**CRUD**, veriyle yapılan dört temel iştir: oluştur (Create), oku (Read), güncelle (Update), sil (Delete). HTTP'de `POST`, `GET`, `PATCH`, `DELETE`; SQL'de `INSERT`, `SELECT`, `UPDATE`, `DELETE`."],["js","p5",/dizi\w* birlestir|\bconcat\b/,'İki diziyi uç uca eklemek için `[...a, ...b]` ya da `a.concat(b)`. Elemanları metin yapmak için `dizi.join(", ")`.',`const a = [1, 2], b = [3];
console.log([...a, ...b].length, a.join("-"));`,"3 1-2"],["js","p13",/css.*renk|renk ver|background/,"Yazı rengi `color`, zemin `background`. Değer ad (`navy`), onaltılık (`#0b1530`) ya da `rgb(…)` olabilir. Yazı ile zemin arasında yeterli karşıtlık bırak; açık gri üstüne beyaz okunmaz."]),e.KAM_SSS.push(["py","py1",/(sayi|int)\w*.*(string|str\b|metne|metin|yaziya).*cevir|(string|str\b|metn)\w*.*(sayi|int)\w*.*cevir/,'`str(42)` sayıyı metne, `int("42")` metni tam sayıya, `float("4.2")` ondalıklıya çevirir. Metin sayıya benzemiyorsa `ValueError` gelir.','print(str(42) + "!", int("42") + 1, float("4.5"))',"42! 43 4.5"],["py","py5",/karistir|\bshuffle\b/,"`random.shuffle(liste)` listenin kendisini karıştırır ve `None` döndürür. Aslını korumak için `random.sample(liste, len(liste))`.",`import random
l = [1, 2, 3]
random.shuffle(l)
print(sorted(l))`,"[1, 2, 3]"],["py","py5",/liste\w*.*(yari|parca|ilk \w+ eleman|\bbol|dilim)/,"Dilimleme: `l[:n]` ilk n eleman, `l[n:]` gerisi. Yarısı için `len(l) // 2`; `/` ondalıklı verir ve sıra olarak kullanılamaz.",`l = [1, 2, 3, 4, 5]
o = len(l) // 2
print(l[:o], l[o:])`,"[1, 2] [3, 4, 5]"],["py","py7",/(iki |)sozlu\w*.*birlestir/,"`{**a, **b}` ya da `a | b` yeni bir sözlük verir. Aynı anahtar ikisinde de varsa **sağdaki** kazanır. `a.update(b)` ise `a`'yı değiştirir.",`a = {"x": 1, "y": 2}
b = {"y": 9}
print({**a, **b})`,"{'x': 1, 'y': 9}"],[null,null,/sifira bol/,"Bölmeden **önce** böleni denetle: sıfırsa ne yapılacağına sen karar ver (mesaj, 0, atla). Python hata verip durur, C'de tam sayı bölmesi programı çökertir, JavaScript `Infinity` ya da `NaN` üretir."],["py","py3",/1.?(den|dan)? .*(kadar|e|a) .*topla|kadar.*topla/,"0'dan başlayan bir toplam tut, sayıları sırayla ekle. `range`'in son değeri dahil olmadığı için bitişe 1 ekle.",`toplam = 0
for i in range(1, 11):
    toplam += i
print(toplam)`,"55"],["py","py3",/geri(ye)?( dogru)? say|tersten say|geri sayim/,"`range(baş, son, -1)` aşağı doğru sayar; `son` yine dahil değildir.",`for i in range(3, 0, -1):
    print(i)`,`3
2
1`],["py","py3",/carpim tablo/,"İç içe iki döngü: dıştaki satırı, içteki sütunu gezer. Tek bir sayının tablosu için bir döngü yeter.",`n = 4
for i in range(1, 4):
    print(f"{n} x {i} = {n * i}")`,`4 x 1 = 4
4 x 2 = 8
4 x 3 = 12`],[null,null,/fibonac/,"Fibonacci'de her sayı önceki ikisinin toplamıdır: 0, 1, 1, 2, 3, 5… Yalnızca **son iki** değeri tutman yeter; her adımda ikisini birden kaydırırsın. Düz özyineleme aynı hesabı defalarca yapar, büyük sayıda çok yavaşlar."],["py","py3",/ucgen|piramit|yildiz(lar|la)\b(?!.*(neden|parla|gok))|yildiz\w* (desen|sekil|ciz)/,"Kaçıncı satırdaysan o kadar yıldız: metni sayıyla çarpabilirsin. Ortalamak için önüne `n - i` boşluk koy.",`n = 3
for i in range(1, n + 1):
    print(" " * (n - i) + "*" * (2 * i - 1))`,`  *
 ***
*****`],["py","py9",/tekrar (sor|iste)|gecerli girdi|yanlis gir/,"`while True` içinde sor, geçerliyse `break` ile çık. Sayı bekliyorsan `int()` çağrısını `try` içine al; `ValueError` gelirse uyarıp başa dön."],["py","py4",/(iki|birden (fazla|cok)) deger.*don|return.*\b(iki|birden (fazla|cok))\b/,"Virgülle ayırarak döndür: `return a, b`. Aslında tek bir demet döner; karşılarken `x, y = f()` diye açarsın.",`def uclar(l):
    return min(l), max(l)
kucuk, buyuk = uclar([4, 9, 2])
print(kucuk, buyuk)`,"2 9"],["py","py6",/(metin|metni|string|kelime)\w*.*liste.*cevir/,'`list("abc")` harflere, `"a b c".split()` sözcüklere ayırır.','print(list("abc"), "bir iki".split())',"['a', 'b', 'c'] ['bir', 'iki']"],["py","py7",/(tekrar|ayni) (eden|olan)\w*|tekrarlari (sil|at|kaldir)|benzersiz/,"`set(liste)` tekrarları atar ama sırayı bozar. Sırayı korumak için `list(dict.fromkeys(liste))`.","print(list(dict.fromkeys([3, 1, 3, 2, 1])))","[3, 1, 2]"],["py","py7",/sozlu\w*.*sirala/,"`sorted`'a neye göre sıralayacağını söyle: `d.items()` çiftler verir, `cift[1]` değerdir.",`d = {"a": 3, "b": 1, "c": 2}
print(sorted(d.items(), key=lambda cift: cift[1]))`,"[('b', 1), ('c', 2), ('a', 3)]"],["py",null,/virtual ?env|\bvenv\b|sanal ortam/,"**Sanal ortam**, her projenin paketlerini ayrı bir klasörde tutar; böylece iki proje farklı sürüm isteyince çakışmaz. `python -m venv .venv` ile kurulur. Buradaki derslerde gerekmez."],["py","py1",a("abs|mutlak deger"),"`abs(x)` sayının sıfıra uzaklığını, yani eksi işaretsiz hâlini verir. İki sayının farkının büyüklüğü için `abs(a - b)`.","print(abs(-7), abs(3 - 10))","7 7"],["py","py5",/\bis\b.*==|==.*\bis\b/,"`==` **değerler eşit mi**, `is` ise **aynı nesne mi** diye sorar. İki ayrı liste eşit olabilir ama aynı nesne değildir. `is`'i yalnızca `None` için kullan: `if x is None`.",`a = [1]
b = [1]
print(a == b, a is b)`,"True False"],[null,null,/merge ?sort|birlestirmeli siralama/,"**Merge sort**: diziyi ikiye böl, her yarıyı aynı yolla sırala, sonra iki sıralı yarıyı baştan karşılaştırarak birleştir. Süresi hep O(n log n)'dir; bedeli, birleştirme için ek bellek."],[null,null,/bubble ?sort|kabarcik(?!lan)|siralama algoritma/,"En basiti **kabarcık sıralama**: yan yana iki elemanı karşılaştır, ters duruyorsa yerlerini değiştir, değişim kalmayana kadar tekrarla. O(n²) olduğu için öğrenmek içindir; gerçek işte dilin hazır sıralamasını (`sorted`, `qsort`, `sort`) kullan."],["c","c6",/(buyuk|kucuk) harf|toupper|tolower/,"`<ctype.h>` içindeki `toupper` ve `tolower` **tek** karakter çevirir; metin için döngüyle hepsini gez. Türkçe harflerde çalışmaz.",`#include <stdio.h>
#include <ctype.h>
int main(void) {
  char s[] = "kod";
  for (int i = 0; s[i] != '\\0'; i++) s[i] = (char)toupper((unsigned char)s[i]);
  printf("%s\\n", s);
  return 0;
}`,"KOD"],["c","c5",/(dizi|metin|string)\w*.*\bters/,"İki uçtan ortaya doğru yürü, karşılıklı elemanların yerini değiştir. Ortaya gelince **dur**; sona kadar gidersen her şey eski hâline döner.",`#include <stdio.h>
int main(void) {
  int d[] = {1, 2, 3}, n = 3;
  for (int i = 0; i < n / 2; i++) {
    int t = d[i];
    d[i] = d[n - 1 - i];
    d[n - 1 - i] = t;
  }
  printf("%d %d %d\\n", d[0], d[1], d[2]);
  return 0;
}`,"3 2 1"],["c","c5",/en (buyuk|kucuk)/,"İlk elemanı en büyük say, ötekileri gez, daha büyüğünü görünce değiştir. 0'dan başlatma: hepsi eksiyse yanlış sonuç verir.",`#include <stdio.h>
int main(void) {
  int d[] = {-4, -9, -2}, en = d[0];
  for (int i = 1; i < 3; i++) if (d[i] > en) en = d[i];
  printf("%d\\n", en);
  return 0;
}`,"-2"],["c","c3",/\basal\b/,"2'den başla, `i * i <= n` oldukça dene. Bölen bulursan asal değildir. Karekökten sonrasına bakmak gereksiz: büyük bölenin küçük bir eşi zaten olurdu. 0 ve 1 asal değildir.",`#include <stdio.h>
int asal(int n) {
  if (n < 2) return 0;
  for (int i = 2; i * i <= n; i++) if (n % i == 0) return 0;
  return 1;
}
int main(void) {
  printf("%d %d\\n", asal(7), asal(9));
  return 0;
}`,"1 0"],["c","c3",/faktoriyel/,"Çarpımı **1**'den başlat ve 2'den n'e kadar çarp. `int` 13! değerini tutamaz; `long long` 20!'e kadar yeter.",`#include <stdio.h>
int main(void) {
  long long c = 1;
  for (int i = 2; i <= 5; i++) c *= i;
  printf("%lld\\n", c);
  return 0;
}`,"120"],["c","c5",/ortalama/,"Toplamı `int` tutsan bile bölmeden önce `double`'a çevir; yoksa küsurat atılır: `(double)toplam / n`. `n` sıfırsa bölme.",`#include <stdio.h>
int main(void) {
  int d[] = {70, 85}, t = 0;
  for (int i = 0; i < 2; i++) t += d[i];
  printf("%.1f\\n", (double)t / 2);
  return 0;
}`,"77.5"],["c","c2",/(tek|cift) (mi|mu|sayi)|cift mi/,"`n % 2 == 0` ise çift, değilse tektir. Tek için `n % 2 == 1` yazma: eksi tek sayılarda kalan -1 çıkar; `n % 2 != 0` doğrusudur.",`#include <stdio.h>
int main(void) {
  int n = -3;
  printf("%s\\n", n % 2 == 0 ? "çift" : "tek");
  return 0;
}`,"tek"],["c","c4",a("global|global degisken|yerel degisken"),"Fonksiyonun dışında tanımlanan değişken **globaldir**: her fonksiyon görür ve değiştirebilir, program bitene kadar yaşar. Bu yüzden hatası zor bulunur; değerleri parametre ve `return` ile taşımayı seç."],["c",null,/\bgoto\b/,"`goto`, programı etiketli bir satıra atlatır. Okumayı zorlaştırdığı için döngü ve fonksiyon yeğlenir. Kabul gören tek yaygın kullanımı, hata çıkınca ortak temizlik satırına gitmektir."],["c","c1",a("unsigned|signed"),"`unsigned` yalnızca sıfır ve artı değer tutar; eksi yerine iki kat büyüğe ulaşır. Tuzağı: `unsigned` sıfırdan 1 çıkarırsan -1 değil **çok büyük** bir sayı olur. Eksiye düşebilecek hesapta kullanma."],["c","c8",a("union"),"`union`, alanlarını **aynı bellekte** üst üste tutar; bir anda yalnızca biri geçerlidir. `struct`'ta ise hepsi yan yanadır. Hangisinin dolu olduğunu ayrıca saklaman gerekir."],["c","c13",/fonksiyon (pointer|isaretci)/,"**Fonksiyon işaretçisi** bir fonksiyonun adresini tutar; böylece “ne yapılacağını” başka bir fonksiyona parametre olarak verirsin. `qsort`'a verdiğin karşılaştırma böyledir.",`#include <stdio.h>
int topla(int a, int b) { return a + b; }
int main(void) {
  int (*islem)(int, int) = topla;
  printf("%d\\n", islem(2, 3));
  return 0;
}`,"5"],["c","c15",/\beof\b/,'**EOF**, “okunacak bir şey kalmadı” işaretidir. `while (scanf("%d", &x) == 1)` okuma başarılı oldukça döner ve girdi bitince kendiliğinden durur.'],["js","p5",/^(?!.*(tekrar|ayni|kopya)).*dizi\w* .*\b(ekle|sil|cikar|kaldir)|\bpush\b|\bsplice\b/,"Sona ekle `push`, başa ekle `unshift`; sondan al `pop`, baştan al `shift`. Ortadan silmek için `splice(sira, 1)`; koşula uyanları atıp yeni dizi almak için `filter`.",`const d = [1, 2, 3];
d.push(4);
d.splice(1, 1);
console.log(d.join(), d.filter((x) => x !== 3).join());`,"1,3,4 1,4"],["js","p5",/dizi\w* .*(uzunlu|kac eleman)|\.length/,"`dizi.length` eleman sayısını verir; parantez yazılmaz. Son elemanın sırası `length - 1`'dir.",`const d = ["a", "b", "c"];
console.log(d.length, d[d.length - 1]);`,"3 c"],["js","p5",/(dizi|metn|metin|string|kelime)\w* .*\bters/,"`[...dizi].reverse()` ters çevrilmiş kopya verir; `dizi.reverse()` asıl diziyi değiştirir. Metin için önce harflere ayır.",'console.log([...[1, 2, 3]].reverse().join(), [..."kod"].reverse().join(""));',"3,2,1 dok"],["js","p7",/(tekrar|ayni) (eden|olan)\w*|tekrarlari (sil|at|kaldir)|benzersiz/,"`Set` her değeri bir kez tutar ve sırayı korur: `[...new Set(dizi)]`.","console.log([...new Set([3, 1, 3, 2])].join());","3,1,2"],["js","p16",/class\w* (ekle|cikar|degis)|\bclasslist\b/,'`oge.classList.add("acik")` ekler, `remove` çıkarır, `toggle` varsa çıkarır yoksa ekler. Görünümü CSS\'te yaz, JavaScript yalnızca sınıfı değiştirsin.'],["js","p18",/(input|kutu|form)\w*.*(deger|al\b|alma|oku)/,'`document.querySelector("#ad").value` kutudaki yazıyı verir; her zaman **metindir**. Sayı gerekiyorsa `Number(…)`. Değeri sayfa açılırken değil, düğmeye basılınca oku.'],["js","p10",/(settimeout|setinterval|zamanlayici)\w*.*(durdur|iptal)|cleartimeout|clearinterval/,"Kurarken dönen numarayı sakla: `const id = setTimeout(…)`, sonra `clearTimeout(id)`. `setInterval` için `clearInterval(id)`."],["js","p6",/(obje|nesne)\w*.*(gez|dongu|dolas)|object\.(keys|entries)/,"`Object.entries(nesne)` anahtar ve değer çiftlerini verir; `for…of` ile gezersin.","for (const [ad, adet] of Object.entries({ elma: 3, armut: 5 })) console.log(ad, adet);",`elma 3
armut 5`],["js","p2",/truthy|falsy/,'`if` içine her değer yazılabilir. **Yanlış** sayılanlar yalnızca şunlardır: `false`, `0`, `""`, `null`, `undefined`, `NaN`. Gerisi doğrudur; boş dizi `[]` ve boş nesne `{}` bile.','console.log(Boolean(""), Boolean("0"), Boolean([]));',"false true true"],["js","p6",/optional chaining|\?\.|\?\?/,"`a?.b`, `a` yoksa hata vermek yerine `undefined` verir. `x ?? 5` ise `x` yalnızca `null` ya da `undefined` olduğunda 5'i kullanır; 0 ve boş metin korunur.",`const k = {};
console.log(k.adres?.sehir, 0 ?? 5, null ?? 5);`,"undefined 0 5"],["js","p21",/virtual dom|sanal dom/,"**Sanal DOM**, React'in ekranın nasıl olması gerektiğini bellekte tuttuğu hafif kopyadır. Veri değişince yenisini eskisiyle karşılaştırır ve gerçek sayfada yalnızca **farkı** günceller."],["js",null,/\.?env dosya|\benv\b/,"`.env`, parola ve API anahtarı gibi **gizli ayarların** koddan ayrı durduğu dosyadır. `.gitignore`'a eklenir, asla paylaşılmaz. Tarayıcıya giden koda gizli anahtar konmaz; orada herkes görebilir."],[null,null,/status code|durum kod/,"**Durum kodu** yanıtın sonucunu söyler. İlk rakama bak: 2xx oldu (`200`, `201`), 3xx başka yere bak, 4xx istek hatalı (`400`, `401` giriş yap, `403` yetkin yok, `404` yok), 5xx sunucuda sorun (`500`)."],["js","p11",/semantik|semantic/,"**Semantik HTML**, öğeyi görünüşüne göre değil **anlamına** göre seçmektir: `<nav>`, `<main>`, `<article>`, `<button>`. Ekran okuyucular ve arama motorları sayfayı böyle anlar; tıklanan şeye `<div>` değil `<button>` yaz."],["js","p17",/sayfa\w* (yonlendir|degis|git)|location\.href/,'`location.href = "/profil.html"` başka sayfaya götürür. Yalnızca bağlantı gerekiyorsa JavaScript\'e gerek yok, `<a href>` kullan. Kullanıcıdan gelen adrese yönlendirme; önce izin verilen adreslerden mi diye denetle.'],["js","p1",/rastgele|math\.random/,"`Math.random()` 0 ile 1 arası ondalıklı sayı verir (1 dahil değil). Zar için: `Math.floor(Math.random() * 6) + 1`.",`const zar = Math.floor(Math.random() * 6) + 1;
console.log(zar >= 1 && zar <= 6);`,"true"]),e.KAM_SSS.push(["py","py1",/(string|metin|str|yazi).*(int|sayi).*(topla|birles)|(int|sayi).*(string|metin|str|yazi).*(topla|birles)/,"Python metinle sayıyı kendiliğinden toplamaz, `TypeError` verir. Ne istediğini söylemelisin: toplama için `int(metin)`, yan yana yazma için `str(sayi)` ya da f-string.",`metin = "5"
print(int(metin) + 3)
print(metin + str(3))
print(f"{metin} ve {3}")`,`8
53
5 ve 3`],["py","py1",/yorum satir/,"`#` işaretinden satır sonuna kadar olan her şey **yorumdur**; Python okumaz. Kodun ne yaptığını değil, **neden** öyle yaptığını yaz.",`fiyat = 100  # KDV hariç
print(fiyat)`,"100"],["py","py4",/parametre.*arguman|arguman.*parametre/,'**Parametre**, fonksiyonu tanımlarken verdiğin addır; **argüman**, çağırırken gönderdiğin değerdir. Aşağıda `ad` parametre, `"Ece"` argümandır.',`def selam(ad):
    return "Merhaba " + ad
print(selam("Ece"))`,"Merhaba Ece"],["py","py5",/liste.*(sirala|kucukten|buyukten)/,"`sorted(liste)` sıralı **yeni** bir liste verir, asıl liste değişmez. `liste.sort()` listenin **kendisini** sıralar ve `None` döndürür. Büyükten küçüğe: `reverse=True`.",`sayilar = [3, 1, 2]
print(sorted(sayilar))
print(sorted(sayilar, reverse=True))
print(sayilar)`,`[1, 2, 3]
[3, 2, 1]
[3, 1, 2]`],["py","py5",/^(?!.*yedek).*liste.*(ekle|insert)|\bappend\b/,"`append` sona **bir** eleman ekler, `insert(sira, deger)` araya sokar, `extend` başka bir listenin bütün elemanlarını ekler.",`l = [1, 2]
l.append(3)
l.insert(0, 0)
l.extend([4, 5])
print(l)`,"[0, 1, 2, 3, 4, 5]"],["py","py5",/^(?!.*(sozluk|dict|tekrar|ayni|kopya)).*(liste.*\b(sil|cikar|kaldir|atar|atmak)|\bpop\b|\bremove\b)/,"**Değere** göre silmek için `remove`, **sıraya** göre silmek için `pop`. `pop` sildiği elemanı geri verir; boş bırakırsan sondakini alır. Listeyi `for` ile gezerken içinden silme; eleman atlarsın.",`l = ["a", "b", "c"]
l.remove("a")
son = l.pop()
print(l, son)`,"['b'] c"],["py","py5",/liste.*ters|\breverse\b/,"`liste[::-1]` ters çevrilmiş yeni bir liste verir. `liste.reverse()` ise listenin kendisini çevirir.",`l = [1, 2, 3]
print(l[::-1])`,"[3, 2, 1]"],["py","py6",/(metn?i|string|yazi|kelime).*ters|palindrom/,"Metinler de dilimlenebilir: `[::-1]` sondan başa doğru okur. Palindrom, tersi kendisiyle aynı olan sözcüktür.",`s = "kavak"
print(s[::-1])
print(s == s[::-1])`,`kavak
True`],["py","py6",/ilk harf\w* buyuk|bas harf|\bcapitalize\b|\btitle\b/,"`capitalize()` yalnızca ilk harfi, `title()` her sözcüğün ilk harfini büyütür; ikisi de yeni metin verir. Türkçe `i` harfinde `I` üretir, `İ` değil.",`print("ada lovelace".capitalize())
print("ada lovelace".title())`,`Ada lovelace
Ada Lovelace`],["py","py6",/(buyuk|kucuk) harf|\bupper\b|\blower\b/,'`upper()` büyük, `lower()` küçük harfli **yeni** metin verir; asıl metin değişmez, sonucu bir ada bağla. Türkçedeki i/İ ayrımını bilmez: `"i".upper()` sonucu `I`\'dır.',`ad = "Python"
print(ad.upper(), ad.lower(), ad)`,"PYTHON python Python"],["py","py6",a("split|\\.split"),'`split` metni parçalara böler ve **liste** verir. Boş bırakırsan boşluklardan, `split(",")` dersen virgüllerden böler. Tersi `join`\'dir.',`print("elma armut".split())
print("a,b,c".split(","))`,`['elma', 'armut']
['a', 'b', 'c']`],["py","py6",a("join|\\.join"),"`ayrac.join(liste)` listedeki metinleri araya ayraç koyarak birleştirir. Elemanların hepsi metin olmalı; sayı varsa önce `str` ile çevir.",`print("-".join(["a", "b", "c"]))
print(", ".join(str(x) for x in [1, 2]))`,`a-b-c
1, 2`],["py","py7",/sozlu[kg].*(dongu|gez|for|dolas)|\.items/,"`for anahtar in d` yalnızca **anahtarları** gezer. İkisi birden gerekiyorsa `d.items()` kullan.",`d = {"elma": 3, "armut": 5}
for ad, adet in d.items():
    print(ad, adet)`,`elma 3
armut 5`],["py","py7",a("set|kume"),"**Küme** (`set`), her değeri yalnızca bir kez tutar ve sırası yoktur. Tekrarları atmak ve “içinde var mı?” sorusunu çok hızlı cevaplamak için kullanılır. Boş küme `set()`'tir; `{}` boş sözlük demektir.",`print(len({1, 2, 2, 3}))
print(2 in {1, 2})`,`3
True`],["py","py5",a("tuple|demet"),"**Demet** (`tuple`), sonradan değiştirilemeyen sıralı bir gruptur: `(3, 4)`. Koordinat gibi birlikte duran değerler için uygundur; fonksiyon birden çok değer döndürünce de demet gelir.",`nokta = (3, 4)
x, y = nokta
print(x + y)`,"7"],["py","py8",a("(?:list|liste) (?:comprehension|kavrama\\w*)|comprehension|kavrama"),"**Liste kavraması**, döngüyle liste kurmanın tek satırlık yazımıdır: `[ne_koyayım for eleman in liste if koşul]`. İki koşul ya da iç içe döngü gerekiyorsa normal `for` daha okunaklıdır.","print([x * x for x in range(5) if x % 2 == 0])","[0, 4, 16]"],["py","py9",a("try|except|try[ -]*except|istisna|exception"),"`try` içine hata çıkabilecek satırı, `except` içine o hata olursa yapılacak işi yazarsın; program çökmek yerine devam eder. Hangi hatayı beklediğini yaz (`except ValueError`), yoksa gerçek hataları da gizlersin.",`try:
    n = int("abc")
except ValueError:
    n = 0
print(n)`,"0"],["py","py1",a("import|modul|kutuphane"),"**Modül**, içinde hazır fonksiyonlar bulunan bir Python dosyasıdır. `import math` onu programına getirir, sonra `math.sqrt(9)` gibi kullanırsın. Tek bir parçasını almak için: `from math import sqrt`.",`import math
from random import randint
print(math.sqrt(9), 1 <= randint(1, 6) <= 6)`,"3.0 True"],["py",null,a("pip"),"**pip**, başkalarının yazdığı Python paketlerini bilgisayarına kuran araçtır: terminalde `pip install paket_adi`. Buradaki derslerde gerekmez; hepsi Python'la gelen standart kütüphaneyi kullanır."],["py","py16",/\bwith\b|^(?!.*(csv|json)).*dosya\w* .*\b(oku|yaz|ac|kapat)/,'`with open(ad) as f:` dosyayı açar ve blok bitince, hata çıksa bile **kendisi kapatır**. Okumak için `"r"`, baştan yazmak için `"w"` (eskisini siler!), sona eklemek için `"a"`. Türkçe harfler için `encoding="utf-8"` ekle.',`with open("not.txt", "w", encoding="utf-8") as f:
    f.write("süt\\nekmek")
with open("not.txt", encoding="utf-8") as f:
    for satir in f:
        print(satir.strip())`,`süt
ekmek`],["py","py1",/^(?!.*(sira|karistir)).*rastgele|\brandom\b/,"`random` modülü: `randint(1, 6)` iki uç **dahil** tam sayı, `choice(liste)` rastgele bir eleman verir. `shuffle(liste)` listeyi karıştırır.",`import random
zar = random.randint(1, 6)
print(1 <= zar <= 6)`,"True"],["py","py4",a("global|global degisken|yerel degisken|kapsam|scope"),"Fonksiyonun içinde oluşturulan değişken **yereldir**, dışarıdan görünmez. Dışarıdakine **global** denir; içeride okunabilir ama değiştirmek için `global` yazmak gerekir. Daha temizi: değeri parametreyle al, `return` ile geri ver.",`x = 1
def f():
    x = 5
    return x
print(f(), x)`,"5 1"],["py","py5",a("zip"),"`zip` iki listeyi fermuar gibi eşler: birinci birinciyle, ikinci ikinciyle. Kısa olan bitince durur.",`for ad, notu in zip(["Ece", "Can"], [90, 75]):
    print(ad, notu)`,`Ece 90
Can 75`],["py","py5",a("enumerate"),"`enumerate(liste)` gezerken hem **sırayı** hem elemanı verir; ayrıca sayaç tutman gerekmez. İkinci değer başlangıç sayısıdır.",`for i, ad in enumerate(["Ece", "Can"], 1):
    print(i, ad)`,`1 Ece
2 Can`],["py","py1",/yuvarla|\bround\b|virgulden sonra|(iki|2) basamak|ondalik.*(yaz|goster)/,'Ekranda iki basamak göstermek için f-string: `f"{x:.2f}"`. Değerin kendisini yuvarlamak için `round(x, 2)`. Tam yarıda `round` çift sayıya gider: `round(2.5)` sonucu 2\'dir.',`x = 3.14159
print(f"{x:.2f}")
print(round(x, 3), round(2.5))`,`3.14
3.142 2`],["py","py15",a("dekorator|decorator"),"**Dekoratör**, bir fonksiyonu alıp ona ek davranış katan fonksiyondur. `@ad` satırı, alttaki fonksiyonu sarmalar: süresini ölçmek, sonucu saklamak, yetki denetlemek gibi.",`def bagir(f):
    def sarmal(x):
        return f(x).upper()
    return sarmal
@bagir
def selam(ad):
    return "selam " + ad
print(selam("ece"))`,"SELAM ECE"],["py","py14",a("generator|uretec|yield"),"**Üreteç**, değerleri tek seferde değil **istendikçe** üretir. `yield` bir değer verir ve fonksiyonu orada bekletir. Çok büyük veride belleği doldurmaz.",`def say(n):
    for i in range(n):
        yield i
print(sum(say(4)))`,"6"],["py","py11",a("self"),"`self`, metodu çağıran **nesnenin kendisidir**. `a.ses()` yazınca Python `self` yerine `a`'yı koyar; böylece her nesne kendi verisini kullanır.",`class Kedi:
    def __init__(self, ad):
        self.ad = ad
    def ses(self):
        return self.ad + ": miyav"
print(Kedi("Pati").ses())`,"Pati: miyav"],["py","py4",/recursi|ozyinele|kendini cagir/,"**Özyineleme**, fonksiyonun problemi küçültüp kendini çağırmasıdır. İki parçası vardır: duracağı yer (**temel durum**) ve her adımda küçülen çağrı. Temel durum yoksa `RecursionError` alırsın.",`def faktoriyel(n):
    if n <= 1:
        return 1
    return n * faktoriyel(n - 1)
print(faktoriyel(5))`,"120"],["py","py3",/faktoriyel/,"`n!`, 1'den n'e kadar olan sayıların çarpımıdır. Çarpımı **1**'den başlat; 0'dan başlatırsan sonuç hep 0 kalır.",`n = 5
carpim = 1
for i in range(1, n + 1):
    carpim *= i
print(carpim)`,"120"],["py","py3",/\basal\b/,"Asal sayı yalnızca 1'e ve kendisine bölünür. 2'den başlayıp **kareköküne kadar** bölen ararsın; bulursan asal değildir. Neden kareköke kadar? Büyük bölenin küçük bir eşi zaten olurdu.",`def asal_mi(n):
    if n < 2:
        return False
    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            return False
    return True
print(asal_mi(7), asal_mi(9))`,"True False"],["py","py3",/^(?!.*(bolen|ortak)).*en (buyuk|kucuk).*(sayi|bul|eleman|deger)/,"Kısa yol `max(liste)` ve `min(liste)`. Mantığı: ilk elemanı en büyük say, ötekileri gez, daha büyüğünü görünce değiştir. 0'dan başlatma; hepsi eksiyse yanlış çıkar.",`sayilar = [4, 9, 2]
en = sayilar[0]
for s in sayilar:
    if s > en:
        en = s
print(en, max(sayilar))`,"9 9"],["py",null,/python.*(nerede|nerelerde|ne icin|ne ise yarar)/,"Python; veri analizi, yapay zekâ, otomasyon, web sunucuları ve bilimsel hesaplamada çok kullanılır. Tarayıcı arayüzü ve telefon uygulamasında ise JavaScript, Kotlin ya da Swift daha yaygındır."],[null,null,/\b(python|javascript|js|c)\b.*\b(mu|mi|yoksa|ile|ya da|ve)\b.*\b(python|javascript|js|c)\b/,"**Python**: yazımı sade, hızlı sonuç alırsın; veri ve otomasyon. **C**: bilgisayarın belleğini nasıl kullandığını öğretir; üniversite dersleri ve sistem programlama. **JavaScript**: sonucu tarayıcıda görürsün; web. Temel mantık hepsinde aynıdır, biri diğerine hazırlar."],["py","py1",a("mod|mod alma|kalan|yuzde isareti|%"),"`%` bölmenin **kalanını** verir: `7 % 3` sonucu 1'dir. Tek mi çift mi, 5'in katı mı, son basamak kaç gibi soruların anahtarıdır.","print(7 % 3, 10 % 5, 123 % 10)","1 0 3"],["py","py2",/\b(tek|cift)\b (sayi\w* )?(mi|mu|olup|oldugu)\b|\b(tek|cift) sayi|cift mi/,"Bir sayının 2'ye bölümünden **kalan** 0 ise çift, değilse tektir. Kalanı `%` verir.",`n = 7
if n % 2 == 0:
    print("çift")
else:
    print("tek")`,"tek"],["py","py2",a("elif"),"`elif`, “önceki koşul tutmadıysa bir de şuna bak” demektir. Yukarıdan aşağı denenir ve **ilk doğru** olan çalışır, gerisi atlanır. Bu yüzden dar koşulu üste yaz.",`n = 85
if n >= 90:
    print("A")
elif n >= 80:
    print("B")
else:
    print("C")`,"B"],["c","c5",/dizi.*(uzunlu|boyut|kac eleman)/,"C dizinin uzunluğunu sormaz; sen bilirsin. Dizinin **tanımlandığı yerde** `sizeof d / sizeof d[0]` eleman sayısını verir. Fonksiyona geçen dizide bu çalışmaz: orada yalnızca adres vardır, uzunluğu ayrıca gönder.",`#include <stdio.h>
int main(void) {
  int d[] = {4, 8, 15};
  printf("%d\\n", (int)(sizeof d / sizeof d[0]));
  return 0;
}`,"3"],["c","c5",/^(?!.*\b(char|yazi|ters|sondan)).*(dizi|array).*(tanimla|olustur|yaz|nedir|ne demek)/,"**Dizi**, aynı türden değerlerin yan yana durduğu yerdir. `int d[5];` beş sayılık yer ayırır; ilk değerleri `{}` ile verirsin, eksik kalanlar 0 olur.",`#include <stdio.h>
int main(void) {
  int d[5] = {10, 20, 30};
  for (int i = 0; i < 5; i++) printf("%d ", d[i]);
  printf("\\n");
  return 0;
}`,"10 20 30 0 0"],["c","c1",/scanf.*(atla|bekleme|calismi|gec)|(atla|bekleme).*scanf/,'Önceki girdiden kalan **Enter** (`\\n`) hâlâ sırada bekliyordur ve `%c` onu okur. Biçimin başına bir boşluk koy: `scanf(" %c", &harf)`. O boşluk, bekleyen boşluk ve satır sonlarını atlar.'],["c","c6",/char.*(string|metin|dizi).*|(string|metin).*char/,"`char` **tek** harf tutar ve tek tırnakla yazılır: `'a'`. C'de ayrı bir metin türü yoktur; metin, sonunda `'\\0'` bulunan bir `char` dizisidir ve çift tırnakla yazılır: `\"a\"` aslında iki karakterdir.",`#include <stdio.h>
int main(void) {
  char harf = 'a';
  char ad[] = "Ece";
  printf("%c %s %d\\n", harf, ad, (int)sizeof ad);
  return 0;
}`,"a Ece 4"],["c","c3",/do[ -]*while/,"`do … while` gövdeyi **önce çalıştırır**, koşula sonra bakar; yani en az bir kez döner. Menü göstermek ya da geçerli girdi gelene kadar sormak için uygundur. Sondaki `;` unutulmaz.",`#include <stdio.h>
int main(void) {
  int n = 10;
  do {
    printf("%d\\n", n);
    n++;
  } while (n < 5);
  return 0;
}`,"10"],["c","c3",/for (dongusu )?.*(nasil|yaz|calis)|^for (nedir|dongusu)/,"`for` üç parçadır: **başlangıç; koşul; adım**. Koşul doğru oldukça gövde çalışır, her turdan sonra adım işler.",`#include <stdio.h>
int main(void) {
  for (int i = 1; i <= 3; i++) {
    printf("%d\\n", i);
  }
  return 0;
}`,`1
2
3`],["c","c4",/header|baslik dosya|\.h (dosya|uzanti)/,'**Başlık dosyası** (`.h`), fonksiyonların **tanıtımını** taşır: adı, parametreleri, dönüş türü. Gövdeleri `.c` dosyasında durur. `<stdio.h>` sistemin, `"hesap.h"` senin dosyandır. Kod stüdyosunda deneyebilirsin.'],["c","c1",a("derleme|derleyici|compile|compiler"),"**Derleyici**, yazdığın C kodunu işlemcinin çalıştırabileceği makine koduna çevirir. Yazım hatalarını çalışmadan önce yakalar. Mantık hatalarını yakalamaz; onları çıktıya bakarak sen bulursun."],["c","c1",/(int|char|double|float|long).*kac (byte|bayt|bit)|kac (byte|bayt)/,"Bugünkü bilgisayarlarda genellikle `char` 1, `int` 4, `float` 4, `double` 8 bayttır. Kesin olan yalnızca `char`'ın 1 olmasıdır; ötekileri `sizeof` ile sor.",`#include <stdio.h>
int main(void) {
  printf("%d %d\\n", (int)sizeof(char), (int)(sizeof(int) >= 2));
  return 0;
}`,"1 1"],["c","c1",a("tasma|overflow|integer overflow"),"**Taşma**, sonucun türün sınırına sığmamasıdır. `int` yaklaşık ±2,1 milyar tutar; daha büyüğü için `long long` kullan. İşaretli sayıda taşmanın sonucu tanımsızdır, bu yüzden çarpmadan **önce** denetle."],["c","c7",/yer degis|\bswap\b|takas/,"Birini ezmeden önce **saklaman** gerekir: üçüncü bir değişken kullan. Bunu fonksiyonla yapacaksan değerleri değil **adresleri** gönder; yoksa yalnızca kopyalar değişir.",`#include <stdio.h>
void takas(int *a, int *b) {
  int t = *a;
  *a = *b;
  *b = t;
}
int main(void) {
  int x = 1, y = 2;
  takas(&x, &y);
  printf("%d %d\\n", x, y);
  return 0;
}`,"2 1"],["c","c15",/dosya.*(oku|yaz|ac)|\bfopen\b|\bfile \*/,'`fopen(ad, "r")` dosyayı açar; açamazsa `NULL` verir, **mutlaka denetle**. `fgets` satır satır okur, işin bitince `fclose`. Yazmak için `"w"` (eskisini siler), sona eklemek için `"a"`.'],["c","c7",a("const"),"`const`, “bu değer değişmeyecek” sözüdür; değiştirmeye kalkarsan derleyici durdurur. `const char *s` parametresi, fonksiyonun metni yalnızca **okuyacağını** söyler."],["c","c4",a("static"),"Fonksiyon içindeki `static` değişken **bir kez** oluşturulur ve çağrılar arasında değerini korur. Fonksiyonun ya da dosya değişkeninin önündeki `static` ise onu yalnızca o dosyaya özel yapar.",`#include <stdio.h>
int say(void) {
  static int n = 0;
  return ++n;
}
int main(void) {
  say();
  say();
  printf("%d\\n", say());
  return 0;
}`,"3"],["c","c14",a("#?define|makro"),"`#define AD deger`, derlemeden **önce** kodda gördüğü her `AD` yerine değeri yazar; türü ve kontrolü yoktur. Sabit sayılar için uygundur. İşlem içeriyorsa paranteze al: `#define KARE(x) ((x) * (x))`.",`#include <stdio.h>
#define KARE(x) ((x) * (x))
int main(void) {
  printf("%d\\n", KARE(2 + 1));
  return 0;
}`,"9"],["c","c7",/null (pointer|isaretci)|\bnull\b.*(nedir|ne demek)/,"`NULL`, “hiçbir yeri göstermiyor” anlamına gelen işaretçi değeridir. `*p` ile okumadan önce `if (p != NULL)` diye bak; `NULL`'u okumak programı çökertir. `malloc` ve `fopen` başarısız olunca `NULL` verir."],["c","c9",/(stack|yigin).*(heap|obek)|(heap|obek).*(stack|yigin)/,"**Stack**: fonksiyonun yerel değişkenleri; fonksiyon bitince kendiliğinden gider, hızlı ama küçüktür. **Heap**: `malloc` ile istediğin bellek; `free` diyene kadar durur, büyük olabilir. Fonksiyondan sonra da yaşayacak veri heap'e konur."],["c","c19",/matris|(iki|2) boyutlu/,"**Matris**, satır ve sütunlu dizidir: `int m[2][3]` iki satır, üç sütun. İç içe iki döngüyle gezilir; ilk sayı satır, ikincisi sütundur.",`#include <stdio.h>
int main(void) {
  int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
  for (int i = 0; i < 2; i++) {
    for (int j = 0; j < 3; j++) printf("%d ", m[i][j]);
    printf("\\n");
  }
  return 0;
}`,`1 2 3 
4 5 6`],["c","c8",a("struct|yapi"),"**struct**, birbiriyle ilgili değerleri tek bir ad altında toplar: bir öğrencinin adı ve notu gibi. Alanlara nokta ile ulaşırsın; `=` ile kopyalanınca bütün alanlar kopyalanır.",`#include <stdio.h>
struct Ogrenci { char ad[20]; int notu; };
int main(void) {
  struct Ogrenci o = {"Ece", 90};
  printf("%s %d\\n", o.ad, o.notu);
  return 0;
}`,"Ece 90"],["c","c8",a("typedef"),"`typedef`, var olan bir türe yeni bir **ad** verir. En çok `struct` için kullanılır: her seferinde `struct Nokta` yerine `Nokta` yazarsın.",`#include <stdio.h>
typedef struct { int x, y; } Nokta;
int main(void) {
  Nokta n = {3, 4};
  printf("%d\\n", n.x + n.y);
  return 0;
}`,"7"],["c","c12",a("enum"),"`enum`, birbirini izleyen sabitlere **ad** verir: `enum Gun { PZT, SAL, CAR };` → 0, 1, 2. Kodda çıplak 2 görmek yerine `CAR` okursun.",`#include <stdio.h>
enum Gun { PZT, SAL, CAR };
int main(void) {
  enum Gun g = CAR;
  printf("%d\\n", g);
  return 0;
}`,"2"],["c","c12",a("switch|switch case"),"`switch` bir değeri sırayla `case`'lerle karşılaştırır ve eşleşenden başlar. Her `case` sonuna `break` yaz; yoksa alttakiler de çalışır. Hiçbiri uymazsa `default`.",`#include <stdio.h>
int main(void) {
  int g = 2;
  switch (g) {
    case 1: printf("pazartesi\\n"); break;
    case 2: printf("salı\\n"); break;
    default: printf("başka\\n");
  }
  return 0;
}`,"salı"],["c","c11",a("bit|bit islem|bitwise"),"Bit işlemleri sayının 0 ve 1'leri üzerinde çalışır: `&` ikisi de 1 ise, `|` biri 1 ise, `^` farklıysa 1 verir. `<< 1` ikiyle çarpar, `>> 1` ikiye böler. `n & 1` sayının tek olup olmadığını söyler.",`#include <stdio.h>
int main(void) {
  printf("%d %d %d %d\\n", 6 & 3, 6 | 3, 6 ^ 3, 5 << 1);
  return 0;
}`,"2 7 5 10"],["c","c1",/printf.*(nasil|ne ise|ne yap|nedir)/,"`printf` ekrana yazar. Metindeki `%d` gibi belirteçlerin yerine, virgülden sonra verdiğin değerler **sırayla** konur. `\\n` alt satıra geçirir.",`#include <stdio.h>
int main(void) {
  int yas = 20;
  printf("Yaş: %d, boy: %.2f\\n", yas, 1.75);
  return 0;
}`,"Yaş: 20, boy: 1.75"],["js","p4",a("callback|geri cagirma"),"**Callback**, başka bir fonksiyona “işin bitince bunu çağır” diye verdiğin fonksiyondur. `map`'e, `addEventListener`'a ya da `setTimeout`'a verdiğin fonksiyonlar callback'tir. Parantezsiz verilir: `f`, `f()` değil.",`const uygula = (x, f) => f(x);
console.log(uygula(4, (n) => n * 2));`,"8"],["js","p10",a("promise|soz"),"**Promise**, henüz gelmemiş bir sonucun sözüdür: bekliyor, yerine geldi ya da reddedildi. Sonucu `await` ile ya da `.then` ile alırsın; reddedilirse `try/catch` ya da `.catch` yakalar."],["js","p17",a("event listener|addeventlistener|olay dinleyici|event|olay"),"`dugme.addEventListener(\"click\", f)`, “bu düğmeye tıklanınca `f`'yi çalıştır” demektir. `f`'yi parantezsiz ver; `f()` yazarsan hemen çalışır. Olayın bilgisi `f`'ye ilk parametre olarak gelir."],["js","p7",a("map|\\.map"),"`map` dizinin her elemanını verdiğin fonksiyondan geçirip aynı uzunlukta **yeni** bir dizi verir. Asıl dizi değişmez. Dönen değeri kullanmayacaksan `map` değil `forEach` ya da `for…of` yaz.",`const f = [10, 20];
console.log(f.map((x) => x + 1).join(","));`,"11,21"],["js","p7",a("filter|\\.filter"),"`filter`, fonksiyonun `true` döndürdüğü elemanlardan **yeni** bir dizi kurar. Hiçbiri uymazsa boş dizi gelir.",'console.log([1, 2, 3, 4].filter((x) => x % 2 === 0).join(","));',"2,4"],["js","p7",a("reduce|\\.reduce"),"`reduce` diziyi **tek bir sonuca** indirir: toplam, en büyük, sayım nesnesi. Her adımda birikeni ve sıradaki elemanı alır, yeni birikeni döndürür. İkinci parametre başlangıç değeridir; yazmayı unutma.","console.log([5, 7, 8].reduce((t, x) => t + x, 0));","20"],["js","p6",/spread|yayma|\.\.\.|uc nokta/,"`...` bir diziyi ya da nesneyi **açıp** elemanlarını yayar. Kopyalamak, birleştirmek ve bir alanı değiştirilmiş yeni nesne kurmak için kullanılır. Kopya yüzeyseldir: iç nesneler ortak kalır.",`const a = { x: 1, y: 2 };
const b = { ...a, y: 9 };
console.log(a.y, b.y, [...[1, 2], 3].length);`,"2 9 3"],["js","p6",a("destructuring|yapi bozma|parcalama"),"**Destructuring**, nesnenin ya da dizinin parçalarını tek satırda değişkenlere alır.",`const { ad, yas = 18 } = { ad: "Ece" };
const [ilk, ikinci] = [10, 20];
console.log(ad, yas, ilk + ikinci);`,"Ece 18 30"],["js","p1",a("template literal|sablon metin|backtick|ters tirnak"),"Ters tırnakla yazılan metnin içine `${…}` ile değer koyarsın; `+` ile birleştirmekten okunaklıdır ve birden çok satıra yayılabilir.",'const ad = "Ece";\nconsole.log(`Merhaba ${ad}, ${2 + 3} yeni ders`);',"Merhaba Ece, 5 yeni ders"],["js","p6",a("this"),"`this`, fonksiyonu **çağıran** nesnedir: `kedi.ses()` içinde `this`, `kedi`'dir. Ok fonksiyonlarının kendi `this`'i yoktur, dışarıdakini kullanır; bu yüzden nesne metodunu ok fonksiyonu olarak yazma.",`const kedi = { ad: "Pati", ses() { return this.ad + ": miyav"; } };
console.log(kedi.ses());`,"Pati: miyav"],["js","p4",a("hoisting|yukari tasima"),"`function` ile tanımlanan fonksiyonlar, satırı aşağıda olsa bile önceden kullanılabilir. `let` ve `const` ise tanımlandığı satıra kadar erişilemez: “Cannot access before initialization”.",`console.log(kare(3));
function kare(x) { return x * x; }`,"9"],["js","p1",a("parseint|number\\(|sayiya cevirme"),'`Number("12")` metnin **tamamını** sayıya çevirir, olmazsa `NaN` verir. `parseInt("12px", 10)` baştaki tam sayıyı alır, gerisini atar. Kullanıcı girdisinde `Number` daha güvenlidir.','console.log(Number("12") + 1, parseInt("12px", 10), Number("12px"));',"13 12 NaN"],["js","p10",a("settimeout|set timeout"),"`setTimeout(f, 1000)`, `f`'yi en az 1000 milisaniye sonra çalıştırır; program bu sırada **beklemez**, sonraki satıra geçer. Süre 0 olsa bile önce eldeki kod biter."],["js","p16",a("local ?storage"),"`localStorage`, tarayıcıda siteye özel küçük bir defterdir; sekme kapansa da silinmez. Yalnızca **metin** tutar: nesneyi `JSON.stringify` ile yaz, `JSON.parse` ile oku. Parola gibi gizli şeyler için uygun değildir."],["js","p19",a("fetch|\\bajax"),"`fetch(adres)` sunucuya istek atar ve bir söz döndürür. Önce `await fetch(…)`, sonra `res.ok` denetimi, sonra `await res.json()`. Yalnızca ağ koparsa reddedilir; 404 gelirse hata vermez, onu `res.ok` söyler."],["js","p21",a("react"),"**React**, arayüzü küçük parçalara (bileşenlere) bölen bir JavaScript kütüphanesidir. Sen veriye göre ekranın nasıl **görünmesi gerektiğini** yazarsın; veri değişince ekranı React günceller."],["js","p21",a("component|bilesen"),"**Bileşen**, ekranın bir parçasını döndüren fonksiyondur: düğme, kart, liste. Adı **büyük harfle** başlar ve `<Kart />` diye kullanılır. Aynı bileşeni farklı `props` ile tekrar tekrar kullanabilirsin."],["js","p22",a("props?"),'**Props**, bir bileşene dışarıdan verdiğin değerlerdir: `<Kart ad="Ece" />`. Bileşen onları okur ama **değiştirmez**. Değişmesi gereken veri `state` olmalıdır.'],["js","p23",a("use ?state|state"),"`useState`, bileşenin **hatırlamasını** sağlar: `const [sayi, setSayi] = useState(0)`. `setSayi(1)` deyince React ekranı yeniden çizer. `sayi = 1` yazarsan ekran değişmez."],["js","p26",a("use ?effect"),"`useEffect`, ekran çizildikten **sonra** dış dünyayla ilgilenmek içindir: veri çekmek, sayaç kurmak. İkinci parametre ne zaman yeniden çalışacağını söyler: `[]` bir kez, `[id]` ise `id` değişince. Kurduğun şeyi temizlemek için fonksiyon döndür."],["js","p13",/^css (nedir|ne)\b|^css$/,"**CSS**, sayfanın görünümünü yazar: renk, yazı, boşluk, yerleşim. Kural, bir **seçici** ile özelliklerden oluşur: `.dugme { color: navy; }`. HTML iskeleti kurar, CSS giydirir."],["js","p14",a("flex|flexbox"),"**Flexbox**, öğeleri tek bir yönde dizer ve hizalar. Kapsayıcıya `display: flex` yaz; `justify-content` ana yönde, `align-items` karşı yönde hizalar, `gap` aralarına boşluk koyar."],["js","p14",/css.*ortala|ortala(mak|yam|yab|n)|(div|yazi|oge|kutu|dugme|resim)\w*.*ortala/,"En kısa yol: kapsayıcıya `display: grid; place-items: center;`. Yalnızca yatayda ortalamak için genişliği olan öğeye `margin-inline: auto`, yazı için `text-align: center`. Dikeyde ortalamak için kapsayıcının bir yüksekliği olmalı."],["js","p15",/responsive|duyarli tasarim|mobil uyum|telefon.*(sig|uyum)/,"**Duyarlı tasarım**, sayfanın her ekran genişliğinde düzgün durmasıdır. Sabit piksel yerine esnek ölçüler, `flex-wrap` ya da `grid` ile kendiliğinden kırılan sütunlar, gerekirse `@media (min-width: 700px)` kullan. Önce telefonu tasarla."],["js","p37",/binary search|ikili arama/,"**İkili arama**, **sıralı** dizide her adımda ortaya bakıp yarısını eler. 1000 elemanda en çok 10 adım yeter: O(log n). Dizi sıralı değilse çalışmaz.",`function bul(d, x) {
  let a = 0, b = d.length - 1;
  while (a <= b) {
    const o = Math.floor((a + b) / 2);
    if (d[o] === x) return o;
    if (d[o] < x) a = o + 1; else b = o - 1;
  }
  return -1;
}
console.log(bul([1, 3, 5, 7], 5), bul([1, 3], 4));`,"2 -1"],["js","p32",/hash ?(map|table|tablo)/,"**Hash map**, anahtarı doğrudan yerine çeviren yapıdır; eleman sayısı büyüse de aramak ortalama aynı sürer: O(1). JavaScript'te `Map`, Python'da `dict`. “Bunu daha önce gördüm mü?” sorusunun en iyi aracıdır.",`const say = new Map();
for (const h of "kelek") say.set(h, (say.get(h) || 0) + 1);
console.log(say.get("k"), say.get("e"));`,"2 2"],["js","p41",/\bget\b.*\bpost\b|\bpost\b.*\bget\b/,"`GET` veri **ister**, sunucuda bir şey değiştirmez, bilgiler adreste görünür. `POST` veri **gönderir** ve genellikle yeni kayıt oluşturur, bilgiler isteğin gövdesindedir. Parola gibi şeyler asla adrese yazılmaz."],["js","p41",a("rest|rest api|restful"),"**REST**, sunucu adreslerini düzenleme biçimidir: her şeyin bir adresi vardır (`/kitaplar/5`), ne yapılacağını yöntem söyler: `GET` oku, `POST` ekle, `PATCH` değiştir, `DELETE` sil. Sonucu durum kodu anlatır."],[null,null,a("http"),"**HTTP**, tarayıcı ile sunucunun konuşma kuralıdır: tarayıcı **istek** gönderir (yöntem ve adres), sunucu **yanıt** verir (durum kodu ve içerik). 200 tamam, 404 bulunamadı, 500 sunucu hatasıdır. HTTPS aynı konuşmanın şifreli hâlidir."],[null,null,a("cookie|cerez"),"**Çerez**, sunucunun tarayıcıya bıraktığı küçük nottur; tarayıcı onu sonraki isteklerde geri gönderir. Oturumun açık kalması böyle sağlanır. Oturum çerezinde `HttpOnly`, `Secure` ve `SameSite` ayarları bulunmalıdır."],["js","p43",a("jwt|json web token"),"**JWT**, sunucunun imzaladığı küçük bir kimlik belgesidir. İçini **herkes okuyabilir**; imza yalnızca değiştirilmediğini gösterir. Bu yüzden içine gizli bilgi koyma ve kısa ömürlü yap."],["js","p43",a("cors"),"Tarayıcı, bir sitenin başka bir sitenin yanıtını okumasını varsayılan olarak engeller. **CORS**, sunucunun “şu siteye izin veriyorum” demesidir: `Access-Control-Allow-Origin`. Hata tarayıcıda görünür ama çözüm **sunucudadır**."],["js",null,a("node|node ?js|node\\.js"),"**Node.js**, JavaScript'i tarayıcı dışında çalıştıran programdır. Böylece aynı dille sunucu ve komut satırı araçları yazabilirsin. Orada `document` yoktur; onun yerine dosya ve ağ erişimi vardır."],["js",null,a("npm"),"**npm**, JavaScript paketlerini indirip yöneten araçtır. `package.json` projenin hangi paketleri kullandığını yazar, `npm install` onları kurar. Bir paketi eklemeden önce gerçekten gerekli mi diye bak."],["js",null,a("typescript|ts"),"**TypeScript**, JavaScript'e **tür** ekleyen dildir: `ad: string`. Yanlış türü daha çalıştırmadan editörde görürsün. Sonunda yine JavaScript'e çevrilir; önce JavaScript'i öğrenmek doğru sıradır."],[null,null,/(vs ?code|visual studio|editor|python|gcc).*(kurul|kurmali|indir|yukle)|kurulum/,"Burada hiçbir şey kurman gerekmez; kodun tarayıcıda çalışır. Kendi bilgisayarında da çalışmak istersen VS Code'u resmî sitesi `code.visualstudio.com`'dan indir, sonra kullandığın dilin eklentisini kur."],[null,null,/(gunde|ne kadar|kac saat|kac gun|kac ay).*(calis|surer|ogren)/,"Düzenli kısa çalışma, seyrek uzun çalışmadan iyidir: günde 30-45 dakika. Her gün önce eski konudan birkaç soru, sonra yeni konu. Süreden çok, görevi **bakmadan** yazabilmen önemlidir."],[null,null,/temiz kod|okunakli kod|iyi kod/,"Üç alışkanlık yeter: **anlamlı adlar** (`x` yerine `toplam`), **tek iş yapan kısa fonksiyonlar**, **tekrarı ortak bir fonksiyona almak**. Kodunu bitirince “Kodumu incele” de; satır satır bakayım."]),e.KAM_SSS.push(["py","py1",/kalan(i|ini)?\b/,"Bölümün kalanını `%` verir, tam kısmını `//`. İkisi birlikte bir sayıyı basamaklarına ayırmaya yarar.","print(17 % 5, 17 // 5)","2 3"],["py","py5",/iki liste|listeleri (birlestir|esle)|(ayni anda|birlikte).*(gez|dongu)/,"Yan yana gezmek için `zip(a, b)`; uç uca eklemek için `a + b`.",`a = [1, 2]
b = ["x", "y"]
for s, h in zip(a, b):
    print(s, h)
print(a + b)`,`1 x
2 y
[1, 2, 'x', 'y']`],["py","py6",/bosluk.*\b(sil|kaldir|temizle|at)|\bstrip\b/,'`strip()` baştaki ve sondaki boşlukları atar. Aradakilerin hepsi için `replace(" ", "")` kullan.',`s = "  a b  "
print("[" + s.strip() + "]")
print(s.replace(" ", ""))`,`[a b]
ab`],["py","py6",/kac (kere|kez|tane|defa)|harf\w* say|\bcount\b/,'`metin.count("a")` tek bir harfi sayar. Bütün harfleri saymak için sözlük tut ya da `collections.Counter` kullan.',`s = "kelebek"
say = {}
for h in s:
    say[h] = say.get(h, 0) + 1
print(s.count("e"), say["k"])`,"3 2"],["py","py5",/^(?!.*(medyan|ortanca|sapma)).*ortalama/,"Ortalama = toplam ÷ adet. Liste boşsa sıfıra bölme hatası çıkar, önce onu denetle.",`notlar = [70, 80, 90]
if notlar:
    print(sum(notlar) / len(notlar))`,"80.0"],["py","py5",/^(?!.*(hane|onceki|ardisik)).*((liste|sayi).*(toplam|\btopla)|toplam.*(bul|hesap))|\bsum\b/,"Kısa yol `sum(liste)`. Mantığı: 0'dan başlayan bir toplam tut, her elemanı üstüne ekle.",`toplam = 0
for x in [4, 5, 6]:
    toplam += x
print(toplam, sum([4, 5, 6]))`,"15 15"],["py","py1",/yer(ini|lerini)? degis|\bswap\b|\btakas\w* (et|yap|islem|ned|nas)|(sayi|degisken|deger)\w* takas/,"Python'da tek satır yeter: `a, b = b, a`. Sağ taraf önce hesaplandığı için ara değişken gerekmez.",`a, b = 1, 2
a, b = b, a
print(a, b)`,"2 1"],["py",null,/beklet|\bsleep\b|saniye bekle/,"`import time` yazıp `time.sleep(2)` dersen program iki saniye bekler. Tarayıcıdaki derslerde gerek yoktur; beklemek yalnızca çıktıyı geciktirir."],["py","py5",/bos liste(?! (mi|kontrol))|^(?!.*(string|metin|yazi|kelime|tek satir)).*liste (nasil )?(olustur|tanimla|yap)|^liste(ler)? (nedir|ne demek)/,"Liste köşeli parantezle kurulur: `[]` boş, `[1, 2]` dolu. İçine her tür konabilir; sonradan `append` ile büyür. Elemanlara 0'dan başlayan sırayla ulaşırsın.",`l = []
l.append("süt")
l.append("ekmek")
print(l[0], len(l))`,"süt 2"],["py","py5",/icinde (var|yok)|(eleman|deger|liste|sozluk|anahtar)\w* var mi\b|iceriyor mu/,"`in` sorar: `x in liste` sonucu `True` ya da `False` olur. Metinde parçayı, sözlükte **anahtarı** arar.",`print(3 in [1, 2, 3])
print("ev" in "sevgi")
print("x" in {"x": 1})`,`True
True
True`],["py","py7",/sozlu[kg]\w*.*\b(sil|cikar|kaldir)/,'`del d["x"]` siler ama anahtar yoksa `KeyError` verir. `d.pop("x", None)` yoksa sessizce geçer ve sildiği değeri döndürür.',`d = {"x": 1, "y": 2}
print(d.pop("x", None), d)`,"1 {'y': 2}"],["py","py7",/^(?!.*(baska sozluk|iki sozluk|birlestir)).*sozlu[kg]\w*.*\b(ekle|yeni|guncelle|degistir)/,'Atama yeter: `d["x"] = 5`. Anahtar yoksa eklenir, varsa değeri değişir.',`d = {}
d["elma"] = 3
d["elma"] = 4
print(d)`,"{'elma': 4}"],["py","py6",/(sayi|harf|rakam) (mi|mu)\b|\bisdigit\b|\bisalpha\b/,"`isdigit()` hepsi rakam mı, `isalpha()` hepsi harf mi diye sorar. Eksi ve ondalık sayılarda `isdigit` yanlış der; onlar için `try` içinde `float()` dene.",'print("42".isdigit(), "4a".isdigit(), "abc".isalpha())',"True False True"],["py","py1",/karekok|\bsqrt\b/,"`n ** 0.5` ya da `math.sqrt(n)`. Sonuç ondalıklı gelir; tam sayı karekök için `math.isqrt(n)`.",`import math
print(9 ** 0.5, math.sqrt(16), math.isqrt(17))`,"3.0 4.0 4"],["py","py1",/\bus (alma|al|nasil)|kuvvet|\*\*/,"`**` üs alır: `2 ** 10`. `^` üs değildir, bit işlemidir.","print(2 ** 10, 5 ** 2)","1024 25"],["py","py1",a("float|int|str(?!es)|tur|veri tipi|degisken tipi|veri turu"),'Dört temel tür: `int` tam sayı (`5`), `float` ondalıklı (`2.5`, virgül değil **nokta**), `str` metin (`"5"`), `bool` doğru/yanlış. Türü `type(x)` söyler.','print(type(5).__name__, type(2.5).__name__, type("5").__name__, type(True).__name__)',"int float str bool"],["py","py3",/ic ice/,"Dıştaki döngünün **her turunda** içteki baştan sona döner. Dış 3, iç 2 tur ise gövde 6 kez çalışır. Tablo, çarpım çizelgesi ve ikili karşılaştırmada kullanılır.",`for i in range(1, 3):
    for j in range(1, 4):
        print(i * j, end=" ")
    print()`,`1 2 3 
2 4 6 `],["py","py3",/while true/,"`while True` bilerek sonsuz başlatılan döngüdür; içinden `break` ile çıkarsın. Kaç kez döneceğini önceden bilmediğinde kullanışlıdır. `break`'e ulaşan bir yol olduğundan emin ol.",`n = 1
while True:
    n *= 2
    if n > 50:
        break
print(n)`,"64"],["py","py2",a("pass"),"`pass` hiçbir şey yapmaz; boş bırakılamayan bir bloğun yerini tutar. “Burayı sonra yazacağım” demektir."],["py","py9",a("assert"),"`assert koşul`, koşul yanlışsa programı `AssertionError` ile durdurur. Kendi varsayımlarını denemek içindir; kullanıcı girdisini denetlemek için `if` ve `raise` kullan."],["py","py6",/slic|dilimle|(metin|kelime|string)\w* (harf|parca)|ilk harf|son harf/,"`s[baş:son]` bir dilim alır; `son` dahil değildir. Tek harf için `s[0]`, son harf için `s[-1]`, ilk üç harf için `s[:3]`.",`s = "python"
print(s[0], s[-1], s[:3], s[2:4])`,"p n pyt th"],["py","py1",/\bsep\b|\bend\b|^(?!.*\bliste).*yan yana|^(?!.*(surekli|durmadan|sayi)).*ayni satir/,'`print` her çağrıda alt satıra geçer. `end=" "` satır sonunu, `sep="-"` değerlerin arasına konanı değiştirir.',`print(1, 2, 3, sep="-")
print("a", end=" ")
print("b")`,`1-2-3
a b`],["py","py11",/__init__|kurucu|constructor/,"`__init__`, nesne oluşturulurken kendiliğinden çalışır ve başlangıç değerlerini yerleştirir. `self.ad = ad`, gelen değeri nesneye kaydeder.",`class Hesap:
    def __init__(self, bakiye):
        self.bakiye = bakiye
print(Hesap(100).bakiye)`,"100"],["py","py4",/\*?args|kwargs/,"`*args` fazla değerleri bir **demette**, `**kwargs` adıyla verilenleri bir **sözlükte** toplar. Kaç değer geleceği belli olmayan fonksiyonlarda kullanılır.",`def f(*args, **kwargs):
    return sum(args), kwargs
print(f(1, 2, birim="TL"))`,"(3, {'birim': 'TL'})"],["py","py17",a("regex|duzenli ifade\\w*|re modul\\w*"),'**Düzenli ifade**, metinde kalıp aramaktır: `\\d+` “bir ya da daha çok rakam” demektir. Kalıbı `r"…"` ile yaz. Basit işler için `in` ve `split` daha okunaklıdır.',`import re
print(re.findall(r"\\d+", "3 elma, 12 armut"))`,"['3', '12']"],["py","py18",/\b(bugun|tarih|saat)\w* .*\b(al|yaz|goster|fark|hesapla|cevir|bul|ekle|bicim|format|python|kod)\w*(?<!almak istiyorum)$|saat (al|yaz)|bugunun tarihi|\bdatetime\b|\bstrftime\b/,'`from datetime import datetime` yazıp `datetime.now()` ile şu anı alırsın. İki tarihin farkı gün sayısı verir; yazdırmak için `strftime("%d.%m.%Y")`.',`from datetime import date
print((date(2026, 1, 10) - date(2026, 1, 1)).days)
print(date(2026, 1, 9).strftime("%d.%m.%Y"))`,`9
09.01.2026`],["c","c6",/^(?!.*dosya).*\bfgets\b|\b(string|metin|cumle|isim)\w*.*\b(oku|al\b|alma)/,'Boşluklu metin için `fgets(ad, sizeof ad, stdin)`: en çok dizinin aldığı kadarını okur, taşmaz. Sondaki satır sonunu da alır; `ad[strcspn(ad, "\\n")] = 0;` ile silinir. `scanf("%s")` ilk boşlukta durur.'],["c","c6",/(metin|string|kelime)\w*.*(uzunlu|kac harf)|strlen/,"`strlen(s)`, sondaki `'\\0'`a kadar olan karakterleri sayar; onu saymaz. `<string.h>` gerekir. Türkçe harfler iki bayt tuttuğu için sayı fazla çıkabilir.",`#include <stdio.h>
#include <string.h>
int main(void) {
  printf("%d\\n", (int)strlen("kitap"));
  return 0;
}`,"5"],["c","c7",/dizi.*fonksiyon|fonksiyon.*dizi/,"Diziyi gönderince aslında **ilk elemanının adresi** gider. Bu yüzden fonksiyon asıl diziyi değiştirebilir ve uzunluğu bilmez; uzunluğu ayrıca ver.",`#include <stdio.h>
int topla(const int d[], int n) {
  int t = 0;
  for (int i = 0; i < n; i++) t += d[i];
  return t;
}
int main(void) {
  int d[] = {1, 2, 3};
  printf("%d\\n", topla(d, 3));
  return 0;
}`,"6"],["c","c4",/rastgele|\brand\b|\bsrand\b/,"`rand() % 6 + 1` zar atar. Her çalıştırmada farklı gelsin diye programın başında **bir kez** `srand(time(NULL))` yaz. `<stdlib.h>` ve `<time.h>` gerekir."],["c","c2",/\bbool\b/,"`#include <stdbool.h>` ile `bool`, `true`, `false` gelir. Aslında C'de 0 **yanlış**, 0 dışındaki her sayı **doğru** sayılır.",`#include <stdio.h>
#include <stdbool.h>
int main(void) {
  bool buyuk = 5 > 3;
  printf("%d\\n", buyuk);
  return 0;
}`,"1"],["c","c1",/virgullu|ondalik/,"Ondalıklı sayı için `double` kullan, `%.2f` ile iki basamak yazdır. İki tam sayının bölümü tam sayı verir: `7 / 2` sonucu 3'tür; `7 / 2.0` yaz.",`#include <stdio.h>
int main(void) {
  printf("%d %.2f\\n", 7 / 2, 7 / 2.0);
  return 0;
}`,"3 3.50"],["c","c7",a("adres|bellek adresi"),"**Adres**, bir değişkenin bellekte durduğu yerin numarasıdır. `&x` adresi verir; o adresi tutan değişkene **işaretçi** denir, `*p` ile oradaki değere ulaşırsın."],["c","c9",/\bfree\b/,"`free(p)`, `malloc` ile aldığın belleği geri verir. Unutursan program çalıştıkça bellek dolar (**sızıntı**). Verdikten sonra o adresi kullanma; aynı adresi iki kez `free` etme. `p = NULL;` yazmak iyi alışkanlıktır."],["c","c9",/dangling|sarkan isaretci/,"**Sarkan işaretçi**, artık geçerli olmayan bir yeri gösterir: `free` edilmiş bellek ya da bitmiş bir fonksiyonun yerel değişkeni. Bazen çalışıyor gibi görünmesi onu daha tehlikeli yapar."],["c","c10",a("(?:bagli|baglantili) liste|linked list"),"**Bağlı liste**, her elemanı bir sonrakinin **adresini** tutan yapıdır. Araya eklemek ve silmek ucuzdur; ama n'inci elemana gitmek için baştan yürümen gerekir. Son eleman `NULL` gösterir."],["c","c4",a("void"),"`void` “yok” demektir. `void selam(void)`: değer döndürmez, parametre almaz. `void *` ise türü belli olmayan bir adrestir; `malloc` bunu döndürür."],["c","c15",/argc|argv/,"Programa komut satırından verilen sözcüklerdir: `argc` kaç tane olduğunu, `argv` kendilerini tutar. `argv[0]` programın adıdır, senin verdiklerin 1'den başlar."],[null,null,/ternary|uclu operator|\? ?:|soru isareti(?!\w* nokta)/,"`koşul ? a : b`, kısa bir `if/else`'tir: koşul doğruysa `a`, değilse `b`. Python'da `a if koşul else b` yazılır. İç içe kullanma, okunmaz olur."],["c","c3",/\+\+/,"Tek başına yazılınca ikisi aynıdır: `i`'yi bir artırır. Fark ifadenin içindedir: `i++` önce **eski** değeri verir sonra artırır, `++i` önce artırır.",`#include <stdio.h>
int main(void) {
  int i = 5;
  int a = i++;
  int b = ++i;
  printf("%d %d %d\\n", a, b, i);
  return 0;
}`,"5 7 7"],["c","c2",/&&|\|\||\band\b.*\bor\b|ve veya(?! bit)/,"`&&` ve, `||` veya, `!` değil. `a && b`'de `a` yanlışsa `b`'ye **bakılmaz**. Tek `&` ve `|` bit işlemidir, karıştırma. `1 < x < 5` yazılmaz: `x > 1 && x < 5`."],["c",null,a("makefile|make"),"**Makefile**, projenin nasıl derleneceğini yazan dosyadır; `make` yalnızca değişen dosyaları yeniden derler. Tek dosyalık programlarda gerekmez."],["c",null,a("gcc|clang"),"`gcc` ve `clang`, C derleyicileridir: `gcc -Wall main.c -o program` kodu çalıştırılabilir dosyaya çevirir. `-Wall` uyarıları açar, hep kullan. Burada derleyici tarayıcıda çalışır."],["c","c4",/\bus (alma|al|nasil)|kuvvet|karekok|\bsqrt\b|\bpow\b/,"`<math.h>` içindeki `pow(x, y)` ve `sqrt(x)`; ikisi de `double` döndürür. Kendi bilgisayarında derlerken sona `-lm` ekle. Tam sayı üssü için döngüyle çarpmak daha kesindir."],["js","p7",/ortalama|(dizi|sayi)\w*.*toplam/,"Toplamı `reduce` ile al, eleman sayısına böl. Boş dizide sonuç `NaN` olur; önce uzunluğu denetle.",`const d = [70, 80, 90];
const t = d.reduce((a, x) => a + x, 0);
console.log(t, t / d.length);`,"240 80"],["js","p8",/tarih|\bdate\b/,'`new Date()` şu anı verir; Türkçe yazmak için `tarih.toLocaleDateString("tr-TR")`. Dikkat: `getMonth()` ocak için **0** döndürür. İki tarihin farkı milisaniyedir; güne çevirmek için 86 400 000\'e böl.',`const fark = new Date("2026-01-10") - new Date("2026-01-01");
console.log(fark / 86400000);`,"9"],["js","p7",/foreach/,"`forEach` her eleman için bir iş yapar ve **bir şey döndürmez**; `map` ise dönen değerlerden yeni dizi kurar. Yeni bir dizi istiyorsan `map`, yalnızca yazdıracaksan `forEach` ya da `for…of`.","console.log([1, 2].map((x) => x * 2).join(), [1, 2].forEach((x) => x * 2));","2,4 undefined"],["js","p6",/(nesne|obje)\w*.*\b(ekle|yeni|sil)/,"`kisi.yas = 20` alan yoksa ekler, varsa değiştirir. Silmek için `delete kisi.yas`. Adı değişkendeyse köşeli parantez: `kisi[alan]`.",`const k = { ad: "Ece" };
k.yas = 20;
delete k.ad;
console.log(Object.keys(k).join());`,"yas"],["js","p7",/^(?!.*(ortadan|sirali|en (buyuk|kucuk))).*dizi\w* .*\b(ara\b|arama|bul|var mi)|\bfind\b|\bincludes\b/,"`includes(x)` var mı diye sorar, `indexOf(x)` sırasını, `find(f)` koşula uyan **ilk elemanı**, `filter(f)` hepsini verir. `find` bulamazsa `undefined` döner.",`const d = [5, 12, 8];
console.log(d.includes(8), d.indexOf(12), d.find((x) => x > 6));`,"true 1 12"],["js","p7",/^(?!.*(geriden|tersten|sondan)).*(dizi\w*.*sirala|sirala.*(yanlis|dizi))|\.sort\b|^sort\b/,"`sort()` elemanları **metin** sayar; bu yüzden 10, 9'dan önce gelir. Sayılar için karşılaştırma ver: `d.sort((a, b) => a - b)`. Diziyi yerinde değiştirir; kopyasını sıralamak için `[...d].sort(…)`.","console.log([10, 9, 1].sort().join(), [10, 9, 1].sort((a, b) => a - b).join());","1,10,9 1,9,10"],["js","p16",/(element|oge)\w*.*(sec|bul|al\b)|queryselector|getelementbyid/,'`document.querySelector(".kart")` CSS seçicisine uyan **ilk** öğeyi, `querySelectorAll` hepsini verir. Bulamazsa `null` gelir; betiğin öğeden önce çalışıyor olabilir.'],["js","p17",/(buton|dugme)\w*.*(tikla|bas)|^(?!.*sinif).*tiklayinca|onclick/,'Düğmeyi seç, olayı dinle: `dugme.addEventListener("click", () => { … })`. Fonksiyonu **çağırma**, adını ver. İşlemin sonunda ekranda değişecek öğeyi güncellersin.'],["js","p18",/^(?!.*(metod|\bget\b|\bpost\b)).*form.*(yenile|gonder)|preventdefault/,"Tarayıcı formu gönderince sayfayı kendiliğinden yeniler. `submit` olayında ilk satıra `olay.preventDefault()` yaz; sonra veriyi kendin işlersin."],["js","p1",a("typeof"),'`typeof x` değerin türünü metin olarak verir: `"number"`, `"string"`, `"boolean"`. İki tuzağı var: `typeof null` sonucu `"object"`, `typeof []` da `"object"`. Dizi için `Array.isArray(x)`.','console.log(typeof 5, typeof "5", typeof null, Array.isArray([]));',"number string object true"],["js","p4",/\bimport\b|\bexport\b|modul/,'Bir dosyadan `export` ile dışarı verdiğini, ötekinde `import { ad } from "./dosya.js"` ile alırsın. `export default` dosyanın tek ana değeridir ve süslü parantezsiz alınır. Kod stüdyosunda iki dosyayla deneyebilirsin.'],["js","p9",/try.*catch|hata yakala/,"`try` içinde hata çıkarsa program durmaz, `catch` bloğuna geçer. Hatayı boş bir `catch` ile yutma; en azından yazdır. `await` ile gelen hatalar da böyle yakalanır.",`try {
  JSON.parse("{bozuk");
} catch (e) {
  console.log(e.name);
}`,"SyntaxError"],["js","p15",a("grid"),"**Grid**, sayfayı satır ve sütunlara böler: `display: grid; grid-template-columns: 1fr 2fr; gap: 16px`. İki yönlü düzen için Grid, tek sıra hizalama için Flexbox seç."],["js","p13",/position|absolute|\brelative\b|\bsticky\b/,"`relative` öğeyi kendi yerine göre kaydırır; `absolute` akıştan çıkarıp en yakın `position` verilmiş **atasına** göre yerleştirir; `fixed` ekrana, `sticky` kaydırınca kenara yapışır. Önce Flexbox ya da Grid yetiyor mu diye bak."],["js","p44",/^sql (nedir|ne|nasil|dili)\b|^sql$/,"**SQL**, veritabanına soru sorma dilidir: `SELECT ad FROM kitaplar WHERE fiyat < 100` “100'den ucuz kitapların adını getir” demektir. Lablar bölümünde Veritabanları ve SQL yolunda gerçek bir veritabanında deneyebilirsin."],["js","p44",a("veritabani|veri tabani|database"),"**Veritabanı**, veriyi düzenli ve kalıcı saklayan, aynı anda çok kişiye güvenle açan programdır. İlişkisel olanlarda veri **tablolarda** durur ve SQL ile sorulur."],["js","p43",a("xss|cross site scripting"),"**XSS**, bir sitenin kullanıcıdan gelen metni kod olarak çalıştırmasıdır. Korunma: kullanıcı metnini `innerHTML` ile değil `textContent` ile yaz, React'in kendi kaçışını kapatma, içerik güvenliği kuralı (CSP) ekle."],["js","p43",a("csrf"),"**CSRF**, başka bir sitenin, oturumu açık kullanıcının tarayıcısına habersiz istek yaptırmasıdır. Korunma: çerezde `SameSite`, değişiklik yapan isteklerde tek kullanımlık belirteç, `GET` ile veri değiştirmemek."],[null,null,/(sifre|parola)\w*.*(sakla|kaydet|tut|veritaban)/,"Parola **asla düz metin saklanmaz**. Sunucuda her parola için ayrı rastgele tuzla, yavaş bir özetleme (`scrypt`, `bcrypt`, `argon2`) uygulanır; girişte özetler karşılaştırılır. Böylece veri sızsa bile parolalar okunmaz."],[null,null,a("cache|onbellek"),"**Önbellek**, bir sonucu saklayıp aynısı istenince yeniden hesaplamamaktır. Hız kazandırır; zor yanı, saklanan bilgi **eskiyince** ne zaman yenileneceğine karar vermektir."],["js",null,a("websocket|web socket"),"**WebSocket**, tarayıcı ile sunucu arasında açık kalan iki yönlü hattır. Sunucu, sorulmadan haber gönderebilir: sohbet, canlı skor, oyun. Ara sıra veri çekmek için `fetch` yeter."],[null,null,a("docker|container|konteyner"),"**Docker**, programı çalışması için gereken her şeyle birlikte paketler; paket her bilgisayarda aynı çalışır. “Bende çalışıyordu” sorununu çözer. Önce programı yazmayı öğren, sonra buna bak."],[null,null,a("localhost"),"**localhost** kendi bilgisayarındır (`127.0.0.1`). Geliştirirken çalıştırdığın siteyi `http://localhost:3000` gibi bir adreste yalnızca sen görürsün."],[null,null,/front ?end|back ?end|on yuz|arka yuz|full ?stack/,"**Ön yüz** (frontend) kullanıcının gördüğü kısımdır: HTML, CSS, JavaScript. **Arka yüz** (backend) sunucuda çalışır: veriyi saklar, yetkiyi denetler. İkisi HTTP ile konuşur; ikisini de yapana full stack denir."]),e.KAM_SSS.unshift(["py","py8",/\bmap\b.*\bfilter\b|\bfilter\b.*\bmap\b/,"`map(f, liste)` her elemana `f` uygular, `filter(f, liste)` koşula uyanları seçer. Sonuç liste değildir; `list(...)` ile çevir. Python'da aynı işi çoğu zaman **liste kavraması** daha okunur yapar.",`l = [1, 2, 3, 4]
print(list(map(lambda x: x * 2, l)))      # [2, 4, 6, 8]
print(list(filter(lambda x: x > 2, l)))   # [3, 4]
print([x * 2 for x in l if x > 2])        # [6, 8]`,`[2, 4, 6, 8]
[3, 4]
[6, 8]`],["py","py4",/recursionerror|maximum recursion/,"Fonksiyon kendini **durmadan** çağırmış; Python yaklaşık 1000 çağrıda durdurur. Duracağı koşul yok, ya da her çağrıda o koşula yaklaşmıyor. İlk satıra `if n == 0: return …` gibi bir çıkış koy ve çağrıda `n`'yi küçülttüğünden emin ol."],["py","py4",/unboundlocalerror|referenced before assignment/,"Fonksiyonun içinde bir ada değer atıyorsan Python onu **yerel** sayar; atamadan önce okursan bu hata çıkar. Değeri parametre olarak al ve `return` ile geri ver.",`def artir(sayac):
    return sayac + 1
print(artir(4))`,"5"],["py","py9",/modulenotfound|no module named/,"Python o adda bir modül bulamadı. Önce **yazımı** denetle. Hazır gelenlerdense (`math`, `random`) sorun yazımdadır; dışarıdan bir paketse kendi bilgisayarında `pip install ad` ile kurman gerekir. Kendi dosyana `random.py` adını verme, asıl modülü gizler."],["py","py2",/tek satir\w* .*(if|kosul)|if.*tek satir/,"`a if koşul else b`: koşul doğruysa `a`, değilse `b`. Kısa seçimler için iyidir; iki koşul birden gerekiyorsa normal `if` yaz.",`yas = 20
print("yetişkin" if yas >= 18 else "çocuk")`,"yetişkin"],["py",null,/(ekran|konsol|terminal)\w* temizle/,"Python'da bunun için ortak bir komut yok; kendi terminalinde `clear` (Windows'ta `cls`) yazarsın. Buradaki derslerde her çalıştırma zaten boş çıktıyla başlar."],["py","py8",/satir say|kac satir/,'Dosyanın üzerinde gezip say: `with open("notlar.txt") as f: print(sum(1 for satir in f))`. Bütün dosyayı belleğe almadığı için büyük dosyada da çalışır. Elindeki bir metinse `len(metin.splitlines())`.',`metin = "bir\\niki\\nüç"
print(len(metin.splitlines()))`,"3"],["py","py5",/\bnot in\b|\bin operator|listede (var mi|yok mu)/,"`x in liste` içinde **var mı**, `x not in liste` içinde **yok mu** diye sorar. Metinde, sözlükte (anahtarlara bakar) ve kümede de çalışır.",`meyveler = ["elma", "armut"]
print("kiraz" not in meyveler, "elma" in meyveler)`,"True True"],["py","py5",/\bmatris|2 ?boyutlu|iki boyutlu/,"Matris, **listelerden oluşan listedir**: `m[satır][sütun]`. Boş matrisi `[[0] * 3] * 2` ile kurma; bütün satırlar aynı liste olur. `[[0] * 3 for _ in range(2)]` yaz.",`m = [[0] * 3 for _ in range(2)]
m[0][1] = 5
print(m)`,"[[0, 5, 0], [0, 0, 0]]"],["py",null,/python.*(yavas|hizli) mi|python.*neden yavas/,"Python satırları çalışırken yorumlar; C'ye göre epey yavaştır. Çoğu programda bunu fark etmezsin, çünkü zaman ağ ve disk beklerken geçer. Ağır hesabı `numpy` gibi içi C ile yazılmış paketler yapar. Önce **çalıştır**, sonra ölç."],["c","c1",/printf.*(sayi|yazdir)|^(?!.*adres).*(sayi|degisken).*(yazdir|printf)/,'`printf("%d\\n", x)`: `%d` yerine tam sayı gelir. `double` için `%f` (iki basamak: `%.2f`), karakter için `%c`, metin için `%s`.',`#include <stdio.h>
int main(void) {
  int x = 7;
  double y = 2.5;
  printf("%d %.2f\\n", x, y);
  return 0;
}`,"7 2.50"],["c","c6",/strcpy|string.*kopyala|metin.*kopyala/,"`strcpy(hedef, kaynak)` metni sonundaki `'\\0'` ile birlikte kopyalar. Hedefin **yeterince büyük** olup olmadığına bakmaz; sığmazsa belleği bozar. Sınırlı olanı yeğle: `snprintf(hedef, sizeof hedef, \"%s\", kaynak)`. Diziler `=` ile kopyalanmaz.",`#include <stdio.h>
int main(void) {
  char a[10];
  snprintf(a, sizeof a, "%s", "merhaba");
  printf("%s\\n", a);
  return 0;
}`,"merhaba"],["c","c7",/(pointer|isaretci|adres)\w* (aritmeti|topla|arttir)|\bp ?\+ ?1\b|\*\(p/,"`p + 1`, bir **bayt** değil bir **eleman** ileriyi gösterir. Bu yüzden `*(p + 2)` ile `p[2]` aynı şeydir. Dizinin dışına taşan bir adresi okumak tanımsız davranıştır.",`#include <stdio.h>
int main(void) {
  int d[3] = {10, 20, 30};
  int *p = d;
  printf("%d %d\\n", *(p + 2), p[1]);
  return 0;
}`,"30 20"],["c","c10",/undefined reference|undefined symbol/,"Derleyici fonksiyonun **tanıtımını** gördü ama bağlayıcı **gövdesini** bulamadı. Üç neden: adı yanlış yazılmış, gövdesini yazmamışsın ya da o `.c` dosyasını derleme komutuna eklememişsin. Matematik fonksiyonları için sona `-lm` ekle."],["c","c4",/recursive|rekursif/,"**Özyineleme**, fonksiyonun problemi küçültüp kendini çağırmasıdır. İki parçası olmalı: duracağı koşul ve küçülen çağrı.",`#include <stdio.h>
int fakt(int n) {
  if (n <= 1) return 1;
  return n * fakt(n - 1);
}
int main(void) {
  printf("%d\\n", fakt(5));
  return 0;
}`,"120"],["c",null,/\bc\b.*c\+\+|c\+\+.*\bc\b/,"**C++**, C'nin üzerine sınıflar, şablonlar ve zengin bir hazır kitaplık ekler; oyun ve büyük masaüstü programlarında yaygındır. **C** daha küçüktür; işletim sistemi ve gömülü cihazlarda kullanılır. C öğrenmek C++'a iyi bir temeldir, ama alışkanlıklar farklıdır."],["js",null,/\bcors\b|access-control-allow/,"Tarayıcı, bir sitenin sayfasının **başka bir sitenin** verisini izinsiz okumasını engeller. İzni karşı sunucu `Access-Control-Allow-Origin` başlığıyla verir; senin sayfandan düzeltilemez. Sunucu seninse başlığı ekle, değilse isteği kendi sunucundan yap."],["js","p6",/cannot (read|set) propert/,"Noktanın **solundaki** değer yok (`undefined` ya da `null`). Mesajdaki ad, okumaya çalıştığın özelliktir. En sık: seçici öğeyi bulamamıştır, veri henüz gelmemiştir ya da dizinin dışına çıkmışsındır. Olmayabilecek değer için `?.` kullan.",`const k = {};
console.log(k.adres?.sehir ?? "yok");`,"yok"],["js",null,/\bexpress\b/,'**Express**, Node.js ile sunucu yazmayı kısaltan pakettir: `app.get("/kitaplar", (istek, yanit) => yanit.json(liste))`. Sunucu tarafındaki derslerde aynı işi önce kendin yazarsın; sonra Express tanıdık gelir.'],["js",null,/sayfa\w* yenile\w*den|yenilemeden/,"İki parçası var: veriyi `fetch` ile al, sonra yalnızca değişen öğeyi güncelle (`oge.textContent = veri.ad`). Form kullanıyorsan `submit` olayında `olay.preventDefault()` yaz, yoksa tarayıcı sayfayı yeniler."],["js",null,/(cookie|cerez).*(session|oturum|localstorage)|(session|oturum|localstorage).*(cookie|cerez)/,"**Çerez** tarayıcıda duran ve her istekle sunucuya giden küçük nottur. **Oturum** sunucuda duran kayıttır; çerez yalnızca onun numarasını taşır. `localStorage` ise kendiliğinden gönderilmez ve sayfadaki her betik okuyabilir, oturum bilgisi koyma."],[null,null,/vs ?code.*pycharm|pycharm|hangi (editor|ide)|\bide\b nedir/,"Başlarken buradaki düzenleyici yeter. Kendi bilgisayarında **VS Code** hafiftir ve her dile uyar; **PyCharm** yalnızca Python için daha çok hazır araç sunar. İkisinin de ücretsiz sürümü var, seçim öğrenmeni değiştirmez."],[null,null,/matematik.*(sart|gerek|lazim|bilme)/,"Başlamak için dört işlem ve mantık yeter; ilk derslerde bundan fazlası gerekmez. Oyun, veri bilimi ve yapay zekâ ilerledikçe istatistik ve cebir ister; onu da ihtiyaç duyunca öğrenirsin."],[null,null,/ingilizce.*(sart|gerek|lazim|bilme)|ingilizcem/,"Başlamak için şart değil: dersler ve hata açıklamaları burada Türkçe. Ama hata mesajları ve belgeler İngilizcedir; her gördüğün sözcüğü öğren (`return`, `index`, `undefined`). Birkaç ayda teknik metin okur hâle gelirsin."],[null,null,/unutuyorum|aklimda (kalm|tutam)|cabuk unut/,"Normal; bir kez görülen şey unutulur. İşe yarayan iki şey var: **aralıklı tekrar** (Tekrar bölümündeki kartlar bunun için) ve bakmadan **kendin yazmak**. Bir dersi bitirdikten bir gün sonra görevini boş sayfadan yeniden yaz."],[null,null,/(yazilim|programlama|kodlama|python|c dili) (cok )?zor mu/,"İlk haftalar zordur, çünkü hem yeni bir dil hem yeni bir düşünme biçimi öğrenirsin. Sonra kolaylaşır. Zorluk genellikle zekâdan değil **ara vermekten** gelir: günde yarım saat, haftada bir gün beş saatten iyidir."],[null,null,/^(?!.*(diploma|universite|lise)).*(\bis\b (bul|bulabilir)|ise gir|iste kabul)/,"Söz veremem, ama ne işe yaradığını söyleyebilirim: bitmiş iki üç proje, onları anlatabilmek ve düzenli kod geçmişi. **Kariyer** sayfasında yollar ve gereken konular, **Projeler** sayfasında basitten zora fikirler var."],[null,null,/sertifika\w* .*(gecer|resmi|ise yarar|onayli|taniniyor)|belge\w* .*(gecer|resmi)/,"Buradaki belge bir yolu bitirdiğini gösterir; resmî bir diploma ya da onaylı sertifika **değildir**. İşveren için asıl değerli olan, belgenin yanında gösterebildiğin projelerdir."],[null,null,/\bseri\b.*(nedir|ne|nasil|bozul)|\bserim/,"**Seri**, art arda çalıştığın gün sayısıdır. Bir gün atlarsan yeniden başlar; öğrendiklerin silinmez. **Çalışma planım** sayfasındaki seri koruması açıksa haftada bir gün atlamak seriyi bozmaz. Amacı seni her gün kısa bir süre buraya getirmek."],[null,null,/\bxp\b/,"**XP**, bitirdiğin görev, lab ve tekrarlar için kazandığın puandır. Günlük hedefini ve seviyeni gösterir. Aynı görevi yeniden çözmek yerine yeni göreve geç; asıl kazanç puan değil."],[null,null,/yapay zeka.*(yerini|isimizi|issiz)|(yapay zeka|chatgpt).*(varken|yaziyor)/,"Yapay zekâ kod yazmayı hızlandırıyor; ama ne isteneceğini bilmek, çıkan kodun doğru olup olmadığını anlamak ve hatayı bulmak hâlâ sende. Bunun için temeli bilmen gerekir. Öğrenirken önce **kendin dene**, sonra yardım al."]),e.KAM_SSS.unshift([null,null,/\b(ucretli|ucretsiz|parali|bedava)\b|kac (tl|lira|para)\b.*(quagen|site|ders|uyelik)|(quagen|uyelik)\w* .*(fiyat|kac para)/,"Ücretsiz. Dersler, lablar, Pratik ve Kütüphane için para istenmez; yalnızca ücretsiz bir hesap açman gerekir."],[null,null,/(sifre|parola)m?i? ?\w*unut/,"Bu sitede parola yenileme **henüz yok**; parolanı ben de göremem. Tarayıcının parola yöneticisine bak, büyük olasılıkla kayıtlıdır. Hesabına hâlâ girebiliyorsan ilerlemeni Ayarlar’dan dosya olarak indirip sakla."],[null,null,/(hesab|uyelig)\w* .*(sil|kapat)/,"**Ayarlar → Veriler** bölümünde “Hesabını sil” var; parolanla onaylarsın. **Geri alınamaz.** Saklamak istediğin bir şey varsa önce aynı yerden verini dosya olarak indir."],[null,null,/(ilerleme|kayit|ders)\w* .*(kaybol|silin(mis|di)|gitmis|gorunmuyor|sifirlan)/,"Önce **doğru hesapla** girdiğine ve üstte **doğru dilin** seçili olduğuna bak; her dilin ilerlemesi ayrıdır. İnternetin yeni geldiyse sayfayı yenile. Daha önce indirdiğin bir yedek varsa Ayarlar → Veriler bölümünden geri yükleyebilirsin."],[null,null,/sertifika\w* .*(nasil|al|ne zaman|kazan)|belge\w* nasil al/,"Bir yoldaki **bütün görevleri ya da labları** bitirince belgen Sertifikalar sayfasında hazır olur; yazdırabilir ya da PDF olarak kaydedebilirsin. Resmî bir diploma değildir; asıl kanıt portföyündeki çalışmalardır."],[null,null,/\btema\w*\b.*(degis|nasil|koyu|acik)|(koyu|karanlik|gece) (tema|mod)/,"Üst çubuktaki **ay/güneş** düğmesi temayı değiştirir. Telefonda dişliye dokun: **Ayarlar → Görünüm**."],[null,null,/ders\w* .*(atla|kilitli|kilidi|acilmiyor)|kilitli ders|neden kilitli|kilit\w* (nasil )?ac/,"Bir dersin **yedi küçük görevini** bitirince sonraki ders açılır; kilitli görünenler bu yüzden kilitli. Konuları zaten biliyorsan **seviye sınavını** dene: altı görevin en az beşini ipucusuz geçersen temel dersleri atlarsın."],[null,null,/arkadas\w* .*(ekle|davet|yaris)/,"Menüden **Arkadaşlar** sayfasını aç: takma adınla bir bağlantı oluşturup arkadaşına yollarsın. O da aynı soruları çözer ve sonucu sana gönderir."],[null,null,/cevrimdisi|internetsiz|internet(im)? (yok|olmadan|yokken)/,"Daha önce açtığın dersler ve tekrar kartların internetsiz de çalışır. Python, C ve Linux ilk açılışta bir kez indirilir; onları önce **internet varken** çalıştırmış olman gerekir."],[null,null,/(telefon|tablet)\w* .*(ogren|calis|kullan|ders|olur mu)/,"Olur. Dersler, sorular, kartlar ve lablar telefonda çalışır; kod kutusunun üstünde parantez ve tırnak tuşları var. Uzun kod yazarken klavye rahat ettirir: telefonda **tekrar**, bilgisayarda **görev** iyi bir bölüşümdür."],[null,null,/(hata|sorun|sikayet|oneri)\w* .*(bildir|iletmek|iletebil)|kime yazabil/,"Hesap merkezindeki **Geri bildirim** bölümünden bildirebilirsin. Hangi sayfada, ne yaptığında olduğunu yaz. Kayıt herkese açıktır; parola ya da kişisel bilgi ekleme."],[null,null,/odev\w* .*(yap|coz|yardim)/,"Ödevini senin yerine yapmam, ama bitirmene yardım ederim. Sorunun metnini yaz ve **nereye kadar geldiğini** söyle; kodun ya da hata mesajın varsa yapıştır, takıldığın yerden ilerleyelim."],[null,null,/\b(vize(?!si|m )|final(?!ly)|sinav|butunleme)\w*\b.*(hazirlan|calis|var\b|nasil|yarin|haftaya)/,"**1.** Sınav merkezinde ders notunu ya da eski sınavı ekle, deneme hazırla. **2.** Denemeyi süre tutarak, bakmadan çöz. **3.** Yanlışlarının dersini aç, küçük görevlerini yeniden yaz. Son gece yeni konuya başlama; çözdüklerini **tekrar yaz**."],[null,null,/^(program(lama)?|yazilim|kodlama|kod)( gelistirme)? (nedir|ne demek)/,"**Programlama**, bilgisayara ne yapacağını sırayla ve açık açık söylemektir. Yazdığın adımlara **kod**, onları yazdığın dile **programlama dili** denir. İşin çoğu yazmak değil, problemi küçük adımlara bölmektir."],[null,null,/(hangi|ne gibi|nasil) (bir )?proje\w*|proje (fikri|oner)/,"Bildiklerinden **bir adım zor** olanı seç. Döngüyü yeni öğrendiysen sayı tahmin oyunu, listeleri bitirdiysen yapılacaklar listesi, dosyaları öğrendiysen harcama defteri. **Projeler** sayfasında hazır olduğun projeler işaretlidir."],[null,null,/\byasim\w* .*(gec|buyuk|kucuk|uygun|engel)|gec mi kaldim|\d+ yasindayim/,"Geç değil. Programlamada yaş sorulmaz, **ne yaptığın** görülür. Her gün yarım saat ayıran biri birkaç ayda kendi küçük programını yazar. Bugün bir ders bitir, yarın aynı saatte geri gel."],[null,null,/(universite|diploma|bolum)\w* .*(sart|gerek|lazim|olmadan|okuma)/,"Kod yazmayı öğrenmek için şart değil. İşe girerken bazı kurumlar diploma ister, bazıları çalışan projelerine ve teknik görüşmeye bakar. Diploman yoksa **bitmiş projelerin ve portföyün** daha çok önem kazanır."],[null,null,/\b(cv|ozgecmis)\b/,"Bir sayfa yeter. Üstte adın, iletişimin ve portföy bağlantın; sonra **iki üç proje**: ne yapar, neyi sen yazdın, hangi araçlarla. “Takım çalışmasına yatkın” yerine yaptığın somut işi yaz ve yalnızca anlatabileceğin teknolojileri ekle."],[null,null,/mulakat/,"**1.** Her gün bir problem çöz ve çözerken **sesli anlat**; görüşmede düşünme biçimine bakılır. **2.** Diziler, metinler, sözlük ve arama-sıralama temelini tazele. **3.** Kendi projeni üç dakikada anlatmayı dene. Bilmediğinde “bilmiyorum, şöyle bakardım” demek iyi bir cevaptır."],[null,null,/\bnot (al|tut)/,"Kısa tut: dersi kopyalama, **kendi cümlenle** tek satır yaz ve yanına bir örnek kod koy. Asıl kalıcı olan, nota bakmadan hatırlamaya çalışmaktır; Hatırla adımı ve Tekrar kartları bunu yaptırır."],[null,null,/(yapay zeka|makine ogren|veri bilim)\w*.*(ogren|istiyorum|nasil|basla|olmak|nedir)|^veri bilimi$/,"Yol şöyle: önce **Python** temelleri (listeler, sözlükler, fonksiyonlar, dosyalar), sonra tablo verisiyle çalışma ve **SQL**, ardından biraz istatistik, en son hazır modeller. Kariyer sayfasında bunun için kurslar var; Python yolundan başla."],[null,null,/\boyun\w* .*(yapmak|gelistir|yazmak|istiyorum)/,"Metin oyunlarıyla başla: sayı tahmin, taş kâğıt makas, adam asmaca. Oyunun kalbi olan **döngü, koşul ve durum** orada öğrenilir. Sonra JavaScript ile tarayıcıda çizim yapan bir oyuna geçersin. Büyük oyunlar C# ya da C++ ister; temel aynıdır."],[null,null,/(mobil|telefon|android|iphone|ios) (uygulama|app)/,"JavaScript bilen biri **React Native** ile iki telefon için de uygulama yazabilir. Yalnızca Android için Kotlin, yalnızca iPhone için Swift kullanılır; bu ikisinin dersi burada yok. Sıra: JavaScript temelleri, sonra React, sonra küçük bir uygulama."],[null,null,/(web ?site|internet sitesi|site)\w* .*(yapmak|yapma|kurmak|yapilir|yapabil)/,"Sıra: **HTML** (iskelet), **CSS** (görünüm), **JavaScript** (davranış). İlk hedefin tek sayfalık bir tanıtım sayfası olsun; sonra bir düğme, sonra bir form ekle. Hepsi JavaScript yolunun içinde var."],[null,null,/siber guvenlik|hacker|etik hack/,"Önce zemini kur: **Linux**, ağ temelleri ve biraz Python. Sonra **Siber Güvenlik** yolu: kayıt okuma, parola saklama, güvenli ayarlar. Burada savunma tarafı öğretilir. İzinsiz hiçbir sisteme dokunma; suçtur."],[null,null,/linux\w* .*(ogren|gerek|sart|lazim|neden)/,"Web, sunucu ya da güvenlik düşünüyorsan evet; sunucuların çoğu Linux çalıştırır. Yalnızca programlamaya başlıyorsan acelesi yok. On beş temel komut uzun süre yeter: Linux atölyesinde tarayıcıdan çıkmadan denersin."],[null,null,/(hangi|nasil bir) (bilgisayar|laptop|pc)|bilgisayar\w* .*(yeter|lazim|almali)/,"Burada kod **tarayıcıda** çalışır; güncel bir tarayıcı açan her bilgisayar yeter. Yeni alacaksan işlemciden önce **16 GB bellek ve SSD** ara. Öğrenmek için pahalı bir makine gerekmez."],[null,null,/clean code|temiz kod|okunakli kod/,"**Temiz kod**, başkasının (üç ay sonraki senin de) zorlanmadan okuyabildiği koddur: anlamlı adlar, tek iş yapan kısa fonksiyonlar, tekrar etmeyen satırlar. Önce çalıştır, sonra adları düzelt, sonra tekrarları fonksiyona al."],[null,null,/hesap makine/,"**1)** İki sayı ve bir işlem işareti al. **2)** İşarete göre `if / else if` ile doğru hesabı seç. **3)** Bölmede bölenin **0** olup olmadığını önce denetle. **4)** “Devam mı?” diye soran bir döngüye al. Her adımı yazınca çalıştır."],["py","py8",/filenotfound|dosya\w* bulunamadi|no such file/,"Python o adda bir dosyayı **çalıştığın klasörde** bulamadı. Yazımı ve uzantıyı (`.txt`, `.csv`) denetle; dosya başka klasördeyse yolunu yaz. Olmayabileceğini biliyorsan `try / except FileNotFoundError` ile karşıla."],["py","py2",/(string|metin|kelime|yazi)\w* .*(icinde|icerisinde) .*(ara|var mi|bul|gec)/,"Var mı diye sormak için `in`, yerini bulmak için `find` (yoksa -1), kaç kez geçtiğini saymak için `count`.",`metin = "kodlama"
print("lama" in metin, metin.find("l"), metin.count("a"))`,"True 3 2"],["py","py11",/\b_*init_*\b/,"`__init__`, nesne **oluşturulurken** kendiliğinden çalışan metottur; başlangıç değerlerini `self` üzerine yazar.",`class Kitap:
    def __init__(self, ad):
        self.ad = ad
print(Kitap("Nutuk").ad)`,"Nutuk"],["py","py2",/(birden fazla|iki|uc|cok) sayi\w* .*(al|iste|oku)|(birden fazla|tek satirda) (?!.*don).*(input|girdi|deger)/,"Tek satırda aralarında boşlukla yazdırıp böl: `a, b = map(int, input().split())`. `split()` metni parçalar, `map(int, …)` her parçayı sayıya çevirir. Kaç sayı geleceği belli değilse `list(map(int, input().split()))`."],["c","c6",/\bgets\b/,"`gets` satırın ne kadar uzun olabileceğini **bilmez** ve dizinin dışına yazar; bu yüzden C dilinden çıkarıldı. Yerine `fgets(ad, sizeof ad, stdin)` kullan: en çok dizinin aldığı kadarını okur."],["c","c7",/(cift|cifte|double) (pointer|isaretci)|(pointer|isaretci)\w* (pointer|isaretci)|\*\*\w/,"`int **pp`, **bir işaretçinin adresini** tutar. `*pp` o işaretçiyi, `**pp` en sondaki değeri verir. En sık, bir fonksiyonun çağıranın işaretçisini değiştirmesi gerektiğinde kullanılır.",`#include <stdio.h>
int main(void) {
  int x = 5; int *p = &x; int **pp = &p;
  **pp = 9;
  printf("%d\\n", x);
  return 0;
}`,"9"],["c","c7",/(call|pass) by (reference|value)|(referans|adres|deger) ile (cagir|gonder|gecir)/,"C’de her şey **değer** olarak gider: fonksiyon kopyayla çalışır. Asıl değişkeni değiştirmesini istiyorsan **adresini** gönder: `artir(&x)`, içeride `*p = *p + 1`.",`#include <stdio.h>
void artir(int *p) { *p = *p + 1; }
int main(void) {
  int x = 4;
  artir(&x);
  printf("%d\\n", x);
  return 0;
}`,"5"],["c","c1",/float .*double|double .*float/,"İkisi de ondalık sayı tutar. `float` yaklaşık 6-7, `double` yaklaşık 15 basamak doğrudur; emin değilsen **`double`** kullan. `printf` ikisini de `%f` ile yazar ama `scanf` ayırır: `float` için `%f`, `double` için `%lf`."],["c","c1",/tip donusum|tur donusum|\bcast(ing)?\b/,"Değerin önüne parantez içinde türü yazarsın: `(double) a / b`. İki tam sayının bölümü tam sayıdır; birini çevirince sonuç ondalıklı olur. `(int) 3.9` yuvarlamaz, **keser**: 3.",`#include <stdio.h>
int main(void) {
  int a = 7, b = 2;
  printf("%d %.1f\\n", a / b, (double) a / b);
  return 0;
}`,"3 3.5"],["c","c1",/^#?include\b.*(nedir|ne ise|ne demek|neden)|^#?include$/,'`#include`, derlemeden önce o başlık dosyasının içeriğini programına ekler. `<stdio.h>` hazır kütüphaneden, `"liste.h"` kendi klasöründen alınır. Başlıkta fonksiyonun **tanıtımı** vardır, böylece derleyici onu doğru çağırdığını denetler.'],["c","c3",/^break (nedir|ne|komutu)/,"`break`, içinde bulunduğu **döngüyü ya da `switch`i** hemen bitirir. Döngüde aradığını bulunca çıkmak için, `switch`te sonraki `case`e düşmemek için kullanılır.",`#include <stdio.h>
int main(void) {
  for (int i = 1; i < 10; i++) {
    if (i == 4) break;
    printf("%d ", i);
  }
  return 0;
}`,"1 2 3"],["c","c3",/^(?!.*(esit|tirnak)).*\b(tek|cift)\b (mi |ve |ya da |sayi\w* )?.*(cift|tek|bul)/,"2’ye bölümünden **kalan** 0 ise çift, değilse tektir: `n % 2 == 0`.",`#include <stdio.h>
int main(void) {
  int n = 7;
  printf("%s\\n", n % 2 == 0 ? "çift" : "tek");
  return 0;
}`,"tek"],["c","c5",/\bascii\b/,"**ASCII**, her harfe bir sayı veren tablodur: `'A'` 65, `'a'` 97, `'0'` 48. C’de `char` aslında o sayıyı tutar; bu yüzden `'A' + 1` sonucu `'B'`dir ve rakamı sayıya `c - '0'` ile çevirirsin.",`#include <stdio.h>
int main(void) {
  printf("%d %c %d\\n", 'A', 'A' + 1, '7' - '0');
  return 0;
}`,"65 B 7"],["js","p3",/(dizi|array) (metot|metod|fonksiyon)\w*/,"En çok işine yarayanlar: `push` / `pop` (sona ekle, sondan çıkar), `includes` (var mı), `find` (ilk uyan), `filter` (uyanların hepsi), `map` (hepsini dönüştür), `join` (metne çevir). İlk ikisi diziyi **değiştirir**, ötekiler yeni sonuç verir.",`const d = [3, 8, 5];
console.log(d.filter((x) => x > 4).map((x) => x * 2).join("-"));`,"16-10"],["js","p1",/unexpected (token|identifier|end)/,"Kod o noktada **yazım kuralına** uymuyor: çoğu zaman fazla ya da eksik bir parantez, süslü parantez, virgül veya tırnak. Gösterdiği yere ve **bir önceki satıra** bak. `JSON.parse` içinde çıkıyorsa gelen metin JSON değildir; önce onu yazdır."],["js","p4",/is not a function/,"Parantezle çağırdığın şey bir **fonksiyon değil**. Üç sık neden: adın yazımı yanlış, değer beklediğin türde değil (`map` dizide var, nesnede yok), ya da aynı adı bir değişkene verdin. Çağırmadan önce `console.log(typeof ad)` ile bak."],["js","p1",/is not defined|referenceerror/,"Bu adda bir değişken **yok** ya da buradan görünmüyor. Yazımı ve büyük-küçük harfi denetle; süslü parantez içinde `let` / `const` ile açtıysan yalnızca o parantezin içinde yaşar. Metin yazmak istediysen tırnağı unutmuşsundur."],["js","p13",/box ?model|kutu modeli/,"Her öğe iç içe dört kutudur: **içerik**, `padding`, `border`, `margin`. Normalde `width` yalnızca içeriği ölçer; `box-sizing: border-box` yazınca padding ve kenarlık da içine girer ve hesap kolaylaşır."],["js","p13",/z-?index/,"`z-index`, üst üste binen öğelerden hangisinin **önde** duracağını söyler; büyük olan öndedir. Yalnızca `position` verilmiş (ya da flex/grid içindeki) öğelerde çalışır. 9999 yazman işe yaramıyorsa, üst öğelerden biri kendi katmanını oluşturmuştur; sayıyı onda değiştir."],["js","p39",/linked list/,"**Bağlı liste**, her elemanı bir sonrakini gösteren yapıdır. Araya eklemek kolaydır; ama 5. elemana gitmek için baştan yürürsün. JavaScript’te gündelik işte dizi yeter; bağlı liste yapıyı anlamak ve mülakat için çalışılır.",`const c = { d: 3, sonraki: null }, b = { d: 2, sonraki: c }, a = { d: 1, sonraki: b };
for (let x = a; x; x = x.sonraki) console.log(x.d);`,`1
2
3`],["js","p19",/\b404\b/,"**404**, sunucu çalışıyor ama istediğin adreste **bir şey yok** demektir. Adresin yazımını, başındaki `/` işaretini ve büyük-küçük harfi denetle. `fetch` 404’te hata fırlatmaz; `res.ok` ile sen bakmalısın."],["js","p41",/\b500\b/,"**500**, istek ulaştı ama **sunucudaki kod** çöktü demektir. Tarayıcıda arama; sunucunun terminalindeki hata mesajına bak. En sık neden, beklenen alan gelmediği hâlde kullanılmasıdır; girdiyi önce doğrula."],["js","p48",/(veritabani|sql|tablo)\w* .*(indeks|index)|(indeks|index)\w* .*(veritabani|sql|tablo)/,"Veritabanında **indeks**, kitabın arkasındaki dizin gibidir: aranan satır bütün tablo okunmadan bulunur. Okuma hızlanır, yazma biraz yavaşlar. `WHERE`, `JOIN` ve `ORDER BY` içinde sık geçen sütunlara koy."],[null,null,/\b(regex|regexp)\b|duzenli ifade|regular expression/,"**Düzenli ifade (regex)**, metinde bir **kalıp** arar: `\\d` rakam, `+` bir ya da daha çok, `^` baş, `$` son. `^\\d{4}$` tam dört rakam demektir. Python’da `re` modülü, JavaScript’te `/kalıp/.test(metin)` kullanılır. Kısa tut ve örneklerle dene."]),e.KAM_LAB_SSS=[["g9",/git (ile|ve|mi|vs) github|github (ile|ve|mi|vs) git/,"**Git** bilgisayarında çalışan sürüm kontrol programıdır; internet istemez. **GitHub** ise git depolarının internette durduğu, ekiplerin birbirinin işini incelediği sitedir. Git'i GitHub olmadan kullanabilirsin."],["g4",/(sifre|parola|anahtar|\.env|token)\w*.*(git|commit|push|repo)|(github|repo)\w*.*(sifre|parola|anahtar|\.env)/,"**Önce o şifreyi değiştir**, eskisini geçersiz kıl. Dosyayı silip yeni kayıt yapmak yetmez; eski kayıtlarda durur ve depoyu alan herkes okur. Sonra dosyayı `git rm --cached` ile çıkar ve `.gitignore`'a yaz."],["g3",/(reset|revert).*(reset|revert)|(reset|revert).*fark/,"`git revert`, bir kaydın **tersini yapan yeni bir kayıt** ekler; geçmiş durur, paylaşılmış işte güvenlidir. `git reset` dalı geriye çeker; paylaşılmış kayıtta kullanma. `--hard` ayrıca kaydedilmemiş işini siler."],["g3",/(commit|kayd|kayit)\w*.*(geri al|iptal|\bsil)|\brevert\b|git.*geri al/,"Paylaştıysan: `git revert HEAD`, tersini yapan yeni bir kayıt ekler. Paylaşmadıysan ve yalnızca kaydı bozup değişiklikleri tutmak istiyorsan: `git reset --soft HEAD~1`."],["g3",/amend|commit mesaj\w*.*(duzelt|degis)/,'Son kaydın mesajını `git commit --amend -m "yeni mesaj"` düzeltir. Kaydın kimliği değişir; bu yüzden yalnızca henüz göndermediğin kayıtta yap.'],["g1",/commit mesaj/,"Kayıt **ne yapıyor** sorusuna tek cümleyle cevap ver: “Giriş formuna boş alan denetimi ekle”. “Düzeltme”, “son hâli” altı ay sonra hiçbir şey anlatmaz. Tek cümleye sığmıyorsa kaydı böl."],["g8",/conflict|cakisma|<<<<<<</,"**Çakışma**, iki kişinin aynı satırı değiştirmesidir; git hangisinin doğru olduğunu bilemez. Dosyayı aç, `<<<<<<<` ile `>>>>>>>` arasını olması gerektiği gibi yaz, işaretleri sil, sonra `git add` ve `git commit`. Vazgeçmek için `git merge --abort`."],["g9",/pull request|merge request|cekme istegi|\bpr\b (nedir|ne|ac)/,"**Çekme isteği** (pull request), “dalım hazır, bakıp katar mısınız?” demektir. GitHub'da açılır; ekip farkı okur, yorum yazar, onaylanınca dal `main`'e katılır. Git'in değil, GitHub gibi sitelerin özelliğidir."],["g9",/push\w*.*(redded|reject|hata|olmuyor|calism)|rejected|non-fast/,"Uzakta sende olmayan kayıtlar var; git onları ezmene izin vermez. Önce `git pull` ile al, çakışma çıkarsa çöz, sonra yeniden `git push`. `--force` yazma: ekip arkadaşlarının kayıtlarını siler."],["g9",/\b(fetch|pull)\b.*\b(fetch|pull)\b/,"`git fetch` uzaktaki yenilikleri **getirir** ama dosyalarına dokunmaz. `git pull` getirir **ve** bulunduğun dala katar. Önce bakmak istersen `fetch`, sonra `git log origin/main`."],["g9",/\bpull\b/,"`git pull`, ortak depodaki yeni kayıtları alır ve dalına katar. Çalışmaya başlamadan önce ve göndermeden önce yapmak iyi alışkanlıktır."],["g9",/\bpush\b/,"`git push`, kendi bilgisayarındaki kayıtları ortak depoya gönderir. Yalnızca **kaydettiklerin** gider. Yeni bir dalı ilk kez gönderirken: `git push -u origin dal-adi`."],["g9",/\bclone\b|(depo|repo)\w*.*(kopyala|indir)/,"`git clone adres`, bir deponun dosyalarını **ve bütün geçmişini** bilgisayarına kopyalar. Adresi `origin` adıyla hatırlar; sonra `git pull` ve `git push` oraya bakar.",1],["g9",/\breadme\b/,"**README**, bir projenin giriş sayfasıdır: ne işe yarar, nasıl çalıştırılır, bir ekran görüntüsü. GitHub depo sayfasında ilk o görünür; portfolyona bakan kişi çoğu zaman yalnızca onu okur."],["g9",/\bfork\b/,"**Fork**, başkasının GitHub deposunun senin hesabındaki kopyasıdır. Yazma iznin olmayan bir projeye katkı için: fork'la, dal aç, değiştir, çekme isteği gönder."],["g9",/\bremote\b|\borigin\b|uzak depo/,"**Uzak depo**, ekibin ortak kopyasıdır. `origin`, kopyaladığın yerin kısa adıdır; `git remote -v` adresini gösterir.",1],["g4",/gitignore/,"`.gitignore`, git'in görmezden geleceği dosyaları yazar: `.env`, `*.log`, `node_modules/`. Yalnızca **henüz izlenmeyen** dosyalara etki eder; izlenen birini önce `git rm --cached dosya` ile çıkarman gerekir."],["g10",/\bstash\b/,"`git stash`, kaydetmek istemediğin yarım işi kenara koyar ve klasörü temizler. Acil işi bitirince `git stash pop` geri getirir."],["g10",/\brebase\b/,"**Rebase**, dalındaki kayıtları başka bir dalın ucuna yeniden dizer; geçmiş düz bir çizgi olur. Kayıtların kimliği değiştiği için **paylaşılmış dalda yapma**. Yeni başlarken `merge` yeter."],["g10",/\bgit tag\b|\betiket\w*.*(git|surum)/,"`git tag v1.0`, bir kayda kalıcı ad verir; dal ilerlese de yerinde durur. Yayınlanan sürümleri işaretlemek için kullanılır. Göndermek için: `git push origin v1.0`."],["g7",/\bmerge\b(?! ?sort)|dal\w* birlestir/,"`git merge dal`, o dalın kayıtlarını **bulunduğun dala** katar. Önce alacak dala geç: `git switch main`, sonra `git merge dal`. Aynı satır iki yerde değiştiyse çakışma çıkar ve sana sorar."],["g6",/\bbranch\w*|\bdal(lar|i|in|a)?\b.*\b(ac|nedir|ne demek|ne ise|olustur|degis|gec|sil)|\bgit (switch|checkout)\b/,"**Dal** (branch), geçmişin ayrı ilerleyen koludur: yeni işi orada yaparsın, `main` çalışır kalır. `git switch -c yeni-dal` açar ve geçer, `git switch main` geri döner.",1],["g2",/git (diff|show)\b/,"`git diff` hazırlamadığın değişiklikleri, `git diff --staged` birazdan kaydedeceklerini, `git show` bir kaydın içindekileri gösterir. `+` eklenen, `-` silinen satırdır."],["g5",/git (log|blame)\b|kim (yazdi|degistirdi)/,'`git log --oneline` geçmişi listeler, sonuna dosya adı yazarsan yalnızca o dosyayı. `git blame dosya` her satırı en son kimin değiştirdiğini, `git log -S "metin"` bir metnin ne zaman girdiğini bulur.'],["g1",/\bstag(ing|ed?)\b|git add|hazirlik alani/,"`git add`, değişikliği bir sonraki kayda **hazırlar**; henüz kaydetmez. Böylece on dosya değişmişken yalnızca ilgili ikisini kaydedebilirsin. Nelerin hazır olduğunu `git status` gösterir."],["g1",/\bcommit\b/,'**Commit** (kayıt), projenin o andaki halinin mesajlı bir fotoğrafıdır. Önce seçersin: `git add dosya`, sonra kaydedersin: `git commit -m "Ne yaptığın"`. İstediğin kayda dönüp bakabilirsin.',1],["g1",/git.*(kur|indir|yukle)/,"Buradaki lablarda kurmana gerek yok. Kendi bilgisayarında: Windows'ta git-scm.com'dan indir, Mac'te Terminal'e `git --version` yaz, Linux'ta `sudo apt install git`. Sonra `git config --global user.name` ile adını yaz.",1],["g9",/\bgithub\b/,"**GitHub**, git depolarını internette tutan ve ekiplerin birlikte çalıştığı sitedir. Bitirdiğin projeleri oraya koyman, iş ararken göstereceğin portfolyodur. Şifre ve anahtar yükleme.",1],["g1",/\bgit\b.*(nedir|ne demek|ne ise|neden|nasil|ogren)|^git$|surum kontrol|\brepo(sitory)?\b|\bdepo\b (nedir|ne demek)/,"**Git**, bir klasörün geçmişini tutar: istediğin anda kayıt alırsın, sonra o ana dönebilir, neyin ne zaman değiştiğini görebilir, ekipçe aynı kod üzerinde çalışabilirsin. Takip edilen klasöre **depo** denir.",1],["ag8",/ozel (ip|adres)|genel (ip|adres)|\bnat\b/,"**Özel adres** (`192.168…`, `10…`) yalnızca kendi ağında geçer; evdeki herkes aynılarını kullanabilir. **Genel adres** internette tektir. Modem, dışarı çıkarken özel adresi kendi genel adresiyle değiştirir; buna **NAT** denir."],["ag8",/alt ag|subnet|\bmaske|\/24|\bcidr\b/,"**Alt ağ**, doğrudan konuşabilen makinelerin adres aralığıdır. `/24` ilk 24 bitin ortak olduğunu söyler: `192.168.1.0/24` içinde `192.168.1.1`–`192.168.1.254` komşudur. Dışarısı için paket ağ geçidine gider."],["ag1",/ag gecidi|gateway|varsayilan yol/,"**Ağ geçidi**, ağından dışarı çıkan paketlerin uğradığı makinedir; evde bu modemdir. Adresi `ip route` çıktısında `default` satırında yazar.",1],["ag1",/\bip (adres|ne)|\bip(v4|v6)?\b.*(nedir|ne demek)/,"**IP adresi**, bir makinenin ağdaki adresidir; paketler ona bakarak yolunu bulur. `192.168.1.25` gibi, noktalarla ayrılmış dört sayıdır. Kendi adresini `ip addr` gösterir."],["ag1",/ping.*(ne|cevap|yanit|zaman)|zaman asimi.*ping/,"`ping` karşı makineye küçük bir paket yollar ve yanıtı bekler. Yanıt gelirse makine ayaktadır. Gelmezse kesin konuşma: kapalı olabilir, adres yanlış olabilir ya da ping'e bilerek yanıt vermiyordur."],["ag2",/\bdns\b|nslookup|nxdomain|alan ad/,"**DNS**, `okul.lab` gibi bir adı IP adresine çeviren rehberdir. Tarayıcı bir siteyi açmadan önce ona sorar. `NXDOMAIN` “böyle bir ad kayıtlı değil” demektir; önce yazımı kontrol et.",1],["ag2",/etc\/hosts|hosts dosyasi/,"`/etc/hosts`, bilgisayarın kendi küçük rehberidir: ad ve adres eşleri yazar. DNS'ten **önce** ona bakılır; bir ad beklenmedik yere gidiyorsa bakılacak ilk yer burasıdır."],["ag3",/\bport(u|lar|lari|un)?\b/,"**Port**, aynı makinedeki hizmetleri ayıran numaradır. Adres binayı, port kapıyı gösterir: web 80, güvenli web 443, SSH 22. Açık her port dışarıya bir kapıdır; kullanılmayan kapatılır.",1],["ag9",/https?.*(fark|\bile\b).*https?|\bhttps\b/,"**HTTP** açık yazılmış kartpostal gibidir, yoldaki herkes okuyabilir. **HTTPS** aynı isteği şifreler ve karşıdakinin gerçekten o site olduğunu sertifikayla doğrular."],["ag9",/sertifika|\bssl\b|\btls\b|kilit simgesi/,"**Sertifika**, sitenin kimlik kartıdır: hangi ada verildiği, kimin verdiği ve bitiş tarihi yazar. Tarayıcı üçünü de denetler. Uyarı görürsen geçme; ad, tarih ya da veren tutmuyordur. Kilit simgesi bağlantının şifreli olduğunu söyler, sitenin dürüst olduğunu değil."],["ag4",/(durum|yanit|hata) kod|\b(200|301|302|403|404|500|503)\b.*(ne|kod|hata)/,"HTTP durum kodunun ilk rakamı sonucu söyler: **2** tamam, **3** başka adrese git, **4** istekte sorun var, **5** sunucuda sorun var. `404` sayfa yok, `403` izin yok, `301` kalıcı taşındı demektir."],["ag6",/yonlendirme|redirect|location baslig/,"**Yönlendirme**, sunucunun “aradığın artık şurada” demesidir: `301` ya da `302` kodu ve yeni adresi taşıyan `Location` başlığı gelir. Tarayıcı kendiliğinden izler; `curl` için `-L` gerekir.",1],["ag4",/robots\.?txt/,"`robots.txt`, arama motorlarına hangi sayfalara girmemelerini söyler. Bir **ricadır**, kilit değildir: herkes okuyabilir. Gizli kalması gereken bir şeyi oraya yazmak, yerini ilan etmektir."],["ag10",/traceroute|gecikme|paket.*yol/,"`traceroute` paketin hedefe giderken uğradığı durakları ve her birine kaç milisaniyede varıldığını sıralar. Süre bir durakta sıçrıyor ve öyle devam ediyorsa gecikme orada başlıyordur."],["ag5",/site(ye)? (acilmiyor|girilmiyor|giremiyorum)|baglanti sorunu/,"Sırayla ele: ad çözülüyor mu (`nslookup`), makine yanıt veriyor mu (`ping`), port açık mı (`nc -zv`), hizmet ne diyor (`curl -I`). İlk başarısız adım sorunun yeridir."],["sg1",/goreli|mutlak yol/,"**Mutlak yol** `/` ile başlar ve kökten tarif eder: `/home/ogrenci/belgeler`. **Göreli yol** bulunduğun yerden: `belgeler`, `../resimler`. Mutlak yol her yerden aynı yere gider."],["sg1",/gizli dosya|gizli klasor/,"Linux'ta adı **noktayla** başlayan dosya gizli sayılır. Koruma değildir, yalnızca listede kalabalık etmesin diyedir. `ls -a` hepsini gösterir."],["sg2",/\bboru\b|\bpipe\b|dikey cizgi/,"**Boru** `|`, soldaki komutun çıktısını sağdakine girdi olarak verir. Küçük komutları zincirlersin: `sort liste.txt | uniq -c` önce sıralar, sonra tekrarları sayar."],["lx1",/>>|(>|buyuktur).*(fark|dosyaya)|dosyaya yaz/,"`>` çıktıyı dosyaya yazar ve **eskisini siler**. `>>` sona **ekler**. Emin değilsen `>>` kullan."],["sg4",/dosya izin|\brwx\b|\bizin(ler|leri)?\b.*(ne|oku|sayi)|\b(644|600|755|777)\b/,"İzinler üç gruba yazılır: sahip, grup, herkes. Okuma 4, yazma 2, çalıştırma 1; toplanır. `644`: sahip okur ve yazar, kalanlar yalnızca okur. `777` herkese her şeyi açar, neredeyse her zaman yanlıştır."],["lx7",/\bpid\b|\bsurec\b|\bprocess\b/,"**Süreç**, çalışan bir programdır; her birinin **PID** denen bir numarası olur. `ps aux` listeler, `kill PID` kapanmasını ister. Başkasının sürecini yönetici olmadan durduramazsın."],["lx10",/ortam degisken|\bexport\b|\$?path (nedir|ne)/,"**Ortam değişkeni**, kabuğun ve programların okuduğu addır; `PATH` komutların arandığı klasörleri tutar. `AD=deger` yalnızca bu kabukta kalır, `export AD` çalıştırdığın programlara da geçirir.",1],["lx11",/\bcron(tab)?\b|zamanlanmis (is|gorev)/,"**Cron**, komutları belirli zamanlarda kendiliğinden çalıştırır. Beş alan sırayla: dakika, saat, ayın günü, ay, haftanın günü. `0 3 * * *` her gece 03:00 demektir.",1],["lx3",/\bbetik|\bscript\b|chmod \+x|\.sh\b/,"**Betik**, komutların sırayla yazıldığı dosyadır. Çalıştırmak için izin ver (`chmod +x selam.sh`), sonra `./selam.sh` yaz. Baştaki `./` “bu klasördeki” demektir.",1],["sg3",/(kodlama|base64).*(sifre|fark)|\bbase64\b/,"**Kodlama** veriyi başka harflerle yazmaktır; anahtarı yoktur, herkes geri çevirir. **Şifreleme** anahtar ister. Base64 bir kodlamadır, bir şeyi gizlemez.",1],["sg8",/\btuz\b|\bsalt\b/,"**Tuz**, her parolaya eklenen rastgele metindir. Aynı parolayı kullanan iki kişinin özeti farklı olur; önceden hazırlanmış özet listeleri de işe yaramaz."],["sg7",/\bhash\b|\bozet(i|leme)? (fonksiyon|nedir)|sha ?256|parmak izi/,"**Özet** (hash), bir dosyanın kısa parmak izidir. Tek harf değişse bambaşka çıkar ve özetten dosyaya geri dönülemez. İndirdiğin dosya bozulmuş mu diye bakmakta ve parola saklamakta kullanılır.",1],["sg2",/kaba kuvvet|brute/,"**Kaba kuvvet**, parolayı deneye deneye bulmaya çalışmaktır. Günlükte aynı adresten arka arkaya başarısız girişlerle belli olur. Savunması: uzun ve tek kullanımlık parola, deneme sınırı, iki adımlı doğrulama."],["sg4",/en az yetki/,"**En az yetki**: bir kişiye ya da programa yalnızca işini yapacak kadar izin ver. Hesap ele geçirilse bile zarar o iznin içinde kalır."],["sg11",/olay mudahale|ele gecirildi/,"Sıra önemlidir: önce **kanıtı topla**, sonra durdur, geri gelmesini sağlayan şeyi kaldır, en son doğrula. Hemen silersen ne olduğunu bir daha öğrenemezsin."],["sg12",/sertlestirme|permitrootlogin|passwordauthentication/,"**Sertleştirme**, kullanılmayan kapıları kapatmaktır: gereksiz hizmetler, `root` ile uzaktan giriş, parolayla SSH, herkesin yazabildiği klasörler. Denetim listesiyle yapılır ki bir madde atlanmasın."],["vt8",/(left|inner)\s*join|join.*fark/,"`JOIN` yalnızca iki tarafta da eşi olan satırları getirir. `LEFT JOIN` soldakilerin **hepsini** tutar, eşi olmayanın sağ tarafına `NULL` yazar. “Hiç siparişi olmayan müşteri” gibi sorularda ikincisi gerekir."],["vt7",/\bjoin\b|tablo(lari)? birlestir/,"`JOIN`, iki tabloyu ortak bir sütundan yan yana getirir: `FROM kitaplar k JOIN yazarlar y ON k.yazar_id = y.id`. `ON` hangi satırların eş olduğunu söyler."],["vt6",/having|where.*group|group.*where/,"`WHERE` satırları **gruplamadan önce**, `HAVING` grupları **sonra** süzer. `COUNT(*) >= 3` gibi bir özete bakıyorsan yeri `HAVING`'dir."],["vt6",/group\s*by|gruplama/,"`GROUP BY tur`, aynı türdeki satırları tek satırda toplar; yanına `COUNT(*)` ya da `AVG(fiyat)` gibi bir özet yazarsın. `SELECT`'te özet olmayan her sütun `GROUP BY`'da da geçmeli.",1],["vt5",/count\s*\(|\bcount\b/,"`COUNT(*)` bütün satırları sayar. `COUNT(sutun)` yalnızca o sütunu **dolu** olanları. Sonuçlar farklıysa o sütunda `NULL` var demektir.",1],["vt4",/\bnull\b|coalesce/,"`NULL` “bilinmiyor” demektir; boş metin ya da sıfır değildir. `= NULL` hiçbir satırı getirmez, `IS NULL` yaz. Yerine başka bir değer göstermek için `COALESCE(eposta, 'yok')`."],["vt11",/primary key|birincil anahtar|foreign key|yabanci anahtar/,"**Birincil anahtar** satırı tek başına tanıtan sütundur, tekrar etmez. **Yabancı anahtar** başka bir tablonun birincil anahtarını gösterir; veritabanı olmayan bir kayda bağlanmanı engeller."],["vt10",/transaction|rollback|\bcommit\b|\bislem\b.*(nedir|ne demek)/,"**İşlem**, ya hep birlikte olan ya hiç olmayan değişikliklerdir. `BEGIN` ile açılır, `COMMIT` ile kalıcı olur, `ROLLBACK` hepsini geri alır. Stoğu düşürüp siparişi yazmak buna örnektir: yarısı kalmamalı."],["vt12",/\bindeks\b|\bindex\b/,"Veritabanında **indeks**, kitabın arkasındaki dizin gibidir: aranan değere bütün tabloyu okumadan ulaştırır. Bedeli vardır; yer kaplar ve her yazmada güncellenir. Sık aranan sütuna kurulur."],["vt3",/order\s*by|\bdesc\b|\bdistinct\b/,"`ORDER BY fiyat` küçükten büyüğe, `ORDER BY fiyat DESC` büyükten küçüğe sıralar. Yazmazsan sıra garanti değildir. `DISTINCT` tekrarları atar."],["va6",/ortanca|medyan|median/,"**Ortanca** (medyan), sıralı listenin tam ortasındaki değerdir. Ortalamadan farkı: uçtaki tek bir yanlış ya da çok büyük değer onu oynatamaz. İkisi birbirinden uzaksa veride aykırı değer ara."],["va6",/aykiri deger|outlier/,"**Aykırı değer**, ötekilerden çok uzakta duran değerdir. Bozuk bir ölçüm de olabilir, en önemli bulgun da. Silmeden önce nedenini araştır; sildiysen raporda yaz."],["va6",/standart sapma|stdev/,"**Standart sapma**, değerlerin ortalamadan tipik uzaklığıdır. Küçükse değerler birbirine benzer, büyükse dağınıktır."],["va1",/\bcsv\b/,"**CSV**, tablonun düz metin hâlidir: her satır bir kayıt, sütunlar virgülle ayrılır. Python'da `csv.DictReader` her satırı sütun adlarıyla bir sözlük yapar. Gelen her değer metindir; sayıları `int` ile çevir."],["va4",/(veri|kirli).*temizl|eksik (veri|deger)/,"Temizlik sırası: yazımları birleştir, tekrarları at, türleri çevir, bilinmeyeni `None` bırak. Bilinmeyeni 0 yazma; ortalamayı bozar. Kaç kayıt attığını da not et."],["va7",/(hangi|cubuk|cizgi).*grafik|grafik.*(sec|hangi)/,"Ayrı şeyleri karşılaştırıyorsan **çubuk**, zaman içindeki değişimi gösteriyorsan **çizgi**. Çubuk her zaman sıfırdan başlar; sıralı çubuk daha hızlı okunur."],["vt2",/\blike\b|yuzde isareti/,"`LIKE` metni kalıpla arar: `%` “arada ne olursa olsun”, `_` tek bir harf demektir. `ad LIKE '%Deniz%'` içinde Deniz geçenleri getirir."]]})(typeof window<"u"?window:globalThis);
