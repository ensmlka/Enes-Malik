# E.M • Enes Malik
![Kırmızı Ferrari](public/0.jpg)

Node.js, Express ve MongoDB ile yerel otomobil galerisi. Tema düğmesi iki hareketli logo ve renk paleti arasında geçiş yapar. Logoya tıklayınca büyür. Sistemde azaltılmış hareket seçiliyse animasyon durur.

## Windows kurulumu

1. Node.js 22.13 veya üzeri ve MongoDB Community Server kurulu olmalı. Windows + R ile services.msc açıp MongoDB hizmetinin çalıştığını kontrol edin.
2. ZIP'i ayıklayın. VS Code ile package.json içeren neon-garaj klasörünü açın. Terminal → New Terminal seçin.
3. Sırayla `npm.cmd install`, `npm.cmd test` ve `npm.cmd start` çalıştırın.
4. http://127.0.0.1:3100 adresini açın. Sayfanın altında MongoDB · Yerel yazmalıdır. Terminali açık tutun. Ctrl+C ile durdurabilirsiniz.

HTML dosyasını doğrudan açarsanız önizleme çalışır. Değişiklikler sayfa yenilenince kaybolur. Sunucu yerel MongoDB'nin 27017 portuna bağlanır. neon_garaj_demo veritabanında cars koleksiyonu yoksa altı örnek kayıt oluşturulur.

## Uygulama

Her kayıt, public/data.js içindeki sabit model listesine bir indeksle bağlanır. Görsel, renk ve ışık modele bağlıdır. Aynı model için farklı yıl, kilometre, fiyat (tam TL) ve satış durumuyla birden fazla kayıt eklenebilir. Model listesini genişletirken mevcut sıralamayı değiştirmeyin.

| İşlem | İstek | MongoDB |
|---|---|---|
| Listele | GET /api/cars | find |
| Ekle | POST /api/cars | insertOne |
| Düzenle | PUT /api/cars/:id | updateOne |
| Sil | DELETE /api/cars/:id | deleteOne |

Testler örnek koleksiyonla bellekte çalışır. Kalıcılığı kontrol etmek için yönetim panelinden 1234 km olan bir Nissan ekleyin, fiyatını değiştirip Satıldı seçin, ardından yalnızca deneme kaydını silin. Her işlemden sonra sayfayı yenileyin.

## Teslim

GitHub'da ayrı bir neon-garaj deposu açın. public klasörünü ve proje kökündeki kaynakları, README, .gitignore ve kurulumla oluşan package-lock.json dosyasını yükleyin. node_modules ve .env dosyalarını yüklemeyin.

Eğitim amaçlıdır. Görseller yapay zekâyla üretilmiş temsili çizimlerdir. Fiyatlar örnektir. Kullanıcı girişi veya gerçek satış yoktur. Yerel kullanım içindir.

[Node.js Learn](https://nodejs.org/learn) · [Node.js ve MongoDB](https://www.w3schools.com/nodejs/nodejs_mongodb.asp)
