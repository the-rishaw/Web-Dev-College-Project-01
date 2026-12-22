const first = document.getElementById('num1');
const second = document.getElementById('num2');
const output = document.getElementById('result');
document.querySelectorAll('button[data-op]').forEach(button => {
  button.addEventListener('click', () => {
    if (first.value === '' || second.value === '') { output.textContent = 'Please enter both numbers.'; return; }
    const a = Number(first.value), b = Number(second.value);
    let answer;
    switch (button.dataset.op) {
      case 'add': answer = a + b; break;
      case 'subtract': answer = a - b; break;
      case 'multiply': answer = a * b; break;
      case 'divide':
        if (b === 0) { output.textContent = 'Cannot divide by zero.'; return; }
        answer = a / b; break;
    }
    output.textContent = `Result: ${answer}`;
  });
});