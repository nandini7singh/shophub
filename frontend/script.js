localStorage.removeItem("shophub_products_v1");

// ================= BASE PRODUCT DATA =================
const DEFAULT_PRODUCTS = [
  { id:1,  name:"Wireless Headphones",  category:"electronics", price:3999,  rating:4.5, image:"assets/ear_Headphones.jpg" },
  { id:2,  name:"Smart Watch",          category:"electronics", price:2999,  rating:4.3, image:"assets/smart_watches.jpg" },
  { id:3,  name:"Laptop",               category:"electronics", price:80999, rating:4.7, image:"assets/laptop.jpg" },
  { id:4,  name:"Bluetooth Speaker",    category:"electronics", price:999,   rating:4.4, image:"assets/bluetooth_speaker.jpg" },

  { id:5,  name:"Men's T-Shirt",        category:"fashion",     price:459,   rating:4.2, image:"assets/men_tshirt.jpg" },
  { id:6,  name:"Women's Dress",        category:"fashion",     price:4599,  rating:4.6, image:"assets/women_dress.jpg" },
  { id:7,  name:"Running Shoes",        category:"fashion",     price:7999,  rating:4.5, image:"assets/running_shoes.jpg" },
  { id:8,  name:"Sunglasses",           category:"fashion",     price:599,   rating:4.3, image:"assets/sunglasses.jpg" },

  { id:9,  name:"Coffee Maker",         category:"home",        price:25999, rating:4.6, image:"assets/coffee_maker.jpg" },
  { id:11, name:"Cookware Set",         category:"home",        price:12999, rating:4.7, image:"assets/cookware_set.jpg" },
  { id:12, name:"Vacuum Cleaner",       category:"home",        price:15999, rating:4.5, image:"assets/vaccum_cleaner.jpg" },

  { id:13, name:"Mystery Novel",        category:"books",       price:799,   rating:4.6, image:"assets/mystery_book.jpg" },
  { id:14, name:"Cookbook",             category:"books",       price:499,   rating:4.5, image:"assets/cookbook.jpg" },
  { id:15, name:"Self-Help Book",       category:"books",       price:599,   rating:4.4, image:"assets/self_help_book.jpg" },
  { id:16, name:"Science Fiction",      category:"books",       price:549,   rating:4.7, image:"assets/science_fiction.jpg" },

  { id:17, name:"Yoga Mat",             category:"sports",      price:699,   rating:4.5, image:"assets/yoga_mat.jpg" },
  { id:18, name:"Dumbbells Set",        category:"sports",      price:14999, rating:4.6, image:"assets/dumbbells_set.jpg" },
  { id:19, name:"Basketball",           category:"sports",      price:129,   rating:4.4, image:"assets/basketball.jpg" },
  { id:20, name:"Tennis Racket",        category:"sports",      price:399,   rating:4.5, image:"assets/tennis.jpg" },

  { id:21, name:"Building Blocks",      category:"toys",        price:129,   rating:4.7, image:"assets/building_blocks.jpg" },
  { id:22, name:"Remote Control Car",   category:"toys",        price:999,   rating:4.5, image:"assets/remote_control_car.jpg" },
  //{ id:23, name:"Puzzle Set",           category:"toys",        price:159,   rating:4.6, image:"assets/puzzle_set.jpg" },
  { id:24, name:"Action Figure",        category:"toys",        price:399,   rating:4.4, image:"assets/action_figure.jpg" },
];

// ================= LOCALSTORAGE KEYS =================
const STORE_PRODUCTS  = "shophub_products_v1";
const STORE_CART      = "shophub_cart_v1";
const STORE_WISHLIST  = "shophub_wishlist_v1";
const STORE_RECENT    = "shophub_recent_v1";
const STORE_UI        = "shophub_ui_v1";

