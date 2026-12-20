# KONVAYRO

**Özgün ve gerçek zamanlı mesajlaşma web uygulaması prototipi.**

[English](README.md) · [Mimari](docs/ARCHITECTURE.md) · [Güvenlik](SECURITY.md) · [Sürüm notları](CHANGELOG.md)

![Ana ekran](docs/screenshots/01-messages-desktop.jpg)

## Özellikler

- Birebir ve grup sohbetleri
- Ayrı tarayıcı oturumları arasında SSE ile canlı mesaj aktarımı
- Kalıcı yerel JSON depolama, okunmamış mesaj sayıları ve arama
- 1 MB'a kadar dosya eki gönderme ve indirme
- 24 saatlik metin durumları ve emoji seçici
- Profil düzenleme, demo hesap değiştirme, açık/koyu tema
- Mobil ve masaüstü uyumlu özgün arayüz

## Kurulum

Node.js 20 veya üzeri gereklidir; çalışma zamanı için ek paket kurulumu gerekmez.

```bash
git clone https://github.com/cavusogluercument/konvayro.git
cd konvayro
npm start
```

Tarayıcıda http://127.0.0.1:4173 adresini açın. İkinci bir gizli pencereye geçin, Ayarlar'dan Selin Yılmaz demo hesabını seçip Demo Kullanıcı ile sohbeti açın. İlk pencereden gönderdiğiniz mesaj ikinci pencerede görünür.

```bash
npm test
```

Tüm gerçek ekran görüntüleri ve ekran görüntüsü üretim adımları [İngilizce README](README.md#screenshots) belgesindedir.

## Sınırlamalar

Yerel geliştirme prototipidir. Gerçek kullanıcı kaydı veya kimlik doğrulama, uçtan uca şifreleme, güvenilir varlık/okundu durumları, sesli ve görüntülü arama henüz yoktur. İnternete açık şekilde çalıştırmayın, hassas bilgi göndermeyin. WhatsApp veya Meta ile bağlantısı yoktur.
