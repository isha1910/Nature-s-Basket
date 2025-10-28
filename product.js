// product.js

// Load products from localStorage
function loadProducts() {
  const products = JSON.parse(localStorage.getItem("products")) || [];
  const productList = document.getElementById("productList");
  productList.innerHTML = "";

  if (products.length === 0) {
    productList.innerHTML = '<p class="no-products">No products available.</p>';
    return;
  }

  products.forEach((product, index) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${index})">Add to Cart</button>
    `;
    productList.appendChild(card);
  });
}

// Add product to cart in localStorage
function addToCart(index) {
  const products = JSON.parse(localStorage.getItem("products")) || [];
  const selectedProduct = products[index];

  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(selectedProduct);
  localStorage.setItem("cart", JSON.stringify(cart));

  alert(`${selectedProduct.name} added to cart!`);
}

window.addEventListener("DOMContentLoaded", loadProducts);
