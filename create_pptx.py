#!/usr/bin/env python3
"""Smart Guardian - PowerPoint Sunum Oluşturucu"""

from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
import os

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)

# Colors
BG = RGBColor(0x0a, 0x0e, 0x1a)
SURFACE = RGBColor(0x11, 0x18, 0x27)
GREEN = RGBColor(0x00, 0xe6, 0x76)
WHITE = RGBColor(0xe2, 0xe8, 0xf0)
DIM = RGBColor(0x94, 0xa3, 0xb8)
RED = RGBColor(0xff, 0x17, 0x44)
YELLOW = RGBColor(0xff, 0xab, 0x00)
ACCENT_BLUE = RGBColor(0x40, 0xc4, 0xff)

IMG_DIR = "/Users/ulascandemirtas/Desktop/iot/images"

def add_bg(slide):
    bg = slide.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = BG

def add_title_box(slide, text, top=Inches(0.6), left=Inches(0.8), size=Pt(36)):
    txBox = slide.shapes.add_textbox(left, top, Inches(11), Inches(1))
    tf = txBox.text_frame
    p = tf.paragraphs[0]
    p.text = text
    p.font.size = size
    p.font.bold = True
    p.font.color.rgb = GREEN
    return tf

def add_text(slide, text, top, left=Inches(0.8), width=Inches(11.5), size=Pt(18), color=WHITE, bold=False):
    txBox = slide.shapes.add_textbox(left, top, width, Inches(4))
    tf = txBox.text_frame
    tf.word_wrap = True
    for i, line in enumerate(text.split('\n')):
        if i == 0:
            p = tf.paragraphs[0]
        else:
            p = tf.add_paragraph()
        p.text = line
        p.font.size = size
        p.font.color.rgb = color
        p.font.bold = bold
        p.space_after = Pt(8)
    return tf

def add_bullet(slide, items, top, left=Inches(1.0), size=Pt(16)):
    txBox = slide.shapes.add_textbox(left, top, Inches(10), Inches(5))
    tf = txBox.text_frame
    tf.word_wrap = True
    for i, item in enumerate(items):
        if i == 0:
            p = tf.paragraphs[0]
        else:
            p = tf.add_paragraph()
        p.text = item
        p.font.size = size
        p.font.color.rgb = WHITE
        p.space_after = Pt(12)
        p.level = 0

def add_image_safe(slide, filename, left, top, width):
    path = os.path.join(IMG_DIR, filename)
    if os.path.exists(path):
        slide.shapes.add_picture(path, left, top, width)
        return True
    return False

def add_footer(slide, text="BYM 413 / CSE 413 - Smart Guardian IoT Projesi"):
    txBox = slide.shapes.add_textbox(Inches(0.5), Inches(6.9), Inches(12), Inches(0.5))
    p = txBox.text_frame.paragraphs[0]
    p.text = text
    p.font.size = Pt(10)
    p.font.color.rgb = DIM
    p.alignment = PP_ALIGN.CENTER

# =============== SLAYT 1: KAPAK ===============
slide = prs.slides.add_slide(prs.slide_layouts[6])  # Blank
add_bg(slide)
add_image_safe(slide, "smart_vest_concept.png", Inches(8.5), Inches(1), Inches(4.5))
add_text(slide, "🛡️", Inches(1.5), Inches(1), size=Pt(60), color=GREEN)
add_title_box(slide, "SMART GUARDIAN", top=Inches(2.2), size=Pt(48))
add_text(slide, "Giyilebilir Endüstriyel İş Sağlığı ve Güvenliği Sistemi", Inches(3.2), size=Pt(22), color=DIM)
add_text(slide, "Akıllı Tekstil (Smart Textiles) IoT Projesi", Inches(3.8), size=Pt(18), color=ACCENT_BLUE)
add_text(slide, "BYM 413 / CSE 413 - Nesnelerin İnterneti\n2025-2026 Bahar Dönemi", Inches(5.0), size=Pt(16), color=DIM)
add_text(slide, "[Adınız Soyadınız] & [Grup Arkadaşınızın Adı]", Inches(5.8), size=Pt(14), color=DIM)
add_footer(slide)

