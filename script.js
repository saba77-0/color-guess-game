const MODE_COUNTS = {
  easy: 3,
  medium: 6,
  hard: 9
};

let currentMode = 'hard';
let lives = 3;
let score = 0;
let colors = [];
let pickedColor = '';
let roundOver = false;

const livesEl = document.getElementById('lives-count');
const scoreEl = document.getElementById('score-count');
const targetRgbEl = document.getElementById('target-rgb');
const statusMsgEl = document.getElementById('status-msg');
const gridEl = document.getElementById('color-grid');
const modalEl = document.getElementById('reset-modal');

function randomRgb() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

function generateColors(count) {
  return Array.from({ length: count }, () => randomRgb());
}

function updateHud() {
  livesEl.textContent = lives;
  scoreEl.textContent = score;
  targetRgbEl.textContent = pickedColor;
}

function setActiveModeButton() {
  document.querySelectorAll('[data-mode]').forEach((btn) => {
    btn.classList.toggle('active-mode', btn.dataset.mode === currentMode);
  });
}

function startRound() {
  roundOver = false;
  statusMsgEl.textContent = '';
  const count = MODE_COUNTS[currentMode];
  colors = generateColors(count);
  pickedColor = colors[Math.floor(Math.random() * colors.length)];
  updateHud();
  renderGrid();
}

function renderGrid() {
  gridEl.innerHTML = '';

  colors.forEach((color) => {
    const box = document.createElement('div');
    box.className = 'color-box';
    box.style.backgroundColor = color;

    box.addEventListener('click', () => {
      if (roundOver || box.classList.contains('disabled')) return;

      if (color === pickedColor) {
        score += 10;
        roundOver = true;
        statusMsgEl.textContent = 'Correct! +10';
        updateHud();
        revealAllColors(color);
        setTimeout(startRound, 900);
      } else {
        lives -= 1;
        score -= 5;
        box.classList.add('disabled');
        statusMsgEl.textContent = 'Wrong! -5';
        updateHud();

        if (lives <= 0) {
          roundOver = true;
          statusMsgEl.textContent = 'Game Over! Starting new game...';
          revealAllColors(pickedColor);
          setTimeout(resetGameState, 1300);
        }
      }
    });

    gridEl.appendChild(box);
  });
}

function revealAllColors(winnerColor) {
  document.querySelectorAll('.color-box').forEach((box) => {
    box.classList.remove('disabled');
    box.style.backgroundColor = winnerColor;
  });
}

function swapSquares() {
  for (let i = colors.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [colors[i], colors[j]] = [colors[j], colors[i]];
  }
  renderGrid();
}

function resetGameState() {
  lives = 3;
  score = 0;
  startRound();
}

document.querySelectorAll('[data-mode]').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentMode = btn.dataset.mode;
    setActiveModeButton();
    startRound();
  });
});

document.getElementById('swap-btn').addEventListener('click', swapSquares);

document.getElementById('reset-btn').addEventListener('click', () => {
  modalEl.classList.add('open');
});

document.getElementById('cancel-reset').addEventListener('click', () => {
  modalEl.classList.remove('open');
});

document.getElementById('confirm-reset').addEventListener('click', () => {
  modalEl.classList.remove('open');
  resetGameState();
});

setActiveModeButton();
startRound();