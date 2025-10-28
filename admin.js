document.getElementById('addProductForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('productName').value;
  const price = parseFloat(document.getElementById('productPrice').value);
  const image = document.getElementById('productImage').value;

  const product = { name, price, image };

  let products = JSON.parse(localStorage.getItem('products')) || [];
  products.push(product);
  localStorage.setItem('products', JSON.stringify(products));

  this.reset();
  renderProducts();
});

function renderProducts() {
  const products = JSON.parse(localStorage.getItem('products')) || [];
  const tableBody = document.getElementById('productTableBody');

  tableBody.innerHTML = '';

  products.forEach((product, index) => {
    const row = document.createElement('tr');

    row.innerHTML = `
      <td>${product.name}</td>
      <td>₹${product.price}</td>
      <td><img src="${product.image}" alt="${product.name}" width="50" /></td>
      <td><button class="delete-btn" onclick="deleteProduct(${index})">Delete</button></td>
    `;

    tableBody.appendChild(row);
  });
}

function deleteProduct(index) {
  let products = JSON.parse(localStorage.getItem('products')) || [];
  products.splice(index, 1);
  localStorage.setItem('products', JSON.stringify(products));
  renderProducts();
}

document.addEventListener('DOMContentLoaded', renderProducts);
