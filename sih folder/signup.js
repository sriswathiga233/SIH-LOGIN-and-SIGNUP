d// This handles switching from signup form to login form
function showLoginForm() {
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');

  loginForm.style.display = 'block';
  signupForm.style.display = 'none';
}

// Attach the click event to the "Login" link
document.addEventListener('DOMContentLoaded', () => {
  const loginLink = document.querySelector('#signup-form .link a');
  loginLink.addEventListener('click', showLoginForm);
});
