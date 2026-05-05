# Smart Guardian - Sunum Slaytları İçerik Taslağı
*Bu dokümandaki başlıkları ve maddeleri doğrudan PowerPoint veya Keynote slaytlarınıza kopyalayıp yapıştırabilirsiniz. Slaytlarda fazla metin olmaması (hocanızın uyarısı) dikkate alınarak tasarlanmıştır.*

---

## Slayt 1: Kapak (Title)
*   **Ana Başlık:** Smart Guardian
*   **Alt Başlık:** Giyilebilir Endüstriyel İş Sağlığı ve Güvenliği Sistemi (Akıllı Tekstil)
*   **Ders:** BYM 413 / CSE 413 Nesnelerin İnterneti
*   **Hazırlayanlar:** [Adınız Soyadınız] & [Grup Arkadaşınızın Adı]
*   *(Görsel Önerisi: Kasklı bir sanayi işçisi veya dijital ağlarla donatılmış fütüristik bir iş yeleği görseli)*

---

## Slayt 2: Gündem (Agenda)
*   Problem Tanımı
*   Çözüm Yaklaşımımız (Smart Guardian)
*   Sistem ve Ağ Mimarisi
*   Kullanılan Donanımlar (Packet Tracer)
*   Geliştirilen Yazılım ve Karar Algoritmaları
*   Senaryo ve Uygulama Demosu

---

## Slayt 3: Problem Tanımı
*   Tehlikeli Endüstriyel Çalışma Alanları (Madenler, Kimya Tesisleri, İtfaiye).
*   **Karşılaşılan Riskler:**
    *   Ölümcül zehirli gaz sızıntıları.
    *   Hayati tehlike arz eden sıcaklık artışları (Isı Stresi).
    *   Personel yorgunluğu ve bayılma (Man Down).
*   **Eksiklik:** Mevcut sistemler genellikle duvara monte ve sabittir. Hareketli personelin anlık ve otonom takibi yapılamamaktadır.
*   *(Görsel Önerisi: İkaz işaretleri veya acil durum sembolleri)*

---

## Slayt 4: Çözümün Genel Tanımı
*   **Smart Guardian:** Akıllı Tekstil (Smart Textile) tabanlı otonom IoT giyilebilir sistemi.
*   Personel üzerindeki hayati ve çevresel verileri anlık toplar.
*   Merkeze bağlı kalmadan **otonom kararlar** verebilir (Anında Soğutma / Fiziksel Alarm).
*   Yerel Wi-Fi ağı üzerinden Ana IoT Sunucusuna bağlanarak canlı takip sağlar.

---

## Slayt 5: Sistem Mimarisi (Topoloji)
*   **Edge (Uç) Katmanı:** Kıyafet üzerindeki Sensörler -> SBC -> Aktüatörler (Kablolu PAN)
*   **Ağ Katmanı:** Kıyafet -> Kablosuz Yönlendirici (WLAN) -> Switch (Ethernet/LAN)
*   **Yönetim Katmanı:** IoT Registration Server ve İzleme Tableti.
*   *(Görsel Önerisi: Buraya Cisco Packet Tracer'da kurduğunuz sistemin ekran görüntüsünü (screenshot) koymalısınız!)*

---

## Slayt 6: Kullanılan Donanımlar (Girdiler)
*   **SBC (Beyin):** Tüm algoritmaların çalıştığı ana mikrodenetleyici.
*   **Sıcaklık Sensörü:** Ortam/Vücut ısısı takibi.
*   **Gaz Sensörü:** Partikül ve zehirli madde takibi.
*   **Hareket Sensörü (Buton):** Personelin düşme veya hareketsizlik durumu (Bayılma tespiti).

---

## Slayt 7: Kullanılan Donanımlar (Çıktılar - Tepki)
*   **Soğutma Fanı:** Vücut ısısı yükseldiğinde otomatik devreye giren mikro havalandırma.
*   **Siren/Titreşim Motoru:** Acil durumlarda fiziksel ikaz.
*   **RGB LED Gösterge:**
    *   🟢 Yeşil: Güvenli
    *   🟡 Sarı: Isı Uyarı Seviyesi
    *   🔴 Kırmızı: Gaz Sızıntısı / Bayılma (Tahliye!)

---

## Slayt 8: Geliştirilen Yazılım ve Algoritma
*   Sistem **Python** dili ile kodlanmıştır.
*   Saniyede bir veri okunarak **Çoklu Koşul Çakışması (State Machine)** kontrolü yapılır.
*   *Önceliklendirme Mantığı:*
    *   Eğer Gaz = Kritik seviyedeyse, sıcaklık algoritmaları ezilir, en üst seviye "Tahliye Modu" devreye sokulur.
*   *Zamanlayıcı Mantığı:* Hareketsizlik alarmı (Man Down), anlık değil, 10 saniyelik bir zamanlayıcı sonunda devreye girerek "yanlış alarmları" önler.
*   *(Görsel Önerisi: Yazdığımız Python kodundan ufak bir "If/Else" bloklu ekran görüntüsü)*

---

## Slayt 9: Veri Akışı ve IoT Sunucu (Dashboard)
*   SBC üzerindeki Wi-Fi modülü ile veriler paketlenir.
*   Ana sunucudaki (IoT Registration Server) veritabanına TCP/IP üzerinden aktarılır.
*   Saha Amiri, Tablet PC üzerinden arayüze bağlanıp kırmızıya dönen alarmları canlı görebilir.
*   *(Görsel Önerisi: Packet Tracer'daki Tablet PC web tarayıcısı arayüzünün ekran görüntüsü)*

---

## Slayt 10: Kullanım Senaryosu ve Fayda (Özet)
*   **Senaryo:** Gaz kaçağı olan alandaki işçi.
*   Sistem saniyeler içinde gazı algılar, otonom olarak sireni çalar, kırmızı ledi yakar ve olası gaz emilimini kesmek için fanı kapatır.
*   Tabletteki uyarı ile kurtarma ekipleri anında harekete geçer.
*   **Fayda:** Otonom, hızlı tepki süresi, hayati risklerin minimizasyonu, yüksek iş güvenliği.

---

## Slayt 11: DEMO
*   *(Sadece başlık olacak: Bu slayt ekrandayken Packet Tracer'ı açıp ALT tuşuna basarak sistemin nasıl çalıştığını hocalara canlı olarak göstereceksiniz.)*

---

## Slayt 12: Teşekkürler ve Soru-Cevap
*   Bizi dinlediğiniz için teşekkür ederiz.
*   Sorularınız?
