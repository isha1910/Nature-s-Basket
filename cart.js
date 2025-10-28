/* // script.js
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

function addToCart(productName, price) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.push({ name: productName, price });
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${productName} added to cart!`);
}

function loadCart() {
  const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
  const cartList = document.getElementById('cartItems');
  const totalPrice = document.getElementById('totalPrice');
  if (cartList && totalPrice) {
    cartList.innerHTML = '';
    let total = 0;
    cartItems.forEach(item => {
      const li = document.createElement('li');
      li.textContent = `${item.name} - ₹${item.price}`;
      cartList.appendChild(li);
      total += item.price;
    });
    totalPrice.textContent = `Total: ₹${total}`;
  }
}

function checkout() {
  alert('Checkout successful! Thank you for shopping with Nature\'s Basket.');
  localStorage.removeItem('cart');
  window.location.href = 'index.html';
}

if (window.location.pathname.includes('cart.html')) {
  loadCart();
}

 */
// script.js

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

// Toggle mobile nav
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// Add item to cart
function addToCart(productName, price) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.push({ name: productName, price: parseFloat(price) });
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${productName} added to cart!`);
}

// Load cart items and total
function loadCart() {
  const cartItems = JSON.parse(localStorage.getItem('cart')) || [];
  const cartList = document.getElementById('cartItems');
  const totalPrice = document.getElementById('totalPrice');

  if (cartList && totalPrice) {
    cartList.innerHTML = '';
    let total = 0;

    cartItems.forEach(item => {
      const li = document.createElement('li');
      li.textContent = `${item.name} - ₹${item.price.toFixed(2)}`;
      cartList.appendChild(li);
      total += item.price;
    });

    totalPrice.textContent = `Total: ₹${total.toFixed(2)}`;
  }
}

// Checkout and clear cart
function checkout() {
  alert('Checkout successful! Thank you for shopping with Nature\'s Basket.');
  localStorage.removeItem('cart');
  window.location.href = 'index.html';
}

// Load cart on cart.html
if (window.location.pathname.includes('cart.html')) {
  loadCart();
}
