# Eğitim Takvimi – karar notu (16 Aralık 2026)

**Amaç:** Özgün Eğitim Sanat ve Şuur Kitap Kulübü için tek veri kaynaklı ortak eğitim takvimi.

## Kararlar
| Konu | Karar |
|---|---|
| Barındırma, veritabanı, giriş | Firebase Spark (ücretsiz). Faturalandırma bağlanmaz. |
| Uygulama | PWA. iPhone, Android ve Mac'e eklenebilir. |
| Hesaplar | Kişisel kullanıcı adı ve şifre. Roller: Yönetici (Sümeyye), Düzenleyici (Özlem, Havva, Ali). |
| Ortak takvim | Eş zamanlı; değişiklikler açık ekranlara anında yansır. |
| Gizlilik | Ücretler yalnız Yönetici tarafından görülür (`private`); cihazda kalıcı önbellek tutulmaz. |
| Geçmiş | Tarih, saat, durum, eğitmen ve teyit değişiklikleri kayıtla aynı işlemde, kullanıcının kendi adıyla ve sunucu saatiyle yazılır; geçmişsiz değişiklik kuralla reddedilir; silinemez. |
| Kilit | Kesinleşmiş oturumun tarih, saat ve durumu sunucu kuralıyla kilitli; yalnız Yönetici değiştirir ve siler. |
| Onay akışı | Yok. Düzenleyiciler doğrudan düzenler. Kodda `APPROVAL=false` anahtarı ile kapalı. |
| Bildirim | Şimdilik yok. |
| Yapay zekâ | Yok. |
| Claude bağımlılığı | Kurulum sonrası yok. Claude'daki takvim yalnız geçiş gününe kadar kullanılır. |

## Veri yapısı
`sessions` oturumlar · `history` geçmiş · `private` ücretler · `programs` programlar · `settings` yoğunluk eşiği · `issues` açık konular · `proposals` (kullanılmıyor) · `users` hesap ve rol.

## Dosyalar
`public/index.html` uygulama · `public/firebase-shim.js` Firebase bağlantısı · `firestore.rules` yetkiler · `scripts/` kullanıcı ekleme ve veri taşıma · `KURULUM.md` adımlar.

## Açık operasyonel konular (uygulama içinde: Operasyon → Açık konular)
Bibliyoterapi 3. oturum için 12 Şubat ile 5 Şubat arasında seçim · Yayıncılıkta eğitmeni belirlenmemiş 3 oturum · Semih Öz'ün yeni tarihi · Rabia Nurullah ve Yaşar Nurullah teyidi · Şehir buluşması saatleri · Şuur 1 kapanış günü.


## Güncelleme 16.12.2026
- Canlı adres: https://sumeyyeaytac.github.io/egitimtakvimi/ · Firebase projesi: ozgun-egitim-takvimi (Spark)
- Bağlantıyı bilen herkes takvimi girişsiz görür (ücretler hariç).
- Herkes kendi hesabını açabilir; yeni hesap Düzenleyici olur. Yönetici rolünü yalnız Yönetici verir (Ayarlar → Kullanıcılar).
- Kesin oturum kilidi, zorunlu değişiklik geçmişi ve gizli ücretler aynen geçerli.
- Yönetici, oturum ve seri formlarındaki Program listesinden "+ Yeni program…" ile program ekler (renk otomatik).
- Ertele kutusunda +1/+2/+3 hafta kısayolu; Ekle düğmesi Paylaşım modunda da görünür.
- "Marka" etiketi "Birim" oldu. Birimler: Özgün Eğitim Sanat (ozgun), Şuur Kitap Kulübü (suur), Enstitü 961 (enstitu), Kişisel hesap (kisisel).
