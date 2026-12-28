let activeAccount = JSON.parse(localStorage.getItem("currentUser"));
let cartStorageKey = "cart_" + activeAccount.email;
let cart = JSON.parse(localStorage.getItem(cartStorageKey)) || [];

let cartItems = document.getElementById("cart-items");
let emptyCart = document.getElementById("empty-cart");
let cartCount = document.getElementById("cart-count");

let cartSubtotal = document.getElementById("cart-subtotal");
let cartTotal = document.getElementById("cart-total");

let deliveryFee = document.getElementById("delivery-fee");
let cartDiscount = document.getElementById("cart-discount");

const updateCartSummary = () => {
  let subtotal = 0;
  let totalQuantity = 0;

  cart.forEach((item) => {
    subtotal += item.price * item.quantity;
    totalQuantity += item.quantity;
  });

  let delivery = 0;
  let discount = 0;
  let total = subtotal + delivery - discount;

  cartCount.textContent = `${totalQuantity} Items`;

  cartSubtotal.textContent = `₦${subtotal.toLocaleString()}`;
  deliveryFee.textContent = `₦${delivery.toLocaleString()}`;
  cartDiscount.textContent = `₦${discount.toLocaleString()}`;
  cartTotal.textContent = `₦${total.toLocaleString()}`;
};

let confirmModal = document.getElementById("confirm-modal");
let modalTitle = document.getElementById("modal-title");
let modalMessage = document.getElementById("modal-message");

let confirmAction = document.getElementById("confirm-action");
let cancelAction = document.getElementById("cancel-action");
let closeModal = document.getElementById("close-modal");

let pendingAction = null;

const openConfirmModal = (title, message, action) => {
  modalTitle.textContent = title;
  modalMessage.textContent = message;

  pendingAction = action;

  confirmModal.style.display = "flex";
};

const closeConfirmModal = () => {
  confirmModal.style.display = "none";
  pendingAction = null;
};

confirmAction.onclick = () => {
  if (pendingAction) {
    pendingAction();
  }

  closeConfirmModal();
};

cancelAction.onclick = closeConfirmModal;
closeModal.onclick = closeConfirmModal;

let checkoutBtn = document.getElementById("checkout-btn");

let orderModal = document.getElementById("order-modal");
let orderMessage = document.getElementById("order-message");
let orderSummary = document.getElementById("order-summary");
let finishOrder = document.getElementById("finish-order");

const checkout = () => {
  if (cart.length === 0) {
    openConfirmModal(
      "Empty Cart",
      "Please add products to your cart before checking out.",
      () => {},
    );

    return;
  }

  let orderTotal = 0;
  let summaryHTML = "";

  cart.forEach((item) => {
    let itemTotal = item.price * item.quantity;

    orderTotal += itemTotal;

    summaryHTML += `
      <p>
        ${item.name} × ${item.quantity}
        — ₦${itemTotal.toLocaleString()}
      </p>`;
  });

  orderSummary.innerHTML = summaryHTML;

  orderMessage.textContent = `Your order total is ₦${orderTotal.toLocaleString()}.`;

  orderModal.style.display = "flex";
};

checkoutBtn.onclick = checkout;

finishOrder.onclick = () => {
  cart = [];

  localStorage.setItem(cartStorageKey, JSON.stringify(cart));

  orderModal.style.display = "none";

  displayCart();
};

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

  updateCartSummary();
};

displayCart();

const increaseQuantity = (productId) => {
  let selectedItem = cart.find((item) => {
    return item.id === productId;
  });

  if (!selectedItem) {
    return;
  }

  selectedItem.quantity += 1;

  localStorage.setItem(cartStorageKey, JSON.stringify(cart));
  displayCart();
};

const decreaseQuantity = (productId) => {
  let selectedItem = cart.find((item) => {
    return item.id === productId;
  });

  if (!selectedItem) {
    return;
  }
  if (selectedItem.quantity > 1) {
    selectedItem.quantity -= 1;
  }

  localStorage.setItem(cartStorageKey, JSON.stringify(cart));
  displayCart();
};

const removeItem = (productId) => {
  openConfirmModal(
    "Remove Item?",
    "Are you sure you want to remove this item from your cart?",
    () => {
      let removeIndex = cart.findIndex((item) => {
        return item.id === productId;
      });

      if (removeIndex === -1) {
        return;
      }

      cart.splice(removeIndex, 1);

      localStorage.setItem(cartStorageKey, JSON.stringify(cart));
      displayCart();
    },
  );
};

let clearCartBtn = document.getElementById("clear-cart");

const clearCart = () => {
  cart.splice(0, cart.length);

  localStorage.setItem(cartStorageKey, JSON.stringify(cart));

  displayCart();
};

clearCartBtn.onclick = () => {
  openConfirmModal(
    "Clear Cart?",
    "Are you sure you want to remove all items from your cart?",
    clearCart,
  );
};