// ================= STATE =================
let products  = JSON.parse(localStorage.getItem(STORE_PRODUCTS)) || DEFAULT_PRODUCTS.slice();
let cart      = JSON.parse(localStorage.getItem(STORE_CART))     || [];
let wishlist  = JSON.parse(localStorage.getItem(STORE_WISHLIST)) || [];
let recent    = JSON.parse(localStorage.getItem(STORE_RECENT))   || [];
let uiState   = JSON.parse(localStorage.getItem(STORE_UI))       || { dark:false };

// Ensure image paths have "assets/" prefix
products = products.map(p => {
  if (p.image && !p.image.startsWith("assets/")) {
    return { ...p, image: "assets/" + p.image };
  }
  return p;
});

// ================= DOM REFS =================
const productsGrid      = document.getElementById("productsGrid");
const productsTitle     = document.getElementById("productsTitle");
const cartCountEl       = document.getElementById("cartCount");
const cartItemsEl       = document.getElementById("cartItems");
const cartTotalEl       = document.getElementById("cartTotal");
const wishlistCountEl   = document.getElementById("wishlistCount");
const wishlistList      = document.getElementById("wishlistList");
const recentViewed      = document.getElementById("recentViewed");
const suggestionsEl     = document.getElementById("suggestions");
const overlay           = document.getElementById("overlay");
const cartSidebar       = document.getElementById("cartSidebar");

const perPageSelect     = document.getElementById("perPage");
const paginationEl      = document.getElementById("pagination");
const sortSelect        = document.getElementById("sortSelect");
const minPriceEl        = document.getElementById("minPrice");
const maxPriceEl        = document.getElementById("maxPrice");
const minRatingEl       = document.getElementById("minRating");
const applyFiltersBtn   = document.getElementById("applyFiltersBtn");
const clearFiltersBtn   = document.getElementById("clearFiltersBtn");
const resultCountEl     = document.getElementById("resultCount");

const searchInput       = document.getElementById("searchInput");
const searchBtn         = document.getElementById("searchBtn");
const wishlistBtn       = document.getElementById("wishlistBtn");
const cartBtn           = document.getElementById("cartBtn");
const closeCartBtn      = document.getElementById("closeCartBtn");

const darkToggle        = document.getElementById("darkToggle");
const adminBtn          = document.getElementById("adminBtn");

// Modals
const productModal      = document.getElementById("productModal");
const productModalInner = document.getElementById("productModalInner");
const closeProductModalBtn = document.getElementById("closeProductModal");

const adminModal        = document.getElementById("adminModal");
const closeAdminModal   = document.getElementById("closeAdminModal");
const adminForm         = document.getElementById("adminForm");

const checkoutModal     = document.getElementById("checkoutModal");
const closeCheckoutModal= document.getElementById("closeCheckoutModal");
const checkoutSummary   = document.getElementById("checkoutSummary");
const paymentMethodSel  = document.getElementById("paymentMethod");
const confirmPaymentBtn = document.getElementById("confirmPayment");
const checkoutBtn       = document.getElementById("checkoutBtn");

// ================= UI STATE: Dark Mode =================
if (uiState.dark) document.body.classList.add("dark");

// ================= HELPERS =================
function saveAll() {
  localStorage.setItem(STORE_PRODUCTS, JSON.stringify(products));
  localStorage.setItem(STORE_CART, JSON.stringify(cart));
  localStorage.setItem(STORE_WISHLIST, JSON.stringify(wishlist));
  localStorage.setItem(STORE_RECENT, JSON.stringify(recent));
  localStorage.setItem(STORE_UI, JSON.stringify(uiState));
}

function notify(msg, color = "#4caf50") {
  const node = document.createElement("div");
  node.textContent = msg;
  node.style.cssText = `
    position:fixed;
    top:80px;
    right:20px;
    background:${color};
    color:#fff;
    padding:10px 14px;
    border-radius:6px;
    z-index:3000;
    transition:opacity 0.4s;
  `;
  document.body.appendChild(node);
  setTimeout(() => (node.style.opacity = "0"), 1800);
  setTimeout(() => node.remove(), 2400);
}

