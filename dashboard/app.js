// ===== SMART GUARDIAN - IoT Dashboard Simulation Engine =====

// --- State ---
let fleetData = [
    {
        id: "WRK-001", name: "Ahmet Yılmaz", zone: "Kimya Tesisi - B2",
        temperature: 25, gasDetected: false, motionActive: true, motionlessCount: 0, pulse: 80,
        systemState: 'SAFE', fan: false, siren: false, ledG: true, ledY: false, ledR: false, mapX: 45, mapY: 60
    },
    {
        id: "WRK-002", name: "Ayşe Kaya", zone: "Depo Alanı - C1",
        temperature: 25, gasDetected: false, motionActive: true, motionlessCount: 0, pulse: 80,
        systemState: 'SAFE', fan: false, siren: false, ledG: true, ledY: false, ledR: false, mapX: 20, mapY: 20
    },
    {
        id: "WRK-003", name: "Can Özdemir", zone: "Reaktör - A1",
        temperature: 25, gasDetected: false, motionActive: true, motionlessCount: 0, pulse: 80,
        systemState: 'SAFE', fan: false, siren: false, ledG: true, ledY: false, ledR: false, mapX: 80, mapY: 80
    }
];
let currentWorkerIndex = 0;
let state = fleetData[currentWorkerIndex];

// Change worker
window.selectWorker = function(idx) {
    currentWorkerIndex = idx;
    state = fleetData[idx];
    
    // Update inputs
    $('tempSlider').value = state.temperature;
    $('pulseSlider').value = state.pulse;
    $('gasToggle').checked = state.gasDetected;
    $('motionToggle').checked = !state.motionActive;
    
    // Update slider readouts
    $('tempSliderVal').textContent = state.temperature + '°C';
    $('pulseSliderVal').textContent = state.pulse;
    
    // Update card info
    $('wName').textContent = state.name;
    $('wIdTag').textContent = '🆔 ' + state.id;
    $('wZoneTag').textContent = '📍 ' + state.zone;
    
    // Update UI tabs
    const tabs = document.querySelectorAll('.fleet-item');
    tabs.forEach((t, i) => t.classList.toggle('active', i === idx));
    
    // Clear charts to prevent jagged lines from previous worker
    if (typeof tempHistory !== 'undefined') tempHistory.length = 0;
    
    updateUI();
};

const TEMP_WARN = 40;
const TEMP_DANGER = 55;
const MOTION_LIMIT = 15;
const PULSE_HIGH = 150;
const PULSE_LOW = 50;

// --- DOM References ---
const $ = id => document.getElementById(id);

// --- Clock ---
function updateClock() {
    const now = new Date();
    $('clock').textContent = now.toLocaleTimeString('tr-TR');
}
setInterval(updateClock, 1000);
updateClock();

// --- Logging ---
function addLog(msg, type = 'info') {
    const container = $('logContainer');
    const entry = document.createElement('div');
    entry.className = `log-entry ${type}`;
    const now = new Date().toLocaleTimeString('tr-TR');
    entry.innerHTML = `<span class="log-time">${now}</span><span class="log-msg">${msg}</span>`;
    container.insertBefore(entry, container.firstChild);
    if (container.children.length > 50) container.removeChild(container.lastChild);
}

function clearLog() {
    $('logContainer').innerHTML = '';
    addLog('Günlük temizlendi', 'info');
}

// --- Gauge ---
function updateGauge(temp) {
    const pct = Math.min(Math.max((temp - 15) / 65, 0), 1);
    const offset = 251 - (pct * 251);
    const gauge = $('tempGauge');
    gauge.style.strokeDashoffset = offset;

    let color = '#00e676';
    if (temp >= TEMP_DANGER) color = '#ff1744';
    else if (temp >= TEMP_WARN) color = '#ffab00';
    gauge.style.stroke = color;
}