# =============== SLAYT 2: GÜNDEM ===============
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)
add_title_box(slide, "📋 GÜNDEM")
items = [
    "1️⃣  Problem Tanımı",
    "2️⃣  Çözüm: Smart Guardian",
    "3️⃣  Sistem ve Ağ Mimarisi",
    "4️⃣  Kullanılan Donanımlar",
    "5️⃣  Yazılım ve Karar Algoritmaları",
    "6️⃣  Durum Makinesi (State Machine)",
    "7️⃣  Senaryo ve Demo",
]
add_bullet(slide, items, Inches(1.8), size=Pt(22))
add_footer(slide)

# =============== SLAYT 3: PROBLEM ===============
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)
add_title_box(slide, "⚠️ PROBLEM TANIMI")
items = [
    "🏭  Tehlikeli endüstriyel ortamlar: Madenler, kimya tesisleri, inşaat",
    "☠️  Zehirli gaz sızıntıları (CO, metan, H₂S)",
    "🔥  Aşırı sıcaklık ve ısı stresi",
    "🧎  Personel bayılması (Man Down)",
    "",
    "❌  Mevcut çözümler: Duvara monte sabit dedektörler",
    "❌  Hareketli personelin anlık takibi yapılamıyor",
    "❌  Merkezi izleme ve otonom müdahale yok",
]
add_bullet(slide, items, Inches(1.8), size=Pt(18))
add_footer(slide)

# =============== SLAYT 4: ÇÖZÜM ===============
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)
add_title_box(slide, "✅ ÇÖZÜM: SMART GUARDIAN")
add_image_safe(slide, "smart_vest_concept.png", Inches(8.8), Inches(1.5), Inches(4))
items = [
    "🧥  Akıllı tekstil tabanlı giyilebilir IoT sistemi",
    "🧠  Otonom karar verme (Edge Computing)",
    "📡  Wi-Fi ile merkezi sunucuya bağlantı",
    "📱  Tablet ile uzaktan izleme (Dashboard)",
    "",
    "🔑  Farkımız:",
    "   • Çoklu tehlike önceliklendirmesi",
    "   • Akıllı fan kontrolü (gaz sızıntısında KAPALI)",
    "   • Yanlış alarm önleme (zamanlayıcı mantığı)",
]
add_bullet(slide, items, Inches(1.8), size=Pt(17))
add_footer(slide)

# =============== SLAYT 5: MİMARİ ===============
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)
add_title_box(slide, "🏗️ SİSTEM MİMARİSİ")
add_image_safe(slide, "topology_diagram.png", Inches(6.5), Inches(1.5), Inches(6))
items = [
    "Edge Katmanı (Kıyafet):",
    "  Sensörler → SBC → Aktüatörler",
    "",
    "Ağ Katmanı:",
    "  PAN (Kablolu) → WLAN (Wi-Fi)",
    "  → LAN (Ethernet) → Server",
    "",
    "Yönetim Katmanı:",
    "  IoT Server + Tablet Dashboard",
]
add_bullet(slide, items, Inches(1.8), left=Inches(0.8), size=Pt(16))
add_footer(slide)

# =============== SLAYT 6: DONANIM GİRDİLER ===============
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)
add_title_box(slide, "📥 DONANIM: SENSÖRLER (GİRDİLER)")
items = [
    "🧠  SBC (Single Board Computer) — Sistemin beyni",
    "     Python kodu burada çalışır, GPIO pinleri ile kontrol",
    "",
    "🌡️  Sıcaklık Sensörü — Port: A0 (Analog)",
    "     Ortam/vücut ısısı, 0-1023 arası değer",
    "",
    "💨  Gaz / Duman Sensörü — Port: A1 (Analog)",
    "     Partikül ve zehirli madde yoğunluğu",
    "",
    "🏃  Hareket Sensörü — Port: D0 (Digital)",
    "     Bayılma/düşme tespiti (1=hareket, 0=yok)",
]
add_bullet(slide, items, Inches(1.8), size=Pt(16))
add_footer(slide)

# =============== SLAYT 7: DONANIM ÇIKTILAR ===============
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)
add_title_box(slide, "📤 DONANIM: AKTÜATÖRLER (ÇIKTILAR)")
items = [
    "🌀  Soğutma Fanı — Port: D1",
    "     Sıcaklık yükseldiğinde otomatik devreye girer",
    "     ⚠️ Gaz sızıntısında KAPALI (güvenlik kararı)",
    "",
    "🔔  Alarm Sireni — Port: D2",
    "     Acil durumlarda sesli tahliye uyarısı",
    "",
    "💡  LED Gösterge Sistemi — Port: D3, D4, D5",
    "     🟢 Yeşil = Güvenli",
    "     🟡 Sarı = Uyarı (Sıcaklık > 40°C)",
    "     🔴 Kırmızı = Tehlike (Gaz / Bayılma / Sıcaklık > 55°C)",
]
add_bullet(slide, items, Inches(1.8), size=Pt(16))
add_footer(slide)

