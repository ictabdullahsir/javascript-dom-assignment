let interval = null;
let elapsed = 0;
let running = false;

function startStop() {
  const btn = document.getElementById('startBtn');
  if (!running) {
    running = true;
    btn.textContent = '⏸ Stop';
    btn.classList.add('running');
    const startTime = Date.now() - elapsed;
    interval = setInterval(() => {
      elapsed = Date.now() - startTime;
      updateDisplay();
    }, 10);
  } else {
    running = false;
    btn.textContent = '▶ Start';
    btn.classList.remove('running');
    clearInterval(interval);
  }
}

function resetTimer() {
  running = false;
  clearInterval(interval);
  elapsed = 0;
  const btn = document.getElementById('startBtn');
  btn.textContent = '▶ Start';
  btn.classList.remove('running');
  updateDisplay();
}

function updateDisplay() {
  const totalSeconds = Math.floor(elapsed / 1000);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  const ms = Math.floor((elapsed % 1000) / 10);
  document.getElementById('minutes').textContent = String(mins).padStart(2, '0');
  document.getElementById('seconds').textContent = String(secs).padStart(2, '0');
  document.getElementById('millis').textContent = String(ms).padStart(2, '0');
}
