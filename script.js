// -------- Password Show/Hide --------
const togglePassword = document.querySelector('.toggle-password');
const passwordInput = document.getElementById('password');

togglePassword.addEventListener('click', () => {
  const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
  passwordInput.setAttribute('type', type);
  togglePassword.textContent = type === 'password' ? '👁️' : '🙈';
});

// -------- Form Submission Simulation --------
const loginForm = document.getElementById('loginForm');
const loginMessage = document.getElementById('login-message');

loginForm.addEventListener('submit', (e) => {
  e.preventDefault(); // prevent page reload

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  const role = document.getElementById('role').value;

  // Simple validation
  if (email === "" || password === "") {
    loginMessage.textContent = "Please fill in all fields!";
    loginMessage.style.color = "red";
    loginMessage.style.display = "block";
    return;
  }

  // Simulate login success
  loginMessage.textContent = `Login Successful! Welcome, ${role}`;
  loginMessage.style.color = "green";
  loginMessage.style.display = "block";

  // Optional: hide message after 3 seconds
  setTimeout(() => {
    loginMessage.style.display = "none";
  }, 3000);

  // Optionally, reset form
  // loginForm.reset();
});