// --- Actuator UI ---
function updateActuator(id, active, level = '') {
    const el = $(id);
    el.classList.remove('active', 'warn', 'danger');
    if (active) {
        el.classList.add('active');
        if (level) el.classList.add(level);
    }
    const status = el.querySelector('.act-status');
    status.className = `act-status ${active ? 'on' : 'off'}`;
    status.textContent = active ? 'AÇIK' : 'KAPALI';
}

// --- Main Logic (runs every second) ---
function processWorker(w, idx) {
    const prevState = w.systemState;

    // Priority 1: Gas
    if (w.gasDetected) {
        w.fan = false; w.siren = true;
        w.ledG = false; w.ledY = false; w.ledR = true;
        w.systemState = 'GAS_ALERT';
        w.motionlessCount = 0;
    }
    // Priority 2: Man Down
    else if (!w.motionActive) {
        w.motionlessCount++;
        if (w.motionlessCount >= MOTION_LIMIT) {
            w.fan = false; w.siren = true;
            w.ledG = false; w.ledY = false; w.ledR = true;
            w.systemState = 'MAN_DOWN';
        }
    }
    // Priority 3: Medical Alert (Pulse)
    else if (w.pulse > PULSE_HIGH || w.pulse < PULSE_LOW) {
        w.motionlessCount = 0;
        w.fan = false; w.siren = true;
        w.ledG = false; w.ledY = false; w.ledR = true;
        w.systemState = 'MEDICAL_ALERT';
    }
    // Priority 4: Temperature
    else {
        w.motionlessCount = 0;
        if (w.temperature >= TEMP_DANGER) {
            w.fan = true; w.siren = true;
            w.ledG = false; w.ledY = false; w.ledR = true;
            w.systemState = 'DANGER';
        } else if (w.temperature >= TEMP_WARN) {
            w.fan = true; w.siren = false;
            w.ledG = false; w.ledY = true; w.ledR = false;
            w.systemState = 'WARNING';
        } else {
            w.fan = false; w.siren = false;
            w.ledG = true; w.ledY = false; w.ledR = false;
            w.systemState = 'SAFE';
        }
    }

    // Log state changes
    if (w.systemState !== prevState) {
        const messages = {
            'SAFE': [`✅ ${w.id} güvenli duruma döndü`, 'success'],
            'WARNING': [`⚠️ ${w.id} sıcaklık uyarısı!`, 'warning'],
            'DANGER': [`🔴 ${w.id} KRİTİK sıcaklık!`, 'danger'],
            'GAS_ALERT': [`🚨 ${w.id} GAZ SIZINTISI!`, 'danger'],
            'MAN_DOWN': [`🚨 ${w.id} HAREKETSİZ!`, 'danger'],
            'MEDICAL_ALERT': [`🫀 ${w.id} TIBBİ ACİL DURUM!`, 'danger']
        };
        const [msg, type] = messages[w.systemState];
        addLog(msg, type);
    }
    
    // Update Fleet Tab Dot
    const dots = document.querySelectorAll('.fleet-dot');
    const tabs = document.querySelectorAll('.fleet-tab');
    if (dots[idx]) {
        dots[idx].className = 'fleet-dot ' + (w.systemState === 'SAFE' ? 'green' : (w.systemState === 'WARNING' ? 'yellow' : 'red'));
        if (tabs[idx]) {
            tabs[idx].classList.toggle('danger', w.systemState !== 'SAFE' && w.systemState !== 'WARNING');
        }
    }
}

function tick() {
    let globalSiren = false;
    
    // Process all workers in the background
    fleetData.forEach((worker, i) => {
        processWorker(worker, i);
        if (worker.systemState !== 'SAFE' && worker.systemState !== 'WARNING') {
            globalSiren = true;
        }
    });

    state.siren = globalSiren; // Override the selected worker's siren state to trigger global siren if anyone is dying
    
    updateUI();
}