// ================= PRODUCT RENDER + PAGINATION =================
let currentCategory = "all";
let currentPage     = 1;
let perPage         = parseInt(perPageSelect.value, 10) || 12;
let filteredList    = products.slice();

function renderProducts(list) {
  productsGrid.innerHTML = "";

  if (!list.length) {
    productsGrid.innerHTML = `
      <div class="empty">No products found</div>
    `;
    resultCountEl.textContent = "0 results";
    paginationEl.innerHTML = "";
    return;
  }

  perPage = parseInt(perPageSelect.value, 10);
  const total = list.length;
  const pages = Math.ceil(total / perPage);
  if (currentPage > pages) currentPage = pages || 1;

  const start = (currentPage - 1) * perPage;
  const end   = start + perPage;
  const pageItems = list.slice(start, end);

  pageItems.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";

    const ratingStars = "★".repeat(Math.floor(p.rating)) + "☆".repeat(5 - Math.floor(p.rating));

    card.innerHTML = `
      <div class="product-image-wrap">
        <img src="${p.image}" alt="${p.name}">
      </div>
      <div class="product-title">${p.name}</div>
      <div class="product-rating">${ratingStars} (${p.rating})</div>
      <div class="product-price">₹${p.price}</div>
      <div class="card-actions">
        <button class="add-to-cart">Add to cart</button>
        <button class="wishlist-btn">${wishlist.includes(p.id) ? "♥" : "♡"}</button>
        <button class="view-btn">View</button>
      </div>
    `;

    const addBtn  = card.querySelector(".add-to-cart");
    const wishBtn = card.querySelector(".wishlist-btn");
    const viewBtn = card.querySelector(".view-btn");

    addBtn.addEventListener("click", () => addToCart(p.id));
    wishBtn.addEventListener("click", () => toggleWishlist(p.id, wishBtn));
    viewBtn.addEventListener("click", () => openProductModal(p.id));

    productsGrid.appendChild(card);
  });

  renderPagination(pages);
  resultCountEl.textContent = `${total} result${total > 1 ? "s" : ""}`;
}

function renderPagination(pages) {
  paginationEl.innerHTML = "";
  if (pages <= 1) return;

  for (let i = 1; i <= pages; i++) {
    const btn = document.createElement("button");
    btn.className = "page-btn" + (i === currentPage ? " active" : "");
    btn.textContent = i;
    btn.addEventListener("click", () => {
      currentPage = i;
      renderProducts(filteredList);
    });
    paginationEl.appendChild(btn);
  }
}

// ================= CART =================
function updateCartUI() {
  cartCountEl.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartItemsEl.innerHTML = "";

  if (!cart.length) {
    cartItemsEl.innerHTML = `<div class="empty-cart">Your cart is empty</div>`;
    document.getElementById("cartSummary").style.display = "none";
  } else {
    document.getElementById("cartSummary").style.display = "block";

    cart.forEach(item => {
      const node = document.createElement("div");
      node.className = "cart-item";
      node.innerHTML = `
        <div class="cart-item-image">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item-details">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-price">₹${item.price}</div>
          <div class="quantity-controls">
            <button class="qty-minus">-</button>
            <span class="qty">${item.quantity}</span>
            <button class="qty-plus">+</button>
            <button class="remove-item">Remove</button>
          </div>
        </div>
      `;
      cartItemsEl.appendChild(node);

      node.querySelector(".qty-minus").addEventListener("click", () => updateQuantity(item.id, -1));
      node.querySelector(".qty-plus").addEventListener("click", () => updateQuantity(item.id, +1));
      node.querySelector(".remove-item").addEventListener("click", () => removeFromCart(item.id));
    });
  }

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  cartTotalEl.textContent = total.toFixed(2);
  saveAll();
}

