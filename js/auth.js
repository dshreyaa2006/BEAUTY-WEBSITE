/* REGISTER FUNCTION */
function registerUser(e) {
  e.preventDefault();

  const user = document.getElementById("regUser").value;
  const pass = document.getElementById("regPass").value;

  localStorage.setItem("username", user);
  localStorage.setItem("password", pass);

  alert("Registration Successful! Please Login.");
  window.location.href = "sign_in.html";
}

/* LOGIN FUNCTION */
function login(e) {
  e.preventDefault();

  const loginUser = document.getElementById("username").value;
  const loginPass = document.getElementById("password").value;

  const storedUser = localStorage.getItem("username");
  const storedPass = localStorage.getItem("password");

  if (loginUser === storedUser && loginPass === storedPass) {
    alert("Login Successfully");
    window.location.href = "product.html";
  } else {
    alert("Invalid Username or Password");
  }
}
