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

const searchProducts = () => {
  let searchValue = searchInput.value.toLowerCase();

  let filteredProducts = products.filter((product) => {
    return product.name.toLowerCase().includes(searchValue);
  });

  displayProducts(filteredProducts);
};

searchInput.oninput = searchProducts;

let categoryButtons = document.querySelectorAll(".category-btn");

let selectedCategory = "all";

const filterByCategory = (category) => {
  selectedCategory = category;

  let filteredProducts = products.filter((product) => {
    if (selectedCategory === "all") {
      return true;
    }

    return product.category === selectedCategory;
  });

  displayProducts(filteredProducts);
};

categoryButtons.forEach((button) => {
  button.onclick = function () {
    categoryButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    let category = button.getAttribute("data-category");

    filterByCategory(category);
  };
});

const filterByAll = (category) => {
  selectedCategory = category;

  let filteredProducts = products.filter((product) => {
    if (selectedCategory === "all") {
      return true;
    }

    return product.name === searchInput return product.category === selectedCategory
  })
}
