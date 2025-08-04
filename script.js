function orderNow() {
  alert("Thank you for choosing Coffee Bliss! ☕ Your order will be ready soon.");
}

let total = 0;

function addToCart(item, price) {
  const cartItems = document.getElementById("cart-items");
  const li = document.createElement("li");
  li.textContent = `${item} - ₹${price}`;
  cartItems.appendChild(li);

  total += price;
  document.getElementById("total").textContent = total;
}

function submitForm(event) {
  event.preventDefault();
  alert("Thank you for contacting us! We’ll get back to you soon.");
}
