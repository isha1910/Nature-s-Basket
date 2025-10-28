// script.js
const productsData = [
  { name: 'Fresh Apples', price: 120, image: 'apple.png' },
  { name: 'Chesse-butture-milk', price: 200, image: 'chesse-butture-milk.png' },
  { name: 'Carrots', price: 45, image: 'Carrots.png' },
  { name: 'Tomatoes', price: 35, image: 'tomatoes.png' },
  { name: 'Muffins' , price: 80, image: 'muffins .png'},
  { name: 'Corn', price: 100, image: 'corn.png' },
  { name: 'Juices & smoothies', price: 400, image: 'Juices&smoothies.png' },
  { name: 'Cabbage', price: 40, image: 'cabbage.png' },
  { name: 'Lotus Biscoff Cheesecake', price: 1200, image: 'Lotus Biscoff Cheesecake.png' },
  { name: 'Potato', price: 30, image: 'potato.png' },
  { name: 'Strawberry', price: 50, image: 'strawberry.png' },
  { name: 'Bananas', price: 60, image: 'banana.png' },
  { name: 'Chesse-butture-milk', price: 200, image: 'chesse-butture-milk.png' },
  { name: 'Bagels', price: 400, image: 'bagels.png' },
  { name: 'Pasta', price: 350, image: 'pasta.png' },
  /* { name: 'frozen-desserts', price: 650, image: 'frozen-desserts .png' }, */
  
];

const productsContainer = document.querySelector('.products');
const cartItems = document.getElementById('cart-items');
const checkoutButton = document.getElementById('checkout');
const navToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

let cart = [];

function renderProducts() {
  productsData.forEach(product => {
    const card = document.createElement('div');
    card.classList.add('product-card');
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart('${product.name}', ${product.price})">Add to Cart</button>
    `;
    productsContainer.appendChild(card);
  });
}

function addToCart(name, price) {
  cart.push({ name, price });
  updateCart();
  alert(`${name} added to cart!`);
}

function updateCart() {
  cartItems.innerHTML = '';
  cart.forEach((item, index) => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - ₹${item.price}`;
    cartItems.appendChild(li);
  });
}

checkoutButton.addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Cart is empty!');
  } else {
    alert('Proceeding to checkout ...');
  }
});

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

const navLinkItems = document.querySelectorAll('.nav-links a'); // adjust selector to your nav links
navLinkItems.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Initial render
renderProducts();
    

// Search Filter
    document.getElementById('search').addEventListener('input', function(e){
      const keyword = e.target.value.toLowerCase();
      document.querySelectorAll('.product-card').forEach(card => {
        card.style.display = card.textContent.toLowerCase().includes(keyword) ? 'block' : 'none';
      });
    });

   //go to top
    window.onscroll = () => {
  document.getElementById('topBtn').style.display = window.scrollY > 300 ? 'block' : 'none';
};
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
