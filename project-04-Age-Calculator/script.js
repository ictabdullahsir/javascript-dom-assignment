function calculateAge() {
  const dobInput = document.getElementById('dob').value;
  const result = document.getElementById('result');

  if (!dobInput) {
    result.textContent = 'Please enter your date of birth!';
    result.style.color = '#ff6b6b';
    return;
  }

  const dob = new Date(dobInput);
  const today = new Date();

  if (dob > today) {
    result.textContent = 'Date of birth cannot be in the future!';
    result.style.color = '#ff6b6b';
    return;
  }

  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();
  let days = today.getDate() - dob.getDate();

  if (days < 0) {
    months--;
    days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }

  result.style.color = '#e94560';
  result.innerHTML = `Your Age: <strong>${years} Years</strong>
    <div class="details">${months} Months & ${days} Days</div>`;
}
