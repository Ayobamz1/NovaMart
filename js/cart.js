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
     
        <div class="quantity-controls">
            <button onclick="decreaseQuantity(${item.id})">−</button>
            <span>${item.quantity}</span>
            <button onclick="increaseQuantity(${item.id})">+</button>
        </div>
            <p>Item Total: ₦${itemTotal.toLocaleString()}</p>

            <button onclick="removeItem(${item.id})">Remove Item</button>
        </div>
    </div>`;
    });
  }
};

displayCart();

const increaseQuantity = (productId) => {
    let selectedItem = cart.find((item) => {
        return item.id === productId;
    })

    selectedItem.quantity += 1;

    localStorage.setItem("cart", JSON.stringify(cart))
    displayCart()
}

const decreaseQuantity = (productId) => {
    let selectedItem = cart.find((item) => {
        return item.id === productId
    })

    if (selectedItem.quantity > 1) {
        selectedItem.quantity -=1;
    }

    localStorage.setItem("cart", JSON.stringify(cart))
    displayCart()
}

const removeItem = (productId) => {
    let remove = cart.findIndex(item => {
        return item.id = productId;
    })

    cart.splice(remove, 1);

    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}