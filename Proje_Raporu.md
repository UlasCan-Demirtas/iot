# BYM 413 / CSE 413: Nesnelerin İnterneti (IoT)
# 2025-2026 Bahar Dönemi Proje Raporu

---

**Proje Başlığı:** Smart Guardian: Giyilebilir Endüstriyel İş Sağlığı ve Güvenliği Sistemi

**Geliştirme Ortamı:** Cisco Packet Tracer

**Programlama Dili:** Python

**Hazırlayanlar:**
- [Adınız Soyadınız] - [Öğrenci Numaranız]
- [Grup Arkadaşınızın Adı] - [Öğrenci Numarası]

**Danışman:** Erdal Kemikli

**Tarih:** Mayıs 2026

---

## İÇİNDEKİLER

1. Projenin Amacı ve Problemin Açıklaması
2. Çözümün Genel Tanımı
3. Mevcut Çözümlerle Karşılaştırma
4. Sistem Mimarisi
5. Kullanılan Donanımlar
6. Ağ Yapısı ve Protokoller
7. Geliştirilen Yazılım ve Mantıksal Programlama
8. Durum Makinesi (State Machine) Tasarımı
9. Kaynak Kodlar
10. Veri Yapıları ve Akışı
11. Kullanım Senaryoları
12. Test Sonuçları
13. Web Tabanlı İzleme Paneli (Dashboard)
14. Premium Özellikler (V2.0 İleri Seviye Eklentiler)
15. Sonuç ve Gelecek Çalışmalar
16. Kaynakça

---

## 1. Projenin Amacı ve Problemin Açıklaması

Günümüzde madencilik, kimya endüstrisi, inşaat ve arama kurtarma gibi tehlikeli çalışma alanlarında personelin iş güvenliğini sağlamak büyük bir zorluktur. Uluslararası Çalışma Örgütü (ILO) verilerine göre her yıl dünya genelinde yaklaşık 2,3 milyon işçi iş kazaları ve meslek hastalıkları nedeniyle hayatını kaybetmektedir. Bu kayıpların önemli bir kısmı; aşırı sıcaklıklara maruz kalma (ısı stresi), sinsi ve ölümcül olan zehirli gaz sızıntılarına (karbonmonoksit, metan, hidrojen sülfür vb.) ve fiziksel yorgunluk kaynaklı bayılma (man down) gibi hayati risklerden kaynaklanmaktadır.

Mevcut endüstriyel güvenlik sistemlerinde gaz dedektörleri genellikle duvara monte sabit cihazlar olup yalnızca lokal uyarılar vermektedir. Bu durum, geniş ve izole endüstriyel alanlarda hareket halindeki personelin anlık olarak korunmasını ve acil durumlarda hızlı müdahaleyi imkânsız kılmaktadır. Sabit sistemler personelin bulunduğu noktadaki koşulları değil, yalnızca sensörün monte edildiği noktayı ölçmektedir.

**Projenin Amacı:** Çalışan personelin üzerine giyilebilecek otonom bir akıllı güvenlik yeleği (Smart Guardian) geliştirmektir. Bu sistem:
- Hayati ve çevresel verileri (sıcaklık, gaz, hareket) anlık olarak toplayacak,
- Önceden tanımlanmış kritik eşik değerlerine göre otonom kararlar verecek,
- Personel üzerinde fiziksel uyarılar (soğutma, siren, LED) oluşturacak,
- Eş zamanlı olarak hiyerarşik bir ağ üzerinden ana yönetim sunucusuna acil durum alarmları iletecektir.

![Smart Guardian Akıllı Güvenlik Yeleği Konsept Görseli](images/smart_vest_concept.png)
*Şekil 1: Smart Guardian akıllı güvenlik yeleği konsept tasarımı*

---

## 2. Çözümün Genel Tanımı

Smart Guardian sistemi, "Akıllı Tekstil (Smart Textiles)" konsepti kullanılarak tasarlanmış bütünleşik bir IoT ağıdır. Sistem basit bir "aç-kapa" düzeneği olmanın ötesinde, kendi içerisinde çok katmanlı bir mantıksal karar mekanizması (State Machine) barındırmaktadır.

