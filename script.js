let products = [];
let cart = [];
let currentCategory = null;

function loadCategories() {
  fetch("https://fakestoreapi.com/products/categories")
    .then(response => response.json())
    .then(categories => {
      const menu = document.getElementById("menu");
      for (let i = 0; i < categories.length; i++) {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.textContent = categories[i];
        btn.onclick = function() { showCategory(categories[i]); };
        li.appendChild(btn);
        menu.appendChild(li);
      }
    });
}

function showHome() {
  currentCategory = null;
  document.getElementById("search-box").classList.add("hidden");
  document.getElementById("main").innerHTML = `
    <div class="home">
      <h2>Üdvözlünk a Mini Webshopban!</h2>
      <p>Válassz egy kategóriát a menüből és nézz körül a termékek között.</p>
      <p>Jó vásárlást!</p>
    </div>
  `;
}

function showCategory(category) {
  currentCategory = category;
  document.getElementById("main").innerHTML = "<p>Betöltés...</p>";

  fetch("https://fakestoreapi.com/products/category/" + category)
    .then(response => response.json())
    .then(data => {
      products = data;
      displayProducts(products);
    });
}

function displayProducts(list) {
  const main = document.getElementById("main");
  main.innerHTML = "<h2>" + currentCategory + "</h2>";

  if (list.length === 0) {
    main.innerHTML += "<p>Nincs találat.</p>";
    return;
  }

  const grid = document.createElement("div");
  grid.className = "products";

  for (let i = 0; i < list.length; i++) {
    const p = list[i];
    const card = document.createElement("div");
    card.className = "product";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.title}">
      <h3>${p.title}</h3>
      <p class="price">${p.price} $</p>
      <button onclick="addToCart(${p.id})">Kosárba</button>
    `;
    grid.appendChild(card);
  }
  main.appendChild(grid);
}

function toggleSearch() {
  if (currentCategory === null) {
    alert("Először válassz egy kategóriát!");
    return;
  }
  document.getElementById("search-box").classList.toggle("hidden");
}

function searchProducts() {
  const text = document.getElementById("search-input").value.toLowerCase();
  const filtered = products.filter(p => p.title.toLowerCase().includes(text));
  displayProducts(filtered);
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const inCart = cart.find(item => item.id === id);

  if (inCart) {
    inCart.qty++;
  } else {
    cart.push({ id: product.id, title: product.title, price: product.price, qty: 1 });
  }
  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";

  let total = 0;
  let count = 0;

  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    total += item.price * item.qty;
    count += item.qty;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <p>${item.title}</p>
      <p>${item.qty} db x ${item.price} $</p>
      <button onclick="removeFromCart(${item.id})">Töröl</button>
    `;
    cartItems.appendChild(div);
  }

  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-total").textContent = "Összesen: " + total.toFixed(2) + " $";
}

function toggleCart() {
  document.getElementById("cart").classList.toggle("open");
}

loadCategories();
showHome();
