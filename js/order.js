function order(product, price) {
  localStorage.setItem("product", product);
  localStorage.setItem("price", price);
  alert("Product Added to Cart");
  window.location.href = "payment.html";
}
