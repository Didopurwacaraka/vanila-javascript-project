let duration = 0.1 * 60;
let remaining = duration;
let interval = null;
let beepInterval = null;
let countUpInterval = null;
let stateTimer = 'idle'; 
let currentMode = 'idle';
let workCount = 0;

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
      stopAllIntervals();
      beepInterval = setInterval(() => {
        beepSound.play();
      },1000)

      if (currentMode === 'work') {
        workCount++
        totalCount.textContent = workCount;
      }
      stateTimer = 'idle';
      startCountUp();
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

// MODES FUNCTIONS
// WORK MODE FUNCTION
function workMode() {
  if (currentMode !== 'idle') return;
  currentMode = 'work';
  duration = 0.1 * 60;
  remaining = duration;
  updateDisplay(remaining);
  stateTimer = 'idle';
}

// SHORT MODE FUNCTION
function shortMode() {
  if (currentMode !== 'idle') return;
  currentMode = 'short';
  duration = 5 * 60;
  remaining = duration;
  updateDisplay(remaining);
  stateTimer = 'idle';
}

// LONG MODE FUNCTION
function longMode() {
  if (currentMode !== 'idle') return;
  currentMode = 'long';
  duration = 15 * 60;
  remaining = duration;
  updateDisplay(remaining);
  stateTimer = 'idle';
}

// STOP ALL INTERVALS FUNCTION 
function stopAllIntervals() {
  clearInterval(interval);
  clearInterval(beepInterval);
  clearInterval(countUpInterval);

  interval = beepInterval = countUpInterval = null;
}

// EVENTS MODE
modeWork.addEventListener('click', workMode);
modeShort.addEventListener('click', shortMode);
modeLong.addEventListener('click', longMode);


// EVENTS MAIN
startBtn.addEventListener('click', () => {
  if (stateTimer !== 'idle') return;
  if (currentMode == 'idle') return;

  stateTimer = 'running';
  startTimer()
})

pauseBtn.addEventListener('click', () => {
  if (stateTimer == 'running') {
    // pause
    stateTimer = 'pause';
    pauseBtn.textContent = 'resume';
    stopAllIntervals()
    return;
  }
  if (stateTimer == 'pause') {
    // resume
    stateTimer = 'running';
    pauseBtn.textContent = 'pause';
    startTimer()
  }
})

resetBtn.addEventListener('click', () => {
  stopAllIntervals();
  stateTimer = 'idle';
  remaining = duration;
  pauseBtn.textContent = 'pause';
  updateDisplay(remaining)
})

// akan melakukan perubahan cara penulisan code menjadi lebih efektif dan elegen