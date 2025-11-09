// --- DOM Elements ---
const timeDisplay = document.getElementById('time-display');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const modeButtons = document.querySelectorAll('.mode-btn');
const alarmSound = document.getElementById('alarm-sound');
const progressRing = document.getElementById('progress-ring-fg');

// --- SVG Circle Calculation ---
const radius = progressRing.r.baseVal.value;
const circumference = 2 * Math.PI * radius;
progressRing.style.strokeDasharray = `${circumference} ${circumference}`;
progressRing.style.strokeDashoffset = circumference;

// --- Timer State ---
let timer;
let totalTime; // The initial time for the current mode in seconds
let remainingTime; // The time left in seconds
let isRunning = false;

// --- Functions ---

/**
 * Updates the time display, page title, and progress ring.
 */
function updateDisplay() {
    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;
    const displayString = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    
    timeDisplay.textContent = displayString;
    document.title = `${displayString} - Pomodoro Timer`;

    // Update progress ring
    const progress = (totalTime - remainingTime) / totalTime;
    const offset = circumference * (1 - progress);
    progressRing.style.strokeDashoffset = offset;
}

/**
 * The main countdown logic, called every second.
 */
function countdown() {
    if (remainingTime > 0) {
        remainingTime--;
        updateDisplay();
    } else {
        clearInterval(timer);
        isRunning = false;
        alarmSound.play();
        // Optional: Automatically switch to the next mode
    }
}

/**
 * Starts the timer.
 */
function startTimer() {
    if (!isRunning && remainingTime > 0) {
        isRunning = true;
        timer = setInterval(countdown, 1000);
    }
}

/**
 * Pauses the timer.
 */
function pauseTimer() {
    clearInterval(timer);
    isRunning = false;
}

/**
 * Resets the timer to the current mode's total time.
 */
function resetTimer() {
    pauseTimer();
    remainingTime = totalTime;
    updateDisplay();
}

/**
 * Switches the timer mode (Pomodoro, Short Break, Long Break).
 * @param {Event} e - The click event from the mode button.
 */
function switchMode(e) {
    resetTimer();
    modeButtons.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');

    const timeInMinutes = parseInt(e.target.dataset.time);
    totalTime = timeInMinutes * 60;
    remainingTime = totalTime;
    updateDisplay();
}

// --- Event Listeners ---
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);
modeButtons.forEach(button => button.addEventListener('click', switchMode));

// --- Initial Setup ---
// Set the initial mode to Pomodoro when the page loads
const initialTime = parseInt(document.querySelector('.mode-btn.active').dataset.time);
totalTime = initialTime * 60;
remainingTime = totalTime;
updateDisplay();