# =============== SLAYT 8: YAZILIM ===============
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)
add_title_box(slide, "💻 YAZILIM ve ALGORİTMA")
items = [
    "📝  Python dili — Cisco Packet Tracer GPIO kütüphanesi",
    "",
    "🔄  Ana Döngü: Saniyede 1 sensör okuması",
    "",
    "⚡  Önceliklendirme Mantığı:",
    "     1. GAZ SIZINTISI → En yüksek öncelik",
    "     2. BAYILMA (Man Down) → 15 sn zamanlayıcı",
    "     3. SICAKLIK → Kademeli (Uyarı → Tehlike)",
    "",
    "🧠  Akıllı Karar: Gaz varken fan KAPALI",
    "     (Zehirli gazı içeri çekmesini önler)",
]
add_bullet(slide, items, Inches(1.8), size=Pt(16))
add_footer(slide)

# =============== SLAYT 9: STATE MACHINE ===============
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)
add_title_box(slide, "🔄 DURUM MAKİNESİ (STATE MACHINE)")
add_image_safe(slide, "state_machine_diagram.png", Inches(5.5), Inches(1.3), Inches(7))
items = [
    "5 Durum:",
    "  🟢 SAFE    → Normal",
    "  🟡 WARNING → Sıcaklık > 40°C",
    "  🔴 DANGER  → Sıcaklık > 55°C",
    "  ☠️ GAS_ALERT → Gaz sızıntısı",
    "  🆘 MAN_DOWN  → Hareketsizlik",
]
add_bullet(slide, items, Inches(1.8), left=Inches(0.5), size=Pt(15))
add_footer(slide)

# =============== SLAYT 10: KARŞILAŞTIRMA ===============
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)
add_title_box(slide, "📊 MEVCUT ÇÖZÜMLERLE KARŞILAŞTIRMA")

# Table
rows, cols = 6, 4
table_shape = slide.shapes.add_table(rows, cols, Inches(1), Inches(1.6), Inches(11), Inches(4.5))
table = table_shape.table

headers = ["Özellik", "Sabit Dedektör", "Kişisel Ölçer", "Smart Guardian"]
data = [
    ["Kişiye özel takip", "❌", "✅", "✅"],
    ["Sıcaklık + Gaz + Hareket", "❌", "❌", "✅"],
    ["Otonom soğutma", "❌", "❌", "✅"],
    ["Merkezi izleme (Dashboard)", "✅", "❌", "✅"],
    ["Akıllı karar mekanizması", "❌", "❌", "✅"],
]

for i, h in enumerate(headers):
    cell = table.cell(0, i)
    cell.text = h
    for p in cell.text_frame.paragraphs:
        p.font.size = Pt(14)
        p.font.bold = True
        p.font.color.rgb = BG
    cell.fill.solid()
    cell.fill.fore_color.rgb = GREEN

for r, row_data in enumerate(data):
    for c, val in enumerate(row_data):
        cell = table.cell(r+1, c)
        cell.text = val
        for p in cell.text_frame.paragraphs:
            p.font.size = Pt(13)
            p.font.color.rgb = WHITE
            p.alignment = PP_ALIGN.CENTER if c > 0 else PP_ALIGN.LEFT
        cell.fill.solid()
        cell.fill.fore_color.rgb = SURFACE

add_footer(slide)

# =============== SLAYT 11: SENARYO ===============
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)
add_title_box(slide, "🎬 KULLANIM SENARYOSU: GAZ SIZINTISI")
items = [
    "1️⃣  Kimya fabrikası işçisi, boru sızıntısına maruz kalır",
    "",
    "2️⃣  Kıyafetteki gaz sensörü (A1) yoğunluğu algılar",
    "     Analog değer > 500 eşiğini aşar",
    "",
    "3️⃣  SBC otonom karar verir:",
    "     🔴 Kırmızı LED yanar | 🔔 Siren çalar | 🌀 Fan KAPALI",
    "",
    "4️⃣  IoT Server'a alarm gönderilir",
    "     Amirin tabletinde işçi durumu KIRMIZI'ya döner",
    "",
    "5️⃣  Kurtarma ekipleri bölgeye sevk edilir → HAYAT KURTARILIR",
]
add_bullet(slide, items, Inches(1.8), size=Pt(16))
add_footer(slide)

