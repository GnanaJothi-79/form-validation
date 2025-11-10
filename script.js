const form = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const strengthBar = document.getElementById("strength");

form.addEventListener("submit", e => {
  e.preventDefault();
  validateForm();
});

// ✅ Real-time validation
nameInput.addEventListener("input", () => validateName());
emailInput.addEventListener("input", () => validateEmail());
passwordInput.addEventListener("input", () => {
  validatePassword();
  checkStrength(passwordInput.value);
});
confirmPasswordInput.addEventListener("input", () => validateConfirmPassword());

function showError(input, message) {
  const error = input.nextElementSibling;
  error.textContent = message;
  input.style.borderColor = "red";
}

function clearError(input) {
  const error = input.nextElementSibling;
  error.textContent = "";
  input.style.borderColor = "green";
}

// --- Validation Functions ---
function validateName() {
  const name = nameInput.value.trim();
  if (name.length < 3) showError(nameInput, "Name must be at least 3 characters");
  else clearError(nameInput);
}

function validateEmail() {
  const email = emailInput.value.trim();
  const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!pattern.test(email)) showError(emailInput, "Invalid email format");
  else clearError(emailInput);
}

function validatePassword() {
  const password = passwordInput.value;
  if (password.length < 6) showError(passwordInput, "Password must be at least 6 characters");
  else clearError(passwordInput);
}

function validateConfirmPassword() {
  if (confirmPasswordInput.value !== passwordInput.value)
    showError(confirmPasswordInput, "Passwords do not match");
  else clearError(confirmPasswordInput);
}

function validateForm() {
  validateName();
  validateEmail();
  validatePassword();
  validateConfirmPassword();

  const errors = document.querySelectorAll(".error");
  const hasError = Array.from(errors).some(e => e.textContent !== "");

  if (!hasError) {
    alert("✅ Registration successful!");
    form.reset();
    strengthBar.style.width = "0";
  }
}

// --- Password Strength Indicator ---
function checkStrength(password) {
  let strength = 0;
  if (password.length > 5) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  strengthBar.style.width = `${strength * 25}%`;

  if (strength === 0) strengthBar.style.background = "transparent";
  else if (strength <= 2) strengthBar.style.background = "red";
  else if (strength === 3) strengthBar.style.background = "orange";
  else strengthBar.style.background = "green";
}
