let productsList = document.getElementById("product-list");

function displayProducts(productArray) {
  productsList.innerHTML = "";

  productArray.forEach((product) => {
    productsList.innerHTML += `
    <div class="product-card">
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" />
        </div>
        <div class="product-info">
            <p class="product-category">${product.category}</p>
            <h3>${product.name}</h3>
            <p class="product-price">₦${product.price.toLocaleString()}</p>

            <button onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    </div>`;
  });
}

displayProducts(products);

let searchInput = document.getElementById("search-input");

let selectedCategory = "all";

const filterProducts = () => {
  let searchValue = searchInput.value.toLowerCase();

  let filteredProducts = products.filter((product) => {
    return (
      (selectedCategory === "all" || product.category === selectedCategory) &&
      product.name.toLowerCase().includes(searchValue)
    );

  });

  displayProducts(filteredProducts);
};

searchInput.oninput = filterProducts;


let categoryButtons = document.querySelectorAll(".category-btn");

categoryButtons.forEach((button) => {
  button.onclick = function () {
    categoryButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    let category = button.getAttribute("data-category");

    selectedCategory = category;
    filterProducts();
  };
});

let activeAccount = JSON.parse(localStorage.getItem("currentUser"));

let cartStorageKey = "cart_" + activeAccount.email;

let cart = JSON.parse(localStorage.getItem(cartStorageKey)) || [];

const addToCart = (productId) => {
  let selectedProduct = products.find((product) => {
    return product.id === productId
  });

  let existingProduct = cart.find((item) => {
    return item.id === selectedProduct.id;
  });

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    let newCartItem = {
      id: selectedProduct.id,
      name: selectedProduct.name,
      price: selectedProduct.price,
      image: selectedProduct.image,
      category: selectedProduct.category,
      quantity: 1
    }

    cart.push(newCartItem)
  }

  localStorage.setItem(cartStorageKey, JSON.stringify(cart));
  updateCartCount();
}

let cartBadge = document.getElementById("cart-count");
const updateCartCount = () => {
  let totalQuantity = 0;

  cart.forEach((item) => {
    totalQuantity += item.quantity;

  })
  cartBadge.textContent = totalQuantity;
}

updateCartCount();