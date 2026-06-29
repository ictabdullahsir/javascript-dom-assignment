let isVisible = false;

function togglePassword() {
  const input = document.getElementById('password');
  const eyeBtn = document.getElementById('eyeBtn');
  const checkbox = document.getElementById('showCheck');

  // Sync both toggle methods
  isVisible = !isVisible;
  checkbox.checked = isVisible;

  if (isVisible) {
    input.type = 'text';
    eyeBtn.textContent = '🙈';
  } else {
    input.type = 'password';
    eyeBtn.textContent = '👁️';
  }
}

// Checkbox syncs independently
document.getElementById('showCheck').addEventListener('change', function() {
  const input = document.getElementById('password');
  const eyeBtn = document.getElementById('eyeBtn');
  isVisible = this.checked;

  if (isVisible) {
    input.type = 'text';
    eyeBtn.textContent = '🙈';
  } else {
    input.type = 'password';
    eyeBtn.textContent = '👁️';
  }
});
