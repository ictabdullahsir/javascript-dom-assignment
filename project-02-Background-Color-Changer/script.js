function randomHex() {
  return '#' + Math.floor(Math.random() * 0xFFFFFF).toString(16).padStart(6, '0');
}

function changeColor() {
  const color = randomHex();
  document.body.style.background = color;
  document.getElementById('colorBox').style.background = color;
  document.getElementById('colorCode').textContent = color.toUpperCase();
}

// Set initial random color
changeColor();
