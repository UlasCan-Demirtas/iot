from gpio import *
from time import *

# ============================================================
#  SMART GUARDIAN - IoT Akilli Is Guvenligi Kiyafeti
#  BYM 413 / CSE 413 - Nesnelerin Interneti Donem Odevi
# ============================================================
#  Bu kod Cisco Packet Tracer icindeki SBC (Single Board 
#  Computer) uzerinde calisacak sekilde yazilmistir.
#  
#  Sensors / Sensorler:
#    - Temperature Sensor / Sicaklik  -> A0 (Analog)
#    - Gas Sensor / Gaz               -> A1 (Analog)
#    - Motion Sensor / Hareket        -> D0 (Digital)
#
#  Actuators / Aktuatorler:
#    - Cooling Fan / Sogutma Fani     -> D1 (Digital)
#    - Siren / Alarm Sireni           -> D2 (Digital)
#    - Green LED / Yesil LED          -> D3 (Digital)
#    - Yellow LED / Sari LED          -> D4 (Digital)
#    - Red LED / Kirmizi LED          -> D5 (Digital)
# ============================================================

# --- PIN DEFINITIONS / PIN TANIMLARI ---
# Analog Inputs (Sensors)
TEMP_PIN     = 0   # A0 - Temperature sensor (analog)
GAS_PIN      = 1   # A1 - Gas/smoke sensor (analog)
PULSE_PIN    = 2   # A2 - Pulse / Heart Rate sensor (analog)

# Digital Input (Sensor)
MOTION_PIN   = 0   # D0 - Motion detector (digital)

# Digital Outputs (Actuators)
FAN_PIN      = 1   # D1 - Cooling fan
SIREN_PIN    = 2   # D2 - Alarm siren
LED_G_PIN    = 3   # D3 - Green LED (Safe)
LED_Y_PIN    = 4   # D4 - Yellow LED (Warning)
LED_R_PIN    = 5   # D5 - Red LED (Danger)

# --- THRESHOLD VALUES / ESIK DEGERLERI ---
TEMP_WARN     = 40   # Warning temperature / Uyari sicakligi (C)
TEMP_DANGER   = 55   # Danger temperature / Tehlike sicakligi (C)
GAS_THRESHOLD = 500  # Gas danger level / Gaz tehlike seviyesi (analog 0-1023)
PULSE_HIGH    = 150  # Extreme stress / Asiri stres (BPM)
PULSE_LOW     = 50   # Critical drop / Kritik dusus (BPM)
MOTION_LIMIT  = 15   # Motionless timeout / Hareketsizlik suresi (saniye)

# --- DURUM DEGISKENLERI ---
motionless_count = 0
system_state = "SAFE"  # SAFE, WARNING, DANGER, GAS_ALERT, MAN_DOWN, MEDICAL_ALERT

def setup():
    """Tum pinleri baslatir ve sistemi hazirlar."""
    # Aktuatorleri cikis olarak ayarla
    pinMode(FAN_PIN, OUT)
    pinMode(SIREN_PIN, OUT)
    pinMode(LED_G_PIN, OUT)
    pinMode(LED_Y_PIN, OUT)
    pinMode(LED_R_PIN, OUT)
    
    # Baslangicta her seyi kapat
    all_off()
    
    # Guvenli durumu goster
    digitalWrite(LED_G_PIN, HIGH)
    
    print("========================================")
    print("  SMART GUARDIAN v2.0 - SISTEM AKTIF")
    print("  Endustriyel Is Guvenligi Kiyafeti")
    print("========================================")
    print("")
    print("Sensor okuma dongusu basliyor...")
    print("Sicaklik Uyari  : >" + str(TEMP_WARN) + " C")
    print("Sicaklik Tehlike: >" + str(TEMP_DANGER) + " C")
    print("Hareketsizlik   : >" + str(MOTION_LIMIT) + " sn")
    print("----------------------------------------")

def all_off():
    """Tum aktuatorleri kapatir."""
    digitalWrite(FAN_PIN, LOW)
    digitalWrite(SIREN_PIN, LOW)
    digitalWrite(LED_G_PIN, LOW)
    digitalWrite(LED_Y_PIN, LOW)
    digitalWrite(LED_R_PIN, LOW)

def set_safe():
    """Guvenli duruma gecer."""
    all_off()
    digitalWrite(LED_G_PIN, HIGH)
    return "SAFE"

def set_warning(temp):
    """Uyari durumuna gecer - fan acar."""
    all_off()
    digitalWrite(LED_Y_PIN, HIGH)
    digitalWrite(FAN_PIN, HIGH)
    print("[UYARI] Sicaklik yukseliyor: " + str(temp) + " C | Fan ACIK")
    return "WARNING"

def set_heat_danger(temp):
    """Sicaklik tehlike durumu - fan + siren."""
    all_off()
    digitalWrite(LED_R_PIN, HIGH)
    digitalWrite(FAN_PIN, HIGH)
    digitalWrite(SIREN_PIN, HIGH)
    print("[TEHLIKE] Sicaklik kritik: " + str(temp) + " C | Fan+Siren ACIK")
    return "DANGER"