# =============== SLAYT 12: DASHBOARD ===============
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)
add_title_box(slide, "📊 WEB TABANLI IoT DASHBOARD")
items = [
    "✅  HTML/CSS/JavaScript ile geliştirildi",
    "✅  Gerçek zamanlı sensör izleme",
    "✅  Sıcaklık geçmişi grafiği",
    "✅  Aktüatör durumları (Fan, Siren, LED)",
    "✅  Olay günlüğü ve ağ topolojisi",
    "✅  Sesli alarm (Web Audio API)",
    "",
    "🖥️  Canlı Demo → dashboard/index.html",
]
add_bullet(slide, items, Inches(1.8), size=Pt(17))
add_footer(slide)


# =============== SLAYT 13: PREMIUM OZELLIKLER (V2.0) ===============
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)
add_title_box(slide, "🌟 PREMIUM OZELLIKLER (V2.0)")
items = [
    "🫀 Biyometrik EKG Takibi:",
    "     Kalp ritmi (Pulse) anlik izlenir, kriz aninda tibbi alarm verilir.",
    "",
    "🗺️ Canli GPS Radar Haritasi:",
    "     Personelin tesis ici konumu koordinatlarla takip edilir.",
    "",
    "🧠 Yapay Zeka Risk Skoru:",
    "     Sicaklik ve nabiz artisi yapay zeka ile islenerek tehlike onceden tahmin edilir.",
    "",
    "📥 Veri Disa Aktarimi (CSV):",
    "     Tum olaylar loglanir ve rapor olarak disari aktarilabilir.",
]
add_bullet(slide, items, Inches(1.8), size=Pt(16))
add_footer(slide)

# =============== SLAYT 14: DEMO ===============
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)
add_text(slide, "🎮", Inches(2.5), left=Inches(5.5), size=Pt(72), color=GREEN)
add_title_box(slide, "CANLI DEMO", top=Inches(3.5), left=Inches(3.5), size=Pt(54))
add_text(slide, "Packet Tracer + Web Dashboard Simülasyonu", Inches(4.5), left=Inches(2.5), size=Pt(20), color=DIM)
add_footer(slide)

# =============== SLAYT 15: SONUÇ ===============
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)
add_title_box(slide, "📌 SONUÇ ve GELECEK ÇALIŞMALAR")
items = [
    "✅  Otonom, giyilebilir IoT güvenlik sistemi tasarlandı",
    "✅  3 sensör + 5 aktüatör + State Machine algoritması",
    "✅  Hiyerarşik ağ mimarisi (PAN + WLAN + LAN)",
    "✅  Web tabanlı izleme paneli geliştirildi",
    "",
    "🔮  Gelecek Çalışmalar:",
    "   📍 GPS ile personel konum takibi",
    "   ❤️ Kalp atış sensörü entegrasyonu",
    "   🤖 Makine öğrenmesi ile anomali tespiti",
    "   ☁️ Bulut tabanlı veri analizi",
]
add_bullet(slide, items, Inches(1.8), size=Pt(17))
add_footer(slide)

# =============== SLAYT 16: TEŞEKKÜR ===============
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)
add_text(slide, "🛡️", Inches(1.8), left=Inches(5.5), size=Pt(72), color=GREEN)
add_title_box(slide, "TEŞEKKÜRLER", top=Inches(3.2), left=Inches(3.5), size=Pt(54))
add_text(slide, "Sorularınız?", Inches(4.2), left=Inches(5.2), size=Pt(24), color=DIM)
add_text(slide, "Smart Guardian — Hayat Kurtaran Teknoloji", Inches(5.5), left=Inches(3), size=Pt(16), color=ACCENT_BLUE)
add_footer(slide)

# Save
output = "/Users/ulascandemirtas/Desktop/iot/Smart_Guardian_Sunum.pptx"
prs.save(output)
print(f"✅ PowerPoint kaydedildi: {output}")
print(f"   Toplam slayt: {len(prs.slides)}")
