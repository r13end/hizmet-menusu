# r13end digital — Hizmet Menüsü Tasarım Token'ları

## Renk (rol → değer)
- `bg`: `#0f1419` (mat koyu grafit — göz yormayan ana zemin)
- `surface`: `#161d24` (liste ve bilgi paneli yüzeyi)
- `surface-elevated`: `#1c252e` (özet paneli ve modal yüzeyi)
- `border`: `#26323d` (ince ayırıcı çizgi)
- `border-active`: `#56b6c2` (seçili satır kenarlığı)
- `text`: `#e6edf3` (ana metin — `15.67:1` kontrast)
- `text-muted`: `#93a4b3` (yardımcı açıklama — `6.64:1` kontrast)
- `accent`: `#56b6c2` (teknik sakin turkuaz — `7.82:1` kontrast)
- `accent-soft`: `#1a2d33` (seçili satır zemini)
- `accent-ink`: `#0a1417` (vurgu butonu metni — `7.88:1` kontrast)
- `success`: `#52c48a` (paket indirimi ve tasarruf vurgusu)
- `success-soft`: `#14281f` (indirim rozeti zemini — `7.11:1` kontrast)
- `warning`: `#e0a958` (yapılandırma/bilgi uyarısı)

## Tipografi
- `body`: `"IBM Plex Sans", system-ui, -apple-system, sans-serif`
- `mono`: `"IBM Plex Mono", ui-monospace, SFMono-Regular, monospace` (`tabular-nums` fiyat rakamları için)
- Ölçek: `12px / 13px / 14px / 16px / 18px / 22px / clamp(1.6rem, 3.2vw, 2.2rem)`

## Boşluk & Şekil
- `spacing`: `4 / 8 / 12 / 16 / 20 / 24 / 32 / 48`
- `radius`: `6px / 10px / 14px / 999px`
- `shadow`: `0 16px 40px rgb(0 0 0 / 0.36)`

## Hareket
- `fast`: `120ms` · `normal`: `200ms` · `easing`: `cubic-bezier(.2, .8, .2, 1)`
- `prefers-reduced-motion: reduce` tam destekli.

## İlkeler
- Tek dosya/sıfır derleme mimarisi (GitHub Pages'te doğrudan çalışır).
- Neon karmaşası, mor gradient ve dekoratif gölge yığını yok.
- Tüm fiyatlar tek bakışta okunur, `tabular-nums` ile hizalıdır.
