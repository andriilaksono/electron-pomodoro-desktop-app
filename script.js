let timer = null
let minutes = 15
let seconds = 0
let isRunning = false
let enteredTime = null
let currentMode = 'focus' 
let bellSound = new Audio('assets/bell.mp3')

function updateDisplay() {
    const timerElement = document.getElementById('timer')
    timerElement.textContent = formatTime(minutes, seconds)
}

function formatTime(minutes, seconds) {
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

function startTimer() {
    if (timer) clearInterval(timer)
    timer = setInterval(updateTimer, 1000)
}

function updateTimer() {
    if (minutes === 0 && seconds === 0) {
        clearInterval(timer)
        playBellAndSwitchMode()
        return
    }
    if (seconds > 0) {
        seconds--
    } else {
        seconds = 59
        minutes--
    }
    updateDisplay()
}

function togglePauseResume() {
    const button = document.querySelector('.control-buttons button')
    if (!isRunning) {
        isRunning = true
        button.textContent = 'Pause'
        startTimer()
    } else {
        isRunning = false
        button.textContent = 'Resume'
        clearInterval(timer)
    }
}

function restartTimer() {
    clearInterval(timer)
    minutes = enteredTime || (currentMode === 'focus' ? 15 : 5)
    seconds = 0
    isRunning = false
    const startButton = document.querySelector('.control-buttons button')
    startButton.textContent = 'Start'
    updateDisplay()
}


function switchMode(mode) {
    currentMode = mode
    const focusTitle = document.getElementById('focusMode')
    const breakTitle = document.getElementById('breakMode')
    
    const bodyElement = document.body; 

    if (mode === 'focus') {
        focusTitle.classList.add('active')
        breakTitle.classList.remove('active')
        minutes = 15
        bodyElement.classList.remove('break-mode'); 
    } else {
        breakTitle.classList.add('active')
        focusTitle.classList.remove('active')
        minutes = 5
        bodyElement.classList.add('break-mode'); 
    }

    seconds = 0
    isRunning = false
    clearInterval(timer)
    document.querySelector('.control-buttons button').textContent = 'Start'
    updateDisplay()
    buildTimeMenu()
}

function toggleTimeMenu() {
    const menu = document.getElementById('timeMenu')
    if (menu.classList.contains('hidden')) {
        buildTimeMenu()
    }
    menu.classList.toggle('hidden')
}

function buildTimeMenu() {
    const menu = document.getElementById('timeMenu')
    menu.innerHTML = ''
    const times = currentMode === 'focus' ? [15, 25, 45] : [5, 10, 15]
    times.forEach(min => {
        const btn = document.createElement('button')
        btn.textContent = `${min} Minutes`
        btn.onclick = () => setTime(min)
        menu.appendChild(btn)
    })
}

function setTime(mins) {
    enteredTime = mins
    minutes = enteredTime
    seconds = 0
    isRunning = false
    clearInterval(timer)
    document.querySelector('.control-buttons button').textContent = 'Start'
    updateDisplay()
    document.getElementById('timeMenu').classList.add('hidden')
}

function playBellAndSwitchMode() {
    bellSound.currentTime = 0
    bellSound.play().catch(error => {
        console.error("Gagal memutar suara:", error)
    });

    setTimeout(() => {
        bellSound.pause()
        bellSound.currentTime = 0
    }, 3000)

    if (currentMode === 'focus') {
        switchMode('break')
    } else {
        switchMode('focus')
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateDisplay();
});