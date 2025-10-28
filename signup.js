// signup.js
document.getElementById('signupForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  // Dummy signup logic (store in localStorage for demo purposes)
  localStorage.setItem('user', JSON.stringify({ name, email, password }));
  alert('Signup successful! You can now login.');
  window.location.href = 'login.html';
});
