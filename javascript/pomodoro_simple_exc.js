// ============================
// 1. STATE, MODE, CONFIG
// ============================
const STATE = {
  IDLE: 'idle',
  RUNNING: 'running',
  PAUSE: 'pause',
  OVERTIME : 'overtime'
};

const MODE = {
  IDLE : 'idle',
  WORK : 'work',
  SHORT : 'short',
  LONG : 'long'
};
const DURATIONS = {
  [MODE.WORK] : 0.1 * 60,
  [MODE.SHORT] : 5 * 60,
  [MODE.LONG] : 15 * 60
};

// ============================
// 3. RUNTIME VARIABLES
// ============================
let duration = 0.1 * 60;
let remaining = duration;

let interval = null;
let beepInterval = null;
let countUpInterval = null;

let timerState = STATE.IDLE; 
let currentMode = MODE.IDLE;

let workCount = 0;

// DOM ELEMENTS
const timerLabel = document.getElementById('timer');
const startBtn = document.getElementById('start');
const pauseBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');
const modeWork = document.getElementById('work');
const modeShort = document.getElementById('shortBreak');
const modeLong = document.getElementById('longBreak');
const totalCount = document.getElementById('doneCount');
const beepSound = document.getElementById('beepSound');


// FUNCTIONS
// UPDATE DISPLAY FUNCTION
function updateDisplay(seconds = remaining) {
  const isNegatif = seconds < 0;
  const absSeconds = Math.abs(seconds);
  const minutes = Math.floor(absSeconds / 60).toString().padStart(2, '0');
  const secs = (absSeconds % 60).toString().padStart(2, '0');
  timerLabel.textContent = (isNegatif ? '-' : '') + `${minutes}:${secs}`;
}

// START TIMER FUNCTION
function startTimer() {
  if (interval) return;

  interval = setInterval(() => {
    remaining--
    updateDisplay();

    if(remaining <= 0) {
      handleTimerFinish()
    }
  },1000)
}

// START COUNT UP FUNCTION 
function startCountUp() {
  let countUp = 0;
  countUpInterval = setInterval(() => {
    countUp++;
    remaining = -countUp;
    updateDisplay(remaining);
  },1000)
}

function handleTimerFinish() {
  stopAllIntervals();

  if (currentMode === MODE.WORK) {
    workCount++;
    totalCount.textContent = workCount;
  }

  beepInterval = setInterval(() => beepSound.play(), 1000);

  timerState = STATE.OVERTIME;
  startCountUp();
}


// 7. MODE SELECTION
// ============================
function setMode(mode) {
  if (timerState !== STATE.IDLE) return;

  currentMode = mode;
  duration = DURATIONS[mode];
  remaining = duration;

  updateDisplay();
}

// STOP ALL INTERVALS FUNCTION 
function stopAllIntervals() {
  clearInterval(interval);
  clearInterval(beepInterval);
  clearInterval(countUpInterval);

  interval = beepInterval = countUpInterval = null;
}

// EVENTS MODE
modeWork.addEventListener('click', () => setMode(MODE.WORK));
modeShort.addEventListener('click', () => setMode(MODE.SHORT));
modeLong.addEventListener('click', () => setMode(MODE.LONG));


// EVENTS MAIN
startBtn.addEventListener('click', () => {
  if (timerState !== STATE.IDLE) return;
  if (currentMode == MODE.IDLE) return;

  timerState = STATE.RUNNING;
  startTimer()
})

pauseBtn.addEventListener('click', () => {
  if (timerState == STATE.RUNNING) {
    // pause
    timerState = STATE.PAUSE;
    pauseBtn.textContent = 'resume';
    stopAllIntervals()
    return;
  }
  if (timerState == STATE.PAUSE) {
    // resume
    timerState = STATE.RUNNING;
    pauseBtn.textContent = 'pause';
    startTimer()
  }
})

resetBtn.addEventListener('click', () => {
  stopAllIntervals();
  timerState = STATE.IDLE;
  currentMode = MODE.IDLE;
  remaining = duration;

  pauseBtn.textContent = 'pause';
  updateDisplay(remaining)
})

updateDisplay();

// akan melakukan perubahan cara penulisan code menjadi lebih efektif dan elegen