Yelek üzerinde bulunan Single Board Computer (SBC - Mikrodenetleyici), sensör diziliminden saniyede bir veri alır. Alınan veriler önceden belirlenmiş kritik eşik değerleriyle karşılaştırılır. Eğer ortam gazı kritik sınırı geçerse veya sıcaklık yaşamı tehdit edecek bir boyuta ulaşırsa, sistem otonom olarak soğutma fanlarını devreye sokar, ışıklı ve sesli uyarı verir.

Eş zamanlı olarak yerel alan ağı (WLAN) vasıtasıyla fabrikanın Ana IoT Kayıt Sunucusuna (Registration Server) TCP/IP üzerinden kritik veri paketleri gönderilir. İş güvenliği uzmanı, elindeki tablet üzerinden personelin sağlık durumunu gerçek zamanlı olarak izleyebilir.

**Sistemin temel özellikleri:**
- Otonom karar verme (Edge Computing)
- Çoklu tehlike önceliklendirmesi (Gaz > Bayılma > Sıcaklık)
- Hiyerarşik ağ mimarisi (PAN + WLAN + LAN)
- Uzaktan izleme ve yönetim (Dashboard)

---

## 3. Mevcut Çözümlerle Karşılaştırma

| Özellik | Sabit Gaz Dedektörü | Kişisel Gaz Ölçer | Smart Guardian |
|---------|:---:|:---:|:---:|
| Kişiye özel takip | ❌ | ✅ | ✅ |
| Sıcaklık izleme | ❌ | ❌ | ✅ |
| Bayılma tespiti (Man Down) | ❌ | ❌ | ✅ |
| Otonom soğutma | ❌ | ❌ | ✅ |
| Merkezi izleme (Dashboard) | ✅ | ❌ | ✅ |
| Sesli/Görsel uyarı | ✅ | ✅ | ✅ |
| Çoklu sensör entegrasyonu | ❌ | ❌ | ✅ |
| Akıllı karar mekanizması | ❌ | ❌ | ✅ |

*Tablo 1: Smart Guardian ile mevcut endüstriyel güvenlik çözümlerinin karşılaştırması*

---

## 4. Sistem Mimarisi

Projemizin mimarisi, uçtan uca (Edge-to-Server) bir IoT topolojisi üzerine inşa edilmiştir ve üç ana katmandan oluşmaktadır.

![Sistem Ağ Topolojisi](images/topology_diagram.png)
*Şekil 2: Smart Guardian sistem ağ topolojisi*

### A. Edge (Uç) Katmanı — Personel Üzeri
Sensörler (Gaz, Sıcaklık, Hareket) ve Aktüatörlerin (Fan, LED, Siren) bulunduğu fiziksel katmandır. Veri burada üretilir ve otonom kararlar gerektiren kısmı anında işlenir. Bu yaklaşım "Edge Computing" olarak adlandırılır ve merkezi sunucuya bağımlılığı ortadan kaldırarak gecikmeyi (latency) minimize eder.

### B. Ağ (Network) Katmanı
Ağ yapısında hiyerarşik bir mimari (kablolu ve kablosuz sistemlerin entegrasyonu) kullanılmıştır:
- **Kişisel Alan Ağı (PAN):** Sensör ve aktüatörler ile SBC arasındaki fiziksel IoT Custom Cable bağlantıları.
- **Kablosuz Yerel Alan Ağı (WLAN):** SBC'nin Wi-Fi modülü üzerinden sahadaki Wireless Router'a bağlanması. WPA2-PSK güvenlik protokolü kullanılır.
- **Kablolu Yerel Alan Ağı (LAN):** Router cihazının, Ethernet kabloları ve Switch aracılığıyla Ana Sunucuya bağlanması.

### C. Uygulama ve Yönetim Katmanı
Registration Server üzerinde çalışan merkezi IoT veritabanıdır. Amirin elindeki tablet, bu sunucuya Wi-Fi üzerinden bağlanarak web tabanlı Dashboard arayüzünden canlı durumları izler.

---

## 5. Kullanılan Donanımlar (Packet Tracer Karşılıkları)

