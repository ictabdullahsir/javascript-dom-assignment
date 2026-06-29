function randomHex() {
  return '#' + Math.floor(Math.random() * 0xFFFFFF).toString(16).padStart(6, '0');
}

function updateGradient() {
  const c1 = document.getElementById('color1').value;
  const c2 = document.getElementById('color2').value;
  const dir = document.getElementById('direction').value;
  const css = `linear-gradient(${dir}, ${c1}, ${c2})`;
  
  document.getElementById('preview').style.background = css;
  document.body.style.background = `linear-gradient(135deg, ${c1}33, ${c2}33)`;
  document.getElementById('cssCode').textContent = `background: ${css};`;
  document.getElementById('hex1').textContent = c1;
  document.getElementById('hex2').textContent = c2;
}

function randomGradient() {
  document.getElementById('color1').value = randomHex();
  document.getElementById('color2').value = randomHex();
  updateGradient();
}

function copyCode() {
  const code = document.getElementById('cssCode').textContent;
  navigator.clipboard.writeText(code).then(() => {
    const btn = document.querySelector('.copy');
    btn.textContent = '✅ Copied!';
    setTimeout(() => btn.textContent = '📋 Copy CSS', 1500);
  });
}

updateGradient();
