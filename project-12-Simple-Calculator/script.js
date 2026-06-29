function calculate(operation) {
  const n1 = parseFloat(document.getElementById('num1').value);
  const n2 = parseFloat(document.getElementById('num2').value);
  const result = document.getElementById('result');

  if (isNaN(n1) || isNaN(n2)) {
    result.textContent = 'Please enter both numbers!';
    result.className = 'result error';
    return;
  }

  let answer, symbol;
  switch (operation) {
    case 'add': answer = n1 + n2; symbol = '+'; break;
    case 'sub': answer = n1 - n2; symbol = '−'; break;
    case 'mul': answer = n1 * n2; symbol = '×'; break;
    case 'div':
      if (n2 === 0) {
        result.textContent = 'Cannot divide by zero!';
        result.className = 'result error';
        return;
      }
      answer = n1 / n2; symbol = '÷'; break;
  }

  result.textContent = `${n1} ${symbol} ${n2} = ${parseFloat(answer.toFixed(6))}`;
  result.className = 'result has-value';
}
