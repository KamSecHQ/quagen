(function(i){"use strict";const n=i.KD_KART=i.KD_KART||{},a=String.raw;Object.assign(n,{c1:[["C sonucu, işleme girenlere bakarak seçer. İki tam sayı girerse tam sayı çıkar; 3,5'in yarımı yuvarlanmaz, atılır. Birini `2.0` yazınca kesir korunur.",a`printf("%d %.1f\n", 7 / 2, 7 / 2.0);`,"3 3.5"],["`printf` değerin türünü göremez; sen söylersin. Yanlış harf yazarsan sayı yerine anlamsız bir şey çıkar.",a`printf("%d %.2f %c %s\n", 5, 2.5, 'A', "kod");`,"5 2.50 A kod"],["`scanf`'e kutunun içindekini değil, kutunun **yerini** vermelisin ki değeri oraya koyabilsin. Birine kargo gönderirken adres vermek gibi. Diziler zaten yer bildirdiği için `%s`'te `&` yazılmaz.",a`int x = 0;
char ad[10];
sscanf("42 Ece", "%d %9s", &x, ad); // x'in yeri verilir, ad zaten yerdir
printf("%d %s\n", x, ad);`,"42 Ece"]],c2:[["Tek `=` soru sormaz, değer koyar. `a` 0 olur, sonuç da 0 olduğu için içeri hiç girilmez. Daha kötüsü, `a`'nın eski değeri de gitmiştir.",a`int a = 5;
if (a = 0) printf("girdi\n");
printf("%d\n", a);`,"0"],["C'ye göre soru basittir: sıfır mı, değil mi? −3 de 100 de “doğru” sayılır. Karşılaştırmalar doğruysa 1, yanlışsa 0 verir.",a`printf("%d %d\n", 5 > 3, 5 < 3);
if (-3) printf("dogru\n");`,`1 0
dogru`],["Tek tırnak tek harftir. Çift tırnak yazıdır ve her yazının sonunda “burada bitti” işareti `\\0` durur; bu yüzden bir yer fazla tutar.",a`printf("%zu\n", sizeof "A");`,"2"]],c3:[["Noktalı virgül döngünün bütün işini “hiçbir şey yapma” hâline getirir. Alttaki blok döngüye ait değildir, bir kez çalışır.",a`int i;
for (i = 0; i < 3; i++);
{ printf("%d\n", i); }`,"3"],["Kilometre sayacının sınırı gibi, `int` de belli bir sayıya kadar tutar (genellikle 2 147 483 647). Sınır aşılınca C ne olacağına söz vermez. Büyük toplamlarda daha geniş tür kullan.",a`#include <limits.h>
int main(void) {
  long long t = (long long)INT_MAX + 1;
  printf("%lld\n", t);
}`,"2147483648"],["36'nın bölenleri çift çift gelir: 2×18, 3×12, 4×9, 6×6. Her çiftin küçüğü en fazla 6'dır. Kök 36'ya kadar bölen çıkmadıysa ötesinde de çıkmaz.",a`int n = 37, asal = 1;
for (int i = 2; i * i <= n; i++) if (n % i == 0) asal = 0;
printf("%d\n", asal);`,"1"]],c4:[["Fonksiyona kâğıdın kendisini değil fotokopisini verirsin. Fotokopiye yazılan, asıl kâğıtta görünmez.",a`void artir(int x) { x++; }
int main(void) {
  int a = 5;
  artir(a);
  printf("%d\n", a);
}`,"5"],["Derleyici dosyayı yukarıdan aşağı okur. Aşağıda yazılı bir fonksiyonu yukarıda kullanacaksan önce “böyle bir şey var” diye haber verirsin.",a`int kare(int x);
int main(void) { printf("%d\n", kare(4)); }
int kare(int x) { return x * x; }`,"16"],["Her çağrı masaya bir kâğıt daha koyar ve bitene kadar kaldırmaz. Durma koşulu yoksa masa dolar, program kapanır.",a`int geri(int n) {
  if (n == 0) return 0;
  return geri(n - 1);
}
int main(void) { printf("%d\n", geri(5)); }`,"0"]],c5:[["Fonksiyona dizinin tamamı değil, nerede başladığı gider. Nerede bittiğini bilmediği için eleman sayısını ayrıca söylemen gerekir.",a`int topla(int *d, int n) {
  int t = 0;
  for (int i = 0; i < n; i++) t += d[i];
  return t;
}
int main(void) {
  int d[] = {1, 2, 3};
  printf("%d\n", topla(d, 3));
}`,"6"],["Beş kutunun numaraları 0, 1, 2, 3, 4'tür. C seni 5 numarada durdurmaz; orada başka bir değişken olabilir ve onu bozarsın. Hata bazen çok sonra ortaya çıkar.",a`int d[5] = {10, 20, 30, 40, 50};
int n = sizeof d / sizeof d[0];
for (int i = 0; i < n; i++)      // i <= n yazarsan d[5]'e taşar
  printf("d[%d] = %d\n", i, d[i]);`,`d[0] = 10
d[1] = 20
d[2] = 30
d[3] = 40
d[4] = 50`],["−3, −7, −1 içinde en büyüğü ararken 0'dan başlarsan cevap 0 çıkar; oysa listede 0 yok. İlk eleman gerçekten listede olduğu için güvenli başlangıçtır.",a`int d[] = {-3, -7, -1}, m = d[0];
for (int i = 1; i < 3; i++) if (d[i] > m) m = d[i];
printf("%d\n", m);`,"-1"]],c6:[["Yazı, yan yana harf kutularıdır; sonuncusunda “bitti” işareti durur. Uzunluğu öğrenmek için baştan sayıp o işarete kadar gitmek gerekir.",a`char s[] = "kod";
int n = 0;
while (s[n] != '\0') n++;
printf("%d\n", n);`,"3"],["`strlen` harfleri sayar, `sizeof` kutuları. Sondaki görünmeyen işaret de bir kutu kaplar.",a`char s[] = "kod";
printf("%zu %zu\n", sizeof s, strlen(s));`,"4 3"],["`size_t` eksi sayı tutamaz. Sıfırdan bir çıkarınca −1 yerine dev bir sayı olur ve döngü çok uzağa gider. `i + 1 < n` yazmak bu tuzağa düşmez.",a`size_t n = 0;
printf("%d\n", n - 1 > 1000);`,"1"]],c7:[["`&` “neredesin?” diye sorar ve adres verir. `*` “bu adreste ne var?” der ve oraya gider. Biri adresi yazar, öteki kapıyı açar.",a`int x = 7;
int *p = &x;
*p = 9;
printf("%d\n", x);`,"9"],["Kopya vermek yerine adres verirsin; fonksiyon oraya gidip değeri yerinde değiştirir.",a`void sifirla(int *p) { *p = 0; }
int main(void) {
  int a = 5;
  sifirla(&a);
  printf("%d\n", a);
}`,"0"],["Aynı sokaktaki iki evin arasında kaç ev var? Sonuç bayt değil eleman sayısıdır. Ayrı dizilerin adreslerini çıkarmak anlamsızdır, farklı sokaklar gibi.",a`int a[] = {10, 20, 30};
int *p = &a[2];
printf("%d\n", (int)(p - a));`,"2"]],c8:[["Formun fotokopisini çekmek gibi: bütün alanlar kopyalanır, birini değiştirince öteki değişmez. İçinde adres tutan alan varsa dikkat: adres kopyalanır, gösterdiği yer ortak kalır.",a`struct N { int x; } a = {1}, b = a;
b.x = 9;
printf("%d %d\n", a.x, b.x);`,"1 9"],["Elinde yapının kendisi varsa nokta, adresi varsa ok. `->` “adrese git, sonra alanı al” demektir.",a`struct N { int x; } a = {4}, *p = &a;
printf("%d %d\n", p->x, (*p).x);`,"4 4"],["Dizi bir kez kurulduktan sonra `=` ile doldurulamaz; harflerin tek tek kopyalanması gerekir. `snprintf` kutunun boyunu bilir, sığmayanı keser ve taşmaz.",a`char ad[4];
snprintf(ad, sizeof ad, "%s", "Mustafa");
printf("%s\n", ad);`,"Mus"]],c9:[["`malloc` yer ister ama yer kalmamış olabilir; o zaman “yok” anlamında `NULL` verir. Olmayan yere yazmaya kalkarsan program kapanır.",a`int *d = malloc(3 * sizeof *d);
if (d == NULL) return 1;
d[0] = 5;
printf("%d\n", d[0]);
free(d);`,"5"],["Kütüphaneden alıp geri vermediğin, üstelik nerede olduğunu unuttuğun kitap gibi. Uzun süre çalışan programda bunlar birikir. Her `malloc`'un bir `free`'si olmalı.",a`int *p = malloc(3 * sizeof *p);
if (p == NULL) return 1;
p[0] = 7;
printf("%d\n", p[0]);
free(p);      // bunu yazmadan p = NULL dersen blok kaybolur
p = NULL;
printf("geri verildi\n");`,`7
geri verildi`],["Yeni yer bulunamazsa sonuç `NULL` olur ve elindeki tek adresin üstüne yazılır; eski yer duruyor ama artık ulaşamazsın. Önce ayrı bir ada al, doluysa değiştir.",a`int *p = malloc(sizeof *p);
int *yeni = realloc(p, 10 * sizeof *p);
if (yeni) p = yeni;
printf("%d\n", yeni != NULL);
free(p);`,"1"]],c10:[["Hazine avında bir sonraki ipucu elindeki kâğıtta yazar. Kâğıdı yakmadan önce ipucunu not almalısın.",a`while (bas) {
  Dugum *sonra = bas->sonraki;
  free(bas);
  bas = sonra;
}`],["Taşındığın evin anahtarını kullanmaya devam etmek gibi: içeride artık başkası olabilir. Bazen çalışıyor görünür, bu daha tehlikelidir. `free`'den sonra işaretçiyi `NULL` yap.",a`int *p = malloc(sizeof *p);
free(p);
p = NULL;
printf("%d\n", p == NULL);`,"1"],["Kutunun içine kendisi gibi bir kutu koyamazsın, sonsuza gider. Ama öteki kutunun **adresini** yazabilirsin. Kısa ad o anda henüz tanımlanmadığı için içeride uzun adı yazılır.",a`typedef struct Dugum { int deger; struct Dugum *sonraki; } Dugum;
int main(void) {
  Dugum b = {2, NULL}, a = {1, &b};
  printf("%d\n", a.sonraki->deger);
}`,"2"]],c11:[["Bir sıra ışık düğmesi düşün. `M` hangi düğmeyle ilgilendiğini gösterir: `|` onu yakar, `& ~M` söndürür, `^` durumunu değiştirir. Ötekilere dokunulmaz.",a`unsigned x = 5, M = 2; /* 101, 010 */
printf("%u %u %u\n", x | M, x & ~4u, x ^ M);`,"7 1 7"],["1 çıkarınca en sağdaki 1, 0 olur; sağındaki sıfırlar 1'e döner. `&` ile üst üste koyunca o bölüm silinir. 8 gibi tek biti yanan sayılarda geriye hiçbir şey kalmaz.",a`printf("%d %d\n", 12 & 11, 8 & 7);`,"8 0"],["İşaretli sayılarda en baştaki bit eksi işaretine ayrılmıştır; kaydırınca bu bit işe karışır. İşaretsizde her bit yalnızca bittir, sonuç her bilgisayarda aynıdır.",a`unsigned x = 1u << 31;
printf("%u\n", x >> 31);`,"1"]],c12:[["`case` yalnızca nereden girileceğini söyler, nerede çıkılacağını değil. `break` yoksa aşağıdaki satırlar da sırayla çalışır.",a`switch (1) {
  case 1: printf("bir ");
  case 2: printf("iki\n");
}`,"bir iki"],["Kodda `if (d == 2)` görünce 2'nin ne olduğunu hatırlaman gerekir. `if (d == SARI)` kendini anlatır.",a`enum { KIRMIZI, SARI, YESIL };
printf("%d\n", YESIL);`,"2"],["Trafik ışığı gibi: kırmızı, yeşil, sarı. Her an yalnızca birindedir ve hangisinden hangisine geçileceği bellidir. Böyle yazınca “hem açık hem kapalı” gibi saçma durumlar oluşmaz.",a`enum { KIRMIZI, YESIL, SARI } isik = KIRMIZI;
const char *ad[] = {"kirmizi", "yesil", "sari"};
for (int i = 0; i < 4; i++) {
  printf("%s\n", ad[isik]);
  switch (isik) {
    case KIRMIZI: isik = YESIL; break;
    case YESIL: isik = SARI; break;
    case SARI: isik = KIRMIZI; break;
  }
}`,`kirmizi
yesil
sari
kirmizi`]],c13:[["Fonksiyonların da bellekte bir yeri vardır; `f` o yeri tutar. Böylece “hangi işi yapacağını” başka bir fonksiyona değer gibi verebilirsin.",a`int iki(int x) { return x * 2; }
int main(void) {
  int (*f)(int) = iki;
  printf("%d\n", f(5));
}`,"10"],["`qsort` senin verinin ne olduğunu bilmez, yalnızca “hangisi önce?” diye sorar. Eksi: birinci önce. Artı: ikinci önce. Sıfır: fark etmez.",a`int krs(const void *a, const void *b) {
  int x = *(const int *)a, y = *(const int *)b;
  return (x > y) - (x < y);
}
int main(void) {
  int d[] = {3, 1, 2};
  qsort(d, 3, sizeof d[0], krs);
  printf("%d %d %d\n", d[0], d[1], d[2]);
}`,"1 2 3"],["2 milyardan −2 milyarı çıkarınca 4 milyar eder; `int` bunu tutamaz ve işaret ters dönebilir. O zaman sıralama yanlış olur. Karşılaştırmalar yalnızca 1 ya da 0 verdiği için taşmaz.",a`int x = 2000000000, y = -2000000000;
printf("%d\n", (x > y) - (x < y));`,"1"]],c14:[["Makro hesap yapmaz, yazıyı olduğu gibi yapıştırır. Parantezsiz `x * x` içine `1 + 2` konunca `1 + 2 * 1 + 2` olur; çarpma önce yapılır, sonuç 9 yerine 5 çıkar.",a`#define YANLIS(x) x * x
#define KARE(x) ((x) * (x))
int main(void) { printf("%d %d\n", YANLIS(1 + 2), KARE(1 + 2)); }`,"5 9"],["Yazı iki yere yapıştırıldığı için `i++` de iki kez yazılmış olur. Bir artırdığını sanırken iki artırırsın.",a`#define MAKS(a, b) ((a) > (b) ? (a) : (b))
int main(void) {
  int i = 5;
  int m = MAKS(i++, 0);
  printf("%d %d\n", m, i);
}`,"6 7"],["Fonksiyona verdiğin ifade önce hesaplanır, sonra tek değer olarak içeri girer. Üstteki iki tuzak da ortadan kalkar. Makro, dosya adı ya da satır numarası gibi işlere kalır.",a`static inline int maks(int a, int b) { return a > b ? a : b; }
int main(void) {
  int i = 5, m = maks(i++, 0);
  printf("%d %d\n", m, i);
}`,"5 6"]],c15:[["Bilgisayarda '0'…'9' yan yana numaralardır. '7'den '0'ı çıkarınca aradaki uzaklık, yani 7 kalır. Yeni basamak gelince eldeki sayı 10 ile çarpılıp sola kayar.",a`int n = 0;
for (const char *s = "427"; *s; s++) n = n * 10 + (*s - '0');
printf("%d\n", n);`,"427"],["“ş” gibi harflerin baytları bazı bilgisayarlarda eksi sayı olur. Bu fonksiyonlar değeri bir çizelgede sıra numarası gibi kullanabilir; eksi numara çizelgenin dışına çıkar.",a`char c = '7';
printf("%d\n", isdigit((unsigned char)c) != 0);`,"1"],['`atoi("abc")` da `atoi("0")` da 0 verir; hangisi olduğunu anlayamazsın. `strtol` nerede durduğunu gösterir: hiç ilerlemediyse yazı sayı değildir.',a`char *son;
long n = strtol("12kg", &son, 10);
printf("%ld %s\n", n, son);`,"12 kg"]],c16:[["Posta kutuları gibi: iki kişinin mektubu aynı kutuya düşebilir. Kutunun içinde ikisi de durur; ararken o kutudaki birkaç mektuba tek tek bakarsın.",a`struct Dugum { const char *ad; struct Dugum *sonraki; };
int main(void) {
  struct Dugum ali = {"Ali", NULL};
  struct Dugum ece = {"Ece", &ali};   // ikisi de 2 numaralı kutuya düştü
  struct Dugum *kutu[4] = {NULL, NULL, &ece, NULL};
  for (struct Dugum *d = kutu[2]; d != NULL; d = d->sonraki)
    printf("%s\n", d->ad);
  return 0;
}`,`Ece
Ali`],["Adresi saklarsan, oradaki yazı değişince tablondaki anahtar da değişir ve bir daha bulamazsın. Kopya yalnızca tablonundur; silerken `free` etmek de onun işidir.",a`char tampon[8] = "elma";
char *kopya = malloc(strlen(tampon) + 1);
strcpy(kopya, tampon);
strcpy(tampon, "armut");
printf("%s\n", kopya);
free(kopya);`,"elma"],["Anahtardan kutu numarası hesaplanır ve doğrudan oraya gidilir; tabloda kaç kayıt olduğu pek fark etmez. Kutular çok dolarsa listeler uzar, o yüzden tablo büyütülür.",a`int kutu_sayisi = 8;
int anahtarlar[] = {13, 42, 7};
for (int i = 0; i < 3; i++)           // tek işlemle kutu numarası bulunur
  printf("%d -> kutu %d\n", anahtarlar[i], anahtarlar[i] % kutu_sayisi);`,`13 -> kutu 5
42 -> kutu 2
7 -> kutu 7`]],c17:[["Ararken her düğümde tek soru yeter: aradığım küçük mü, büyük mü? Küçükse sola, büyükse sağa; öteki tarafa hiç bakmazsın. Kural yalnızca çocuk için değil, o yandaki **bütün** değerler için geçerlidir.",a`struct D { int s; struct D *sol, *sag; };
int main(void) {
  struct D uc = {3, NULL, NULL}, on = {10, NULL, NULL}, kok = {8, &uc, &on};
  int aranan = 10;
  struct D *d = &kok;
  while (d != NULL && d->s != aranan) {
    printf("%d: %s\n", d->s, aranan < d->s ? "sola" : "saga");
    d = aranan < d->s ? d->sol : d->sag;
  }
  printf(d ? "bulundu\n" : "yok\n");
  return 0;
}`,`8: saga
bulundu`],["Önce soldakiler (küçükler), sonra kendisi, sonra sağdakiler (büyükler) yazılır. Her düğümde aynı sıra izlenince liste kendiliğinden küçükten büyüğe çıkar.",a`struct D { int s; struct D *sol, *sag; };
void gez(struct D *d) {
  if (d == NULL) return;
  gez(d->sol);          // önce küçükler
  printf("%d ", d->s);  // sonra kendisi
  gez(d->sag);          // en son büyükler
}
int main(void) {
  struct D uc = {3, NULL, NULL}, on = {10, NULL, NULL}, kok = {8, &uc, &on};
  gez(&kok);
  printf("\n");
  return 0;
}`,"3 8 10"],["Çocukların adresi yalnızca ebeveynin içinde yazar. Ebeveyni önce verirsen adresler de gider ve çocuklara ulaşamazsın.",a`void sil(Dugum *d) {
  if (!d) return;
  sil(d->sol);
  sil(d->sag);
  free(d);
}`]],c18:[["Saat gibi: 12'den sonra 13 değil 1 gelir. Kalan işlemi, dizinin sonunu geçince başa döndürür ve boşalan yerler yeniden kullanılır.",a`int bas = 3, boyut = 2, kap = 4;
printf("%d\n", (bas + boyut) % kap);`,"1"],["4 kutunun numaraları 0–3'tür. `ust` 4 olduğunda yer kalmamıştır. `>` ile sorarsan 4'te “dolu değil” der ve olmayan beşinci kutuya yazarsın.",a`int ust = 4, KAP = 4;
printf("%d %d\n", ust >= KAP, ust > KAP);`,"1 0"],["`3 4 + 2 *` yazısını soldan oku: 3'ü koy, 4'ü koy; `+` gelince üstteki ikisini al, 7'yi koy; 2'yi koy; `*` gelince 14. İşaret geldiğinde sayılar hep hazırdır.",a`int y[8], n = 0;
for (const char *s = "34+2*"; *s; s++) {
  if (*s >= '0' && *s <= '9') { y[n++] = *s - '0'; continue; }
  int b = y[--n], a = y[--n];
  y[n++] = *s == '+' ? a + b : a * b;
}
printf("%d\n", y[0]);`,"14"]],c19:[["Bellek tek uzun bir sıradır; satırlar art arda dizilir. 2. satıra gelmek için önce iki dolu satırı atlarsın, sonra o satırda j kadar ilerlersin.",a`int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
int *d = &m[0][0];
printf("%d %d\n", m[1][2], *(d + 1 * 3 + 2));`,"6 6"],["Rafta büyük kitaplar belli çizgilere oturmak zorunda olsun. Küçük kitaptan sonra çizgiye kadar boşluk kalır. Büyük alanları başa yazarsan boşluk azalır.",a`struct A { char c; int i; char d; };
struct B { int i; char c; char d; };
printf("%d\n", sizeof(struct A) > sizeof(struct B));`,"1"],["Biri defterin sayfalarını ayrı odalara dağıtmak, öteki tek defter tutmak gibidir. Yan yana duran veriyi işlemci daha hızlı okur, silmek de tek `free` ile biter.",a`int s = 2, k = 3;
int *m = calloc(s * k, sizeof *m);
m[1 * k + 2] = 9;
printf("%d\n", m[5]);
free(m);`,"9"]],c20:[["`getchar` ya bir harf ya da “girdi bitti” der. “Bitti” işareti harflerden farklı bir sayı olmalı, genellikle −1. `char`'a koyarsan bir harfle karışabilir ve döngü erken biter ya da hiç bitmez.",a`printf("%d\n", EOF < 0);`,"1"],["Sözlükte önce ilk harfe, aynıysa ikinciye bakmak gibi. Birinci ölçüt fark bulduysa hemen onu döndürürsün; ikinciye yalnızca eşitlikte gelinir.",a`typedef struct { const char *ad; int adet; } K;
int krs(const void *a, const void *b) {
  const K *x = a, *y = b;
  if (x->adet != y->adet) return (y->adet > x->adet) - (y->adet < x->adet);
  return strcmp(x->ad, y->ad);
}
int main(void) {
  K d[] = {{"b", 1}, {"a", 1}, {"c", 5}};
  qsort(d, 3, sizeof d[0], krs);
  printf("%s %s %s\n", d[0].ad, d[1].ad, d[2].ad);
}`,"c a b"],["Kelimeyi genellikle ardından gelen boşlukta sayarsın. Son kelimenin ardından boşluk değil dosya sonu gelir; o anda elinde kelime var mı diye bir kez daha bakmazsan sonuncu sayılmaz.",a`int n = 0, icinde = 0;
for (const char *s = "iki kelime"; ; s++) {
  if (*s && *s != ' ') icinde = 1;
  else { n += icinde; icinde = 0; }
  if (!*s) break;
}
printf("%d\n", n);`,"2"]]})})(typeof window<"u"?window:globalThis);
