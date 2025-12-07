const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const homeBtn = document.getElementById("homeBtn");

const imgEl = document.getElementById("emotionImg");
const statusEl = document.getElementById("status");
const scoreEl = document.getElementById("score");
const bestEl = document.getElementById("best");
const choicesBox = document.getElementById("choices");

let score = 0;
let best = Number(localStorage.getItem("emotion_best") || 0);
bestEl.textContent = best;

const emotions = [
    { emotion: "ดีใจ", folder: "images/happy/", count: 5 },
    { emotion: "เศร้า", folder: "images/sad/", count: 3 },
    { emotion: "โกรธ", folder: "images/angry/", count: 3 },
    { emotion: "กลัว", folder: "images/fear/", count: 3 },
    { emotion: "ประหลาดใจ", folder: "images/surprise/", count: 3 }
];

let current = null;

// ชันสุ่มรูปภายในโฟลเดอร์
function getRandomImage(folder, count) {
    const index = Math.floor(Math.random() * count) + 1; // 1 → count
    return `${folder}${index}.jpg`;
}

function startGame() {
    score = 0;
    scoreEl.textContent = score;
    nextQuestion();
}

function nextQuestion() {
    current = emotions[Math.floor(Math.random() * emotions.length)];

    imgEl.src = getRandomImage(current.folder, current.count);

    statusEl.textContent = "เลือกอารมณ์จากตัวเลือก";
    choicesBox.innerHTML = "";

    //  สุ่มตัวเลือก
    let shuffled = emotions
        .map(e => e.emotion)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);

    if (!shuffled.includes(current.emotion))
        shuffled[0] = current.emotion;

    shuffled.sort(() => Math.random() - 0.5);

    shuffled.forEach(text => {
        let btn = document.createElement("button");
        btn.className = "choice-btn";
        btn.textContent = text;
        btn.onclick = () => checkAnswer(text);
        choicesBox.appendChild(btn);
    });
}

function checkAnswer(choice) {
    if (choice === current.emotion) {
        statusEl.textContent = "ถูกต้อง! 🎉";
        score++;
        scoreEl.textContent = score;

        if (score > best) {
            best = score;
            localStorage.setItem("emotion_best", best);
            bestEl.textContent = best;
        }

        setTimeout(nextQuestion, 700);
    } else {
        statusEl.textContent = "ผิด! 😢 คะแนนเริ่มใหม่";
        score = 0;
        scoreEl.textContent = score;
        setTimeout(nextQuestion, 800);
    }
}

startBtn.onclick = startGame;
resetBtn.onclick = () => {
    localStorage.removeItem("emotion_best");
    best = 0;
    bestEl.textContent = 0;
};
homeBtn.onclick = () => window.location.href = "index.html";