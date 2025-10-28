// login.js
document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  // Dummy validation (Replace with Firebase/Auth in real apps)
  if (email === 'abc@gmail.com' && password === 'password123') {
    alert('Login successful!');
    window.location.href = 'index.html';
  } else {
    alert('Invalid email or password.');
  }
});
