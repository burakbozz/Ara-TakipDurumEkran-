# Araç Takip Durum Ekranı

React Native + Expo ile geliştirilmiş araç durum takip uygulaması.

## Ekran Görüntüleri

### Ana Ekran
| iOS | Android |
|:---:|:---:|
| ![Ana Ekran iOS](screenshots/ana-ekran-ios.png) | ![Ana Ekran Android](screenshots/ana-ekran-android.png) |

### Araç Detay Ekranı
| iOS | Android |
|:---:|:---:|
| ![Detay iOS](screenshots/detay-ekranı-ios.png) | ![Detay Android](screenshots/detay-ekranı-android.png) |

### Offline Cache
| iOS | Android |
|:---:|:---:|
| ![Cache iOS](screenshots/ana-ekran-cache-ios.png) | ![Cache Android](screenshots/ana-ekran-cache-android.png) |

## Özellikler

- **Araç listesi** — FlatList ile 10 araç, marka/model/plaka/km bilgisi
- **Durum badge'leri** — Aktif (yeşil), Bakımda (sarı), Arızalı (kırmızı)
- **Skeleton loading** — Veri gelmeden titreşimli yükleme animasyonu
- **Pull-to-refresh** — Aşağı çekerek listeyi yenile
- **Hata yönetimi** — Anlamlı hata mesajı + "Tekrar Dene" butonu
- **Özet sayaçlar** — Listenin üstünde durum başına araç sayısı
- **Offline cache** — AsyncStorage ile son başarılı veri saklanır
- **Detay sayfası** — FadeIn animasyonlu araç detay ekranı
- **iOS & Android** uyumlu

## Kurulum ve Çalıştırma

### Gereksinimler
- Node.js 18+
- Expo Go uygulaması — **SDK 54** (iOS App Store veya Google Play)

### Adımlar

```bash
# 1. Repoyu klonla
git clone https://github.com/burakbozz/arac-durum-takip-ekrani.git
cd arac-durum-takip-ekrani

# 2. Bağımlılıkları kur (node_modules repoda yok, bu adım zorunlu)
npm install

# 3. Expo geliştirme sunucusunu başlat
npx expo start --clear
```

Terminalde QR kodu göreceksiniz:
- **iOS**: Kamera uygulamasıyla QR'ı okut → Expo Go'da açılır
- **Android**: Expo Go uygulamasındaki "Scan QR code" ile tara

### Hata Durumunu Test Etmek

Mock API her ~7 istekte 1 kez hata fırlatır (%15 ihtimal). Pull-to-refresh ile birkaç kez yenileyince hata ekranını görebilirsiniz.

### Offline Cache Testi

1. Uygulamayı açık tutun ve listeyi yükleyin
2. Cihazı uçak moduna alın
3. Uygulamayı kapatıp yeniden açın → Cache'den liste görünür

## Teknik Stack

| Teknoloji | Versiyon | Amaç |
|---|---|---|
| Expo | ~54 | Build ve runtime |
| Expo Router | ~6 | File-based navigasyon |
| React Native | 0.81 | Core framework |
| React | 19 | UI runtime |
| React Native Reanimated | ~4.1 | Skeleton + detay animasyonları |
| React Native Worklets | ~0.5 | Reanimated 4.x babel plugin |
| AsyncStorage | ~2.1 | Offline cache |
| TypeScript | ^5.3 | Tip güvenliği |

## Proje Yapısı

```
app/
  _layout.tsx          # Root Stack navigator
  index.tsx            # Ana liste ekranı
  vehicle/[id].tsx     # Araç detay ekranı
src/
  api/vehicleApi.ts    # Mock API (1.5s gecikme, %15 hata)
  components/          # StatusBadge, SkeletonCard, VehicleCard, SummaryCounters
  hooks/useVehicles.ts # Veri yönetimi hook'u
  types/vehicle.ts     # TypeScript tipleri
  utils/storage.ts     # AsyncStorage yardımcısı
screenshots/
  ana-ekran-ios.png
  ana-ekran-android.png
  detay-ekranı-ios.png
  detay-ekranı-android.png
  ana-ekran-cache-ios.png
  ana-ekran-cache-android.png
```
