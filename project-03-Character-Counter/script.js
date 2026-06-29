const textArea = document.getElementById('textArea');

textArea.addEventListener('input', updateCounts);

function updateCounts() {
  const text = textArea.value;
  
  // Character count
  document.getElementById('charCount').textContent = text.length;
  
  // Word count
  const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
  document.getElementById('wordCount').textContent = words;
  
  // Line count
  const lines = text === '' ? 0 : text.split('\n').length;
  document.getElementById('lineCount').textContent = lines;
}

function clearText() {
  textArea.value = '';
  updateCounts();
}
