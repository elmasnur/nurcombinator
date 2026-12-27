# 2027 hukuki metinler — Nur Combinator
 
**2027.01 / onay taslağı.** Hedef yürürlük 1 Ocak 2027; hukuk, işletme ve teknik kabul tamamlanmadan yayınlanmaz. Mevcut hakları azaltmaz, geriye yürümez. Bu PR üretim, veri, kimlik, ödeme, izin veya yayın kapısı değişikliği değildir.
 
- [ ] 6698 (m. 5, 6, 9, 10, 11, 13 ve 14), uygulanabildiğinde 6502, 6563, mesafeli sözleşmeler ve reklam mevzuatı ile 1 Ocak 2027'ye kadar yayımlanan değişiklikleri Türk hukuku uzmanı doğrulasın. Taslak mevzuatın kabul edildiğini varsaymaz.
- [ ] Veri sorumlusu/hizmet sağlayıcı kimliği, vergi ve posta adresi, iletişim kanalının takibi, varsa sicil/KEP, yükümlülükler teyit edilsin. Eksik sicil veya KEP bilgisi uydurulmadı.
- [ ] Veri kategorileri, toplama yöntemi, amaç/hukuki sebep, alıcı ve ülkeler, sağlayıcı sözleşmeleri, KVKK m. 9 uygun güvenceleri/bildirimleri ve ölçülü gerçek saklama süreleri, teknik tarama ile doğrulanmalı. Aydınlatma metnindeki taslak/doğrulama notlarının yerini onaylanmış gerçek bilgiler almalı.
- [ ] Veri başvurusu, kimlik doğrulama, 30 günlük yanıt, erişim/düzeltme/silme, gerektiğinde üçüncü kişilere bildirim ve ihlal müdahalesi gerçek iş akışında test edilsin.
- [ ] Tarayıcıda ağ/çerez/benzer depolama taraması; gereklilik/nitelik/amaç/sağlayıcı/süre matrisi. İzin gereken her isteğe bağlı işlem öncesinde ayrı eşdeğer reddetme ve geri çekme seçeneği sağlanmalı; bu PR çerez yönetim mekanizması eklemiyor, analitik yokluğunu iddia etmiyor.
- [ ] Tüketiciye ücretli hizmet/abonelik sunulacaksa gerçek ürün/işlem için satış öncesi bilgilendirme, toplam fiyat/vergi, süre/yenileme/fesih/cayma, iade, ödeme yükümlülüğü, kabul kanıtı ve destek test edilmeli; bu taslak ücretli satış koşulları değildir.
- [ ] Aydınlatma, sözleşme kabulü, OAuth yetkilendirmesi ve açık rıza ayrı amaçlardır. Gereken ayrı açık/sürüm kayıtlı kabul mekanizması ve önceki kullanıcıların bilgilendirme/yeniden onay akışı hukuk incelemesine tabi. Bu PR kullanıcı onayı toplamaz.
- [ ] Rol/erişim matrisi, proje/profil kamuya açık alanlar ve başvuru verilerinin kimlere açık olduğu ile düzeltme/silme akışını test et; hassas dinî veri ve topluluk içerikleri için m. 6 şartını ayrıca değerlendir.
- [ ] Haftalık bülten/e-posta işlevi (send-weekly-digest) için gönderim ve ret/iptal seçenekleri, ticari nitelik ve 6563/IYS yükümlülüğü; ayrı onay ve teknik kanıt olmadan ticari gönderim yapılmamalı. Bu PR e-postayı etkinleştirmez.
- [ ] Kayıt ve proje başvuru akışlarında aydınlatma ve koşulların sürümlü erişimi; üçüncü taraf kaynak ve proje hakları/sözleşme kapsamı doğrulanmalı.
- [ ] Üretime geçmeden hukuk ve ürün sahipleri onay versin; doğrulanmış 2027 metni ve gerçek yürürlük tarihi güncellensin, taslak etiketi kaldırılmadan ve indeksleme kararı verilmeden önce erişilebilirlik ve yasal bağlantılar gerçek dağıtım önizlemesinde test edilsin.
 
## Kontrol
`node --test scripts/legal-2027.test.mjs` (statik metin, erişim bağlantısı, haricî gömülü içerik yokluğu; hukuk onayı veya runtime test değildir). Ayrıca repo mevcut test/lint/build ve tarayıcıda giriş/çıkış/yerel veri/bağlantı/mobil kontrolleri yapılmalıdır.

## Veri toplama, görünürlük ve haftalık özet
- [ ] Hesap, profil, proje, açık çağrı, başvuru, check-in ve bildirim/rapor arayüzleri toplama öncesinde ürüne özgü TR/EN hassas/üçüncü kişi verisi uyarısı ve aydınlatma taslağına erişim sağlar.
- [ ] Yeni proje oluştururken varsayılan private; kullanıcı bilinçli olarak farklı görünürlük seçebilir. Mevcut projelerin görünürlüğü veya RLS/DB şeması değişmez. RLS ve gerçek alan görünürlüğü doğrulaması yayın kapısıdır.
- [ ] Önceki profil arayüzünde haftalık özet varsayılan true ve sıradan profil kaydetme işlemi preference upsert yapıyordu. Bu draft'ta varsayılan off, sıradan kaydetme preference işlemi yapmıyor, mevcut doğrulanmış true tercih yalnız ayrı bilinçli kapatma ile false olabilir. Mevcut tercih kayıtları değiştirilmedi veya yeni açık rıza sayılmadı.
- [ ] Haftalık özet edge kodu yetkili istekte bile `WEEKLY_DIGEST_RELEASE_APPROVED=false` ile gönderim/veri sorgulaması öncesinde 503 döndürür. Bu yalnız draft dalındaki öneridir; mevcut üretim davranışını değiştirmedi. Kullanıcı/ürün sahipleri, bu geçici durdurma ve ticari/işlemsel ileti ayrımını yayın öncesi onaylamalı.
- [ ] Eski service-role sorgusu açık çağrılarda ana projenin visibility filtresini doğrulamıyordu. Draft buna projects!inner(visibility) public filtresi ekler; gerçek ilişki/RLS ve query davranışı test edilmeden yeterli sayılmaz. Gönderim tekrar açılmadan önce public parent-project kontrolü, grup/rol erişimi, içerik minimizasyonu, e-posta sahipliği, seçilmiş onay sürümü, gerçek ret/iptal ve gerektiğinde IYS kanıtı test edilmeli. Yasal kapının true yapılması ayrı inceleme gerektirir.
- [ ] Tercih sorgusu hata verirse kapatma devreye girmez ve hata gösterilir; üretim verisi/üye hesaplarına erişim yapılmadı.
