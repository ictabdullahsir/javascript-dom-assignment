function calculate() {
  const bangla = parseFloat(document.getElementById('bangla').value);
  const english = parseFloat(document.getElementById('english').value);
  const math = parseFloat(document.getElementById('math').value);
  const result = document.getElementById('result');

  if (isNaN(bangla) || isNaN(english) || isNaN(math)) {
    alert('Please enter marks for all subjects!');
    return;
  }
  if ([bangla, english, math].some(m => m < 0 || m > 100)) {
    alert('Marks must be between 0 and 100!');
    return;
  }

  const total = bangla + english + math;
  const average = total / 3;

  let grade, gradeClass;
  if (average >= 80) { grade = 'A+'; gradeClass = 'aplus'; }
  else if (average >= 70) { grade = 'A'; gradeClass = 'a'; }
  else if (average >= 60) { grade = 'B'; gradeClass = 'b'; }
  else if (average >= 50) { grade = 'C'; gradeClass = 'c'; }
  else { grade = 'F (Fail)'; gradeClass = 'fail'; }

  result.className = 'result show';
  result.innerHTML = `
    <div class="result-row"><span class="label">Total Marks</span><span class="value">${total} / 300</span></div>
    <div class="result-row"><span class="label">Average Marks</span><span class="value">${average.toFixed(2)}</span></div>
    <div class="result-row grade-row"><span class="label">Grade</span><span class="value ${gradeClass}">${grade}</span></div>
  `;
}
