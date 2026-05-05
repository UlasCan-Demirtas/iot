# 🛠️ SMART GUARDIAN - Cisco Packet Tracer Kurulum Rehberi
## Adım Adım Tıklama Tıklama Rehber

> ⚠️ **ÖNEMLİ:** Bu rehberi ekranınızın bir tarafında açık tutun, Packet Tracer'ı da diğer tarafında açın ve her adımı sırayla uygulayın.

---

## 📐 HEDEFLEDİĞİMİZ TOPOLOJİ

Aşağıdaki şemayı Packet Tracer'da birebir oluşturacağız:

![Smart Guardian Topoloji Diyagramı](/Users/ulascandemirtas/.gemini/antigravity/brain/88648449-8330-4379-b679-830bc5c4d3fe/topology_diagram_1777940252051.png)

---

## ADIM 1: Packet Tracer'ı Açın
1. Cisco Packet Tracer programını başlatın.
2. **File > New** ile boş bir proje açın.
3. Üstteki menüden **Options > Preferences > Interface** sekmesine gidip "Show Device Model Labels" seçeneğini işaretleyin (cihaz isimlerini görmek için).

---

## ADIM 2: Ağ Altyapısını Kurun (Üst Katman)

### 2a) Sunucu (IoT Registration Server) Ekleyin
1. Sol alt köşedeki cihaz menüsünden **[End Devices]** kategorisine tıklayın (ekran simgesi).
2. Alt kategorilerden **[End Devices]** seçin.
3. **Server** (veya Server-PT) cihazını bulup çalışma alanının **sol üst köşesine** sürükleyin.
4. Altına çift tıklayıp ismini **"IoT_Server"** yapın.

### 2b) Switch Ekleyin
1. Sol alt köşeden **[Network Devices]** kategorisine tıklayın.
2. Alt kategoriden **[Switches]** seçin.
3. **2960 Switch** (veya herhangi bir switch) seçip sürükleyin. **Sunucunun sağına** yerleştirin.
4. İsmini **"Switch"** yapın.

### 2c) Home Gateway (Kablosuz Yönlendirici) Ekleyin
1. Sol alt köşeden **[Network Devices]** kategorisine tıklayın.
2. Alt kategoriden **[Wireless Devices]** seçin.
3. **Home Gateway** cihazını seçip **Switch'in altına** sürükleyin.
4. İsmini **"Home_Gateway"** yapın.

### 2d) Tablet PC Ekleyin
1. Sol alt köşeden **[End Devices]** kategorisine tıklayın.
2. **Tablet PC** (veya Tablet) cihazını seçip **Home Gateway'in soluna** sürükleyin.
3. İsmini **"Amir_Tablet"** yapın.

---

## ADIM 3: Kablolu Bağlantıları Yapın (Ethernet)

1. Sol alt köşeden **[Connections]** kategorisine tıklayın (şimşek/kablo simgesi).
2. **Copper Straight-Through** (düz bakır kablo - düz çizgili) seçin.
3. **IoT_Server** üzerine tıklayın → Port olarak **FastEthernet0** seçin.
4. Sonra **Switch** üzerine tıklayın → Port olarak **FastEthernet0/1** seçin.
   ✅ Sunucu ile Switch arasına kablo çekildi.
5. Tekrar **Copper Straight-Through** seçin.
6. **Home_Gateway** üzerine tıklayın → **Internet** (veya Ethernet) portundan seçin.
7. Sonra **Switch** üzerine tıklayın → **FastEthernet0/2** seçin.
   ✅ Home Gateway ile Switch arasına kablo çekildi.

> 💡 Kabloların üzerindeki yeşil üçgenler yanana kadar birkaç saniye bekleyin. Yeşil = Bağlantı başarılı.

---

## ADIM 4: IP Adreslerini Yapılandırın

### 4a) IoT Sunucu IP Ayarları
1. **IoT_Server** üzerine çift tıklayın.
2. **Desktop** sekmesine gidin → **IP Configuration** tıklayın.
3. Şu değerleri girin:
   - **IP Address:** `192.168.1.100`
   - **Subnet Mask:** `255.255.255.0`
   - **Default Gateway:** `192.168.1.1`
4. Pencereyi kapatın.

### 4b) IoT Sunucu Servisini Açın
1. **IoT_Server** üzerine tekrar çift tıklayın.
2. **Services** sekmesine gidin.
3. Sol taraftaki listeden **IoT** servisini bulup tıklayın.
4. Servisin **ON** durumda olduğundan emin olun.
5. Kullanıcı adı ve şifreyi not edin (varsayılan: `admin` / `admin`). Yoksa "Sign up" ile yeni bir hesap oluşturun (Örn: kullanıcı adı `guardian`, şifre `1234`).

### 4c) Home Gateway IP Ayarları
1. **Home_Gateway** üzerine çift tıklayın.
2. **Config** sekmesine gidin → Sol menüden **Internet** seçin.
3. IP ayarları:
   - **IP Address:** `192.168.1.1`
   - **Subnet Mask:** `255.255.255.0`
