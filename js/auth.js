
// GET REGISTERED USERS
let users = JSON.parse(localStorage.getItem("users")) || [];

// SIGNUP ELEMENTS
let signupForm = document.getElementById("signup-form");
let signupMessage = document.getElementById("signup-message");

// LOGIN ELEMENTS
let loginForm = document.getElementById("login-form");
let loginMessage = document.getElementById("login-message");

let loginEmail = document.getElementById("login-email");
let loginPassword = document.getElementById("login-password");

// SIGN UP FUNCTION
const signUp = () => {
  let fullname = document.getElementById("fullname").value.trim();
  let email = document.getElementById("signup-email").value.trim().toLowerCase();
  let password = document.getElementById("signup-password").value;
  let confirmPassword = document.getElementById("confirm-password").value;

  if (password.length < 6) {
    signupMessage.textContent = "Password must contain at least 6 characters.";
    return;
  }

  if (password !== confirmPassword) {
    signupMessage.textContent = "Passwords do not match.";
    return;
  }

  let existingUser = users.find(function (user) {
    return user.email === email;
  });

  if (existingUser) {
    signupMessage.textContent = "This email is already registered.";
    return;
  }

  let newUser = {
    name: fullname,
    email: email,
    password: password
  };

  users.push(newUser);

  localStorage.setItem("users", JSON.stringify(users));

  signupMessage.textContent = "Account created successfully!";

  signupForm.reset();

  window.location.href = "login.html";
};

// LOGIN FUNCTION
const signIn = () => {
  let emailValue = loginEmail.value.trim().toLowerCase();
  let passwordValue = loginPassword.value;

  if (emailValue === "" || passwordValue === "") {
    loginMessage.textContent = "Please enter your email and password.";
    return;
  }

  let foundUser = users.find(function (user) {
    return user.email === emailValue && user.password === passwordValue;
  });

  if (!foundUser) {
    loginMessage.textContent = "Email or password is incorrect.";
    return;
  }

  let currentUser = {
    name: foundUser.name,
    email: foundUser.email
  };

  localStorage.setItem("currentUser", JSON.stringify(currentUser));

  window.location.href = "index.html";
};

// CONNECT FORMS
if (signupForm) {
  signupForm.onsubmit = (event) => {
    event.preventDefault();
    signUp();
  };
}

if (loginForm) {
  loginForm.onsubmit = (event) => {
    event.preventDefault();
    signIn();
  };
}

// LOG OUT
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}