Projemizde toplamda 11 farklı bileşen entegre olarak çalışmaktadır:

| No | Bileşen | Tip | Bağlantı | Port | Açıklama |
|----|---------|-----|----------|------|----------|
| 1 | SBC (Single Board Computer) | Kontrolcü | - | - | Sistemin beyni, Python kodu burada çalışır |
| 2 | Temperature Sensor | Sensör (Analog) | IoT Cable | A0 | Ortam/vücut sıcaklığını ölçer (0-1023) |
| 3 | Smoke/Gas Detector | Sensör (Analog) | IoT Cable | A1 | Gaz/duman yoğunluğunu ölçer (0-1023) |
| 4 | Motion Detector | Sensör (Dijital) | IoT Cable | D0 | Hareket algılama (1=var, 0=yok) |
| 5 | Fan (Motor) | Aktüatör | IoT Cable | D1 | Otonom soğutma sistemi |
| 6 | Siren | Aktüatör | IoT Cable | D2 | Sesli tahliye uyarısı |
| 7 | LED (Yeşil) | Aktüatör | IoT Cable | D3 | Güvenli durumu gösterir |
| 8 | LED (Sarı) | Aktüatör | IoT Cable | D4 | Uyarı durumunu gösterir |
| 9 | LED (Kırmızı) | Aktüatör | IoT Cable | D5 | Tehlike durumunu gösterir |
| 10 | Server + Switch + Gateway | Ağ Altyapısı | Ethernet/WiFi | - | Merkezi IoT sunucusu |
| 11 | Tablet PC | İzleme | Wi-Fi | - | Saha amirinin izleme cihazı |

*Tablo 2: Smart Guardian sisteminde kullanılan donanım bileşenleri ve pin atamaları*

---

## 6. Ağ Yapısı ve Protokoller

### 6.1 IP Adresleme Tablosu

| Cihaz | IP Adresi | Alt Ağ Maskesi | Varsayılan Ağ Geçidi | Bağlantı Tipi |
|-------|-----------|----------------|----------------------|---------------|
| IoT Server | 192.168.1.100 | 255.255.255.0 | 192.168.1.1 | Ethernet (Kablolu) |
| Home Gateway | 192.168.1.1 | 255.255.255.0 | - | Ethernet + Wi-Fi |
| SBC (Kıyafet) | DHCP | Otomatik | 192.168.1.1 | Wi-Fi (Kablosuz) |
| Tablet PC | DHCP | Otomatik | 192.168.1.1 | Wi-Fi (Kablosuz) |

*Tablo 3: Ağ cihazlarının IP yapılandırması*

### 6.2 Kullanılan Protokoller
- **Wi-Fi (IEEE 802.11):** SBC ve Tablet'in kablosuz bağlantısı
- **WPA2-PSK:** Kablosuz ağ güvenliği
- **TCP/IP:** Veri iletim protokol ailesi
- **DHCP:** Otomatik IP adresi dağıtımı
- **HTTP:** Tablet üzerinden Dashboard erişimi

---

## 7. Geliştirilen Yazılım ve Mantıksal Programlama

Yazılım kısmı, SBC üzerine gömülmüş olan Python betiklerinden oluşur. Cisco Packet Tracer'ın `gpio` kütüphanesi kullanılarak donanımlar programlanmıştır.

### 7.1 Yazılım Mimarisi
Yazılım, modüler bir yapıda tasarlanmıştır:
- **setup():** Pin modlarını ayarlar ve sistemi başlatır
- **read_temperature(), read_gas(), read_motion():** Sensör okuma fonksiyonları
- **set_safe(), set_warning(), set_heat_danger(), set_gas_alert(), set_man_down():** Durum geçiş fonksiyonları
- **main():** Ana döngü — saniyede bir sensörleri okur ve karar verir

### 7.2 Kritik Algoritmalar

**Çoklu Koşul Önceliklendirmesi:**
Sistem birden fazla tehlike aynı anda oluştuğunda, en yüksek öncelikli durumu seçer:
1. **GAZ SIZINTISI** (En yüksek öncelik) — Hayati risk, anında tahliye
2. **BAYILMA (Man Down)** — Personel tehlikede, kurtarma gerekli
3. **SICAKLIK** — Kademeli müdahale (uyarı → tehlike)

