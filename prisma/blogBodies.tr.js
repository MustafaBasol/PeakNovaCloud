// Turkish blog bodies as HTML (tags allowed by libs/blogContent.js), keyed by slug.
module.exports = {
  'salesforce-projeleri-neden-basarisiz-olur': `
<p>Salesforce projelerinin çoğu canlıya geçiş gününde değil, sonraki aylarda tökezler. Sistem çalışır, ama ekip yavaş yavaş eski tablolarına döner. Raporlar eksik kalır, yönetici rapora güvenmez, kayıt girmek de anlamını yitirir.</p>
<p>Bunun arkasında genellikle aynı beş neden var.</p>
<h2>1. Süreç konuşulmadan ekran tasarlanır</h2>
<p>İlk toplantıda alan listesi çıkarılıyorsa proje yanlış yerden başlamıştır. Önce işin bugün nasıl aktığı bilinmeli: talep nereden geliyor, kim karar veriyor, iş hangi adımda bekliyor?</p>
<p><strong>Ne yapmalı:</strong> Son kapanan beş satışı baştan sona ekiple birlikte anlatın. Gerçek süreç, akış şemasında değil bu hikâyelerde görünür.</p>
<h2>2. Her istek zorunlu alana dönüşür</h2>
<p>Her departman birkaç alan ekletir. Sonunda tek bir müşteri kaydı için onlarca kutu doldurmak gerekir. Satışçı da kutuları rastgele doldurur.</p>
<p><strong>Ne yapmalı:</strong> Her zorunlu alan için şunu sorun: bu bilgiyle kim, hangi kararı veriyor? Cevap yoksa alan zorunlu olmasın.</p>
<h2>3. Eski veri olduğu gibi taşınır</h2>
<p>Aynı müşteri üç farklı adla kayıtlıysa yeni sistemde de üç kez görünür. Kullanıcı ilk gün yanlış veriyle karşılaşırsa güveni geri kazanmak zordur.</p>
<p><strong>Ne yapmalı:</strong> Taşımadan önce tekrarları birleştirin, yıllardır dokunulmamış kayıtları ayırın. Küçük bir örnekle deneme aktarımı yapın ve sonucu veriyi bilen kişiye kontrol ettirin.</p>
<h2>4. Her şey aynı gün açılır</h2>
<p>Satış, servis, raporlar ve entegrasyonlar birlikte yayına girdiğinde sorunun kaynağını bulmak güçleşir. Ekip de aynı anda çok fazla yenilik öğrenmek zorunda kalır.</p>
<p><strong>Ne yapmalı:</strong> En çok zaman kaybettiren tek süreçle başlayın. O süreç oturunca sıradakine geçin.</p>
<h2>5. Canlıya geçişten sonra sahibi kalmaz</h2>
<p>Proje ekibi dağılır, küçük istekler birikir, kimse karar vermez. Birkaç ay sonra sistem işin gerisinde kalır.</p>
<p><strong>Ne yapmalı:</strong> Şirket içinde bir sorumlu belirleyin. Ayda bir kez kullanımı, eksik kayıtları ve gelen istekleri birlikte gözden geçirin.</p>
<h2>Projeniz yolunda mı?</h2>
<p>Şu üç soruya bakın:</p>
<ul>
<li>Ekip toplantıda Salesforce ekranını mı açıyor, yoksa ayrı bir tablo mu?</li>
<li>Yönetici rapordaki sayıyı başka bir yerden doğrulama gereği duyuyor mu?</li>
<li>Son üç ayda sistemde yapılan bir iyileştirme sayabiliyor musunuz?</li>
</ul>
<p>Cevaplar sizi rahatsız ediyorsa sıfırdan başlamanız gerekmez. Çoğu kurulum, sadeleştirme ve veri temizliğiyle toparlanır.</p>
<p><em>Mevcut Salesforce kurulumunuzu birlikte incelemek isterseniz bize yazın.</em></p>`,

  'sales-cloud-mi-service-cloud-mu': `
<p>Kısa cevap: Yeni müşteri kazanırken iş kaçırıyorsanız Sales Cloud, mevcut müşterinin talebini takip edemiyorsanız Service Cloud ile başlayın.</p>
<p>İki ürün aynı platformda çalışır ve aynı müşteri kaydını paylaşır. Bu yüzden ilk seçim sizi kilitlemez, yalnızca nereden başlayacağınızı belirler.</p>
<h2>Sales Cloud ne yapar?</h2>
<p>Satışın başından sonuna kadar olan yolu yönetir. Gelen talep, görüşme, teklif ve kapanış aynı yerde izlenir.</p>
<p>Şu cümleler tanıdıksa öncelik satıştır:</p>
<ul>
<li>“Fuarda aldığımız kartvizitlere kim döndü bilmiyoruz.”</li>
<li>“Bu ay ne kadar satış kapanacağını tahmin edemiyoruz.”</li>
<li>“Satışçı ayrılınca müşteri bilgisi de gidiyor.”</li>
</ul>
<h2>Service Cloud ne yapar?</h2>
<p>Müşteriden gelen soru, şikâyet ve arıza taleplerini kayda çevirir. Her talebin bir sahibi, durumu ve geçmişi olur. E-posta, telefon ve mesaj kanalları aynı kuyrukta toplanır.</p>
<p>Şu cümleler tanıdıksa öncelik servistir:</p>
<ul>
<li>“Müşteri aynı sorunu üç kişiye anlatmak zorunda kalıyor.”</li>
<li>“Hangi talebin ne kadar beklediğini göremiyoruz.”</li>
<li>“Aynı soruya her gün yeniden cevap yazıyoruz.”</li>
</ul>
<h2>Durumunuza göre başlangıç</h2>
<ul>
<li>Talepler geliyor ama takip edilmiyor: <strong>Sales Cloud</strong></li>
<li>Satış tahmini tutmuyor: <strong>Sales Cloud</strong></li>
<li>Müşteri talepleri kayboluyor veya gecikiyor: <strong>Service Cloud</strong></li>
<li>Gelirin çoğu mevcut müşteriden, bakım veya abonelikten geliyor: <strong>Service Cloud</strong></li>
<li>Satış ve servis aynı müşteriyle aynı anda çalışıyor: <strong>ikisi, aşamalı olarak</strong></li>
</ul>
<h2>İkisiyle birlikte başlamak ne zaman doğru?</h2>
<p>Servis ekibi yeni satış fırsatı yakalıyorsa veya satışçı, müşterinin açık şikâyetini bilmeden arıyorsa ikisine de ihtiyacınız var. Yine de aynı gün açmayın. Önce ortak müşteri kaydını temizleyin, bir ekibi yayına alın, sonra diğerini ekleyin.</p>
<h2>Lisans almadan önce</h2>
<ol>
<li>Hangi ekipten kaç kişinin sistemi her gün kullanacağını sayın.</li>
<li>İlk üç ayda çözmek istediğiniz tek sorunu yazın.</li>
<li>Müşteri verinizin bugün nerede durduğunu listeleyin.</li>
<li>Sürüm ve özellikleri Salesforce'un güncel listesinden kontrol edin, paketler zaman zaman değişiyor.</li>
</ol>
<p>Bu dört madde netse seçim de çoğunlukla kendiliğinden ortaya çıkar.</p>
<p><em>Hangisiyle başlamanız gerektiğinden emin değilseniz sürecinizi anlatın, birlikte bakalım.</em></p>`,

  'salesforcede-einstein-ai-ile-baslangic': `
<p>Einstein, Salesforce'un içindeki yapay zekâ özelliklerinin genel adı. Tek bir düğme değil, farklı işler yapan bir özellik ailesi. İyi sonuç almanın yolu hepsini açmak değil, verinizin hazır olduğu tek bir işle başlamak.</p>
<h2>Einstein gerçekte ne yapar?</h2>
<ul>
<li><strong>Puanlama:</strong> Geçmişte satışa dönen taleplere bakar ve açık taleplerden hangilerinin benzediğini gösterir.</li>
<li><strong>Tahmin:</strong> Satış hattındaki gidişata göre dönem sonu beklentisini hesaplar.</li>
<li><strong>Metin üretme:</strong> E-posta taslağı, görüşme özeti ve yanıt önerisi hazırlar.</li>
<li><strong>Öneri:</strong> Servis ekibine benzer vakaları ve ilgili makaleleri getirir.</li>
</ul>
<p>Agentforce ise bir adım ötesidir. Yalnızca öneri vermez, izin verdiğiniz işlemleri kendisi yapar: vakayı açar, kaydı günceller, gerektiğinde işi bir kişiye devreder.</p>
<h2>En hızlı nerede değer sağlar?</h2>
<p><strong>Az veriniz varsa</strong> metin özellikleriyle başlayın. Görüşme özeti ve e-posta taslağı uzun bir geçmiş kayda ihtiyaç duymaz, kazancı da ilk haftadan görülür.</p>
<p><strong>Birkaç yıllık düzenli kaydınız varsa</strong> talep puanlamayı deneyin. Bu özellik geçmiş verinizden öğrenir. Dönüşen ve dönüşmeyen talepler doğru işaretlenmemişse puan da yanıltır.</p>
<p><strong>Çok sayıda benzer müşteri sorusu alıyorsanız</strong> servis tarafına bakın. Önce iyi yazılmış bir bilgi bankası gerekir, yapay zekâ olmayan cevabı bulamaz.</p>
<h2>Açmadan önce kontrol edin</h2>
<ol>
<li><strong>Veri:</strong> Kazanılan ve kaybedilen kayıtlar gerçekten kapatılmış mı?</li>
<li><strong>Lisans:</strong> İstediğiniz özellik sürümünüzde var mı? Bazı özellikler ek lisans ister.</li>
<li><strong>Yetki:</strong> Yapay zekâ hangi kayıtları görebilecek? Kullanıcı izinlerini önce düzeltin.</li>
<li><strong>Kişisel veri:</strong> Hangi bilginin işlendiğini KVKK açısından değerlendirin.</li>
<li><strong>Ölçüt:</strong> Neyin iyileşmesini bekliyorsunuz? Bugünkü değeri not edin.</li>
</ol>
<h2>İlk 30 gün için basit bir plan</h2>
<ul>
<li><strong>1. hafta:</strong> Tek bir ekip ve tek bir iş seçin.</li>
<li><strong>2. hafta:</strong> Veriyi temizleyin, özelliği test ortamında deneyin.</li>
<li><strong>3. hafta:</strong> Küçük bir grupla kullanın. Yanlış çıkan önerileri not edin.</li>
<li><strong>4. hafta:</strong> Başlangıçta yazdığınız ölçütle karşılaştırın. İşe yaradıysa genişletin, yaramadıysa nedenini bulun.</li>
</ul>
<h2>Beklentiyi doğru kurmak</h2>
<p>Einstein dağınık veriyi düzeltmez, kararı da sizin yerinize vermez. Düzenli çalışan bir ekibe zaman kazandırır. Puanı bir öneri olarak görün ve son sözü işi bilen kişiye bırakın.</p>
<p><em>Verinizin hangi özelliğe hazır olduğunu birlikte değerlendirmek isterseniz bize yazın.</em></p>`,
}