def set_gas_alert():
    """Gaz alarmi - siren acar, fani KAPATIR."""
    all_off()
    digitalWrite(LED_R_PIN, HIGH)
    digitalWrite(SIREN_PIN, HIGH)
    # FAN KAPALI - zehirli gazi iceri cekmemek icin!
    print("[ACIL] GAZ SIZINTISI ALGILANDI! Tahliye!")
    print("[ACIL] Fan KAPALI (gaz emilimi engelleniyor)")
    return "GAS_ALERT"

def set_man_down(seconds):
    """Personel hareketsiz - bayilma suphesi."""
    all_off()
    digitalWrite(LED_R_PIN, HIGH)
    digitalWrite(SIREN_PIN, HIGH)
    print("[ACIL] PERSONEL HAREKETSIZ! (" + str(seconds) + " sn)")
    print("[ACIL] Bayilma suphesi - Kurtarma ekibi cagriliyor")
    return "MAN_DOWN"

def set_medical_alert(bpm):
    """Tıbbi acil durum - Anormal nabiz."""
    all_off()
    digitalWrite(LED_R_PIN, HIGH)
    digitalWrite(SIREN_PIN, HIGH)
    print("[ACIL] TIBBI UYARI! Anormal Nabiz: " + str(bpm) + " BPM")
    return "MEDICAL_ALERT"

def read_temperature():
    """Sicaklik sensorunden deger okur."""
    try:
        val = analogRead(TEMP_PIN)
        # Packet Tracer analog degerleri 0-1023 araliginda
        # Eger ham deger geliyorsa, 0-100 C arasina olcekle
        # Bazi PT versiyonlarinda zaten C olarak gelir
        if val > 100:
            temp_c = (val / 1023.0) * 100.0
        else:
            temp_c = val
        return temp_c
    except:
        return 25  # Varsayilan guvenli deger

def read_gas():
    """Gaz/duman sensorunden analog deger okur (0-1023)."""
    try:
        val = analogRead(GAS_PIN)
        return val
    except:
        return 0

def read_motion():
    """Hareket sensorunden deger okur."""
    try:
        val = digitalRead(MOTION_PIN)
        return val
    except:
        return 1  # Varsayilan: hareket var

def read_pulse():
    """Kalp ritmi (Pulse) sensorunden deger okur ve BPM'e cevirir."""
    try:
        val = analogRead(PULSE_PIN)
        # 0-1023 degerini 0-200 BPM arasina olcekle
        bpm = int((val / 1023.0) * 200)
        return bpm
    except:
        return 80  # Varsayilan: saglikli nabiz

def main():
    """Ana program dongusu."""
    global motionless_count, system_state
    
    setup()
    
    cycle = 0
    
    while True:
        cycle = cycle + 1
        
        # --- SENSOR OKUMALARI ---
        temperature = read_temperature()
        gas_detected = read_gas()
        motion = read_motion()
        pulse = read_pulse()
        
        # Her 5 dongude bir durum raporu yazdir
        if cycle % 5 == 0:
            print("")
            print("[Rapor #" + str(cycle) + "] Sicaklik=" + str(round(temperature,1)) + "C | Gaz=" + str(gas_detected) + " | Nabiz=" + str(pulse) + " | Hareket=" + str(motion) + " | Durum=" + system_state)
        
        # =============================================
        # ONCELIK 1: GAZ SIZINTISI (En yuksek oncelik)
        # =============================================
        if gas_detected > GAS_THRESHOLD:
            system_state = set_gas_alert()
            motionless_count = 0  # Gaz varken man-down sayacini sifirla
            
        # =============================================
        # ONCELIK 2: HAREKETSIZLIK / BAYILMA (Man Down)
        # =============================================
        elif motion == 0:
            motionless_count = motionless_count + 1
            if motionless_count >= MOTION_LIMIT:
                system_state = set_man_down(motionless_count)
            elif motionless_count > 5:
                # 5 saniyeden fazla hareketsizse uyari ver
                print("[DIKKAT] Hareket algilanmiyor... (" + str(motionless_count) + "/" + str(MOTION_LIMIT) + " sn)")
                
        # =============================================
        # ONCELIK 3: TIBBI UYARI (Anormal Nabiz)
        # =============================================
        elif pulse > PULSE_HIGH or pulse < PULSE_LOW:
            motionless_count = 0
            system_state = set_medical_alert(pulse)
                
        # =============================================
        # ONCELIK 3: SICAKLIK KONTROLU
        # =============================================
        else:
            motionless_count = 0  # Hareket var, sayaci sifirla
            
            if temperature >= TEMP_DANGER:
                system_state = set_heat_danger(temperature)
                
            elif temperature >= TEMP_WARN:
                system_state = set_warning(temperature)
                
            else:
                # Her sey normal
                if system_state != "SAFE":
                    print("[OK] Sistem normale dondu. Tum degerler guvenli.")
                system_state = set_safe()
        
        # 1 saniye bekle
        delay(1000)

# Program baslatici
if __name__ == "__main__":
    main()
