document.getElementById("user").innerText =
  localStorage.getItem("loggedUser");

let products = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Fetch products from DummyJSON
async function loadProducts() {
  const response = await fetch("https://dummyjson.com/products");
  const data = await response.json();
  products = data.products;
  displayProducts(products);
}

// Display products
function displayProducts(list) {
  let html = "";
  list.forEach(p => {
    html += `
      <div class="col-md-4 mb-3">
        <div class="card p-2 h-100">
          <img src="${p.thumbnail}" class="img-fluid">
          <h6>${p.title}</h6>
          <p>₹${p.price}</p>
          <button class="btn btn-primary btn-sm" onclick="addToCart(${p.id})">
            Add to Cart
          </button>
        </div>
      </div>`;
  });
  document.getElementById("products").innerHTML = html;
}

// Add to cart
function addToCart(id) {
  let item = cart.find(i => i.id === id);
  let product = products.find(p => p.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      qty: 1
    });
  }
  saveCart();
}

// Save cart
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

// Update cart
function updateCart() {
  let html = "";
  let total = 0;

  cart.forEach((item, i) => {
    total += item.price * item.qty;
    html += `
      <li class="list-group-item d-flex justify-content-between align-items-center">
        ${item.title} x${item.qty}
        <div>
          <button class="btn btn-sm btn-success" onclick="changeQty(${i},1)">+</button>
          <button class="btn btn-sm btn-danger" onclick="changeQty(${i},-1)">-</button>
        </div>
      </li>`;
  });

  document.getElementById("cart").innerHTML = html;
  document.getElementById("total").innerText = total;
}

// Change quantity
function changeQty(i, v) {
  cart[i].qty += v;
  if (cart[i].qty === 0) cart.splice(i, 1);
  saveCart();
}

// Search products
function searchProduct(text) {
  let filtered = products.filter(p =>
    p.title.toLowerCase().includes(text.toLowerCase())
  );
  displayProducts(filtered);
}

// Logout
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}

// Initial calls
loadProducts();
updateCart();
