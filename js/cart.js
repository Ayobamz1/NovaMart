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

        cart.forEach(item => {
            
        });
    }
}