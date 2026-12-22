document.getElementById('registration').addEventListener('submit', function (event) {
  event.preventDefault();
  const name = new FormData(this).get('name');
  document.getElementById('message').textContent = `Thank you, ${name}! Your sample registration is complete.`;
  this.reset();
});