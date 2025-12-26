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

// CONVERT lang yung time sa hours, mins, seconds, milliseconds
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

// dito yung pag update ng display realtime para mag iba iba yung time parang umaaandar
function updateDisplay() {
    const currentTime = Date.now();
    const elapsed = timerElapsedTime + (currentTime - timerStartTime);
    timerDisplay.textContent = formatTime(elapsed);
}

// dito namn yung function para mag start ung stopwatch pag clinick start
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

// dito namn yung sa pag click ng stop button mag sstop yung stopwatch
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

// dito namn yung pag clinick yung lap button mag rererecord or masesave yung lap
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

// after marecord dito namn mag didisplay yung lap sa website para makita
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

// dito namn is yung reset pag clinick yung reset marereset stopwatch babalik lahat sa 0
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
