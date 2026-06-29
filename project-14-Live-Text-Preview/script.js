function updatePreview() {
  const text = document.getElementById('textInput').value;
  const preview = document.getElementById('preview');
  const meta = document.getElementById('meta');

  if (text.trim() === '') {
    preview.textContent = 'Type Something...';
    preview.className = 'preview placeholder';
  } else {
    preview.textContent = text;
    preview.className = 'preview';
  }

  const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
  meta.textContent = `${text.length} characters · ${words} words`;
}
