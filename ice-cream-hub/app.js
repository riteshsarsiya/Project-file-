// ===========================
//   Ice Cream Hub - app.js
// ===========================

// ===== PRODUCT DATA =====
const PRODUCTS = [
  { id: "p1",  name: "Chocolate Cone",      price: 60,  isSpecial: false, image: "images/chocolate-cone.png",    color: "#fff8e7", description: "Classic rich chocolate soft serve in a crispy waffle cone." },
  { id: "p2",  name: "Vanilla Cup",          price: 45,  isSpecial: false, image: "images/vanilla-cup.png",       color: "#f5f5f5", description: "Creamy Madagascar vanilla bean ice cream." },
  { id: "p3",  name: "Strawberry Delight",  price: 55,  isSpecial: false, image: "images/strawberry-delight.png",color: "#fff0f5", description: "Fresh strawberry ice cream with real fruit pieces." },
  { id: "p4",  name: "Mango Magic",          price: 70,  isSpecial: true,  image: "images/mango-magic.png",        color: "#fffbe7", description: "Tropical Alphonso mango sorbet. Perfect for summer!" },
  { id: "p5",  name: "Butterscotch Bliss",  price: 65,  isSpecial: true,  image: "images/butterscotch-bliss.png",color: "#fff3e0", description: "Rich buttery caramel ice cream with crunchy praline bits." },
  { id: "p6",  name: "Oreo Crunch",          price: 80,  isSpecial: false, image: "images/oreo-crunch.png",        color: "#f0f0f0", description: "Vanilla base loaded with crushed chocolate sandwich cookies." },
  { id: "p7",  name: "Blueberry Scoop",      price: 75,  isSpecial: false, image: "images/blueberry-scoop.png",   color: "#eef2ff", description: "Sweet and tart wild blueberry ice cream." },
  { id: "p8",  name: "Pistachio Dream",      price: 85,  isSpecial: true,  image: "images/pistachio-dream.png",   color: "#f0fdf4", description: "Premium roasted pistachio ice cream, a nutty delight." },
  { id: "p9",  name: "Caramel Swirl",        price: 70,  isSpecial: false, image: "images/caramel-swirl.png",     color: "#fffde7", description: "Smooth vanilla laced with thick ribbons of salted caramel." },
  { id: "p10", name: "Rainbow Sundae",       price: 90,  isSpecial: true,  image: "images/rainbow-sundae.png",    color: "#fdf4ff", description: "A magical mix of 3 flavors topped with sprinkles and joy!" },
];

// ===== STORAGE HELPERS =====
function getUsers()       { return JSON.parse(localStorage.getItem('iceCreamUsers') || '[]'); }
function saveUsers(u)     { localStorage.setItem('iceCreamUsers', JSON.stringify(u)); }
function getCurrentUser() { return JSON.parse(localStorage.getItem('iceCreamCurrentUser') || 'null'); }
function saveCurrentUser(u){ localStorage.setItem('iceCreamCurrentUser', JSON.stringify(u)); }
function getCart()        { return JSON.parse(localStorage.getItem('iceCreamCart') || '[]'); }
function saveCart(c)      { localStorage.setItem('iceCreamCart', JSON.stringify(c)); }

// ===== CART HELPERS =====
function getCartCount() {
  return getCart().reduce((s, i) => s + i.quantity, 0);
}

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const cart = getCart();
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 });
  }
  saveCart(cart);
  updateNavCart();
  showToast(`${product.name} added to cart! 🍦`, 'cart');
}

function removeFromCart(productId) {
  const cart = getCart().filter(i => i.id !== productId);
  saveCart(cart);
  updateNavCart();
  renderCart();
}

function changeQty(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }
  saveCart(cart);
  updateNavCart();
  renderCart();
}

// ===== NAVBAR =====
function updateNavCart() {
  const count = getCartCount();
  const badge = document.getElementById('cart-count-badge');
  if (badge) {
    badge.textContent = count;
    badge.classList.toggle('hidden', count === 0);
  }
}

function updateNavUser() {
  const user = getCurrentUser();
  const authNav  = document.getElementById('nav-auth');
  const userNav  = document.getElementById('nav-user');
  const userName = document.getElementById('nav-username');
  if (!authNav || !userNav) return;
  if (user) {
    authNav.style.display = 'none';
    userNav.style.display = 'flex';
    if (userName) userName.textContent = '👤 ' + user.username;
  } else {
    authNav.style.display = '';
    userNav.style.display = 'none';
  }
}

function logout() {
  saveCurrentUser(null);
  updateNavUser();
  showToast('Logged out successfully!', 'success');
  setTimeout(() => { window.location.href = 'index.html'; }, 800);
}

// ===== TOAST =====
let toastTimer = null;
function showToast(msg, type = 'success') {
  let toast = document.getElementById('app-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'app-toast';
    toast.className = 'toast';
    toast.innerHTML = '<span class="toast-icon"></span><span class="toast-msg"></span>';
    document.body.appendChild(toast);
  }
  toast.className = 'toast ' + type;
  toast.querySelector('.toast-msg').textContent = msg;
  toast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== RENDER PRODUCT CARD =====
function createProductCard(product, index = 0) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.style.animationDelay = (index * 0.08) + 's';

  const badge = product.isSpecial
    ? `<div class="summer-badge">☀️ Summer Special</div>` : '';

  card.innerHTML = `
    ${badge}
    <div class="product-img-wrap" style="background:${product.color}">
      <img src="${product.image}" alt="${product.name}" onerror="this.style.fontSize='4rem';this.src='';this.alt='🍦';" loading="lazy"/>
    </div>
    <div class="product-name">${product.name}</div>
    <div class="product-desc">${product.description}</div>
    <div class="product-footer">
      <div>
        <div class="product-price-label">Price</div>
        <div class="product-price">₹${product.price}</div>
      </div>
      <button class="add-to-cart-btn" onclick="addToCart('${product.id}')" title="Add to cart">+</button>
    </div>
  `;
  return card;
}