**Zamanlayıcı (Timer) Mantığı:**
Personel bayılması durumunda yanlış alarm üretilmemesi için, hareket kesildikten sonra sistem `MOTION_LIMIT` değişkeni ile arka planda sayım yapar (15 saniye). Bu süre dolmadan hareket algılanırsa sayaç sıfırlanır.

**Akıllı Fan Kontrolü:**
Gaz sızıntısı durumunda fan KAPATILIR. Çünkü çalışan fan, zehirli gazı kıyafetin içine çekebilir. Bu, hayati öneme sahip bir güvenlik kararıdır.

---

## 8. Durum Makinesi (State Machine) Tasarımı

Sistem 5 farklı duruma sahip bir Sonlu Durum Makinesi (Finite State Machine - FSM) olarak modellenmiştir:

![State Machine Diyagramı](images/state_machine_diagram.png)
*Şekil 3: Smart Guardian durum makinesi (State Machine) geçiş diyagramı*

### Durum Tablosu:

| Durum | LED | Fan | Siren | Tetikleyici Koşul |
|-------|-----|-----|-------|-------------------|
| SAFE | 🟢 Yeşil | Kapalı | Kapalı | Tüm değerler normal |
| WARNING | 🟡 Sarı | Açık | Kapalı | Sıcaklık > 40°C |
| DANGER | 🔴 Kırmızı | Açık | Açık | Sıcaklık > 55°C |
| GAS_ALERT | 🔴 Kırmızı | **Kapalı** | Açık | Gaz > 500 (analog) |
| MAN_DOWN | 🔴 Kırmızı | Kapalı | Açık | Hareketsizlik > 15 sn |

*Tablo 4: Durum makinesi çıktı tablosu — her durumda aktüatörlerin konumu*

---

## 9. Kaynak Kodlar

Aşağıda SBC üzerinde çalışan Python kaynak kodunun kritik bölümleri yer almaktadır:

### 9.1 Pin Tanımlamaları ve Eşik Değerleri
```python
# Analog Inputs (Sensors)
TEMP_PIN     = 0   # A0 - Temperature sensor
GAS_PIN      = 1   # A1 - Gas/smoke sensor

# Digital Input
MOTION_PIN   = 0   # D0 - Motion detector

# Digital Outputs (Actuators)
FAN_PIN      = 1   # D1 - Cooling fan
SIREN_PIN    = 2   # D2 - Alarm siren
LED_G_PIN    = 3   # D3 - Green LED
LED_Y_PIN    = 4   # D4 - Yellow LED
LED_R_PIN    = 5   # D5 - Red LED

# Threshold Values
TEMP_WARN     = 40   # Warning temperature (C)
TEMP_DANGER   = 55   # Danger temperature (C)
GAS_THRESHOLD = 500  # Gas danger level (0-1023)
MOTION_LIMIT  = 15   # Motionless timeout (seconds)
```

### 9.2 Ana Karar Döngüsü
```python
while True:
    temperature = read_temperature()
    gas_detected = read_gas()
    motion = read_motion()

    # PRIORITY 1: GAS LEAK
    if gas_detected > GAS_THRESHOLD:
        system_state = set_gas_alert()

    # PRIORITY 2: MAN DOWN
    elif motion == 0:
        motionless_count += 1
        if motionless_count >= MOTION_LIMIT:
            system_state = set_man_down(motionless_count)

    # PRIORITY 3: TEMPERATURE
    else:
        motionless_count = 0
        if temperature >= TEMP_DANGER:
            system_state = set_heat_danger(temperature)
        elif temperature >= TEMP_WARN:
            system_state = set_warning(temperature)
        else:
            system_state = set_safe()

    delay(1000)  # 1 saniye bekle
```

*(Tam kaynak kodu, projenin `SBC_Main_Logic.py` dosyasında mevcuttur.)*

---

## 10. Veri Yapıları ve Akışı

