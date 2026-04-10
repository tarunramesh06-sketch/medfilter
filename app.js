document.getElementById('predictorForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const results = document.getElementById('results');
  results.hidden = false;
  results.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.getElementById('emailForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const btn = this.querySelector('button');
  btn.textContent = 'You\'re on the list!';
  btn.disabled = true;
  this.querySelector('input').disabled = true;
});
