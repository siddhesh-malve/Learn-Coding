const form = document.getElementById("loginForm");

const correctEmail = "admin@gmail.com";
const correctPassword = "123456";

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  let emailError = document.getElementById("emailError");
  let passwordError = document.getElementById("passwordError");

  emailError.textContent = "";
  passwordError.textContent = "";

  // Validation
  if (!email) {
    emailError.textContent = "Email is required";
    return;
  }

  if (!email.includes("@")) {
    emailError.textContent = "Enter valid email";
    return;
  }

  if (!password) {
    passwordError.textContent = "Password is required";
    return;
  }

  if (password.length < 6) {
    passwordError.textContent = "Minimum 6 characters required";
    return;
  }

  // Auth check
  if (email === correctEmail && password === correctPassword) {
    window.location.href = "clinic-profile.html";
  } else {
    passwordError.textContent = "Invalid credentials";
  }
});

form.addEventListener("submit", function (e) {
  e.preventDefault(); // VERY IMPORTANT
  window.location.href = "clinic-profile.html";
});