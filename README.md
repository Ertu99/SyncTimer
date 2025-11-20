# Pomodoro Timer

Çapraz platform (Windows & macOS) Pomodoro zamanlayıcı uygulaması. Firebase ile veri senkronizasyonu.

![SyncTimer App Preview](screenshots/app-preview.webp)

## Özellikler

- ⏱️ Ayarlanabilir çalışma ve dinlenme süreleri
- 📊 Günlük çalışma süreleri takibi
- 📝 Geçmiş kayıtlar ve notlar
- 🔄 Cihazlar arası senkronizasyon (Firebase)
- 🎨 Modern ve minimalist arayüz

## Kurulum

### macOS veya Windows

1. **Node.js** yükleyin: [nodejs.org](https://nodejs.org/)
2. Bu projeyi klonlayın veya indirin
3. Terminal/PowerShell'de proje klasörüne girin:
   ```bash
   cd Timer
   ```
4. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```

## Geliştirme Modu

Uygulamayı geliştirme modunda çalıştırmak için:

```bash
npm run electron:dev
```

## Dağıtım (Build)

### Windows için .exe oluşturma:
```bash
npm run pack
```
Dosya konumu: `release/timer-win32-x64/timer.exe`

### macOS için .app oluşturma:
```bash
npm run pack
```
Dosya konumu: `release/timer-darwin-x64/timer.app`

## Firebase Kurulumu (Zorunlu)

Bu uygulamayı kullanmak için **kendi Firebase projenizi oluşturmalısınız** (ücretsiz). Yoksa uygulama çalışmaz.

### Basit Kurulum (5 dakika):

**1. Firebase Projesi Oluşturun:**
   - [firebase.google.com](https://firebase.google.com) → "Get Started" → Google hesabınızla giriş yapın
   - "Add project" → Proje adı: "pomodoro-timer" → "Continue"
   - Google Analytics: İsterseniz kapatın → "Create project"

**2. Firestore Veritabanı Açın:**
   - Sol menüden "Build" → "Firestore Database" → "Create database"
   - "Start in test mode" seçin → "Next" → "Enable"

**3. Firebase Anahtarlarınızı Alın:**
   - Sol üstteki ⚙️ (ayarlar) → "Project settings"
   - Aşağı kaydırın, "Your apps" bölümünde **</>** (Web) ikonuna tıklayın
   - App nickname: "Pomodoro Timer" → "Register app"
   - Ekranda çıkan koddan **sadece `firebaseConfig` kısmını** kopyalayın

**4. Projeye Anahtarları Yapıştırın:**
   - `src/firebase/config.example.js` dosyasını açın
   - Dosyayı `Ctrl+Shift+S` (Farklı Kaydet) ile `config.js` olarak kaydedin (aynı klasörde)
   - `config.js` içindeki tüm `"YOUR_API_KEY_HERE"` gibi değerleri Firebase'den kopyaladığınız değerlerle değiştirin

**5. Güvenlik Kurallarını Ayarlayın:**
   - Firebase Console → "Firestore Database" → "Rules" sekmesi
   - Tüm kodu silin, şunu yapıştırın:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /{document=**} {
         allow read, write: if true;
       }
     }
   }
   ```
   - "Publish" butonuna basın

**Tamamdır!** Artık uygulamayı kullanmaya başlayabilirsiniz.

### 6. Kendi .exe Dosyanızı Oluşturun (Opsiyonel)

Uygulamayı her seferinde kodla başlatmak yerine, kalıcı bir `.exe` dosyası oluşturmak için:

1. Terminalde şu komutu çalıştırın:
   ```bash
   npm run pack
   ```
2. Oluşan uygulama şurada olacak: `release/timer-win32-x64/timer.exe`
3. Bu dosyayı masaüstünüze atıp normal bir program gibi kullanabilirsiniz.

### Mac'te Kullanım

Mac'inizde de aynı uygulamayı kullanmak için:
1. Projeyi indirin: `git clone ...`
2. **Önemli:** Windows'taki `src/firebase/config.js` dosyasını Mac'e kopyalayın (aynı konuma)
3. `npm install` → `npm run electron:dev`

Config dosyası GitHub'a yüklenmediği için Mac'te manuel olarak kopyalamanız gerekiyor.

## Kullanım

1. Çalışma süresini ayarlayın
2. "Başlat" butonuna basın
3. Süre bittiğinde otomatik olarak dinlenme moduna geçer
4. "Geçmiş" butonundan geçmiş kayıtlarınızı görün
5. Notlar ekleyebilirsiniz
