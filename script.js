// Load data from localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// Update counters on load
updateCounters();

// ===== Men/Women Toggle =====
const menBtn = document.getElementById("menBtn");
const womenBtn = document.getElementById("womenBtn");
const menCats = document.getElementById("menCategories");
const womenCats = document.getElementById("womenCategories");

console.log("Men button:", menBtn);  // Debug log
console.log("Women button:", womenBtn);  // Debug log

if (menBtn && womenBtn && menCats && womenCats) {
  menBtn.addEventListener("click", () => {
    console.log("Men button clicked");  // Debug log
    menBtn.classList.add("active", "men");
    womenBtn.classList.remove("active", "women");
    menCats.classList.remove("hidden");
    womenCats.classList.add("hidden");
    menBtn.setAttribute("aria-pressed", "true");
    womenBtn.setAttribute("aria-pressed", "false");
  });

  womenBtn.addEventListener("click", () => {
    console.log("Women button clicked");  // Debug log
    womenBtn.classList.add("active", "women");
    menBtn.classList.remove("active", "men");
    womenCats.classList.remove("hidden");
    menCats.classList.add("hidden");
    womenBtn.setAttribute("aria-pressed", "true");
    menBtn.setAttribute("aria-pressed", "false");
  });
} else {
  console.error("Toggle elements not found! Check HTML IDs for menBtn, womenBtn, etc.");
}

// ===== Product Expand Modal =====
const expanded = document.getElementById("productExpanded");
const expandedImg = document.getElementById("expandedImg");
const expandedName = document.getElementById("expandedName");
const expandedPrice = document.getElementById("expandedPrice");
const expandedDesc = document.getElementById("expandedDesc");
const closeExpanded = document.getElementById("closeExpanded");
const addToCartBtn = document.getElementById("addToCartBtn");
const addToWishlistBtn = document.getElementById("addToWishlistBtn");

console.log("Expanded modal:", expanded);  // Debug log

document.querySelector(".product-grid").addEventListener("click", (e) => {
  const card = e.target.closest(".product-card");
  if (!card) return;

  console.log("Product card clicked:", card);  // Debug log
  const img = card.querySelector("img");
  expandedImg.src = img.src;
  expandedName.textContent = card.dataset.name || "";
  expandedPrice.textContent = card.dataset.price || "";
  expandedDesc.textContent = card.dataset.desc || "";

  expanded.classList.remove("hidden");
  document.body.appendChild(document.createElement("div")).classList.add("modal-backdrop");
});

if (closeExpanded) {
  closeExpanded.addEventListener("click", () => {
    expanded.classList.add("hidden");
    document.querySelector(".modal-backdrop")?.remove();
  });
}

if (addToCartBtn) {
  addToCartBtn.addEventListener("click", () => {
    const item = {
      name: expandedName.textContent,
      price: parseInt(expandedPrice.textContent.replace('₹', '')),
      img: expandedImg.src,
      desc: expandedDesc.textContent
    };
    if (!cart.find(i => i.name === item.name)) {
      cart.push(item);
      localStorage.setItem('cart', JSON.stringify(cart));
      updateCounters();
      alert(`${item.name} added to cart!`);
    } else {
      alert("Item already in cart!");
    }
  });
}

if (addToWishlistBtn) {
  addToWishlistBtn.addEventListener("click", () => {
    const item = {
      name: expandedName.textContent,
      price: parseInt(expandedPrice.textContent.replace('₹', '')),
      img: expandedImg.src,
      desc: expandedDesc.textContent
    };
    if (!wishlist.find(i => i.name === item.name)) {
      wishlist.push(item);
      localStorage.setItem('wishlist', JSON.stringify(wishlist));
      updateCounters();
      alert(`${item.name} added to wishlist!`);
    } else {
      alert("Item already in wishlist!");
    }
  });
}

// ===== Cart Modal =====
const cartIcon = document.getElementById("cartIcon");
const cartModal = document.getElementById("cartModal");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartSummary = document.getElementById("cartSummary");
const totalItems = document.getElementById("totalItems");
const totalPrice = document.getElementById("totalPrice");
const proceedToBuyBtn = document.getElementById("proceedToBuyBtn");

console.log("Cart icon:", cartIcon);  // Debug log

if (cartIcon) {
  cartIcon.addEventListener("click", () => {
    console.log("Cart icon clicked");  // Debug log
    renderCart();
    cartModal.classList.remove("hidden");
  });
}

if (closeCart) {
  closeCart.addEventListener("click", () => {
    cartModal.classList.add("hidden");
  });
}

if (proceedToBuyBtn) {
  proceedToBuyBtn.addEventListener("click", () => {
    cartModal.classList.add("hidden");
    showCheckoutSummary();
  });
}

