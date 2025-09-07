// This handles switching from login form to signup form
function showSignupForm() {
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');

  loginForm.style.display = 'none';
  signupForm.style.display = 'block';
}

// Attach the click event to the "Sign Up" link
document.addEventListener('DOMContentLoaded', () => {
  const signupLink = document.querySelector('#login-form .link a');
  signupLink.addEventListener('click', showSignupForm);
});
