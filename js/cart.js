let cart = JSON.parse(localStorage.getItem("cart")) || [];

let cartItems = document.getElementById("cart-items");
let emptyCart = document.getElementById("empty-cart");
let cartCount = document.getElementById("cart-count");

const displayCart = () => {
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    emptyCart.style.display = "block";
  } else {
    emptyCart.style.display = "none";

    cart.forEach((item) => {
      let itemTotal = item.price * item.quantity;
      cartItems.innerHTML += `
    <div class="product-card">
        <div class="product-image">
            <img src="${item.image}" alt="${item.name}" />
        </div>
        <div class="product-info">
            <h3>${item.name}</h3>
            <p class="product-price">₦${item.price.toLocaleString()}</p>
            <p class="product-quantity">Quantity: ${item.quantity}</p>
            <p>Item Total: ₦${itemTotal.toLocaleString()}</p>

            <button onclick="removeItem(${item.id})">Remove Item</button>
        </div>
    </div>`;
    });
  }
};

displayCart();