// ===== Checkout Modal =====
const checkoutModal = document.getElementById("checkoutModal");
const closeCheckout = document.getElementById("closeCheckout");
const checkoutSummary = document.getElementById("checkoutSummary");
const checkoutTotalItems = document.getElementById("checkoutTotalItems");
const checkoutTotalPrice = document.getElementById("checkoutTotalPrice");
const finalProceedBtn = document.getElementById("finalProceedBtn");
const addressForm = document.getElementById("addressForm");

if (closeCheckout) {
  closeCheckout.addEventListener("click", () => {
    checkoutModal.classList.add("hidden");
  });
}

if (finalProceedBtn) {
  finalProceedBtn.addEventListener("click", () => {
    checkoutSummary.classList.add("hidden");
    addressForm.classList.remove("hidden");
  });
}

if (addressForm) {
  addressForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Purchase Complete! Thank you for shopping with ShopSwipe.");
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCounters();
    checkoutModal.classList.add("hidden");
  });
}

// ===== Helper Functions =====
function updateCounters() {
  const cartCountEl = document.getElementById("cartCount");
  const wishlistCountEl = document.getElementById("wishlistCount");
  if (cartCountEl) cartCountEl.textContent = `(${cart.length})`;
  if (wishlistCountEl) wishlistCountEl.textContent = `(${wishlist.length})`;
}

function renderCart() {
  if (!cartItems) return;
  cartItems.innerHTML = "";
  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
    if (cartSummary) cartSummary.classList.add("hidden");
    return;
  }
  cart.forEach((item, index) => {
    const itemDiv = document.createElement("div");
    itemDiv.classList.add("cart-item");
    itemDiv.innerHTML = `
      <div>
        <img src="${item.img}" alt="${item.name}" style="width: 50px; height: 50px;">
        <p>${item.name} - ₹${item.price}</p>
      </div>
      <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
    `;
    cartItems.appendChild(itemDiv);
  });
  if (totalItems) totalItems.textContent = cart.length;
  if (totalPrice) totalPrice.textContent = cart.reduce((sum, item) => sum + item.price, 0);
  if (cartSummary) cartSummary.classList.remove("hidden");
}

function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCounters();
  renderCart();
}

function showCheckoutSummary() {
  if (checkoutTotalItems) checkoutTotalItems.textContent = cart.length;
  if (checkoutTotalPrice) checkoutTotalPrice.textContent = cart.reduce((sum, item) => sum + item.price, 0);
  if (checkoutModal) checkoutModal.classList.remove("hidden");
  if (checkoutSummary) checkoutSummary.classList.remove("hidden");
  if (addressForm) addressForm.classList.add("hidden");
}

// ===== Mobile Swipe to Add to Cart =====
document.querySelectorAll(".product-card").forEach((card) => {
  let startX = 0;
  card.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
  });
  card.addEventListener("touchend", (e) => {
    const endX = e.changedTouches[0].clientX;
    const diff = endX - startX;
    if (diff > 50) {
      alert(`${card.dataset.name || "Product"} added to cart!`);
    }
  });
});

// ===== Search Functionality =====
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const clearSearchButton = document.getElementById("clearSearchButton");
const allItems = document.querySelectorAll(".product-card, .thrift-item, .category-card");

let searchTimeout;
function filterItems() {
  const searchTerm = searchInput.value.toLowerCase().trim();
  let hasResults = false;

  allItems.forEach(item => {
    const name = item.dataset.name || item.textContent;
    const desc = item.dataset.desc || "";
    if (name.toLowerCase().includes(searchTerm) || desc.toLowerCase().includes(searchTerm)) {
      item.style.display = "block";
      hasResults = true;
    } else {
      item.style.display = "none";
    }
  });

  if (!hasResults && searchTerm) {
    alert("No results found. Try a different search term.");
  }
}

if (searchButton) {
  searchButton.addEventListener("click", filterItems);
}
if (searchInput) {
  searchInput.addEventListener("input", () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(filterItems, 300); // Debounce
  });
  searchInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") filterItems();
  });
}
if (clearSearchButton) {
  clearSearchButton.addEventListener("click", () => {
    searchInput.value = "";
    filterItems();
  });
}

// ===== Chatbot Enhancements =====
const chatToggle = document.getElementById("chatToggle");
const chatbotContainer = document.getElementById("chatbotContainer");
const closeChat = document.getElementById("closeChat");
const chatMessages = document.getElementById("chatMessages");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

let conversationHistory = [];  // Simple memory for context

console.log("Chat toggle element:", chatToggle);  // Debug log
console.log("Chatbot container element:", chatbotContainer);  // Debug log