function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const ex = cart.find(i => i.id === id);
  if (ex) ex.quantity++;
  else cart.push({ ...p, quantity: 1 });

  updateCartUI();
  notify("Added to cart");
}

function updateQuantity(id, change) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) removeFromCart(id);
  updateCartUI();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartUI();
  notify("Removed from cart", "#e53935");
}

// ================= WISHLIST =================
function updateWishlistUI() {
  wishlistCountEl.textContent = wishlist.length;
  wishlistList.innerHTML = "";

  if (!wishlist.length) {
    wishlistList.innerHTML = `<div class="empty">No wishlist items</div>`;
    saveAll();
    return;
  }

  wishlist.forEach(id => {
    const p = products.find(x => x.id === id);
    if (!p) return;
    const el = document.createElement("div");
    el.textContent = p.name;
    el.addEventListener("click", () => openProductModal(p.id));
    wishlistList.appendChild(el);
  });

  saveAll();
}

function toggleWishlist(id, btn) {
  const idx = wishlist.indexOf(id);
  if (idx >= 0) {
    wishlist.splice(idx, 1);
    if (btn) btn.textContent = "♡";
    notify("Removed from wishlist", "#e53935");
  } else {
    wishlist.push(id);
    if (btn) btn.textContent = "♥";
    notify("Added to wishlist");
  }
  updateWishlistUI();
}

// ================= RECENTLY VIEWED =================
function updateRecentUI() {
  recentViewed.innerHTML = "";

  if (!recent.length) {
    recentViewed.innerHTML = `<div class="empty">No recently viewed</div>`;
    return;
  }

  recent.slice().reverse().forEach(id => {
    const p = products.find(x => x.id === id);
    if (!p) return;
    const el = document.createElement("div");
    el.textContent = p.name;
    el.addEventListener("click", () => openProductModal(p.id));
    recentViewed.appendChild(el);
  });
}

// ================= PRODUCT MODAL =================
function openProductModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;

  // update recent
  recent = recent.filter(x => x !== id);
  recent.push(id);
  if (recent.length > 10) recent.shift();
  updateRecentUI();
  saveAll();

  productModalInner.innerHTML = `
    <div style="display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap">
      <div style="flex:0 0 280px;max-width:100%;">
        <img src="${p.image}" style="width:100%;border-radius:6px" alt="${p.name}">
      </div>
      <div style="flex:1;min-width:240px;">
        <h2>${p.name}</h2>
        <div style="color:#f59e0b;margin-bottom:6px;">
          ${"★".repeat(Math.floor(p.rating)) + "☆".repeat(5 - Math.floor(p.rating))} (${p.rating})
        </div>
        <p style="margin:6px 0;color:#555;">Category: ${p.category}</p>
        <div style="font-size:22px;color:#b12704;font-weight:700">₹${p.price}</div>
        <p style="margin-top:12px;color:#444;">
          This is a demo description for the product. You can replace it with your own text.
        </p>
        <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">
          <button id="modalAdd" class="add-to-cart">Add to cart</button>
          <button id="modalWish" class="wishlist-btn">${wishlist.includes(p.id) ? "♥" : "♡"}</button>
        </div>
      </div>
    </div>
  `;

  productModal.classList.add("open");
  productModal.setAttribute("aria-hidden", "false");

  document.getElementById("modalAdd").addEventListener("click", () => {
    addToCart(p.id);
  });

  document.getElementById("modalWish").addEventListener("click", () => {
    const btn = document.getElementById("modalWish");
    toggleWishlist(p.id, btn);
  });
}

function closeProductModal() {
  productModal.classList.remove("open");
  productModal.setAttribute("aria-hidden", "true");
}

closeProductModalBtn.addEventListener("click", closeProductModal);
window.addEventListener("click", (e) => {
  if (e.target === productModal) closeProductModal();
});