4. Sol menüden **LAN** seçin:
   - **IP Address:** `192.168.1.1` (otomatik gelmiş olabilir)
   - **DHCP Enabled** olmalı (alt cihazlara otomatik IP dağıtacak)
5. Sol menüden **Wireless** seçin:
   - **SSID:** `SmartGuardian_WiFi` yazın (istediğiniz ismi verebilirsiniz)
   - **Authentication:** WPA2-PSK seçin
   - **PSK Pass Phrase:** `12345678` (en az 8 karakter)

---

## ADIM 5: Akıllı Kıyafet Donanımlarını Ekleyin (Alt Katman)

### 5a) SBC (Single Board Computer) Ekleyin
1. Sol alt köşeden **[End Devices]** → Alt kategori: **[Boards]** seçin.
   *(Veya arama çubuğuna "SBC" yazın)*
2. **SBC** kartını (veya SBC-PT) çalışma alanının **alt ortasına** sürükleyin.
3. İsmini **"Smart_Guardian_MCU"** yapın.

### 5b) Sensörleri Ekleyin (Sol Tarafa Dizin)

**Sıcaklık Sensörü:**
1. Sol alt köşeden **[Components]** → **[Sensors]** seçin.
   *(Veya arama çubuğuna "Temperature" yazın)*
2. **Temperature Sensor** (veya Thermostat) cihazını seçip SBC'nin **sol üstüne** sürükleyin.

**Gaz / Duman Sensörü:**
1. Aynı Sensors kategorisinden **Smoke Detector** (veya CO Detector / Gas Detector varsa onu) seçin.
2. SBC'nin **soluna (sıcaklık sensörünün altına)** sürükleyin.

**Hareket Sensörü / Buton:**
1. Aynı Sensors kategorisinden **Motion Detector** (veya Push Button) seçin.
   *(Eğer Motion Detector yoksa, "Push Button" kullanın - bayılma durumunu simüle etmek için mükemmel çalışır)*
2. SBC'nin **sol altına** sürükleyin.

### 5c) Aktüatörleri Ekleyin (Sağ Tarafa Dizin)

**Fan:**
1. Sol alt köşeden **[Components]** → **[Actuators]** seçin.
2. **Fan** (veya Old Fan) seçip SBC'nin **sağ üstüne** sürükleyin.

**Siren:**
1. Aynı Actuators kategorisinden **Siren** seçip SBC'nin **sağına (fanın altına)** sürükleyin.