if (chatToggle && chatbotContainer) {
  chatToggle.addEventListener("click", () => {
    console.log("Chat toggle clicked");  // Debug log
    chatbotContainer.classList.toggle("show");
    if (chatbotContainer.classList.contains("show") && chatMessages.children.length === 0) {
      addMessage("bot", "Hi! I'm ShopSwipe AI. Ask me about styles, outfits, or products! 😊");
      addQuickReplies(["Suggest outfits for a date", "Show me jackets", "Help with casual wear"]);
    }
  });

  if (closeChat) {
    closeChat.addEventListener("click", () => {
      chatbotContainer.classList.remove("show");
    });
  }

  if (sendBtn) {
    sendBtn.addEventListener("click", () => {
      const message = userInput.value.trim();
      if (!message) return;
      addMessage("user", message);
      conversationHistory.push(message);
      userInput.value = "";
      showTypingIndicator();
      setTimeout(() => {
        hideTypingIndicator();
        const response = getAIResponse(message);
        addMessage("bot", response);
        addQuickReplies(getQuickReplies(message));
      }, 1500);  // Simulate delay
    });
  }
} else {
  console.error("Chatbot elements not found! Check HTML IDs.");
}

function addMessage(type, text) {
  const msg = document.createElement("div");
  msg.classList.add("chat-message", type);
  msg.textContent = text;
  if (chatMessages) {
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
}

function showTypingIndicator() {
  const indicator = document.createElement("div");
  indicator.classList.add("chat-message", "bot", "typing");
  indicator.innerHTML = "<span>Typing...</span>";
  if (chatMessages) chatMessages.appendChild(indicator);
}

function hideTypingIndicator() {
  const indicator = document.querySelector(".typing");
  if (indicator) indicator.remove();
}

function addQuickReplies(replies) {
  if (!replies || !replies.length) return;
  const replyContainer = document.createElement("div");
  replyContainer.classList.add("quick-replies");
  replies.forEach(reply => {
    const btn = document.createElement("button");
    btn.textContent = reply;
    btn.addEventListener("click", () => {
      if (userInput) userInput.value = reply;
      if (sendBtn) sendBtn.click();
    });
    replyContainer.appendChild(btn);
  });
  if (chatMessages) chatMessages.appendChild(replyContainer);
}

function getAIResponse(input) {
  const lowerInput = input.toLowerCase();
  conversationHistory.push(lowerInput);

  if (lowerInput.includes("hello") || lowerInput.includes("hi")) {
    return "Hello! What kind of style are you looking for today? Casual, formal, or something trendy?";
  }
  if (lowerInput.includes("jacket") || lowerInput.includes("coat")) {
    return "Jackets are great! Check out our vintage denim or leather options. Pair with jeans for a cool look. What occasion?";
  }
  if (lowerInput.includes("shirt") || lowerInput.includes("tops")) {
    return "Shirts are versatile! Try our classic white or graphic tees. For women, we have chic blouses too.";
  }
  if (lowerInput.includes("date") || lowerInput.includes("casual date")) {
    return "For a casual date, go for our co-ords or a nice shirt with chinos. Add sneakers for comfort!";
  }
  if (lowerInput.includes("concert") || lowerInput.includes("vibes")) {
    return "Concert ready? Our graphic tees and hoodies will fit right in. Don't forget accessories!";
  }
  if (lowerInput.includes("thrift")) {
    return "Thrifting is fun! Browse our vintage jackets and retro hoodies for unique finds.";
  }
  if (lowerInput.includes("help") || lowerInput.includes("what can you do")) {
    return "I can suggest outfits, answer style questions, or help you find products. Try asking about jackets or dates!";
  }
  if (lowerInput.includes("bye") || lowerInput.includes("thanks")) {
    return "You're welcome! Happy shopping on ShopSwipe. Come back anytime! 👋";
  }
  return "Hmm, I'm not sure about that. Try asking about outfits, products, or styles. Or browse our categories!";
}
// ---------- PRODUCT EXPANSION (COMMON FOR ALL PAGES) ----------
document.addEventListener("DOMContentLoaded", () => {
  
  const cards = document.querySelectorAll(".product-card, .thrift-item");
  const modal = document.getElementById("productExpanded");
  const closeBtn = document.getElementById("closeExpanded");

  const expandedImg = document.getElementById("expandedImg");
  const expandedName = document.getElementById("expandedName");
  const expandedPrice = document.getElementById("expandedPrice");
  const expandedDesc = document.getElementById("expandedDesc");

  // Open modal when clicking a card
  cards.forEach(card => {
    card.addEventListener("click", () => {
      expandedImg.src = card.querySelector("img").src;
      expandedName.textContent = card.dataset.name;
      expandedPrice.textContent = card.dataset.price;
      expandedDesc.textContent = card.dataset.desc;

      modal.classList.remove("hidden");
    });
  });

  // Close modal
  closeBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
  });

});

function getQuickReplies(input) {
  const lowerInput = input.toLowerCase();
  if (lowerInput.includes("jacket")) return ["Show me more jackets", "Pair with pants", "Thrift options"];
  if (lowerInput.includes("date")) return ["Formal date ideas", "Casual outfits", "Accessories for dates"];
  return ["Suggest casual wear", "Help with formal", "Browse thrifting"];
}