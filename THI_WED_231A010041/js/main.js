let secretNumber = newSecret();
let tries = 0;
let finished = false;

const input = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const resetBtn = document.getElementById('resetBtn');
const msg = document.getElementById('msg');
const err = document.getElementById('error');
const triesEl = document.getElementById('tries');
const confettiContainer = document.getElementById('confetti');

guessBtn.addEventListener('click', tryGuess);
input.addEventListener('keydown', e => { if (e.key === 'Enter') tryGuess(); });
resetBtn.addEventListener('click', resetGame);

function newSecret() {
    return Math.floor(Math.random() * 100) + 1;
}

function tryGuess() {
    if (finished) return;

    const raw = input.value.trim();
    if (raw === '') {
        showError("Vui lòng nhập một số từ 1 đến 100.");
        return;
    }

    const num = Number(raw);
    if (Number.isNaN(num) || !Number.isFinite(num)) {
        showError("Giá trị không hợp lệ.");
        return;
    }

    const guess = Math.floor(num);
    if (guess < 1 || guess > 100) {
        showError("Số phải nằm trong khoảng 1 - 100.");
        return;
    }

    clearError();
    tries++;
    triesEl.textContent = tries;

    if (guess === secretNumber) {
        msg.textContent = `Chính xác! Số đúng là ${secretNumber}. Bạn đoán trong ${tries} lần. 🎉`;
        input.disabled = true;
        guessBtn.disabled = true;
        finished = true;
        showConfetti();
    } else if (guess < secretNumber) {
        msg.textContent = "Quá thấp — hãy thử số lớn hơn.";
    } else {
        msg.textContent = "Quá cao — hãy thử số nhỏ hơn.";
    }
}

function showError(text) {
    err.textContent = text;
    msg.textContent = "";
}
function clearError() { err.textContent = ""; }

function resetGame() {
    secretNumber = newSecret();
    tries = 0;
    finished = false;
    triesEl.textContent = 0;
    input.value = "";
    input.disabled = false;
    guessBtn.disabled = false;
    msg.textContent = "";
    clearError();
    hideConfetti();
    input.focus();
}

/* CONFETTI */
function showConfetti() {
    confettiContainer.innerHTML = "";
    confettiContainer.classList.add("show");

    const colors = ['#ff595e','#ffca3a','#8ac926','#1982c4','#6a4c93','#ff7ab6'];
    const count = 90;
    const vw = window.innerWidth;

    for (let i = 0; i < count; i++) {
        const el = document.createElement("div");
        el.className = "confetti-piece";

        el.style.background = colors[Math.floor(Math.random() * colors.length)];
        el.style.left = Math.random() * vw + "px";

        const delay = (Math.random() * 0.8).toFixed(2) + "s";
        const duration = (1.6 + Math.random() * 1.2).toFixed(2) + "s";
        el.style.animationDelay = delay;
        el.style.animationDuration = duration;

        const w = 6 + Math.random() * 10;
        const h = 10 + Math.random() * 18;
        el.style.width = w + "px";
        el.style.height = h + "px";

        confettiContainer.appendChild(el);
    }

    setTimeout(hideConfetti, 4200);
}

function hideConfetti() {
    confettiContainer.classList.remove("show");
    confettiContainer.innerHTML = "";
}

input.focus();
