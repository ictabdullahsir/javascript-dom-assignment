let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let guesses = [];

function makeGuess() {
  const input = document.getElementById('guessInput');
  const guess = parseInt(input.value);
  const message = document.getElementById('message');

  if (!guess || guess < 1 || guess > 100) {
    message.textContent = 'Please enter a number between 1 and 100!';
    message.className = 'message high';
    return;
  }

  attempts++;
  guesses.push(guess);
  document.getElementById('attempts').textContent = attempts;

  const tag = document.createElement('span');
  tag.className = 'guess-tag';
  tag.textContent = guess;
  document.getElementById('history').appendChild(tag);

  if (guess < secretNumber) {
    message.textContent = '📈 Too Low! Try higher.';
    message.className = 'message low';
  } else if (guess > secretNumber) {
    message.textContent = '📉 Too High! Try lower.';
    message.className = 'message high';
  } else {
    message.textContent = `🎉 Correct! The number was ${secretNumber}! (${attempts} attempts)`;
    message.className = 'message correct';
    input.disabled = true;
    document.querySelector('.btn:not(.new-game)').disabled = true;
  }

  input.value = '';
  input.focus();
}

function newGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  guesses = [];
  document.getElementById('attempts').textContent = '0';
  document.getElementById('message').textContent = '';
  document.getElementById('message').className = 'message';
  document.getElementById('history').innerHTML = '';
  document.getElementById('guessInput').disabled = false;
  document.getElementById('guessInput').value = '';
  document.querySelector('.btn:not(.new-game)').disabled = false;
}

document.getElementById('guessInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') makeGuess();
});