// ===== RENDER PRODUCTS PAGE =====
function renderProducts(filter) {
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  let list = PRODUCTS;
  if (filter === 'summer')  list = PRODUCTS.filter(p => p.isSpecial);
  if (filter === 'classic') list = PRODUCTS.filter(p => ['p1','p2','p3'].includes(p.id));
  if (filter === 'premium') list = PRODUCTS.filter(p => p.price >= 75);
  grid.innerHTML = '';
  list.forEach((p, i) => grid.appendChild(createProductCard(p, i)));
}

// ===== RENDER CART =====
function renderCart() {
  const container = document.getElementById('cart-container');
  if (!container) return;
  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <h3>Your cart is empty!</h3>
        <p>Looks like you haven't added any treats yet.</p>
        <a href="products.html" class="btn-primary">Browse Ice Creams</a>
      </div>`;
    return;
  }

  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const delivery = 30;
  const total = subtotal + delivery;

  const itemsHTML = cart.map(item => `
    <div class="cart-item" id="cart-item-${item.id}">
      <img class="cart-item-img" src="${item.image}" alt="${item.name}" onerror="this.src='';this.alt='🍦';" />
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${item.price} each</div>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn" onclick="changeQty('${item.id}', -1)">−</button>
        <span class="qty-value">${item.quantity}</span>
        <button class="qty-btn" onclick="changeQty('${item.id}', +1)">+</button>
      </div>
      <div class="cart-item-subtotal">₹${item.price * item.quantity}</div>
      <button class="remove-btn" onclick="removeFromCart('${item.id}')" title="Remove">🗑️</button>
    </div>
  `).join('');

  container.innerHTML = `
    ${itemsHTML}
    <div class="cart-summary">
      <div class="cart-summary-row"><span>Subtotal</span><span>₹${subtotal}</span></div>
      <div class="cart-summary-row"><span>Delivery</span><span>₹${delivery}</span></div>
      <div class="cart-summary-row total"><span>Total</span><span>₹${total}</span></div>
      <button class="btn-primary checkout-btn" onclick="checkout()">🎉 Place Order</button>
    </div>`;
}

function checkout() {
  saveCart([]);
  updateNavCart();
  showToast('🎉 Order placed successfully! Enjoy your ice cream!', 'success');
  setTimeout(renderCart, 500);
}

// ===== AUTH =====
let activeTab = 'login';

function switchTab(tab) {
  activeTab = tab;
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  document.querySelectorAll('.auth-form').forEach(f => f.style.display = f.id === tab + '-form' ? '' : 'none');
  clearAuthMsg();
}

function clearAuthMsg() {
  const msg = document.getElementById('auth-msg');
  if (msg) { msg.className = 'auth-msg'; msg.textContent = ''; }
}

function showAuthMsg(text, type) {
  const msg = document.getElementById('auth-msg');
  if (msg) { msg.className = 'auth-msg ' + type; msg.textContent = text; }
}

function handleLogin(e) {
  e.preventDefault();
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value;
  clearAuthMsg();

  if (!username || !password) { showAuthMsg('Please fill in all fields.', 'error'); return; }

  const users = getUsers();
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) { showAuthMsg('Invalid username or password.', 'error'); return; }

  saveCurrentUser({ username: user.username });
  showAuthMsg('Welcome back, ' + user.username + '! 🍦', 'success');
  setTimeout(() => { window.location.href = 'index.html'; }, 1000);
}

function handleSignup(e) {
  e.preventDefault();
  const username = document.getElementById('signup-username').value.trim();
  const email    = document.getElementById('signup-email').value.trim();
  const password = document.getElementById('signup-password').value;
  const confirm  = document.getElementById('signup-confirm').value;
  clearAuthMsg();

  if (!username || !email || !password || !confirm) { showAuthMsg('Please fill in all fields.', 'error'); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showAuthMsg('Please enter a valid email address.', 'error'); return; }
  if (password.length < 6) { showAuthMsg('Password must be at least 6 characters.', 'error'); return; }
  if (password !== confirm) { showAuthMsg('Passwords do not match.', 'error'); return; }

  const users = getUsers();
  if (users.find(u => u.username === username)) { showAuthMsg('Username already taken. Try another!', 'error'); return; }
  if (users.find(u => u.email === email)) { showAuthMsg('Email already registered. Please login.', 'error'); return; }

  users.push({ username, email, password });
  saveUsers(users);
  saveCurrentUser({ username });
  showAuthMsg('Account created! Welcome, ' + username + '! 🎉', 'success');
  setTimeout(() => { window.location.href = 'index.html'; }, 1000);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', function() {
  // Set active nav link
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === 'index.html' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  updateNavCart();
  updateNavUser();
});