function updateUI() {
    // Temperature
    $('tempValue').textContent = `${state.temperature}°C`;
    $('tempValue').className = `sensor-value ${state.temperature >= TEMP_DANGER ? 'danger' : state.temperature >= TEMP_WARN ? 'warning' : ''}`;
    $('tempLabel').textContent = state.temperature >= TEMP_DANGER ? 'KRİTİK!' : state.temperature >= TEMP_WARN ? 'UYARI' : 'Normal';
    updateGauge(state.temperature);

    // Gas
    $('gasValue').textContent = state.gasDetected ? 'ALGILANDI!' : 'Temiz';
    $('gasValue').className = `sensor-value ${state.gasDetected ? 'danger' : ''}`;
    $('gasIcon').textContent = state.gasDetected ? '☠️' : '✅';
    $('gasText').textContent = state.gasDetected ? 'ZEHİRLİ GAZ ALGILANDI!' : 'Ortam Güvenli';
    $('gasIndicator').classList.toggle('active', state.gasDetected);

    // Motion
    $('motionValue').textContent = state.motionActive ? 'Aktif' : 'YOK!';
    $('motionValue').className = `sensor-value ${!state.motionActive ? 'danger' : ''}`;

    // Pulse
    $('pulseValue').textContent = `${state.pulse} BPM`;
    $('pulseValue').className = `sensor-value ${(state.pulse > PULSE_HIGH || state.pulse < PULSE_LOW) ? 'danger' : ''}`;
    $('motionIcon').textContent = state.motionActive ? '🏃' : '🧎';
    $('motionText').textContent = state.motionActive ? 'Personel Hareket Halinde' : 'HAREKET ALGILANMIYOR!';
    $('motionTimer').style.display = state.motionActive ? 'none' : 'block';
    $('motionCount').textContent = state.motionlessCount;

    // Actuators
    updateActuator('actFan', state.fan, state.systemState === 'DANGER' ? 'danger' : 'warn');
    updateActuator('actSiren', state.siren, 'danger');
    updateActuator('actLedG', state.ledG);
    updateActuator('actLedY', state.ledY, 'warn');
    updateActuator('actLedR', state.ledR, 'danger');

    // Fan spin animation
    $('fanIcon').classList.toggle('spinning', state.fan);

    // Worker card
    const badge = $('workerBadge');
    const labels = { SAFE: 'GÜVENLİ', WARNING: 'UYARI', DANGER: 'TEHLİKE', GAS_ALERT: 'GAZ ALARMI', MAN_DOWN: 'BAYILMA', MEDICAL_ALERT: 'TIBBİ ACİL' };
    badge.textContent = labels[state.systemState] || state.systemState;
    badge.className = `badge big ${state.systemState === 'SAFE' ? '' : state.systemState === 'WARNING' ? 'warning' : 'danger'}`;

    const avatar = $('workerAvatar');
    avatar.classList.toggle('danger', state.systemState !== 'SAFE' && state.systemState !== 'WARNING');

    // Alert box
    const alertBox = $('alertBox');
    if (state.systemState !== 'SAFE') {
        alertBox.style.display = 'flex';
        const alerts = {
            WARNING: ['⚠️', 'Vücut sıcaklığı yükseliyor. Soğutma sistemi aktif.'],
            DANGER: ['🔥', 'KRİTİK sıcaklık! Acil müdahale gerekli!'],
            GAS_ALERT: ['☠️', 'ZEHİRLİ GAZ SIZINTISI! Bölge tahliye edilmeli!'],
            MAN_DOWN: ['🆘', `Personel ${state.motionlessCount} saniyedir hareketsiz!`],
            MEDICAL_ALERT: ['🫀', `Anormal nabız ritmi (${state.pulse} BPM). Kurtarma ekibi gerekli!`]
        };
        const [icon, text] = alerts[state.systemState];
        $('alertIcon').textContent = icon;
        $('alertText').textContent = text;
    } else {
        alertBox.style.display = 'none';
    }

    // System status header
    const statusEl = $('systemStatus');
    if (state.systemState === 'SAFE') {
        statusEl.className = 'status-badge';
        statusEl.querySelector('span:last-child').textContent = 'SİSTEM AKTİF';
    } else {
        statusEl.className = 'status-badge danger';
        statusEl.querySelector('span:last-child').textContent = 'ALARM AKTİF';
    }

    // Topology SBC glow
    $('topoSbc').classList.toggle('active', state.systemState !== 'SAFE');
    // SBC connection dot
    const sbcDot = $('sbcDot');
    if (sbcDot) {
        sbcDot.className = state.systemState !== 'SAFE' ? 'conn-dot red' : 'conn-dot green';
    }

    // Update slider readouts
    $('tempSliderVal').textContent = state.temperature + '°C';
    $('pulseSliderVal').textContent = state.pulse;
    
    // Update fleet states & quick stats
    let safeCount = 0, warnCount = 0, dangerCount = 0;
    fleetData.forEach((w, i) => {
        const stEl = $('fleetState' + i);
        if (stEl) {
            const lb = { SAFE:'GÜVENLİ', WARNING:'UYARI', DANGER:'TEHLİKE', GAS_ALERT:'GAZ!', MAN_DOWN:'BAYILMA', MEDICAL_ALERT:'TIBBİ' };
            stEl.textContent = lb[w.systemState] || w.systemState;
            stEl.className = 'fleet-state ' + (w.systemState === 'SAFE' ? '' : w.systemState === 'WARNING' ? 'warning' : 'danger');
        }
        if (w.systemState === 'SAFE') safeCount++;
        else if (w.systemState === 'WARNING') warnCount++;
        else dangerCount++;
    });
    $('qsSafe').querySelector('.qs-num').textContent = safeCount;
    $('qsWarn').querySelector('.qs-num').textContent = warnCount;
    $('qsDanger').querySelector('.qs-num').textContent = dangerCount;
}

