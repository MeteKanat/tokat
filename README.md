# Tokat At Web Sayfası

Bu web sayfası, GIF animasyonu ve ses dosyası ile interaktif bir "Tokat At" deneyimi sunar.

## Özellikler

- Sayfa açıldığında GIF sabit durur (ilk frame'de)
- "Tokat At" butonuna tıklandığında:
  - GIF oynatılmaya başlar (döngüde oynar)
  - Ses dosyası çalınır
- Her "Tokat At" tıklamasında GIF baştan başlar ve ses tekrar çalınır

## Dosya Yapısı

```
tokat website/
├── index.html      # Ana HTML dosyası
├── style.css       # Stil dosyası
├── script.js       # JavaScript dosyası
├── tokat.gif       # Tokat animasyonu GIF dosyası (gerekli)
└── tokat-ses.mp3   # Tokat ses dosyası (gerekli)
```

## Kurulum

1. `tokat.gif` dosyasını proje klasörüne ekleyin
2. `tokat-ses.mp3` (veya `tokat-ses.ogg`) dosyasını proje klasörüne ekleyin
3. `index.html` dosyasını bir web tarayıcısında açın

## Notlar

- GIF animasyonunu tam olarak kontrol etmek için, GIF dosyasını video formatına (MP4) çevirmeniz önerilir
- Video formatı kullanmak isterseniz, `index.html` dosyasındaki `<img>` tag'ini `<video>` tag'i ile değiştirebilirsiniz
- Ses dosyası için MP3 veya OGG formatı kullanılabilir

