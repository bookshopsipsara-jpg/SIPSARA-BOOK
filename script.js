// SIPSARA BOOK SHOP - WhatsApp order and cart
// WhatsApp number: 0750659855 (Sri Lanka country code 94)
const WHATSAPP_NUMBER = "94750659855";

const products = {
  "school-books": { name: "School Books", price: null },
  "story-books": { name: "Story Books", price: null },
  "novels": { name: "Novels", price: null },
  "educational-books": { name: "Educational Books", price: null }
};

const cart = {};
const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");

function openCart() {
  cartPanel.classList.add("open");
  cartOverlay.classList.add("show");
  document.body.classList.add("cart-open");
  cartPanel.setAttribute("aria-hidden", "false");
}
function closeCart() {
  cartPanel.classList.remove("open");
  cartOverlay.classList.remove("show");
  document.body.classList.remove("cart-open");
  cartPanel.setAttribute("aria-hidden", "true");
}
document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

document.querySelectorAll(".add-button").forEach(button => {
  button.addEventListener("click", () => {
    const id = button.dataset.id;
    cart[id] = (cart[id] || 0) + 1;
    renderCart();
    openCart();
  });
});

function changeQuantity(id, amount) {
  cart[id] = (cart[id] || 0) + amount;
  if (cart[id] <= 0) delete cart[id];
  renderCart();
}
function removeItem(id) {
  delete cart[id];
  renderCart();
}
function renderCart() {
  const entries = Object.entries(cart);
  const count = entries.reduce((sum, [, qty]) => sum + qty, 0);
  cartCount.textContent = count;
  checkoutButton.disabled = count === 0;

  if (!entries.length) {
    cartItems.innerHTML = '<div class="empty-cart"><span>🛒</span><h3>Cart එක තවම හිස්</h3><p>ඔබ කැමති පොත් Cart එකට එකතු කරන්න.</p></div>';
    cartTotal.textContent = "මිල විමසන්න";
    return;
  }

  cartItems.innerHTML = entries.map(([id, qty]) => {
    const product = products[id];
    return `<div class="cart-item">
      <div>
        <h4>${product.name}</h4>
        <p>මිල තහවුරු කරගැනීමට WhatsApp කරන්න</p>
        <div class="quantity-control">
          <button type="button" aria-label="Decrease quantity" onclick="changeQuantity('${id}', -1)">−</button>
          <strong>${qty}</strong>
          <button type="button" aria-label="Increase quantity" onclick="changeQuantity('${id}', 1)">+</button>
        </div>
      </div>
      <div><button type="button" class="remove-item" onclick="removeItem('${id}')">ඉවත් කරන්න</button></div>
    </div>`;
  }).join("");
  cartTotal.textContent = "මිල විමසන්න";
}

checkoutButton.addEventListener("click", () => {
  const entries = Object.entries(cart);
  if (!entries.length) return;
  const lines = entries.map(([id, qty]) => `• ${products[id].name} - ${qty}`);
  const message = [
    "ආයුබෝවන් SIPSARA BOOK SHOP,",
    "මට පහත පොත් ඇණවුම් කිරීමට අවශ්‍යයි:",
    "",
    ...lines,
    "",
    "කරුණාකර මිල සහ ලබාගත හැකි බව දන්වන්න.",
    "ස්තුතියි!"
  ].join("\n");
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener");
});

// Product search and category filters
let activeFilter = "all";
const searchInput = document.getElementById("bookSearch");
function filterProducts() {
  const query = searchInput.value.trim().toLowerCase();
  document.querySelectorAll(".product-card").forEach(card => {
    const categoryMatch = activeFilter === "all" || card.dataset.category === activeFilter;
    const searchMatch = card.dataset.search.toLowerCase().includes(query) ||
      card.innerText.toLowerCase().includes(query);
    card.style.display = categoryMatch && searchMatch ? "" : "none";
  });
}
searchInput.addEventListener("input", filterProducts);
document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    filterProducts();
  });
});

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("show");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