// --- Event Listeners ---
$('tempSlider').addEventListener('input', e => {
    state.temperature = parseInt(e.target.value);
});

$('pulseSlider').addEventListener('input', e => {
    state.pulse = parseInt(e.target.value);
});

$('gasToggle').addEventListener('change', e => {
    state.gasDetected = e.target.checked;
});

$('motionToggle').addEventListener('change', e => {
    state.motionActive = !e.target.checked;
    if (state.motionActive) state.motionlessCount = 0;
});

// --- Start ---
addLog('🛡️ Smart Guardian v2.0 sistemi başlatıldı', 'success');
addLog('Sensörler okunmaya başlandı...', 'info');

// --- Temperature History Chart ---
const tempHistory = [];
const MAX_HISTORY = 30;

function drawTempChart() {
    const canvas = $('tempChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    // Background
    ctx.fillStyle = '#1a2236';
    ctx.fillRect(0, 0, w, h);

    // Threshold lines
    const warnY = h - ((TEMP_WARN - 15) / 65) * h;
    const dangerY = h - ((TEMP_DANGER - 15) / 65) * h;

    ctx.strokeStyle = 'rgba(255,171,0,0.3)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(0, warnY); ctx.lineTo(w, warnY); ctx.stroke();

    ctx.strokeStyle = 'rgba(255,23,68,0.3)';
    ctx.beginPath(); ctx.moveTo(0, dangerY); ctx.lineTo(w, dangerY); ctx.stroke();
    ctx.setLineDash([]);

    if (tempHistory.length < 2) return;

    // Line
    ctx.beginPath();
    ctx.strokeStyle = '#00e676';
    ctx.lineWidth = 2;

    for (let i = 0; i < tempHistory.length; i++) {
        const x = (i / (MAX_HISTORY - 1)) * w;
        const y = h - ((tempHistory[i] - 15) / 65) * h;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);

        if (tempHistory[i] >= TEMP_DANGER) ctx.strokeStyle = '#ff1744';
        else if (tempHistory[i] >= TEMP_WARN) ctx.strokeStyle = '#ffab00';
        else ctx.strokeStyle = '#00e676';
    }
    ctx.stroke();

    // Gradient fill
    const lastX = ((tempHistory.length - 1) / (MAX_HISTORY - 1)) * w;
    const lastY = h - ((tempHistory[tempHistory.length - 1] - 15) / 65) * h;
    ctx.lineTo(lastX, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, 'rgba(0,230,118,0.15)');
    grad.addColorStop(1, 'rgba(0,230,118,0)');
    ctx.fillStyle = grad;
    ctx.fill();
}

