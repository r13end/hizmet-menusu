# r13end digital — İnteraktif QR Hizmet & Paket Menüsü

Müşterilerin telefondan tarayıp kendi paketini oluşturabileceği, 2+ ana hizmette **ek %20 paket indirimini** otomatik hesaplayan ve hazır teklif özetini WhatsApp'a (veya isteğe bağlı bir `n8n` webhook'una) gönderen sıfır bağımlılık statik web uygulaması.

## Özelleştirme (`app.js` başındaki `CONFIG` nesnesi)
- `whatsappNumber`: `"905XXXXXXXXX"` yerine kendi numaranızı ülke koduyla yazın (ör. `"905310000000"`).
- `usdTryRate`: Güncel kur (`51.6`).
- `n8nWebhookUrl`: İsteğe bağlı. Bir `n8n` Webhook URL'i eklerseniz WhatsApp butonuna basıldığında talep arka planda JSON olarak kaydedilir (WhatsApp açılışını engellemez).

## GitHub Pages ile Yayınlama (`\$0 / ay`)
1. Bu klasörü yeni bir GitHub deposuna push edin (ör. `r13end/hizmet-menusu`).
2. Depo ayarları → **Pages** → Source: **Deploy from a branch** → `main` / `/ (root)`.
3. Açılan `https://r13end.github.io/hizmet-menusu/` adresindeki sağ üst **QR** düğmesine basıp PNG olarak indirerek kartvizit/telefon ekranında kullanabilirsiniz.

## Yerel Test
```bash
cd /mnt/ssd/Projects/hizmet-menusu
python3 -m http.server 8765
```
