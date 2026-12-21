# SINEVORYX — v0.3.0

**Hikâyeler sınır tanımaz.** Film ve dizi keşif deneyiminin bağımsız, özgün web prototipi.

[English README](README.md) · [Ekran görüntüleri](docs/SCREENSHOTS.md) · [Değişiklik günlüğü](CHANGELOG.md) · [Mimari](docs/ARCHITECTURE.md)

![Ana sayfa v0.2](docs/screenshots/20-home-v02.jpg)

## v0.3.0 — tamamlanan portföy prototipi

- **Medya kütüphanesi:** video yükleme, oynatma, filtre, incelemeye alma, kişisel yayınlama, yayından kaldırma ve silme.
- **Altyazı:** basit SRT/VTT metni veya dosyası, Türkçe altyazı ve WebVTT'ye dönüşüm.
- **HLS:** özgün demo klibi için 360p/480p iki gerçek segment akışı; otomatik/manüel kalite seçimi, altyazı ve MP4 yedek oynatma.
- **Depolama:** D1/R2 hesap bazlı erişim, byte range, dosya imzası, kota (12 MiB/dosya, 60 MiB/hesap, 12 dosya); yerel önizlemede IndexedDB.

![Medya kütüphanesi](docs/screenshots/21-media-library.jpg)

![HLS oynatıcı](docs/screenshots/22-hls-player.jpg)

## v0.2.0 modülleri

| Modül | Açıklama |
|---|---|
| Üyelik planları | Keşfet, Temel, Plus, Ultra; örnek fiyatlar, seçme/onaylama ve ücretsiz plana dönme simülasyonu |
| İçerik stüdyosu | Film/dizi/belgesel taslağı oluşturma, düzenleme, silme, incelemeye hazır işaretleme |
| Veri senkronizasyonu | ChatGPT oturumuna bağlı D1 veri saklama, kullanıcı bazlı ayrım ve yerel yedek kayıt |
| API | GET /api/state, PUT /api/state, GET /api/health |
| Doğrulama | İzinli veri anahtarları, boyut/tür kontrolleri, parametreli SQL, hesap izolasyonu |
| Testler | 21 test (v0.2.0 aşaması) |

Önceki katalog, keşif, video oynatıcı, profil, favori, arama ve izleme geçmişi korunmuştur. Dört üyelik planı örnektir; gerçek ödeme, ücretlendirme, üyelik kısıtlaması veya 4K yayın sunulmaz.

## Yerelde çalıştırma

Node.js 22.13+ (24 önerilir).

```bash
npm ci
npm test
npm run check
npm run build
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_robust_bushwacker.sql
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0001_colossal_ikaris.sql
npm start
```

Wrangler'ın gösterdiği adresi açın. Yerel oturumsuz kullanım tarayıcı kayıtlarına döner. Statik demo çalıştırmak için `python3 -m http.server 8080 -d public` ve `http://localhost:8080/app.html`.

## Test ve ekranlar

- 30/30 otomatik test geçti (SQLite ile 5 entegrasyon testi dahil).
- Üretim derlemesi başarılı.
- İki yerel D1 geçişi ve sağlık kontrolü çalıştı; D1 ve R2 bağları hazır.
- Tarayıcıda HLS, 360p seçimi, altyazı, MP4 yükleme, SRT dönüşümü, kişisel yayınlama, yeniden yükleme sonrası kalıcılık, oynatma, yayından kaldırma ve silme doğrulandı.
- Üyelik seçimi; stüdyo oluşturma, düzenleme, silme, yeniden yükleme sonrası kalıcılık; oturumsuz API reddi ve yerel mod tarayıcıda doğrulandı.
- Canlı özel Site oturumlu hesap senkronizasyonu, uygulama sahibinin oturumuna ihtiyaç duyduğu için bu test oturumunda doğrulanmadı.

[26 gerçek ekran görüntüsü](docs/SCREENSHOTS.md) önceki ve son sürümü içerir.

## Kapsam ve ticari yayın sınırları

Bu sürüm tamamlanmış bir portföy prototipidir. Kişisel dosyalar genel kataloğa eklenmez; HLS yalnızca paketli demo içindir, yüklenen dosyalar yeniden kodlanmaz. Gerçek ödeme, DRM, lisanslı film/dizi kataloğu, ticari ölçekte dönüşüm/dağıtım ve platform moderasyonu yoktur. Canlı kullanıcı oturumuyla D1/R2 uçtan uca işlem doğrulaması yapılmadı. Marka tescili veya alan adı uygunluğu garanti edilmez.