// Hook chart into tick
let packetCounter = 0;
const origTick = tick;
tick = function() {
    origTick();
    tempHistory.push(state.temperature);
    if (tempHistory.length > MAX_HISTORY) tempHistory.shift();
    drawTempChart();
    packetCounter++;
    const pc = $('packetCount');
    if (pc) pc.textContent = '📦 ' + packetCounter + ' paket';
};

// --- Siren Audio (Web Audio API) ---
let audioCtx = null;
let sirenOsc = null;
let sirenGain = null;
let sirenPlaying = false;
let sirenInterval = null;

// Initialize AudioContext on first user interaction (browser policy)
function ensureAudioCtx() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

// Attach to any user click/touch to unlock audio
document.addEventListener('click', ensureAudioCtx, { once: false });
document.addEventListener('touchstart', ensureAudioCtx, { once: false });

function startSiren() {
    if (sirenPlaying) return;
    try {
        ensureAudioCtx();
        
        sirenOsc = audioCtx.createOscillator();
        sirenGain = audioCtx.createGain();
        sirenOsc.type = 'sawtooth';
        sirenGain.gain.value = 0.1;
        sirenOsc.connect(sirenGain);
        sirenGain.connect(audioCtx.destination);
        sirenOsc.start();
        sirenPlaying = true;
        
        // Siren sweep effect: oscillate frequency up and down
        let goingUp = true;
        sirenInterval = setInterval(() => {
            if (!sirenOsc) return;
            const now = audioCtx.currentTime;
            if (goingUp) {
                sirenOsc.frequency.linearRampToValueAtTime(880, now + 0.5);
            } else {
                sirenOsc.frequency.linearRampToValueAtTime(440, now + 0.5);
            }
            goingUp = !goingUp;
        }, 500);
    } catch(e) { console.warn('Siren error:', e); }
}

function stopSiren() {
    if (!sirenPlaying) return;
    try {
        if (sirenInterval) { clearInterval(sirenInterval); sirenInterval = null; }
        if (sirenOsc) { sirenOsc.stop(); sirenOsc.disconnect(); sirenOsc = null; }
        if (sirenGain) { sirenGain.disconnect(); sirenGain = null; }
        sirenPlaying = false;
    } catch(e) { sirenPlaying = false; }
}

// Hook siren into state
const origUpdateUI = updateUI;
updateUI = function() {
    origUpdateUI();
    if (state.siren) startSiren();
    else stopSiren();
};

// === PREMIUM FEATURES LOGIC ===

