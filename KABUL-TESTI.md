# Kabul testi (kurulumdan sonra, yaklaşık 20 dk)

Her satırı işaretleyin. Bir madde tutmazsa canlı kullanıma geçmeyin.

## Veri aktarımı
- [ ] `veri-aktar.mjs` çıktısındaki sayılar, yedek dosyasındaki sayılarla aynı (sessions, history, issues, private…).
- [ ] Uygulamada Liste görünümündeki toplam oturum sayısı, Claude'daki takvimle aynı.
- [ ] Rastgele 5 oturumun tarih, saat, eğitmen ve durumu iki tarafta aynı.
- [ ] Yönetici olarak bir oturumda gizli ücret görünüyor (ör. 2 Şub Semih Öz: 6.500 TL).
- [ ] Ayarlar → Yedek → Tüm veriyi indir çalışıyor; dosyadaki history sayısı aktarılanla aynı.

## Giriş
- [ ] Her kullanıcı kendi adıyla girebiliyor; yanlış şifrede hata mesajı çıkıyor.
- [ ] Uygulama kapatılıp açılınca yeniden giriş istemiyor.
- [ ] Ayarlar → Hesabım → Şifreyi değiştir çalışıyor; eski şifreyle artık girilemiyor.
- [ ] Rolü olmayan hesap "Bu hesaba rol atanmamış" uyarısıyla dışarıda kalıyor.

## Yetkiler (Düzenleyici hesabıyla)
- [ ] Kesinleşmemiş bir oturumun saatini değiştirebiliyor; geçmişte kendi adıyla görünüyor.
- [ ] Kesinleşmiş oturumun tarih/saat alanları kilitli; Ertele ve İptal düğmeleri görünmüyor.
- [ ] Gizli ücret alanı ve Kullanıcılar listesi görünmüyor.
- [ ] Sil düğmesi görünmüyor.

## Yetkiler (Görüntüleyici hesabıyla)
- [ ] "Ekle" düğmesi yok; oturum formu salt okunur.

## Yetkiler (Yönetici hesabıyla)
- [ ] Kesinleşmiş oturumda "Kilidi aç" çalışıyor; gerekçe zorunlu; geçmişe yazılıyor.
- [ ] Ayarlar → Kullanıcılar'da rol değiştirilebiliyor; değişiklik o kişide yeniden girişte geçerli.

## Ortak kullanım ve cihaz
- [ ] İki cihazda aynı anda açıkken birinde yapılan değişiklik diğerinde birkaç saniyede görünüyor.
- [ ] iPhone ve Mac'te ana ekrana/Dock'a eklenip kendi adı ve simgesiyle açılıyor.
- [ ] Çıkış yapıldıktan sonra uygulama verisiz giriş ekranına dönüyor.
