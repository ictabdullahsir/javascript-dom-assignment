let count = 0;
const display = document.getElementById('counter');

function updateDisplay() {
  display.textContent = count;
  display.className = 'counter-display';
  if (count > 0) display.classList.add('positive');
  else if (count < 0) display.classList.add('negative');
}

function increment() {
  count++;
  updateDisplay();
}

function decrement() {
  count--;
  updateDisplay();
}

function reset() {
  count = 0;
  updateDisplay();
}
