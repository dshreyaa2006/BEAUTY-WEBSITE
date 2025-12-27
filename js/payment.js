function pay(e) {
  e.preventDefault();
  alert("Payment Successful! Thank you 💖");
  localStorage.clear();
  window.location.href = "index.html";
}
