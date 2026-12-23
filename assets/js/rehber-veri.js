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