// ================= FILTERS & SEARCH =================
function applyFilters() {
  const minP = parseFloat(minPriceEl.value) || 0;
  const maxP = parseFloat(maxPriceEl.value) || Infinity;
  const minR = parseFloat(minRatingEl.value) || 0;
  const sort = sortSelect.value;

  filteredList = products.filter(p => {
    const catMatch = currentCategory === "all" ? true : p.category === currentCategory;
    return catMatch && p.price >= minP && p.price <= maxP && p.rating >= minR;
  });

  if (sort === "price-asc") filteredList.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") filteredList.sort((a, b) => b.price - a.price);
  else if (sort === "rating-desc") filteredList.sort((a, b) => b.rating - a.rating);
  else if (sort === "name-asc") filteredList.sort((a, b) => a.name.localeCompare(b.name));

  currentPage = 1;
  renderProducts(filteredList);
}

applyFiltersBtn.addEventListener("click", applyFilters);

clearFiltersBtn.addEventListener("click", () => {
  minPriceEl.value = "";
  maxPriceEl.value = "";
  minRatingEl.value = "0";
  sortSelect.value = "default";
  currentCategory = "all";
  productsTitle.textContent = "Featured Products";
  filteredList = products.slice();
  currentPage = 1;
  renderProducts(filteredList);
});

function applyCategory(cat) {
  currentCategory = cat;
  productsTitle.textContent =
    cat === "all" ? "Featured Products" : `${cat[0].toUpperCase() + cat.slice(1)} Products`;
  applyFilters();
}

window.applyCategory = applyCategory; // so nav links can call it

// Search suggestions
searchInput.addEventListener("input", () => {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) {
    suggestionsEl.classList.remove("active");
    return;
  }
  const matches = products
    .filter(p => p.name.toLowerCase().includes(q))
    .slice(0, 8);
  suggestionsEl.innerHTML = matches.map(m => `<div data-id="${m.id}">${m.name}</div>`).join("");
  suggestionsEl.classList.add("active");
});

suggestionsEl.addEventListener("click", (e) => {
  const id = e.target.getAttribute("data-id");
  if (id) {
    openProductModal(parseInt(id, 10));
    suggestionsEl.classList.remove("active");
  }
});

// Search button
searchBtn.addEventListener("click", () => {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) {
    applyFilters();
    return;
  }
  filteredList = products.filter(
    p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
  );
  productsTitle.textContent = `Search results for "${q}"`;
  currentPage = 1;
  renderProducts(filteredList);
});

// Enter key for search
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchBtn.click();
});

// Per page & sort
perPageSelect.addEventListener("change", () => {
  currentPage = 1;
  renderProducts(filteredList);
});
sortSelect.addEventListener("change", applyFilters);

// ================= CART TOGGLE =================
function toggleCart() {
  cartSidebar.classList.toggle("open");
  overlay.classList.toggle("active");
}
cartBtn.addEventListener("click", toggleCart);
closeCartBtn.addEventListener("click", toggleCart);
overlay.addEventListener("click", toggleCart);

// ================= CHECKOUT (SIMULATED) =================
checkoutBtn.addEventListener("click", () => {
  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  if (total <= 0) {
    notify("Cart is empty", "#e53935");
    return;
  }

  checkoutSummary.innerHTML = `
    <p>You are about to pay <strong>₹${total.toFixed(2)}</strong> for ${
    cart.length
  } item(s).</p>
  <ul>
    ${cart
      .map(
        i =>
          `<li>${i.name} x ${i.quantity} = ₹${(i.price * i.quantity).toFixed(
            2
          )}</li>`
      )
      .join("")}
  </ul>
  `;
  checkoutModal.classList.add("open");
});

closeCheckoutModal.addEventListener("click", () => {
  checkoutModal.classList.remove("open");
});