**LED'ler:**
1. Aynı Actuators kategorisinden **LED** seçin.
2. **3 adet LED** sürükleyip SBC'nin **sağ alt kısmına** yan yana dizin.
3. İsimlerini sırasıyla **"LED_Yesil"**, **"LED_Sari"**, **"LED_Kirmizi"** yapın.
   *(LED'lerin rengi kod ile kontrol edileceği için fiziksel renk önemli değil)*

---

## ADIM 6: IoT Kablo Bağlantılarını Yapın (EN KRİTİK ADIM!)

1. Sol alt köşeden **[Connections]** kategorisine tıklayın (şimşek simgesi).
2. **IoT Custom Cable** seçin (genellikle en alttaki, kahverengi/kıvrımlı kablo).

Şimdi her sensör/aktüatörü SBC'ye bağlayın. **Bağlarken pin seçimi ekranı açılacak, doğru pinleri seçin:**

| Sıra | Cihaz | Cihaz Portu | → | SBC Portu |
|------|-------|-------------|---|-----------|
| 1 | Temperature Sensor | D0 (veya mevcut port) | → | **A0** |
| 2 | Smoke/Gas Detector | D0 (veya mevcut port) | → | **A1** |
| 3 | Motion Detector / Push Button | D0 (veya mevcut port) | → | **D0** |
| 4 | Fan | D0 (veya mevcut port) | → | **D1** |
| 5 | Siren | D0 (veya mevcut port) | → | **D2** |
| 6 | LED_Yesil | D0 (veya mevcut port) | → | **D3** |
| 7 | LED_Sari | D0 (veya mevcut port) | → | **D4** |
| 8 | LED_Kirmizi | D0 (veya mevcut port) | → | **D5** |

> ⚠️ **DİKKAT:** Sıcaklık ve Gaz sensörleri **Analog** portlara (A0, A1) bağlanmalı. Diğerleri **Digital** portlara (D0-D5) bağlanmalı. Yanlış porta bağlarsanız kod çalışmaz!

---

## ADIM 7: SBC'nin Wi-Fi Bağlantısını Yapın

1. **Smart_Guardian_MCU** (SBC) üzerine çift tıklayın.
2. **Config** sekmesine gidin.
3. Sol menüden **Wireless0** (veya WiFi) seçin.
4. Şu bilgileri girin:
   - **SSID:** `SmartGuardian_WiFi` (Adım 4c'de yazdığınız isim)
   - **Authentication:** WPA2-PSK
   - **PSK Pass Phrase:** `12345678` (Adım 4c'de yazdığınız şifre)
5. IP ayarı: **DHCP** seçin (otomatik IP alacak).

---

## ADIM 8: Tüm IoT Cihazları Sunucuya Kaydedin (Registration)

### 8a) SBC'yi Sunucuya Kaydet
1. **Smart_Guardian_MCU** (SBC) üzerine çift tıklayın.
2. **Config** sekmesine gidin.
3. **Settings** bölümünde "IoT Server" kısmını bulun:
   - **Remote Server** seçin.
   - **Server Address:** `192.168.1.100`
   - **User Name:** `guardian` (veya Adım 4b'de oluşturduğunuz kullanıcı adı)
   - **Password:** `1234` (veya oluşturduğunuz şifre)
4. **Connect** tuşuna basın.

### 8b) Diğer IoT Cihazlarını Sunucuya Kaydet
Her bir sensör ve aktüatör (Temperature Sensor, Smoke Detector, Fan, Siren, LED'ler) için aynı işlemi tekrarlayın:
1. Cihaza çift tıklayın → **Config** → **Settings**.
2. **Remote Server** seçin.
3. `192.168.1.100` / `guardian` / `1234` bilgilerini girin.
4. **Connect** tuşuna basın.

> 💡 Her cihaz bağlandığında sunucunun IoT sekmesinde listede görünmelidir.

---

## ADIM 9: Tablet PC'yi Yapılandırın (İzleme Dashboardu)

1. **Amir_Tablet** üzerine çift tıklayın.
2. **Config** sekmesine gidin → **Wireless0** seçin.
3. SSID: `SmartGuardian_WiFi`, WPA2-PSK, Şifre: `12345678`.
4. **Desktop** sekmesine gidin → **Web Browser** açın.
5. Adres çubuğuna `192.168.1.100` yazıp Enter'a basın.
6. IoT Server arayüzü açılacak. `guardian` / `1234` ile giriş yapın.
7. 🎉 **Tüm IoT cihazlarınızın listesini ve durumlarını göreceksiniz!**

---

## ADIM 10: Python Kodunu SBC'ye Yükleyin

1. **Smart_Guardian_MCU** (SBC) üzerine çift tıklayın.
2. **Programming** sekmesine geçin.
3. Sol üstteki **New** tuşuna basın.
4. **Project Name:** `SmartGuardian` yazın.
5. **Template:** `Empty - Python` seçin ve **Create** tuşuna basın.
6. Sağ taraftaki kod editörüne, masaüstünüzdeki `iot/SBC_Main_Logic.py` dosyasının **tüm içeriğini** kopyalayıp yapıştırın.
7. Üstteki **▶ Run** düğmesine tıklayın.
8. Alt kısımdaki konsol ekranında şunu görmelisiniz:
   ```
   --- SMART GUARDIAN SİSTEMİ AKTİF ---
   Sensörler okunmaya başlanıyor...
   ```

---

## ADIM 11: Test Edin! 🧪

### Test 1: Sıcaklık Stresi
1. **Temperature Sensor** üzerine çift tıklayın (veya ALT + tıklayın).
2. Sıcaklık slider'ını yukarı çekin (150'nin üzerine).
3. **Beklenen Sonuç:** Sarı LED yanar, Fan dönmeye başlar.
4. Daha da artırın (200'ün üzerine).
5. **Beklenen Sonuç:** Kırmızı LED yanar, Fan tam güçte çalışır.

### Test 2: Gaz Kaçağı
1. **Smoke/Gas Detector** üzerine çift tıklayın.
2. Gaz seviyesini artırın (300'ün üzerine).
3. **Beklenen Sonuç:** Kırmızı LED yanar, Siren çalar, Fan KAPANIR (zehirli gazı çekmemesi için).

### Test 3: Bayılma (Man Down)
1. **Motion Detector / Push Button** ayarlarına girin.
2. Hareketi durdurun (butonsa: basılı tutmayın, motion ise: hareket vermeyin).
3. 10 saniye bekleyin.
4. **Beklenen Sonuç:** Kırmızı LED yanar, Siren çalar.

### Test 4: Tablet İzleme
1. Testler sırasında **Amir_Tablet**'i açın → Web Browser → `192.168.1.100`.
2. Dashboard'da hangi cihazın ON/OFF olduğunu görebilirsiniz.

---

## ✅ TAMAMLANDI!
Tebrikler! Sisteminiz tam fonksiyonel olarak çalışıyor. Şimdi Packet Tracer ekranınızdan güzel bir **ekran görüntüsü (screenshot)** alın ve raporunuza/sunumunuza ekleyin.

> 📸 Ekran görüntüsü almak için: Mac'te **Cmd + Shift + 4** tuşlarına basın ve Packet Tracer penceresini seçin.
