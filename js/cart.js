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
  <div class="cart-item">

    <div class="cart-product">
      <img src="${item.image}" alt="${item.name}">

      <div class="cart-product-info">
        <h3>${item.name}</h3>
        <p>${item.category || ""}</p>
        <button onclick="removeItem(${item.id})">
          Remove
        </button>
      </div>
    </div>

    <div class="cart-price">
      ₦${item.price.toLocaleString()}
    </div>

    <div class="quantity-controls">
      <button onclick="decreaseQuantity(${item.id})">−</button>
      <span>${item.quantity}</span>
      <button onclick="increaseQuantity(${item.id})">+</button>
    </div>

    <div class="cart-item-total">
      ₦${itemTotal.toLocaleString()}
    </div>

  </div>
`;
    });
  }
};

displayCart();

const increaseQuantity = (productId) => {
  let selectedItem = cart.find((item) => {
    return item.id === productId;
  });

  selectedItem.quantity += 1;

  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
};

const decreaseQuantity = (productId) => {
  let selectedItem = cart.find((item) => {
    return item.id === productId;
  });

  if (selectedItem.quantity > 1) {
    selectedItem.quantity -= 1;
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
};

const removeItem = (productId) => {
  let removeIndex = cart.findIndex((item) => {
    return item.id === productId;
  });

  cart.splice(removeIndex, 1);

  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
};