### 10.1 Veri Akış Yönleri
1. **Sensör → SBC:** Sürekli (Continuous) akım. Analog değerler 0-1023 bandında ADC (Analog-Digital Converter) ile dijital değere dönüştürülür.
2. **SBC → Aktüatör:** Olay bazlı (Event-driven). Eşik değerleri aşıldığında `digitalWrite(HIGH)` komutu ile güç verilir.
3. **SBC → IoT Sunucusu:** Packet Tracer IoT API'si kullanılarak periyodik veri paketleri Wi-Fi üzerinden sunucu IP adresine TCP portu üzerinden aktarılır.
4. **Sunucu → Tablet:** HTTP protokolü ile web tabanlı arayüz sunulur.

### 10.2 Sensör Veri Dönüşüm Formülü
```
Sıcaklık (°C) = (Analog Değer / 1023) × 100
Gaz Seviyesi   = Ham analog değer (0-1023), eşik: 500
Hareket        = Dijital (1 = hareket var, 0 = hareketsiz)
```

---

## 11. Kullanım Senaryoları

### Senaryo 1: Zehirli Gaz Sızıntısı
Bir kimya fabrikası işçisi, borulardan sızan karbonmonoksit gazına maruz kalır.
1. Kıyafetteki gaz sensörü (A1) yoğunluğu algılar. Analog değer 500'ü aşar.
2. SBC derhal Kırmızı LED'i yakar ve Siren'i çalıştırır.
3. Fan KAPATILIR (zehirli gazı içeri çekmemesi için).
4. Tabletteki amirin ekranında işçi durumu kırmızıya döner.
5. Amir anında tahliye ve kurtarma ekiplerini sevk eder.

### Senaryo 2: Isı Stresi
Yaz aylarında açık alanda çalışan bir inşaat işçisi aşırı sıcağa maruz kalır.
1. Sıcaklık sensörü (A0) 40°C'yi aştığında sarı LED yanar ve fan devreye girer.
2. 55°C'yi aştığında kırmızı LED + siren devreye girer.
3. İşçi derhal gölgeye çekilmelidir.

### Senaryo 3: Personel Bayılması (Man Down)
Yorgunluktan bayılan bir maden işçisi 15 saniye boyunca hareketsiz kalır.
1. Hareket sensörü (D0) 15 saniye boyunca sinyal algılamaz.
2. Kırmızı LED yanar, siren çalar.
3. Tablet üzerinden konum ve alarm bilgisi amirine iletilir.

---

## 12. Test Sonuçları

### 12.1 Dashboard Simülasyon Testleri
Web tabanlı dashboard üzerinden üç senaryo başarıyla test edilmiştir:

| Test | Girdi | Beklenen Çıktı | Sonuç |
|------|-------|-----------------|-------|
| Sıcaklık Uyarı | Slider → 45°C | Sarı LED + Fan | ✅ Başarılı |
| Sıcaklık Tehlike | Slider → 60°C | Kırmızı LED + Fan + Siren | ✅ Başarılı |
| Gaz Sızıntısı | Toggle → Açık | Kırmızı LED + Siren, Fan KAPALI | ✅ Başarılı |
| Bayılma | Toggle → Açık, 15 sn bekle | Kırmızı LED + Siren | ✅ Başarılı |
| Normale dönüş | Tüm değerler normal | Yeşil LED | ✅ Başarılı |

*Tablo 5: Dashboard üzerinden gerçekleştirilen simülasyon test sonuçları*

---

## 13. Web Tabanlı İzleme Paneli (Dashboard)
14. Premium Özellikler (V2.0 İleri Seviye Eklentiler)

Projenin demo kısmı için HTML, CSS ve JavaScript kullanılarak tam işlevsel bir web tabanlı IoT izleme paneli geliştirilmiştir. Bu panel, Packet Tracer simülasyonunun yanı sıra projenin gerçek dünya uygulamasını göstermek amacıyla tasarlanmıştır.

Dashboard'un özellikleri:
- Gerçek zamanlı sensör değerleri görüntüleme
- Sıcaklık göstergesi (SVG gauge)
- Aktüatör durumlarının anlık takibi
- Olay günlüğü (Event Log)
- Ağ topolojisi görselleştirmesi
- Responsive tasarım (mobil uyumlu)

