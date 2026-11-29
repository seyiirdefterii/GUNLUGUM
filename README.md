# Günlüğüm

Kişisel günlük rutin uygulaması (PWA): bugün ekranı, nöbet/mesai takvimi, "Sıkıldım" önerileri, mutfak ve tarifler, örgü, kitaplar, filmler, şükür defteri ve daha fazlası.

- Tüm veriler yalnızca cihazda, PIN'den türetilen anahtarla AES-256 ile şifreli tutulur.
- Derleme adımı yoktur; dosyaları herhangi bir statik sunucuda açmak yeterlidir.

## Dosyalar

| Dosya | İçerik |
|---|---|
| `index.html` | Sayfa iskeleti ve güvenlik politikası |
| `app.js` | Uygulamanın tüm davranışı |
| `style.css` | Temalar ve görünüm |
| `content.js` | Öneriler ve sabit içerikler |
| `tarifler.js` | Tarif arşivi |
| `filmler.js` | Film arşivi (puanlar yaklaşıktır) |
| `kisisel.json` | Kişisel notlar (şifreli) |
