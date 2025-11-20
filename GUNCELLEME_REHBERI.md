# Pomodoro Uygulaması Güncelleme Rehberi

Bu rehber, uygulamada değişiklik yaptıktan sonra nasıl yeni bir `.exe` dosyası oluşturacağınızı anlatır.

## 1. Geliştirme (Kod Değişikliği)

Uygulama üzerinde çalışırken ve değişiklikleri anlık olarak görmek için şu komutu kullanın:

```powershell
npm run electron:dev
```

Bu modda yaptığınız değişiklikleri kaydettiğinizde uygulama otomatik olarak yenilenir.

## 2. Yeni Sürüm Oluşturma (Paketleme)

Kod değişikliklerinizi tamamladığınızda ve kalıcı bir `.exe` dosyası oluşturmak istediğinizde şu adımları izleyin:

1.  Terminali açın (veya `Ctrl + C` ile çalışan uygulamayı durdurun).
2.  Şu komutu çalıştırın:

```powershell
npm run pack
```

Bu işlem şunları yapar:
*   React projesini "build" eder (optimize edilmiş dosyaları oluşturur).
*   Uygulamayı Windows için paketler.

## 3. Yeni Uygulamayı Bulma

İşlem bittiğinde, yeni uygulamanız şu klasörde olacaktır:

`Masaüstü\Timer\release\timer-win32-x64`

Klasörün içindeki **`timer.exe`** dosyası, yaptığınız son değişiklikleri içeren güncel uygulamadır.

> **Not:** `npm run pack` komutu, önceki sürümün üzerine yazar (`--overwrite` parametresi sayesinde). Yani eski dosyaları silmenize gerek yoktur.
