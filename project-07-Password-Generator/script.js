function updateLength() {
  const len = document.getElementById('length').value;
  document.getElementById('lengthVal').textContent = len;
}

function generatePassword() {
  const length = parseInt(document.getElementById('length').value);
  const useUpper = document.getElementById('upper').checked;
  const useLower = document.getElementById('lower').checked;
  const useNumbers = document.getElementById('numbers').checked;
  const useSymbols = document.getElementById('symbols').checked;

  let chars = '';
  if (useUpper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (useLower) chars += 'abcdefghijklmnopqrstuvwxyz';
  if (useNumbers) chars += '0123456789';
  if (useSymbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';

  if (!chars) {
    document.getElementById('password').textContent = 'Select at least one option!';
    return;
  }

  let password = '';
  for (let i = 0; i < length; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }

  document.getElementById('password').textContent = password;
  showStrength(password, useUpper, useLower, useNumbers, useSymbols);
}

function showStrength(pass, upper, lower, num, sym) {
  let score = 0;
  if (pass.length >= 12) score++;
  if (pass.length >= 16) score++;
  if (upper) score++;
  if (lower) score++;
  if (num) score++;
  if (sym) score++;

  const fill = document.getElementById('strengthFill');
  const label = document.getElementById('strengthLabel');
  const levels = [
    { pct: '25%', color: '#ff4757', text: 'Weak' },
    { pct: '50%', color: '#ffa502', text: 'Fair' },
    { pct: '75%', color: '#eccc68', text: 'Good' },
    { pct: '100%', color: '#2ed573', text: 'Strong' },
  ];
  const level = levels[Math.min(Math.floor(score / 1.5), 3)];
  fill.style.width = level.pct;
  fill.style.background = level.color;
  label.textContent = `Strength: ${level.text}`;
}

function copyPassword() {
  const pwd = document.getElementById('password').textContent;
  navigator.clipboard.writeText(pwd).then(() => {
    const btn = document.querySelector('.copy-btn');
    btn.textContent = '✅';
    setTimeout(() => btn.textContent = '📋', 1500);
  });
}

generatePassword();
