const quotes = [
  { text: "The only way to do great work is to love what you do.", author: "— Steve Jobs" },
  { text: "In the middle of every difficulty lies opportunity.", author: "— Albert Einstein" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "— Confucius" },
  { text: "Life is what happens when you're busy making other plans.", author: "— John Lennon" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "— Eleanor Roosevelt" },
  { text: "Success is not final, failure is not fatal: It is the courage to continue that counts.", author: "— Winston Churchill" },
  { text: "Believe you can and you're halfway there.", author: "— Theodore Roosevelt" },
  { text: "You miss 100% of the shots you don't take.", author: "— Wayne Gretzky" },
];

let lastIndex = -1;

function showQuote() {
  let index;
  do { index = Math.floor(Math.random() * quotes.length); } while (index === lastIndex);
  lastIndex = index;

  const q = quotes[index];
  document.getElementById('quoteText').textContent = q.text;
  document.getElementById('quoteAuthor').textContent = q.author;
}

showQuote();
