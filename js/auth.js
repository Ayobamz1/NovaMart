let users = JSON.parse(localStorage.getItem("users")) || [];

// SIGNUP ELEMENTS
let signupForm = document.getElementById("signup-form");
let signupMessage = document.getElementById("signup-message");

let signupPassword = document.getElementById("signup-password");
let confirmPassword = document.getElementById("confirm-password");

let toggleSignupPassword = document.getElementById("toggleSignupPassword");
let toggleConfirmPassword = document.getElementById("toggleConfirmPassword");

let signupBtn = document.getElementById("signup-btn");
let signupText = document.getElementById("signup-text");

// LOGIN ELEMENTS
let loginForm = document.getElementById("login-form");
let loginMessage = document.getElementById("login-message");

let loginEmail = document.getElementById("login-email");
let loginPassword = document.getElementById("login-password");

let togglePassword = document.getElementById("togglePassword");

let signinBtn = document.getElementById("signin-btn");
let signinText = document.getElementById("signin-text");

// SIGN UP FUNCTION
const signUp = () => {
  let fullname = document.getElementById("fullname").value.trim();
  let email = document
    .getElementById("signup-email")
    .value.trim()
    .toLowerCase();
  let password = signupPassword.value;
  let confirmPasswordValue = confirmPassword.value;

  signupMessage.textContent = "";

  if (password.length < 6) {
    signupMessage.textContent = "Password must contain at least 6 characters.";
    return;
  }

  if (password !== confirmPasswordValue) {
    signupMessage.textContent = "Passwords do not match.";
    return;
  }

  let existingUser = users.find((user) => {
    return user.email === email;
  });

  if (existingUser) {
    signupMessage.textContent = "This email is already registered.";
    return;
  }

  let newUser = {
    name: fullname,
    email: email,
    password: password,
  };

  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  // START LOADING
  signupBtn.disabled = true;
  signupBtn.classList.add("loading");
  signupText.textContent = "Creating account...";

  setTimeout(() => {
    window.location.href = "login.html";
  }, 3000);
};

// SHOW / HIDE SIGNUP PASSWORD
if (toggleSignupPassword) {
  toggleSignupPassword.onclick = () => {
    if (signupPassword.type === "password") {
      signupPassword.type = "text";
      toggleSignupPassword.textContent = "Hide";
    } else {
      signupPassword.type = "password";
      toggleSignupPassword.textContent = "Show";
    }
  };
}

// LOGIN FUNCTION
const signIn = () => {
  let emailValue = loginEmail.value.trim().toLowerCase();
  let passwordValue = loginPassword.value;

  loginMessage.textContent = "";

  if (emailValue === "" || passwordValue === "") {
    loginMessage.textContent = "Please enter your email and password.";
    return;
  }

  let foundUser = users.find((user) => {
    return user.email === emailValue && user.password === passwordValue;
  });

  if (!foundUser) {
    loginMessage.textContent = "Email or password is incorrect.";
    return;
  }

  let currentUser = {
    name: foundUser.name,
    email: foundUser.email,
  };

  localStorage.setItem("currentUser", JSON.stringify(currentUser));

  signinBtn.disabled = true;
  signinBtn.classList.add("loading");
  signinText.textContent = "Signing in...";

  setTimeout(() => {
    window.location.href = "index.html";
  }, 3000);
};

// SHOW / HIDE PASSWORD
if (togglePassword) {
  togglePassword.onclick = () => {
    if (loginPassword.type === "password") {
      loginPassword.type = "text";
      togglePassword.textContent = "Hide";
    } else {
      loginPassword.type = "password";
      togglePassword.textContent = "Show";
    }
  };
}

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
const logout = () => {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}

// const logout = () => {
//   localStorage.removeItem("currentUser");
//   window.location.replace("login.html")
// }

// LOGOUT BUTTON
let logoutBtn = document.getElementById("logout-btn");

if (logoutBtn) {
  logoutBtn.onclick = () => {
    logout();
  }
}

// const logoutBtn = document.getElementById("logout-btn");
// logoutBtn?.addEventListener("click", logout)


// PAGE PROTECTION
let currentUser = JSON.parse(localStorage.getItem("currentUser"));

let currentPage = window.location.pathname.split("/").pop();

if ((currentPage === "" || currentPage === "index.html" || currentPage === "cart.html") && !currentUser) {
  window.location.replace("login.html");
};

// USER GREETING
let userGreeting = document.getElementById("user-greeting");

if (userGreeting && currentUser) {
  userGreeting.textContent = `Welcome, ${currentUser.name}`;
};