// 1. EKG Chart
const ekgData = Array(50).fill(0);
let ekgPhase = 0;
function drawEkg() {
    const canvas = $('ekgChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    
    ctx.fillStyle = '#000';
    ctx.fillRect(0,0,w,h);
    
    // Generate EKG beat based on BPM
    // 60fps frame delta is roughly 0.016 seconds
    ekgPhase += 0.016; 
    const beatInterval = 60.0 / state.pulse;
    if (ekgPhase > beatInterval) ekgPhase = 0;
    
    // Convert phase to a percentage of the beat interval
    const pct = ekgPhase / beatInterval;
    
    let y = 0;
    if (pct < 0.1) y = 0;
    else if (pct < 0.15) y = -8;   // P wave
    else if (pct < 0.2) y = 0;
    else if (pct < 0.22) y = 12;   // Q wave
    else if (pct < 0.25) y = -35;  // R wave
    else if (pct < 0.3) y = 15;    // S wave
    else if (pct < 0.35) y = 0;
    else if (pct < 0.45) y = -12;  // T wave
    else y = 0;
    
    // Add realistic noise and baseline wander
    y += (Math.random() - 0.5) * 3;
    if (state.systemState === 'MAN_DOWN') y = (Math.random() - 0.5) * 2; // Flatline
    
    ekgData.push(y);
    ekgData.shift();
    
    ctx.beginPath();
    ctx.strokeStyle = (state.pulse > PULSE_HIGH || state.pulse < PULSE_LOW || state.systemState === 'MAN_DOWN') ? '#ff1744' : '#00e676';
    ctx.lineWidth = 2;
    ctx.lineJoin = 'round';
    
    for (let i = 0; i < ekgData.length; i++) {
        const px = (i / (ekgData.length - 1)) * w;
        const py = (h/2) + ekgData[i];
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
    }
    ctx.stroke();
    
    requestAnimationFrame(drawEkg);
}
requestAnimationFrame(drawEkg);

// 2. AI Risk Score
function updateAIRisk() {
    let risk = 0;
    
    // Dinamik Risk Faktörleri Hesaplaması
    // 1. Sıcaklık Çarpanı (20C normal, 40C'de %30, 55C'de %50 risk)
    const tempRisk = Math.max(0, (state.temperature - 20) * 1.5);
    
    // 2. Kalp Ritmi Çarpanı (80 BPM normal. 150 BPM'de %56 risk, 40 BPM'de %32 risk)
    const pulseRisk = Math.abs(state.pulse - 80) * 0.8;
    
    // 3. Gaz ve Hareket Çarpanı
    const gasRisk = state.gasDetected ? 85 : 0;
    const motionRisk = !state.motionActive ? (10 + (state.motionlessCount * 5)) : 0;
    
    // 4. Doğal Dalgalanma (Gerçekçi görünüm için %0-3 arası anlık sapma)
    const noise = Math.random() * 3;
    
    risk = Math.floor(tempRisk + pulseRisk + gasRisk + motionRisk + noise);
    risk = Math.min(100, Math.max(0, risk));
    if (state.systemState === 'MAN_DOWN') risk = 100;
    
    const scoreEl = $('aiScoreText');
    const barEl = $('aiBar');
    const insightEl = $('aiInsight');
    const badgeEl = $('aiBadge');
    const ringEl = $('aiRing');
    
    if (scoreEl) scoreEl.textContent = risk;
    if (barEl) barEl.style.width = risk + '%';
    
    // Update ring SVG (circumference = 2 * PI * 52 = ~327)
    if (ringEl) {
        const offset = 327 - (risk / 100) * 327;
        ringEl.style.strokeDashoffset = offset;
    }
    
    // Update factor displays
    const fTemp = $('aiFTemp'), fPulse = $('aiFPulse'), fGas = $('aiFGas'), fMotion = $('aiFMotion');
    if (fTemp) fTemp.textContent = Math.round(tempRisk);
    if (fPulse) fPulse.textContent = Math.round(pulseRisk);
    if (fGas) fGas.textContent = Math.round(gasRisk);
    if (fMotion) fMotion.textContent = Math.round(motionRisk);
    
    if (risk >= 75) {
        scoreEl.className = 'ai-ring-label danger';
        barEl.style.background = 'var(--danger)';
        if (ringEl) ringEl.style.stroke = 'var(--danger)';
        
        let reason = "Kritik seviye anomaliler tespit edildi! ";
        if (state.gasDetected) reason += "Zehirli gaz mevcut.";
        else if (!state.motionActive) reason += "Personel bilincini kaybetmiş olabilir.";
        else if (state.pulse > 140) reason += "Aşırı kardiyak stres.";
        else if (state.temperature > 50) reason += "Ölümcül ısı stresi tehlikesi.";
        
        insightEl.textContent = reason;
        badgeEl.textContent = "%" + risk + " RİSK";
        badgeEl.className = 'badge danger';
    } else if (risk >= 40) {
        scoreEl.className = 'ai-ring-label warn';
        barEl.style.background = 'var(--warn)';
        if (ringEl) ringEl.style.stroke = 'var(--warn)';
        
        let reason = "Artan fizyolojik ve çevresel stres tespit edildi. ";
        if (state.temperature >= 40) reason += "Soğutma döngüsü yetersiz. ";
        if (state.pulse >= 110) reason += "Nabız normalin üzerinde.";
        
        insightEl.textContent = reason;
        badgeEl.textContent = "%" + risk + " RİSK";
        badgeEl.className = 'badge warning';
    } else {
        scoreEl.className = 'ai-ring-label safe';
        barEl.style.background = 'var(--accent)';
        if (ringEl) ringEl.style.stroke = 'var(--accent)';
        insightEl.textContent = "Sistem ve biyometrik veriler stabil. Önleyici bakım gereksinimi yok.";
        badgeEl.textContent = "%" + risk + " RİSK";
        badgeEl.className = 'badge';
    }
}

// 3. Minimap Radar
function updateMap() {
    const blip = $('workerBlip');
    const coords = $('coordsValue');
    if (!blip || !coords) return;
    
    // Move randomly if safe and moving
    if (state.systemState === 'SAFE' && state.motionActive) {
        state.mapX += (Math.random() - 0.5) * 4;
        state.mapY += (Math.random() - 0.5) * 4;
        state.mapX = Math.max(10, Math.min(90, state.mapX));
        state.mapY = Math.max(10, Math.min(90, state.mapY));
    }
    
    blip.style.left = state.mapX + '%';
    blip.style.top = state.mapY + '%';
    coords.textContent = `X:${Math.round(state.mapX)} Y:${Math.round(state.mapY)}`;
    
    blip.className = (state.systemState !== 'SAFE') ? 'radar-blip danger' : 'radar-blip';
}

// Hook AI and Map into tick
const oldTick = tick;
tick = function() {
    oldTick();
    updateAIRisk();
    updateMap();
};

// 4. CSV Export
function exportCSV() {
    const logs = Array.from(document.querySelectorAll('.log-entry')).map(entry => {
        return {
            time: entry.querySelector('.log-time').textContent,
            message: entry.querySelector('.log-msg').textContent,
            level: entry.classList[1] // info, warning, danger, success
        };
    });
    
    let csv = "Saat,Seviye,Mesaj,Sicaklik,Nabiz,Sistem_Durumu\n";
    logs.reverse().forEach(log => {
        csv += `${log.time},${log.level},"${log.message}",${state.temperature},${state.pulse},${state.systemState}\n`;
    });
    
    const blob = new Blob(["\ufeff" + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `SmartGuardian_Rapor_${new Date().getTime()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    addLog('CSV Raporu indirildi', 'success');
}

// === START SYSTEM ===
setInterval(() => tick(), 1000);
tick();

// === PREMIUM POLISH ===

// 5. Uptime Counter
let uptimeSeconds = 0;
setInterval(() => {
    uptimeSeconds++;
    const h = String(Math.floor(uptimeSeconds / 3600)).padStart(2, '0');
    const m = String(Math.floor((uptimeSeconds % 3600) / 60)).padStart(2, '0');
    const s = String(uptimeSeconds % 60).padStart(2, '0');
    const el = $('uptime');
    if (el) el.textContent = `${h}:${m}:${s}`;
}, 1000);

// 6. Notification Counter
let notifTotal = 0;
const origAddLog = addLog;
addLog = function(msg, type) {
    origAddLog(msg, type);
    if (type === 'danger' || type === 'warning') {
        notifTotal++;
        const el = $('notifCount');
        if (el) {
            el.textContent = notifTotal;
            el.className = 'notif-count';
        }
    }
};

// 7. Data Rate & Packet Counter (simulated)
let totalPackets = 0;
setInterval(() => {
    totalPackets += Math.floor(Math.random() * 5) + 1;
    const rate = (Math.random() * 2 + 0.5).toFixed(1);
    const pc = $('packetCount');
    const dr = $('dataRate');
    if (pc) pc.textContent = totalPackets;
    if (dr) dr.textContent = rate + ' KB/s';
}, 1000);

// 8. SBC Health Simulation
setInterval(() => {
    // CPU spikes during alerts
    const cpuBase = state.systemState === 'SAFE' ? 8 : 45;
    const cpu = Math.min(99, cpuBase + Math.floor(Math.random() * 15));
    const ram = 30 + Math.floor(Math.random() * 10);
    const net = 95 + Math.floor(Math.random() * 5);
    
    const cpuEl = $('hbCpu'), cpuVal = $('hbCpuVal');
    const ramEl = $('hbRam'), ramVal = $('hbRamVal');
    const netEl = $('hbNet'), netVal = $('hbNetVal');
    
    if (cpuEl) { cpuEl.style.width = cpu + '%'; cpuVal.textContent = cpu + '%'; }
    if (ramEl) { ramEl.style.width = ram + '%'; ramVal.textContent = ram + '%'; }
    if (netEl) { netEl.style.width = net + '%'; netVal.textContent = net + '%'; }
}, 2000);

// 9. Priority Engine Visualization
const origTick2 = tick;
tick = function() {
    origTick2();
    
    // Update priority engine
    const items = ['prio1','prio2','prio3','prio4'];
    items.forEach(id => {
        const el = $(id);
        if (el) el.classList.remove('active');
    });
    
    const prioGas = $('prioGas'), prioMotion = $('prioMotion'), prioPulse = $('prioPulse'), prioTemp = $('prioTemp');
    
    // Reset all
    [prioGas, prioMotion, prioPulse, prioTemp].forEach(el => {
        if (el) { el.textContent = '—'; el.className = 'prio-badge'; }
    });
    
    // Set active based on state
    if (state.systemState === 'GAS_ALERT') {
        $('prio1').classList.add('active');
        if (prioGas) { prioGas.textContent = 'TETİKLENDİ'; prioGas.className = 'prio-badge triggered'; }
    } else if (prioGas) { prioGas.textContent = 'TEMİZ'; prioGas.className = 'prio-badge ok'; }
    
    if (state.systemState === 'MAN_DOWN') {
        $('prio2').classList.add('active');
        if (prioMotion) { prioMotion.textContent = state.motionlessCount + 's'; prioMotion.className = 'prio-badge triggered'; }
    } else if (!state.motionActive && state.motionlessCount > 0) {
        if (prioMotion) { prioMotion.textContent = state.motionlessCount + 's'; prioMotion.className = 'prio-badge'; }
    } else if (prioMotion) { prioMotion.textContent = 'AKTİF'; prioMotion.className = 'prio-badge ok'; }
    
    if (state.systemState === 'MEDICAL_ALERT') {
        $('prio3').classList.add('active');
        if (prioPulse) { prioPulse.textContent = state.pulse + ' BPM'; prioPulse.className = 'prio-badge triggered'; }
    } else if (prioPulse) { prioPulse.textContent = state.pulse + ' BPM'; prioPulse.className = 'prio-badge ok'; }
    
    if (state.systemState === 'DANGER' || state.systemState === 'WARNING') {
        $('prio4').classList.add('active');
        if (prioTemp) { prioTemp.textContent = state.temperature + '°C'; prioTemp.className = 'prio-badge triggered'; }
    } else if (prioTemp) { prioTemp.textContent = state.temperature + '°C'; prioTemp.className = 'prio-badge ok'; }
    
    // Panel glow on danger
    const workerPanel = $('workerCard');
    if (workerPanel) {
        workerPanel.classList.toggle('glow-danger', state.systemState !== 'SAFE' && state.systemState !== 'WARNING');
    }
};
