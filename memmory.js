const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const strictBtn = document.getElementById("strictBtn");
const resetBtn = document.getElementById("resetBtn");
const homeBtn = document.getElementById("homeBtn");

const tiles = Array.from(document.querySelectorAll(".tile"));
const board = document.getElementById("board");

const statusEl = document.getElementById("status");
const levelEl = document.getElementById("level");
const roundEl = document.getElementById("round");
const highscoreEl = document.getElementById("highscore");

let sequence = [];
let index = 0;
let round = 0;
let strict = false;
let playing = false;

let highscore = Number(localStorage.getItem("mem_highscore") || 0);
highscoreEl.textContent = highscore;

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function flash(id) {
    const tile = tiles[id];
    tile.classList.add("flash");
    setTimeout(() => tile.classList.remove("flash"), 280);
}

async function playSequence() {
    board.classList.add("disabled");
    await sleep(500);

    for (const id of sequence) {
        flash(id);
        await sleep(550);
    }

    board.classList.remove("disabled");
}

function resetGame() {
    sequence = [];
    index = 0;
    round = 0;
    levelEl.textContent = 0;
    roundEl.textContent = 0;
    statusEl.textContent = "พร้อมเล่น";
    playing = false;
}

function endGame(msg) {
    statusEl.textContent = msg;
    playing = false;

    if (round > highscore) {
        highscore = round;
        localStorage.setItem("mem_highscore", highscore);
        highscoreEl.textContent = highscore;
    }
}

function nextRound() {
    round++;
    index = 0;

    levelEl.textContent = round;
    roundEl.textContent = round;

    sequence.push(Math.floor(Math.random() * 4));

    statusEl.textContent = "กำลังแสดงลำดับ...";
    playing = false;

    playSequence().then(() => {
        playing = true;
        statusEl.textContent = "กรุณากดทำซ้ำ";
    });
}

tiles.forEach(tile => {
    tile.addEventListener("click", () => {

        if (!playing) return;

        const id = Number(tile.dataset.id);

        tile.classList.add("bounce");
        setTimeout(() => tile.classList.remove("bounce"), 250);

        flash(id);

        if (id === sequence[index]) {
            index++;

            if (index >= sequence.length) {
                statusEl.textContent = "ถูกต้อง!";
                setTimeout(nextRound, 700);
            }

        } else {
            if (strict) {
                endGame("ผิด (เข้มงวด)");
            } else {
                statusEl.textContent = "ผิด! ระบบจะแสดงใหม่";
                index = 0;
                playing = false;

                setTimeout(() => {
                    playSequence().then(() => {
                        statusEl.textContent = "ลองอีกครั้ง";
                        playing = true;
                    });
                }, 700);
            }
        }

    });
});

startBtn.addEventListener("click", () => {
    if (sequence.length === 0) {
        resetGame();
        nextRound();
    }
});

restartBtn.addEventListener("click", resetGame);

strictBtn.addEventListener("click", () => {
    strict = !strict;
    strictBtn.textContent = "โหมดยาก: " + (strict ? "เปิด" : "ปิด");
});

resetBtn.addEventListener("click", () => {
    localStorage.removeItem("mem_highscore");
    highscore = 0;
    highscoreEl.textContent = 0;
});

homeBtn.addEventListener("click", () => {
    window.location.href = "index.html";
});