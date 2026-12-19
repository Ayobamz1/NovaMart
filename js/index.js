let productsList = document.getElementById("product-list");

function displayProducts(productArray) {
  productsList.innerHTML = "";

  productArray.forEach((product) => {
    productsList.innerHTML = `
    <div class="product-card">
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" />
        </div>
        <div class="product-info">
            <h4 class="card-title">Title</h4>
            <p class="card-text">Text</p>
    </div>
    </div>
        `;
  });
}
