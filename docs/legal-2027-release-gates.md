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