---


## 14. Premium Özellikler (V2.0 İleri Seviye Eklentiler)

Bu proje, standart gereksinimlerin ötesine geçerek aşağıdaki ileri seviye endüstriyel özellikleri barındırmaktadır:

### 14.1 Biyometrik Takip (Kalp Ritmi - EKG)
Personelin sadece çevresel faktörlere değil, doğrudan fizyolojik stresine odaklanılmıştır. A2 portuna bağlı simüle edilmiş bir nabız sensörü (Pulse) kullanılarak personelin EKG ritmi izlenmektedir. Nabız 150 BPM üzerine çıktığında veya 50 BPM altına düştüğünde sistem bunu bir anomali kabul edip **Tıbbi Acil Durum (MEDICAL_ALERT)** tetikler.

### 14.2 Yapay Zeka (AI) Risk Tahmin Algoritması
Dashboard üzerinde, sensör verilerindeki değişimi (sıcaklık artış hızı, nabız düzensizliği, gaz varlığı) anlık hesaplayan bir Risk Skoru algoritması mevcuttur. Olay gerçekleşmeden önce % risk oranı belirterek amiri uyarır.

### 14.3 GPS ve Tesis İçi Konum Takibi (Radar Minimap)
Dashboard'a eklenen canlı radar haritası sayesinde, personelin tesis içindeki X/Y koordinatları anlık takip edilmektedir. Bir tehlike (Man Down vb.) anında personelin yeri haritada kırmızı parlayarak kurtarma ekiplerine tam nokta verilir.

### 14.4 Veri Dışa Aktarımı (CSV Export)
Endüstriyel standartlara uygun olarak, seans boyunca yaşanan tüm olay günlüğü, sensör değerleri ve zaman damgaları CSV (Excel) formatında dışa aktarılabilmektedir.

## 15. Sonuç ve Gelecek Çalışmalar

### 14.1 Sonuç
Bu projede, endüstriyel çalışma ortamlarında personel güvenliğini artırmak amacıyla IoT tabanlı giyilebilir bir akıllı güvenlik sistemi (Smart Guardian) tasarlanmış ve Cisco Packet Tracer ortamında simüle edilmiştir. Sistem; sıcaklık, gaz ve hareket sensörlerinden toplanan verileri otonom olarak işleyerek, fan, siren ve LED gibi aktüatörleri koşullara göre tetiklemektedir. Çoklu tehlike önceliklendirme algoritması sayesinde en kritik duruma öncelik verilmekte ve yanlış alarmlar minimize edilmektedir.

### 14.2 Gelecek Çalışmalar
- GPS modülü entegrasyonu ile personel konum takibi
- Kalp atış hızı sensörü eklenmesi
- Makine öğrenmesi ile anomali tespiti
- Bulut tabanlı (Cloud) veri depolama ve analiz
- Birden fazla personelin eş zamanlı izlenmesi
- Mobil uygulama geliştirme (iOS/Android)

---

## 16. Kaynakça

1. Cisco Systems. (2024). *Cisco Packet Tracer IoT Components Guide*. Cisco Networking Academy.
2. ILO - International Labour Organization. (2023). *World Statistic on Occupational Safety and Health*.
3. Stoppa, M., & Chiolerio, A. (2014). Wearable Electronics and Smart Textiles: A Critical Review. *Sensors*, 14(7), 11957–11992.
4. Gubbi, J., Buyya, R., Marusic, S., & Palaniswami, M. (2013). Internet of Things (IoT): A vision, architectural elements, and future directions. *Future Generation Computer Systems*, 29(7), 1645–1660.
5. Python Software Foundation. (2024). *Python Documentation — GPIO Module Reference*.
6. Lee, I., & Lee, K. (2015). The Internet of Things (IoT): Applications, investments, and challenges for enterprises. *Business Horizons*, 58(4), 431–440.
7. Kemikli, E. (2025). *BYM 413/CSE 413 Nesnelerin İnterneti Ders Notları*. Üniversite Yayınları.
