const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm");

// add listeners
nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
passwordInput.addEventListener("input", validatePassword);
confirmInput.addEventListener("input", validateConfirm);

// Validation 

function validateName() {
  if (nameInput.value.trim() === "") {
    setError(nameInput, "Enter Name");
  } else {
    setSuccess(nameInput);
  }
}

function validateEmail() {
  if (!emailInput.value.includes("@")) {
    setError(emailInput, "Invalid email");
  } else {
    setSuccess(emailInput);
  }
}

function validatePassword() {
  const value = passwordInput.value;

  if (value.length < 6) {
    setError(passwordInput, "Min 6 characters");
  }else {
    setSuccess(passwordInput);
  }
}

function validateConfirm() {
  if (confirmInput.value !== passwordInput.value) {
    setError(confirmInput, "Password not match");
  } else {
    setSuccess(confirmInput);
  }
}

// functions

function setError(input, message) {
  const parent = input.parentElement;
  const small = parent.querySelector("small");

  input.classList.add("error");
  input.classList.remove("success");

  small.textContent = message;
}

function setSuccess(input) {
  const parent = input.parentElement;
  const small = parent.querySelector("small");

  input.classList.add("success");
  input.classList.remove("error");

  small.textContent = "";
}