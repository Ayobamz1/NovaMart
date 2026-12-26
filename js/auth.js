// GET REGISTERED USERS
let users = JSON.parse(localStorage.getItem("users")) || [];

// SIGNUP ELEMENTS
let signupForm = document.getElementById("signup-form");
let signupMessage = document.getElementById("signup-message");

// LOGIN ELEMENTS
let loginForm = document.getElementById("login-form");
let loginMessage = document.getElementById("login-message");

// SIGN UP

if (signupForm) {
  signupForm.onsubmit = (event) => {
    event.preventDefault();

    let fullname = document.getElementById("fullname").value.trim();
    let email = document
      .getElementById("signup-email")
      .value.trim()
      .toLowerCase();
    let password = document.getElementById("signup-password").value;
    let confirmPassword = document.getElementById("confirm-password").value;

    if (password.length < 6) {
      signupMessage.textContent =
        "Password must contain at least 6 characters.";
      return;
    }

    if (password !== confirmPassword) {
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

    signupMessage.textContent = "Account created successfully!";

    signupForm.reset();

    window.location.href = "login.html";
  };
}

// LOG IN
if (loginForm) {
  loginForm.onsubmit = (event) => {
    event.preventDefault();

    let email = document
      .getElementById("login-email")
      .value.trim()
      .toLowerCase();
    let password = document.getElementById("login-password").value;

    let selectedUser = users.find((user) => {
      return user.email === email && user.password === password;
    });

    if (!selectedUser) {
      loginMessage.textContent = "Incorrect email or password.";
      return;
    }

    let currentUser = {
      name: selectedUser.name,
      email: selectedUser.email,
    };

    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    window.location.href = "index.html";
  };
}

// LOG OUT
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}
