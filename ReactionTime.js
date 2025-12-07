const startBtn = document.getElementById('startBtn');
const againBtn = document.getElementById('againBtn');
const resetBtn = document.getElementById('resetBtn');
const homeBtn = document.getElementById('homeBtn');

const statusEl = document.getElementById('status');
const lastTimeEl = document.getElementById('lastTime');
const bestTimeEl = document.getElementById('bestTime');

const target = document.getElementById('target');
const prompt = document.getElementById('prompt');

let timeoutId = null;
let startTime = 0;
let waiting = false;
let started = false;
let best = Number(localStorage.getItem('reaction_best') || 0);

bestTimeEl.textContent = best > 0 ? best : '-';

function randDelay(min = 1000, max = 3500) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function setStatus(text) {
    statusEl.textContent = text;
}

function toReady() {
    // new round
    target.className = 'target ready';
    prompt.textContent = 'กด "เริ่ม" เพื่อเล่น';
    setStatus('พร้อม');
    waiting = false;
    started = false;
    clearTimeout(timeoutId);
}

function startRound() {
    target.className = 'target wait';
    prompt.textContent = 'รอ...';
    setStatus('รอสัญญาณ...');
    waiting = true;
    started = false;

    // random delay 
    const delay = randDelay(1200, 3000);
    timeoutId = setTimeout(() => {
        target.className = 'target go';
        prompt.textContent = 'กดตอนนี้!';
        setStatus('ไป!');
        startTime = performance.now();
        started = true;
        waiting = false;
    }, delay);
}

function falseStart() {

    clearTimeout(timeoutId);
    target.className = 'target false';
    prompt.textContent = 'กดเร็วเกินไป!';
    setStatus('False Start ⚠️');
    waiting = false;
    started = false;
    setTimeout(toReady, 900);
}

function finishRound() {
    const reaction = Math.round(performance.now() - startTime);
    lastTimeEl.textContent = reaction;
    setStatus('สำเร็จ ✅ ' + reaction + ' ms');

    if (best === 0 || reaction < best) {
        best = reaction;
        localStorage.setItem('reaction_best', best);
        bestTimeEl.textContent = best;
    }


    target.className = 'target ready';
    prompt.textContent = reaction + ' ms';
    started = false;
    waiting = false;
}

target.addEventListener('click', () => {
    if (waiting && !started) {
        falseStart();
        return;
    }

    if (started) {
        finishRound();
        return;
    }

    if (!waiting && !started) {
        startRound();
    }
});

startBtn.addEventListener('click', () => {
    if (!waiting && !started) {
        startRound();
    }
});

againBtn.addEventListener('click', () => {
    clearTimeout(timeoutId);
    startRound();
});

resetBtn.addEventListener('click', () => {
    localStorage.removeItem('reaction_best');
    best = 0;
    bestTimeEl.textContent = '-';
    setStatus('สถิติถูกรีเซ็ต');
});

homeBtn.addEventListener('click', () => {
    window.location.href = 'index.html';
});

toReady();