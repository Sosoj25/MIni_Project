const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');
const homeBtn = document.getElementById('homeBtn');

const display = document.getElementById('display');
const statusEl = document.getElementById('status');
const targetInput = document.getElementById('targetInput');
const lastDiffEl = document.getElementById('lastDiff');
const bestScoreEl = document.getElementById('bestScore');
const showTimeEl = document.getElementById('showTime');

let startTime = 0;
let running = false;
let rafId = null;
let elapsed = 0;

// load best (smallest difference) จาก localStorage
let best = Number(localStorage.getItem('timing_best') || 0);
bestScoreEl.textContent = best > 0 ? best.toFixed(3) : '-';

function setStatus(t) { statusEl.textContent = t; }

function formatSec(s) { return s.toFixed(3) + ' s'; }

// แสดงเวลาขณะทำงาน
function tick() {
    elapsed = (performance.now() - startTime) / 1000;
    display.textContent = formatSec(elapsed);
    showTimeEl.textContent = elapsed.toFixed(3);
    rafId = requestAnimationFrame(tick);
}

// เริ่มเกม
startBtn.addEventListener('click', () => {
    if (running) return;
    // อ่านเป้าหมาย
    const target = Number(targetInput.value);
    if (!target || target <= 0) {
        alert('กรุณากรอกเป้าหมายเป็นตัวเลขบวก (วินาที)');
        return;
    }

    startTime = performance.now();
    running = true;
    startBtn.disabled = true;
    stopBtn.disabled = false;
    targetInput.disabled = true;
    setStatus('กำลังนับเวลา... ⏳');

    // เริ่มแสดงเวลาจริง
    display.textContent = formatSec(0);
    showTimeEl.textContent = '0.000';
    rafId = requestAnimationFrame(tick);
});

// หยุดและคำนวณผล
stopBtn.addEventListener('click', () => {
    if (!running) return;
    running = false;
    cancelAnimationFrame(rafId);
    stopBtn.disabled = true;
    startBtn.disabled = false;
    targetInput.disabled = false;

    // คำนวณผล
    const target = Number(targetInput.value);
    const finalTime = elapsed; // วินาที
    const diff = Math.abs(finalTime - target);
    lastDiffEl.textContent = diff.toFixed(3);

    setStatus('หยุดแล้ว — ความต่าง: ' + diff.toFixed(3) + ' s');

    // อัปเดต best (น้อยกว่าดีกว่า)
    if (best === 0 || diff < best) {
        best = diff;
        localStorage.setItem('timing_best', best);
        bestScoreEl.textContent = best.toFixed(3);
        setStatus('ใหม่! สถิติที่ดีที่สุด 🎉 ความต่าง: ' + diff.toFixed(3) + ' s');
    }

    // แสดงผลใน display
    display.textContent = finalTime.toFixed(3) + ' s';
    showTimeEl.textContent = finalTime.toFixed(3);
});

// รีเซ็ตสถิติ
resetBtn.addEventListener('click', () => {
    if (confirm('ต้องการรีเซ็ตสถิติ (Best) จริงหรือไม่?')) {
        localStorage.removeItem('timing_best');
        best = 0;
        bestScoreEl.textContent = '-';
        setStatus('สถิติถูกรีเซ็ต');
    }
});

homeBtn.addEventListener('click', () => {
    window.location.href = 'index.html';
});

// เริ่มต้นค่าเริ่มต้น
display.textContent = '0.000 s';
setStatus('พร้อมเล่น');
stopBtn.disabled = true;