confirmPaymentBtn.addEventListener("click", () => {
  const method = paymentMethodSel.value;
  const total  = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  if (total <= 0) {
    notify("Cart is empty", "#e53935");
    return;
  }
  async function createOrderRazorpay(total) {
  const res = await fetch("http://localhost:8080/api/payments/order", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ amount: total })
  });

  return await res.json();
}

confirmPaymentBtn.addEventListener("click", async () => {
  const total = cart.reduce((s,i)=> s + i.price*i.quantity, 0);

  const order = await createOrderRazorpay(total);

  const options = {
    key: "rzp_test_1234567890abcd",
    amount: order.amount,
    currency: "INR",
    name: "ShopHub",
    order_id: order.id,
    handler: function (response) {
      alert("Payment Success!");
    }
  };

  const rzp = new Razorpay(options);
  rzp.open();
});

  cart = [];
  updateCartUI();
  checkoutModal.classList.remove("open");
  toggleCart();
});

// ================= ADMIN PANEL =================
adminBtn.addEventListener("click", () => {
  adminModal.classList.add("open");
});
closeAdminModal.addEventListener("click", () => {
  adminModal.classList.remove("open");
});

adminForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title    = document.getElementById("adminTitle").value.trim();
  const category = document.getElementById("adminCategory").value.trim().toLowerCase();
  const price    = parseFloat(document.getElementById("adminPrice").value);
  const rating   = parseFloat(document.getElementById("adminRating").value);
  const imgInput = document.getElementById("adminImage").value.trim();

  const finalImage = imgInput ? `assets/${imgInput}` : "assets/placeholder.jpg";

  const newId = products.reduce((max, x) => Math.max(max, x.id), 0) + 1;

  const newProduct = {
    id: newId,
    name: title,
    category,
    price,
    rating,
    image: finalImage,
  };

  products.push(newProduct);
  saveAll();
  notify("Product added (admin)");
  adminModal.classList.remove("open");
  adminForm.reset();
  applyFilters();
});

// ================= DARK MODE =================
darkToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  uiState.dark = document.body.classList.contains("dark");
  saveAll();
});

// ================= WISHLIST BUTTON SCROLL =================
wishlistBtn.addEventListener("click", () => {
  const filters = document.querySelector(".filters");
  if (filters) filters.scrollIntoView({ behavior: "smooth" });
});

// ================= CAROUSEL =================
const carouselTrack = document.getElementById("carouselTrack");

const slidesData = [
  `<div class="carousel-slide" style="background:linear-gradient(90deg,#667eea,#764ba2)">Big Sale - Up to 50% Off</div>`,
  `<div class="carousel-slide" style="background:linear-gradient(90deg,#ff9a9e,#fecfef)">New Electronics Arrivals</div>`,
  `<div class="carousel-slide" style="background:linear-gradient(90deg,#fbc2eb,#a6c1ee)">Free Shipping over ₹2000</div>`,
];

slidesData.forEach(html => {
  const div = document.createElement("div");
  div.className = "carousel-slide";
  div.innerHTML = html;
  carouselTrack.appendChild(div);
});

let carouselIndex = 0;
function showSlide(i) {
  carouselTrack.style.transform = `translateX(${-i * 100}%)`;
}

document.querySelector(".carousel-next").addEventListener("click", () => {
  carouselIndex = (carouselIndex + 1) % carouselTrack.children.length;
  showSlide(carouselIndex);
});
document.querySelector(".carousel-prev").addEventListener("click", () => {
  carouselIndex =
    (carouselIndex - 1 + carouselTrack.children.length) % carouselTrack.children.length;
  showSlide(carouselIndex);
});
setInterval(() => {
  carouselIndex = (carouselIndex + 1) % carouselTrack.children.length;
  showSlide(carouselIndex);
}, 5000);

// ================= INIT =================
updateCartUI();
updateWishlistUI();
updateRecentUI();
filteredList = products.slice();
renderProducts(filteredList);

// Save on unload
window.addEventListener("beforeunload", saveAll);
