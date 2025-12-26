let timerInterval = null;
let timerStartTime = 0;
let timerElapsedTime = 0;
let timerIsRunning = false;
let timerLaps = [];
let timerLastLapTime = 0;

const timerDisplay = document.getElementById('timer-display');
const timerStartBtn = document.getElementById('timer-start');
const timerStopBtn = document.getElementById('timer-stop');
const timerLapBtn = document.getElementById('timer-lap');
const timerResetBtn = document.getElementById('timer-reset');
const timerLapsList = document.getElementById('timer-laps-list');

// Converts milliseconds to formatted time string in HH:MM:SS:MS format
function formatTime(milliseconds) {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const ms = Math.floor((milliseconds % 1000) / 10);
    
    const formattedHours = String(hours).padStart(2, '0');
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(seconds).padStart(2, '0');
    const formattedMs = String(ms).padStart(2, '0');
    
    return `${formattedHours}:${formattedMinutes}:${formattedSeconds}:${formattedMs}`;
}

// Updates the stopwatch display with current elapsed time
function updateDisplay() {
    const currentTime = Date.now();
    const elapsed = timerElapsedTime + (currentTime - timerStartTime);
    timerDisplay.textContent = formatTime(elapsed);
}

// Starts the stopwatch timer and begins counting elapsed time
function startTimer() {
    if (timerIsRunning) {
        return;
    }
    
    timerStartBtn.classList.add('loading');
    timerStartBtn.disabled = true;
    
    setTimeout(function() {
        timerIsRunning = true;
        timerStartTime = Date.now();
        
        timerInterval = setInterval(updateDisplay, 10);
        
        timerStartBtn.classList.remove('loading');
        timerStartBtn.disabled = true;
        timerStopBtn.disabled = false;
        timerLapBtn.disabled = false;
    }, 300);
}

// Stops the stopwatch timer and preserves the elapsed time
function stopTimer() {
    if (!timerIsRunning) {
        return;
    }
    
    timerStopBtn.classList.add('loading');
    timerStopBtn.disabled = true;
    
    setTimeout(function() {
        clearInterval(timerInterval);
        timerElapsedTime += Date.now() - timerStartTime;
        timerIsRunning = false;
        
        timerStopBtn.classList.remove('loading');
        timerStartBtn.disabled = false;
        timerStopBtn.disabled = true;
        timerLapBtn.disabled = true;
    }, 300);
}

// Records a lap time while the stopwatch continues running
function recordLap() {
    if (!timerIsRunning) {
        return;
    }
    
    timerLapBtn.classList.add('loading');
    timerLapBtn.disabled = true;
    
    setTimeout(function() {
        const currentTime = Date.now();
        const totalElapsed = timerElapsedTime + (currentTime - timerStartTime);
        const lapTime = totalElapsed - timerLastLapTime;
        
        timerLaps.push({
            lapNumber: timerLaps.length + 1,
            lapTime: lapTime,
            totalTime: totalElapsed
        });
        
        timerLastLapTime = totalElapsed;
        displayLaps();
        
        timerLapBtn.classList.remove('loading');
        timerLapBtn.disabled = false;
    }, 300);
}

// Displays all recorded laps in the lap list
function displayLaps() {
    timerLapsList.innerHTML = '';
    
    if (timerLaps.length === 0) {
        return;
    }
    
    for (let i = timerLaps.length - 1; i >= 0; i--) {
        const lap = timerLaps[i];
        const lapItem = document.createElement('div');
        lapItem.className = 'timer-lap-item';
        
        const lapNumber = document.createElement('span');
        lapNumber.className = 'timer-lap-number';
        lapNumber.textContent = 'Lap ' + lap.lapNumber;
        
        const lapTime = document.createElement('span');
        lapTime.className = 'timer-lap-time';
        lapTime.textContent = formatTime(lap.lapTime);
        
        lapItem.appendChild(lapNumber);
        lapItem.appendChild(lapTime);
        timerLapsList.appendChild(lapItem);
    }
}

// Resets the stopwatch to zero and clears all timer values
function resetTimer() {
    timerResetBtn.classList.add('loading');
    timerResetBtn.disabled = true;
    
    setTimeout(function() {
        clearInterval(timerInterval);
        timerIsRunning = false;
        timerElapsedTime = 0;
        timerStartTime = 0;
        timerLastLapTime = 0;
        timerLaps = [];
        timerDisplay.textContent = '00:00:00:00';
        displayLaps();
        
        timerResetBtn.classList.remove('loading');
        timerResetBtn.disabled = false;
        timerStartBtn.disabled = false;
        timerStopBtn.disabled = true;
        timerLapBtn.disabled = true;
    }, 300);
}

timerStartBtn.addEventListener('click', startTimer);
timerStopBtn.addEventListener('click', stopTimer);
timerLapBtn.addEventListener('click', recordLap);
timerResetBtn.addEventListener('click', resetTimer);
