(function(n){n.KAM_SSS=[["py","py2",/(^|\s)=\s*(ile|ve|mi|,)?\s*==|==.*(^|\s)=(\s|$)|(cift|iki) esittir|esittir.*fark/,"`=` **atama** yapar: sağdaki değeri soldaki isme bağlar. `==` ise **sorar**: iki değer eşit mi? Sonucu `True` ya da `False` olur. Python `if` içinde tek `=` yazarsan hata verir.",`x = 5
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
print(x + y)`,"7"],["py","py1",/(0\.1.*0\.2)|ondalik.*(yanlis|garip)|float.*(yanlis|garip|esit)/,"Bilgisayar ondalık sayıları ikilik tabanda tutar; `0.1` tam karşılığı olmadığı için çok küçük bir sapma kalır. Eşitlik yerine farkın çok küçük olup olmadığına bak ya da yazdırırken `round` kullan.","print(0.1 + 0.2 == 0.3, round(0.1 + 0.2, 2))","False 0.3"],["py","py4",/self olmadan|fonksiyon.*(cagir|cagr)|parantez.*fonksiyon/,"`topla` yazmak fonksiyonun **kendisidir**, `topla()` yazmak onu **çalıştırır**. Sonuç almak için parantezi ve gereken değerleri unutma.",`def selam():
    return "merhaba"
print(selam())`,"merhaba"],["py","py3",/range.*(neden|niye|dahil|son)|son.*dahil/,"`range(baş, son)` son değeri **dahil etmez**. Böylece `range(5)` tam 5 tur döner: 0, 1, 2, 3, 4. 5'in de gelmesini istersen `range(1, 6)` yaz.","print(list(range(5)), list(range(1, 6)))","[0, 1, 2, 3, 4] [1, 2, 3, 4, 5]"],["py","py11",/class.*(nasil|yaz|nedir)|sinif.*(nasil|yaz)/,"`class`, aynı türden nesneler için kalıptır: verilerini ve o verilerle çalışan fonksiyonları bir arada tutar. `__init__` nesne oluşurken çalışır, `self` o nesnenin kendisidir."],["c","c2",/(^|\s)=\s*(ile|ve|mi|,)?\s*==|==.*(^|\s)=(\s|$)|(cift|iki) esittir|esittir.*fark/,"`=` **atama** yapar, `==` **eşit mi** diye sorar. C'de `if (x = 0)` hata vermez: önce `x`'e 0 atanır, 0 da yanlış sayıldığı için blok hiç çalışmaz. Bu yüzden sinsi bir hatadır.",`#include <stdio.h>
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
console.log(a, b);`,"undefined null"],["js","p1",/\bvar\b.*(let|const|nedir|kullan)|(let|const).*\bvar\b/,"`var` eski yazımdır ve blok sınırını tanımaz. Değeri değişmeyecekse `const`, değişecekse `let` kullan; `var`'a ihtiyacın yok."],["js","p6",/(nesne|obje|dizi).*kopya|kopya.*(nesne|obje|dizi)|b\s*=\s*a\b/,"Diziler ve nesneler atanınca **kopyalanmaz**; iki isim aynı veriyi gösterir. Yüzeysel kopya için `[...dizi]` ya da `{ ...nesne }` yaz.",`const a = [1];
const b = a;
const c = [...a];
b.push(2);
console.log(a.length, c.length);`,"2 1"],["js","p5",/(neden|niye).*(0|sifir).*(basl|say)|ind(eks|ex).*(0|sifir)|son eleman/,"İndeks elemanın baştan uzaklığıdır, bu yüzden **0'dan** başlar. Son eleman `dizi[dizi.length - 1]` ya da kısaca `dizi.at(-1)`'dir.",`const d = [10, 20, 30];
console.log(d[0], d[d.length - 1], d.at(-1));`,"10 30 30"],["js","p4",/=>|ok fonksiyon|arrow/,"`(x) => x * 2`, kısa yazımlı bir fonksiyondur. Süslü parantez yoksa ifadenin sonucu kendiliğinden döner; süslü parantez açarsan `return` yazmalısın.",`const ikiKat = (x) => x * 2;
console.log(ikiKat(4));`,"8"],["js","p7",/map.*filter|filter.*map/,"`map` her elemanı **dönüştürür**, sonuç aynı uzunluktadır. `filter` koşula uyanları **süzer**, sonuç kısalabilir. İkisi de asıl diziyi değiştirmez.",`const d = [1, 2, 3, 4];
console.log(d.map((x) => x * 10).join(), d.filter((x) => x % 2 === 0).join());`,"10,20,30,40 2,4"],["js","p13",/\bid\b.*class|class.*\bid\b/,"`class` birçok öğede tekrar kullanılabilir ve CSS'te `.ad` ile seçilir. `id` sayfada **bir kez** bulunur ve `#ad` ile seçilir. Biçim vermek için `class` kullan."],["js","p11",/html.*(css|javascript)|css.*(html|fark)|html ne/,"HTML sayfanın **iskeletini**, CSS **görünümünü**, JavaScript **davranışını** yazar. Bir düğmenin var olması HTML, rengi CSS, basınca olan şey JavaScript'tir."],["js","p44",/where.*having|having.*where/,"`WHERE` satırları **gruplamadan önce**, `HAVING` grupları **gruplamadan sonra** süzer. `COUNT(*) > 3` gibi bir koşul bu yüzden `HAVING`'e yazılır."],[null,null,/for (mu|ile|ve|yerine) while|while (mi|ile|ve|yerine) for/,"Kaç kez döneceği **belliyse** `for`, bir koşul bozulana kadar dönecekse `while` kullan. İkisiyle de aynı iş yapılabilir; seçim okuyana niyetini anlatır. `while` yazarken koşulu değiştiren satırı unutma."],[null,null,/(kodum|program|ekran).*(calismiyor|bos|cikti yok|hicbir sey)/,"Sırayla bak: **1.** Hata mesajı var mı? Varsa son satırını buraya yapıştır. **2.** Sonucu ekrana yazdırıyor musun? **3.** Fonksiyonu yalnızca tanımladın mı, yoksa çağırdın mı? **4.** Araya bir yazdırma satırı koy; oraya ulaşılıyor mu gör."],[null,null,/(hata|kod).*(nasil|ayikla).*(bul|ayikla|duzelt)|debug/,"Tahmin etme, **izle**: beklediğin değerle gerçek değeri ara satırlarda yazdır. İkisinin ayrıldığı ilk satır hatanın yeridir. Sonra tek şey değiştir ve yeniden çalıştır."],[null,null,/sonsuz dongu/,"Döngünün koşulu hiç yanlış olmuyorsa döngü durmaz. En sık neden, koşuldaki değişkeni gövdede **değiştirmeyi unutmaktır**; ikincisi yanlış yöne saymaktır. Her tur sonunda o değişkeni yazdır, koşula yaklaşıyor mu gör."],[null,null,/ezber/,"Ezberleme. Söz dizimi kullandıkça oturur; asıl beceri problemi adımlara bölmektir. Takıldığında bakmak ayıp değil, bakıp **kapatıp kendin yazmak** öğretir."],[null,null,/(hangi|once|ilk).*(dil|python|javascript).*(basla|ogren|sec)/,"Hedefine göre seç: genel başlangıç ve veri için **Python**, web sayfaları için **JavaScript**, bilgisayarın içini anlamak ya da üniversite dersi için **C**. Birini bitirmek, üçüne birden başlamaktan iyidir."]]})(typeof window<"u"?window:globalThis);
