# Zeki Panel

Bu proje Android APK üretmek için hazırlanmış başlangıç kaynak kodudur.

## Özellikler
- Wi-Fi / hücresel veri / bağlantı yok durumunu Android ağ eklentisiyle gösterir.
- Saat alanına dokunarak dijital ve analog saat arasında geçiş yapar.
- Alt kısımda Powered by Hasan yazar.
- Piyasa alanı şimdilik taslak görünümündedir; canlı fiyat servisi bağlanmamıştır. Gerçek fiyat verisi eklenmeden rakam göstermez.

## GitHub'a yükleme
Bu ZIP'i açıp içindeki tüm dosya ve klasörleri `zeki-panel` deposunun ana dizinine yükleyin. `.github/workflows/build-apk.yml` dosyasının da yüklendiğini kontrol edin.

## APK alma
Dosyalar `main` dalına yüklendikten sonra GitHub deposunda Actions sekmesine girin. `Build Zeki Panel APK` işleminin tamamlanmasını bekleyin. Başarılı olunca işlem sayfasının Artifacts bölümündeki `Zeki-Panel-APK` dosyasını indirin. ZIP içinden `app-debug.apk` çıkar.

Not: Bu ilk sürüm imzalı mağaza APK'sı değil, telefonda test için debug APK üretir.
