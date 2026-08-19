/**
 * Kian Tech Store - E-Commerce Engine with User Auth, In-App Live Support, Product Reviews & Full Admin Panel
 * Pure Vanilla JavaScript - Ready for Direct GitHub Pages Drag & Drop
 */

const TELEGRAM_BOT_URL = "https://t.me/kiantechstorebot";

// Initial 10 Products
const DEFAULT_PRODUCTS = [
  {
    id: 1,
    title: "NovaPods X2",
    category: "headphones",
    categoryName: "هدفون",
    price: 2890000,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80",
    description: "صدای فراگیر و حذف نویز فعال در طراحی ارگونومیک و سبک."
  },
  {
    id: 2,
    title: "Sonic Pro",
    category: "headphones",
    categoryName: "هدفون",
    price: 4750000,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
    description: "تجربه شنیداری استودیویی با درایورهای حرفه‌ای و باتری ۶۰ ساعته."
  },
  {
    id: 3,
    title: "Volt 20K",
    category: "powerbanks",
    categoryName: "پاوربانک",
    price: 2150000,
    image: "https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?w=600&auto=format&fit=crop&q=80",
    description: "پاوربانک ۲۰۰۰۰ میلی‌آمپر با فناوری شارژ سریع و طراحی آلومینیومی."
  },
  {
    id: 4,
    title: "GaN 65W",
    category: "chargers",
    categoryName: "شارژر",
    price: 2490000,
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&auto=format&fit=crop&q=80",
    description: "شارژر دیواری فشرده با فناوری گالیوم نیترید برای شارژ ایمن لپ‌تاپ."
  },
  {
    id: 5,
    title: "Flex Cable 100W",
    category: "chargers",
    categoryName: "شارژر",
    price: 590000,
    image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=600&auto=format&fit=crop&q=80",
    description: "کابل بافته شده مقاوم با قابلیت انتقال توان ۱۰۰ وات و داده با سرعت بالا."
  },
  {
    id: 6,
    title: "MagRing 15W",
    category: "chargers",
    categoryName: "شارژر",
    price: 1390000,
    image: "https://images.unsplash.com/photo-1622445262464-84b1456045b6?w=600&auto=format&fit=crop&q=80",
    description: "شارژر بی‌سیم مغناطیسی باریک با اتصال محکم و شارژ سریع."
  },
  {
    id: 7,
    title: "ClearShield",
    category: "cases",
    categoryName: "قاب و کاور",
    price: 790000,
    image: "https://images.unsplash.com/photo-1601593346740-925612772716?w=600&auto=format&fit=crop&q=80",
    description: "قاب شفاف ضد زردی با لبه‌های تقویت شده برای محافظت کامل."
  },
  {
    id: 8,
    title: "FlexDock",
    category: "accessories",
    categoryName: "لوازم جانبی",
    price: 1190000,
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&auto=format&fit=crop&q=80",
    description: "پایه نگهدارنده و شارژ همزمان گوشی، ساعت و هندزفری."
  },
  {
    id: 9,
    title: "Pulse S3",
    category: "smartwatches",
    categoryName: "ساعت هوشمند",
    price: 4990000,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80",
    description: "ساعت هوشمند با بدنه تیتانیومی، پایش دقیق سلامت و صفحه نمایش همیشه روشن."
  },
  {
    id: 10,
    title: "Wave Mini",
    category: "accessories",
    categoryName: "لوازم جانبی",
    price: 2350000,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&auto=format&fit=crop&q=80",
    description: "اسپیکر قابل حمل با صدای ۳۶۰ درجه و مقاومت در برابر آب."
  }
];

// Seed & Fetch Data
function getStoredProducts() {
  const data = localStorage.getItem("kian_products");
  if (!data) {
    localStorage.setItem("kian_products", JSON.stringify(DEFAULT_PRODUCTS));
    return DEFAULT_PRODUCTS;
  }
  return JSON.parse(data);
}

function saveProducts(prods) {
  localStorage.setItem("kian_products", JSON.stringify(prods));
}

// Initial Comments
const DEFAULT_COMMENTS = [
  {
    id: 101,
    productId: 1,
    userId: "user_1",
    userName: "رضا محمدی",
    rating: 5,
    text: "کیفیت صدای شفاف و تفکیک عالی، حذف نویز تو محیط شلوغ واقعا خوب عمل میکنه.",
    date: "۱۴۰۲/۱۰/۱۴",
    status: "approved"
  },
  {
    id: 102,
    productId: 2,
    userId: "user_2",
    userName: "سارا کریمی",
    rating: 5,
    text: "بیس نرم و تفکیک فوق العاده. برای ادیت موزیک عالیه.",
    date: "۱۴۰۲/۱۰/۱۸",
    status: "approved"
  },
  {
    id: 103,
    productId: 4,
    userId: "user_3",
    userName: "علی حسینی",
    rating: 4,
    text: "خیلی کوچیکه و لپ تاپ و گوشیم رو همزمان سریع شارژ میکنه.",
    date: "۱۴۰۲/۱۰/۲۲",
    status: "approved"
  }
];

function getStoredComments() {
  const data = localStorage.getItem("kian_comments");
  if (!data) {
    localStorage.setItem("kian_comments", JSON.stringify(DEFAULT_COMMENTS));
    return DEFAULT_COMMENTS;
  }
  return JSON.parse(data);
}

function saveComments(comments) {
  localStorage.setItem("kian_comments", JSON.stringify(comments));
}

// Initial Support Chats
const DEFAULT_SUPPORT_CHATS = [
  {
    id: 1,
    userId: "کاربر_نمونه",
    userName: "کاربر نمونه",
    userPhone: "۰۹۱۲۳۴۵۶۷۸۹",
    messages: [
      { id: "m1", sender: "user", text: "سلام، آیا هدفون Sonic Pro مهلت تست داره؟", time: "۱۰:۳۰" },
      { id: "m2", sender: "support", text: "سلام وقت بخیر، بله کلیه محصولات کیان تک دارای ۷ روز مهلت تست اصالت و سلامت هستند.", time: "۱۰:۳۲" }
    ]
  }
];

function getStoredChats() {
  const data = localStorage.getItem("kian_support_chats");
  if (!data) {
    localStorage.setItem("kian_support_chats", JSON.stringify(DEFAULT_SUPPORT_CHATS));
    return DEFAULT_SUPPORT_CHATS;
  }
  return JSON.parse(data);
}

function saveChats(chats) {
  localStorage.setItem("kian_support_chats", JSON.stringify(chats));
}

// Blocked Users Store
function getBlockedUsers() {
  return JSON.parse(localStorage.getItem("kian_blocked_users") || "[]");
}

function saveBlockedUsers(list) {
  localStorage.setItem("kian_blocked_users", JSON.stringify(list));
}

function isUserBlocked(userNameOrId, userPhone = "") {
  const list = getBlockedUsers();
  const now = Date.now();
  const ban = list.find(b => (b.userId === userNameOrId || b.userName === userNameOrId || (userPhone && b.userPhone === userPhone)));
  if (!ban) return false;
  if (ban.until === "permanent") return { blocked: true, untilText: "دائم", reason: ban.reason };
  if (now < ban.untilTimestamp) {
    const remainHours = Math.ceil((ban.untilTimestamp - now) / (1000 * 60 * 60));
    return { blocked: true, untilText: `${remainHours} ساعت`, reason: ban.reason };
  }
  // Ban expired, clean up
  const updated = list.filter(b => b.userId !== userNameOrId && b.userName !== userNameOrId);
  saveBlockedUsers(updated);
  return false;
}

// Global Broadcasts Store
function getBroadcastBanner() {
  return localStorage.getItem("kian_broadcast_banner");
}

function setBroadcastBanner(text) {
  if (text) {
    localStorage.setItem("kian_broadcast_banner", text);
  } else {
    localStorage.removeItem("kian_broadcast_banner");
  }
  renderBroadcastBanner();
}

function renderBroadcastBanner() {
  const bannerText = getBroadcastBanner();
  let bannerEl = document.getElementById("site-broadcast-banner");
  if (!bannerEl) return;

  if (bannerText) {
    bannerEl.innerHTML = `
      <div style="display: flex; align-items: center; justify-content: center; gap: 8px;">
        <span style="background: #ef4444; color: #fff; font-size: 0.72rem; padding: 2px 8px; border-radius: 9999px; font-weight: 700;">اطلاعیه مهم</span>
        <span>${bannerText}</span>
      </div>
      <button class="broadcast-close-btn" onclick="dismissBroadcastBanner()" title="بستن">✕</button>
    `;
    bannerEl.classList.add("active");
  } else {
    bannerEl.classList.remove("active");
  }
}

function dismissBroadcastBanner() {
  const bannerEl = document.getElementById("site-broadcast-banner");
  if (bannerEl) bannerEl.classList.remove("active");
}

// Format Toman helper
function formatToman(price) {
  return price.toLocaleString('fa-IR') + ' تومان';
}

// Toast notification
function showToast(msg, isError = false) {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  if (isError) {
    toast.style.background = "#ef4444";
  }
  toast.innerHTML = `<span>${isError ? "✕" : "✓"}</span><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.3s";
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

/* ==========================================================================
   User Auth & Session Management
   ========================================================================== */
function getCurrentUser() {
  const u = localStorage.getItem("kian_current_user");
  return u ? JSON.parse(u) : null;
}

function setCurrentUser(user) {
  if (user) {
    localStorage.setItem("kian_current_user", JSON.stringify(user));
  } else {
    localStorage.removeItem("kian_current_user");
  }
  updateAuthUI();
}

function logoutUser() {
  setCurrentUser(null);
  showToast("با موفقیت از حساب کاربری خارج شدید.");
  closeUserDropdown();
  toggleMenuDrawer(false);
  if (window.location.pathname.includes("admin.html")) {
    window.location.href = "index.html";
  }
}

function toggleUserDropdown() {
  const menu = document.getElementById("user-dropdown-menu");
  if (menu) {
    menu.classList.toggle("open");
  }
}

function closeUserDropdown() {
  const menu = document.getElementById("user-dropdown-menu");
  if (menu) menu.classList.remove("open");
}

function updateAuthUI() {
  const user = getCurrentUser();
  const userBtn = document.getElementById("header-user-btn");
  const menuUserBox = document.getElementById("menu-user-box");
  const adminPill = document.getElementById("header-admin-pill");

  if (adminPill) {
    if (user && user.role === "admin") {
      adminPill.style.display = "inline-flex";
    } else if (window.location.pathname.includes("admin.html")) {
      adminPill.style.display = "inline-flex";
    } else {
      adminPill.style.display = "none";
    }
  }

  if (userBtn) {
    if (user) {
      userBtn.innerHTML = `
        <span style="display:inline-block;width:8px;height:8px;background:${user.role === 'admin' ? '#ef4444' : '#10b981'};border-radius:50%;"></span>
        <span>${user.name}</span>
        ${user.role === 'admin' ? '<span style="font-size:0.7rem;background:#111;color:#fff;padding:1px 6px;border-radius:9999px;">ادمین</span>' : ''}
        <span style="font-size: 0.75rem; margin-right: 2px;">▾</span>
      `;
      userBtn.onclick = (e) => {
        e.stopPropagation();
        toggleUserDropdown();
      };
    } else {
      userBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
          <circle cx="12" cy="7" r="4"></circle>
        </svg>
        <span>ورود / عضویت</span>
      `;
      userBtn.onclick = () => openAuthModal();
    }
  }

  // Update Drawer menu footer
  if (menuUserBox) {
    if (user) {
      menuUserBox.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
          <div>
            <div style="font-weight: 700;">${user.name}</div>
            <div style="font-size: 0.8rem; color: var(--text-muted);">${user.phone || (user.role === 'admin' ? 'مدیر ارشد' : 'کاربر')}</div>
          </div>
          ${user.role === 'admin' ? '<a href="admin.html" class="btn btn-dark" style="font-size: 0.78rem; padding: 6px 12px;">پنل ادمین</a>' : ''}
        </div>
        <button class="btn btn-outline" style="width: 100%; color: var(--accent-red); border-color: #fecaca; font-size: 0.88rem; padding: 8px;" onclick="logoutUser()">
          خروج از اکانت
        </button>
      `;
    } else {
      menuUserBox.innerHTML = `
        <button class="btn btn-dark" style="width: 100%;" onclick="toggleMenuDrawer(false); openAuthModal();">
          ورود به حساب / ثبت‌نام
        </button>
      `;
    }
  }
}

function openAuthModal(tab = "login") {
  const backdrop = document.getElementById("auth-modal-backdrop");
  if (backdrop) {
    switchAuthTab(tab);
    backdrop.classList.add("open");
  }
}

function closeAuthModal() {
  const backdrop = document.getElementById("auth-modal-backdrop");
  if (backdrop) backdrop.classList.remove("open");
}

function switchAuthTab(tab) {
  const loginTabBtn = document.getElementById("tab-login-btn");
  const regTabBtn = document.getElementById("tab-register-btn");
  const loginForm = document.getElementById("auth-login-form");
  const regForm = document.getElementById("auth-register-form");

  if (tab === "login") {
    loginTabBtn?.classList.add("active");
    regTabBtn?.classList.remove("active");
    if (loginForm) loginForm.style.display = "block";
    if (regForm) regForm.style.display = "none";
  } else {
    loginTabBtn?.classList.remove("active");
    regTabBtn?.classList.add("active");
    if (loginForm) loginForm.style.display = "none";
    if (regForm) regForm.style.display = "block";
  }
}

/* ==========================================================================
   Slide-out Site Menu Drawer
   ========================================================================== */
function toggleMenuDrawer(open = null) {
  const drawer = document.getElementById("site-menu-drawer");
  const backdrop = document.getElementById("menu-drawer-backdrop");
  if (!drawer || !backdrop) return;

  const isOpen = open !== null ? open : !drawer.classList.contains("open");
  if (isOpen) {
    drawer.classList.add("open");
    backdrop.classList.add("open");
  } else {
    drawer.classList.remove("open");
    backdrop.classList.remove("open");
  }
}

/* ==========================================================================
   Shopping Cart Logic
   ========================================================================== */
let cart = JSON.parse(localStorage.getItem("kian_cart") || "[]");

function saveCart() {
  localStorage.setItem("kian_cart", JSON.stringify(cart));
  updateCartBadge();
  renderCartDrawer();
}

function updateCartBadge() {
  const badge = document.getElementById("cart-badge-count");
  if (badge) {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = totalCount.toLocaleString("fa-IR");
    badge.style.display = totalCount > 0 ? "flex" : "none";
  }
}

function addToCart(productId) {
  const prods = getStoredProducts();
  const product = prods.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart();
  showToast(`«${product.title}» به سبد اضافه شد.`);
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
}

function toggleCartDrawer(open = null) {
  const drawer = document.getElementById("cart-drawer");
  const backdrop = document.getElementById("cart-backdrop");
  if (!drawer || !backdrop) return;

  const isOpen = open !== null ? open : !drawer.classList.contains("open");
  if (isOpen) {
    renderCartDrawer();
    drawer.classList.add("open");
    backdrop.classList.add("open");
  } else {
    drawer.classList.remove("open");
    backdrop.classList.remove("open");
  }
}

function renderCartDrawer() {
  const listEl = document.getElementById("cart-items-list");
  const totalEl = document.getElementById("cart-total-price");
  if (!listEl || !totalEl) return;

  if (cart.length === 0) {
    listEl.innerHTML = `
      <div style="text-align: center; padding: 40px 10px; color: var(--text-muted);">
        <p>سبد خرید شما خالی است.</p>
      </div>
    `;
    totalEl.textContent = '۰ تومان';
    return;
  }

  let total = 0;
  listEl.innerHTML = cart.map(item => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    return `
      <div class="cart-item-row">
        <img src="${item.image}" alt="${item.title}" class="cart-item-img" />
        <div>
          <h4 class="cart-item-title">${item.title}</h4>
          <p class="cart-item-price">${formatToman(item.price)} × ${item.quantity.toLocaleString('fa-IR')}</p>
        </div>
        <button onclick="removeFromCart(${item.id})" style="color: var(--text-muted); padding: 6px;" title="حذف">✕</button>
      </div>
    `;
  }).join("");

  totalEl.textContent = formatToman(total);
}

function checkoutCartInTelegram() {
  if (cart.length === 0) {
    showToast("سبد خرید شما خالی است.");
    return;
  }
  window.open(TELEGRAM_BOT_URL, "_blank");
}

function orderInTelegram(productId) {
  const prods = getStoredProducts();
  const p = prods.find(x => x.id === productId);
  if (p) {
    window.open(`${TELEGRAM_BOT_URL}?start=order_${p.id}`, "_blank");
  } else {
    window.open(TELEGRAM_BOT_URL, "_blank");
  }
}

/* ==========================================================================
   Product Detail & Reviews Modal (Login Required to Review)
   ========================================================================== */
let activeProductModalId = null;
let selectedStarRating = 5;

function openProductModal(productId) {
  const prods = getStoredProducts();
  const p = prods.find(x => x.id === productId);
  if (!p) return;

  activeProductModalId = productId;
  selectedStarRating = 5;

  const backdrop = document.getElementById("product-detail-modal-backdrop");
  if (!backdrop) return;

  document.getElementById("modal-p-img").src = p.image;
  document.getElementById("modal-p-title").textContent = p.title;
  document.getElementById("modal-p-desc").textContent = p.description;
  document.getElementById("modal-p-price").textContent = formatToman(p.price);
  document.getElementById("modal-p-order-btn").onclick = () => orderInTelegram(p.id);
  document.getElementById("modal-p-cart-btn").onclick = () => addToCart(p.id);

  renderModalReviews(productId);
  backdrop.classList.add("open");
}

function closeProductModal() {
  const backdrop = document.getElementById("product-detail-modal-backdrop");
  if (backdrop) backdrop.classList.remove("open");
}

function setReviewStar(stars) {
  selectedStarRating = stars;
  const starBtns = document.querySelectorAll(".star-btn");
  starBtns.forEach((btn, idx) => {
    if (idx < stars) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

function renderModalReviews(productId) {
  const listEl = document.getElementById("modal-reviews-list");
  const authPromptBox = document.getElementById("review-auth-prompt");
  const formBox = document.getElementById("review-form-container");
  if (!listEl) return;

  const user = getCurrentUser();
  if (user) {
    if (authPromptBox) authPromptBox.style.display = "none";
    if (formBox) formBox.style.display = "block";
  } else {
    if (authPromptBox) authPromptBox.style.display = "block";
    if (formBox) formBox.style.display = "none";
  }

  const allComments = getStoredComments();
  const prodComments = allComments.filter(c => c.productId === productId && (c.status === "approved" || (user && (c.userId === user.id || c.userName === user.name))));

  if (prodComments.length === 0) {
    listEl.innerHTML = `
      <div style="text-align: center; padding: 24px; color: var(--text-muted); font-size: 0.9rem;">
        هنوز نظری برای این محصول ثبت نشده است. اولین نفری باشید که نظر خود را ثبت می‌کنید!
      </div>
    `;
    return;
  }

  listEl.innerHTML = prodComments.map(c => `
    <div class="review-item-card">
      <div class="review-item-top">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span class="review-author">${c.userName}</span>
          ${c.status === 'pending' ? '<span class="review-status-badge status-pending">در انتظار تایید</span>' : '<span class="review-status-badge status-approved">تایید شده</span>'}
        </div>
        <div style="display: flex; align-items: center; gap: 10px;">
          <span style="color: #f59e0b; font-size: 0.85rem;">${'★'.repeat(c.rating)}${'☆'.repeat(5 - c.rating)}</span>
          <span class="review-date">${c.date}</span>
        </div>
      </div>
      <p class="review-comment-text">${c.text}</p>
    </div>
  `).join("");
}

function submitProductReview(e) {
  e.preventDefault();
  const user = getCurrentUser();
  if (!user) {
    showToast("برای ثبت نظر ابتدا باید وارد حساب کاربری خود شوید.", true);
    openAuthModal();
    return;
  }

  // Check ban
  const banStatus = isUserBlocked(user.name, user.phone);
  if (banStatus && banStatus.blocked) {
    showToast(`حساب کاربری شما به علت «${banStatus.reason || 'تخلف'}» تا ${banStatus.untilText} مسدود است و امکان ثبت نظر را ندارید.`, true);
    return;
  }

  const textInput = document.getElementById("review-comment-input");
  const text = textInput.value.trim();
  if (!text) return;

  const newComment = {
    id: Date.now(),
    productId: activeProductModalId,
    userId: user.id || user.name,
    userName: user.name,
    userPhone: user.phone || "",
    rating: selectedStarRating,
    text: text,
    date: new Date().toLocaleDateString("fa-IR"),
    status: user.role === "admin" ? "approved" : "pending"
  };

  const comments = getStoredComments();
  comments.unshift(newComment);
  saveComments(comments);

  textInput.value = "";
  renderModalReviews(activeProductModalId);
  showToast(user.role === "admin" ? "نظر با موفقیت ثبت و منتشر شد." : "نظر شما ثبت شد و پس از تایید مدیریت نمایش داده می‌شود.");
}

/* ==========================================================================
   Live Support Chat Widget (Login Required to Chat)
   ========================================================================== */
function toggleLiveChat(open = null) {
  const box = document.getElementById("live-chat-box");
  if (!box) return;

  const isOpen = open !== null ? open : !box.classList.contains("open");
  if (isOpen) {
    box.classList.add("open");
    renderLiveChatMessages();
    const dot = document.getElementById("chat-unread-dot");
    if (dot) dot.style.display = "none";
  } else {
    box.classList.remove("open");
  }
}

function getActiveChatSession() {
  const user = getCurrentUser();
  if (!user) return null;

  const chats = getStoredChats();
  let session = chats.find(c => c.userName === user.name || (user.phone && c.userPhone === user.phone));
  if (!session) {
    session = {
      id: Date.now(),
      userId: user.name,
      userName: user.name,
      userPhone: user.phone || "",
      messages: [
        { id: "init_1", sender: "support", text: `سلام ${user.name} عزیز! به پشتیبانی آنلاین کیان تک خوش آمدید. چگونه می‌توانیم کمکتان کنیم؟`, time: "هم‌اکنون" }
      ]
    };
    chats.push(session);
    saveChats(chats);
  }
  return session;
}

function renderLiveChatMessages() {
  const container = document.getElementById("chat-messages-container");
  const authPrompt = document.getElementById("chat-auth-prompt");
  const inputBar = document.getElementById("chat-input-bar");
  if (!container) return;

  const user = getCurrentUser();

  if (!user) {
    if (authPrompt) authPrompt.style.display = "flex";
    if (inputBar) inputBar.style.display = "none";
    container.innerHTML = `
      <div class="chat-msg-bubble chat-msg-support">
        سلام! برای ارتباط مستقیم با بخش پشتیبانی کیان تک و پیگیری سفارش‌ها، لطفاً وارد حساب خود شوید.
        <span class="chat-msg-time">هم‌اکنون</span>
      </div>
    `;
    return;
  }

  if (authPrompt) authPrompt.style.display = "none";
  if (inputBar) inputBar.style.display = "flex";

  const session = getActiveChatSession();
  container.innerHTML = session.messages.map(m => `
    <div class="chat-msg-bubble ${m.sender === 'user' ? 'chat-msg-user' : 'chat-msg-support'}">
      ${m.text}
      <span class="chat-msg-time">${m.time}</span>
    </div>
  `).join("");

  container.scrollTop = container.scrollHeight;
}

function sendLiveChatMessage(e) {
  e.preventDefault();
  const user = getCurrentUser();
  if (!user) {
    showToast("برای ارسال پیام در پشتیبانی ابتدا وارد حساب کاربری خود شوید.", true);
    openAuthModal();
    return;
  }

  const input = document.getElementById("chat-input-text");
  const text = input.value.trim();
  if (!text) return;

  // Check ban
  const banStatus = isUserBlocked(user.name, user.phone);
  if (banStatus && banStatus.blocked) {
    showToast(`حساب شما تا ${banStatus.untilText} در بخش پشتیبانی مسدود است.`, true);
    return;
  }

  const session = getActiveChatSession();
  const now = new Date();
  const timeStr = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;

  session.messages.push({
    id: "m_" + Date.now(),
    sender: "user",
    text: text,
    time: timeStr
  });

  const chats = getStoredChats();
  const idx = chats.findIndex(c => c.userName === session.userName);
  if (idx !== -1) chats[idx] = session;
  saveChats(chats);

  input.value = "";
  renderLiveChatMessages();
}

/* ==========================================================================
   Catalog Page Renderer
   ========================================================================== */
function setupCatalog() {
  const grid = document.getElementById("catalog-products-grid");
  const pills = document.querySelectorAll(".catalog-pill");
  if (!grid || pills.length === 0) return;

  function renderGrid(filteredProducts) {
    const allComments = getStoredComments();

    grid.innerHTML = filteredProducts.map(p => {
      const pComments = allComments.filter(c => c.productId === p.id && c.status === "approved");
      const avgRating = pComments.length ? (pComments.reduce((acc, c) => acc + c.rating, 0) / pComments.length).toFixed(1) : "۵.۰";

      return `
        <div class="product-item-card" id="product-${p.id}">
          <div class="product-item-img-wrap" onclick="openProductModal(${p.id})">
            <img src="${p.image}" alt="${p.title}" class="product-item-img" loading="lazy" />
          </div>
          <div class="product-review-badge" onclick="openProductModal(${p.id})" style="cursor: pointer;">
            <span>★</span>
            <span>${avgRating}</span>
            <span style="color: var(--text-muted); font-size: 0.75rem;">(${pComments.length.toLocaleString('fa-IR')} نظر)</span>
          </div>
          <h3 class="product-item-name" onclick="openProductModal(${p.id})">${p.title}</h3>
          <p class="product-item-desc">${p.description}</p>
          <div class="product-item-price">${formatToman(p.price)}</div>
          <div class="product-item-actions">
            <button class="btn btn-product-order" onclick="orderInTelegram(${p.id})">
              <span>سفارش در تلگرام</span>
              <span style="font-size: 0.8rem; margin-right: 4px;">▷</span>
            </button>
            <button class="btn btn-outline" style="padding: 8px; font-size: 0.82rem;" onclick="openProductModal(${p.id})">
              مشاهده و ثبت نظر
            </button>
          </div>
        </div>
      `;
    }).join("");
  }

  const products = getStoredProducts();
  renderGrid(products);

  pills.forEach(pill => {
    pill.addEventListener("click", () => {
      pills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      const cat = pill.dataset.category;
      const currentProds = getStoredProducts();
      if (cat === "all") {
        renderGrid(currentProds);
      } else {
        const filtered = currentProds.filter(p => p.category === cat);
        renderGrid(filtered);
      }
    });
  });
}

/* ==========================================================================
   FAQ & Forms Handlers
   ========================================================================== */
function setupFAQ() {
  const headers = document.querySelectorAll(".faq-accordion-header");
  headers.forEach(header => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      item.classList.toggle("open");
    });
  });
}

function setupContactForm() {
  const form = document.getElementById("kian-contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("پیام شما دریافت شد. در حال انتقال به ربات تلگرام...");
      setTimeout(() => {
        window.open(TELEGRAM_BOT_URL, "_blank");
      }, 1000);
    });
  }
}

// Auth Forms Handler
function setupAuthForms() {
  const loginForm = document.getElementById("auth-login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const userField = document.getElementById("login-user").value.trim();
      const passField = document.getElementById("login-pass").value.trim();

      // Check Admin Credentials: Username 'KIAN' and Password 'TECH' (case-insensitive)
      if (userField.toUpperCase() === "KIAN" && passField.toUpperCase() === "TECH") {
        const adminUser = {
          id: "admin_kian",
          name: "مدیر ارشد کیان تک",
          phone: "KIAN",
          role: "admin"
        };
        setCurrentUser(adminUser);
        closeAuthModal();
        showToast("ورود با دسترسی مدیر ارشد با موفقیت انجام شد.");
        window.location.href = "admin.html";
        return;
      }

      // Normal User Login
      const user = {
        id: "usr_" + userField.replace(/\D/g, "") || "usr_" + Date.now(),
        name: userField,
        phone: userField,
        role: "user"
      };

      setCurrentUser(user);
      closeAuthModal();
      showToast(`خوش آمدید، ${user.name}`);
      renderLiveChatMessages();
    });
  }

  const regForm = document.getElementById("auth-register-form");
  if (regForm) {
    regForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("reg-name").value.trim();
      const phone = document.getElementById("reg-phone").value.trim();

      const user = {
        id: "usr_" + Date.now(),
        name: name,
        phone: phone,
        role: "user"
      };

      setCurrentUser(user);
      closeAuthModal();
      showToast(`ثبت‌نام با موفقیت انجام شد. خوش آمدید ${name}!`);
      renderLiveChatMessages();
    });
  }
}

/* ==========================================================================
   Admin Panel Engine (admin.html)
   ========================================================================== */
let adminActiveChatUserId = null;
let adminClockInterval = null;

function initAdminPanel() {
  const user = getCurrentUser();
  if (!user || user.role !== "admin") {
    const container = document.getElementById("admin-page-container");
    if (container) {
      container.innerHTML = `
        <div style="text-align:center; padding: 100px 20px;">
          <h2 style="font-size: 1.8rem; font-weight: 800; margin-bottom: 16px;">دسترسی به پنل مدیریت محدود است</h2>
          <p style="color: var(--text-subtle); margin-bottom: 24px;">برای دسترسی به این بخش باید با نام کاربری و رمز عبور مدیر وارد شوید.</p>
          <button class="btn btn-dark" onclick="openAuthModal('login')">ورود به حساب</button>
        </div>
      `;
    }
    return;
  }

  initAdminTopBar();
  switchAdminTab("products");
}

function initAdminTopBar() {
  // Live clock ticker
  function updateClock() {
    const clockEl = document.getElementById("admin-live-clock");
    if (clockEl) {
      const now = new Date();
      const timeStr = now.toLocaleTimeString("fa-IR", { hour12: false });
      clockEl.textContent = timeStr;
    }
  }
  updateClock();
  if (adminClockInterval) clearInterval(adminClockInterval);
  adminClockInterval = setInterval(updateClock, 1000);

  updateAdminTopBarChips();

  // Close search dropdown on clicking outside
  document.addEventListener("click", (e) => {
    const dropdown = document.getElementById("admin-search-dropdown");
    const searchInput = document.getElementById("admin-global-search-input");
    if (dropdown && !e.target.closest(".admin-top-search-wrap")) {
      dropdown.classList.remove("open");
    }
  });
}

function updateAdminTopBarChips() {
  const prods = getStoredProducts();
  const comments = getStoredComments();
  const chats = getStoredChats();
  const blocked = getBlockedUsers();
  const banner = localStorage.getItem("kian_broadcast_banner");

  const cChip = document.getElementById("top-chip-pending-comments");
  const sChip = document.getElementById("top-chip-active-chats");
  const bChip = document.getElementById("top-chip-blocked-users");

  const pendingCount = comments.filter(c => c.status === "pending").length;

  if (cChip) {
    cChip.textContent = `نظرات در انتظار: ${pendingCount.toLocaleString('fa-IR')}`;
    if (pendingCount > 0) {
      cChip.classList.add("chip-badge-alert");
    } else {
      cChip.classList.remove("chip-badge-alert");
    }
  }

  if (sChip) {
    sChip.textContent = `گفتگوهای پشتیبانی: ${chats.length.toLocaleString('fa-IR')}`;
  }

  if (bChip) {
    bChip.textContent = `کاربران مسدود: ${blocked.length.toLocaleString('fa-IR')}`;
  }

  // Update Segmented Tab Badges
  const bProd = document.getElementById("tab-badge-products");
  const bSupp = document.getElementById("tab-badge-support");
  const bComm = document.getElementById("tab-badge-comments");
  const bBroad = document.getElementById("tab-badge-broadcast");
  const bBlock = document.getElementById("tab-badge-blocked");

  if (bProd) bProd.textContent = prods.length.toLocaleString('fa-IR');
  if (bSupp) bSupp.textContent = chats.length.toLocaleString('fa-IR');
  if (bComm) {
    bComm.textContent = pendingCount.toLocaleString('fa-IR');
    bComm.className = pendingCount > 0 ? "admin-tab-badge badge-alert" : "admin-tab-badge";
  }
  if (bBroad) bBroad.textContent = banner ? "فعال" : "ارسال";
  if (bBlock) bBlock.textContent = blocked.length.toLocaleString('fa-IR');
}

// Global Admin Search Handler
function handleAdminGlobalSearch(query) {
  const q = query.trim().toLowerCase();
  const dropdown = document.getElementById("admin-search-dropdown");
  if (!dropdown) return;

  if (!q) {
    dropdown.classList.remove("open");
    dropdown.innerHTML = "";
    return;
  }

  const prods = getStoredProducts().filter(p => p.title.toLowerCase().includes(q) || (p.description && p.description.toLowerCase().includes(q)) || p.category.toLowerCase().includes(q));
  const chats = getStoredChats().filter(c => c.userName.toLowerCase().includes(q) || (c.userPhone && c.userPhone.includes(q)) || c.messages.some(m => m.text.toLowerCase().includes(q)));
  const comments = getStoredComments().filter(c => c.userName.toLowerCase().includes(q) || c.text.toLowerCase().includes(q));
  const blocked = getBlockedUsers().filter(b => b.userName.toLowerCase().includes(q) || b.userId.toLowerCase().includes(q) || (b.reason && b.reason.toLowerCase().includes(q)));

  const totalResults = prods.length + chats.length + comments.length + blocked.length;

  if (totalResults === 0) {
    dropdown.innerHTML = '<div style="padding: 16px; text-align: center; color: var(--text-muted); font-size: 0.85rem;">موردی با این عبارت پیدا نشد.</div>';
    dropdown.classList.add("open");
    return;
  }

  let html = '';

  if (prods.length > 0) {
    html += '<div style="padding: 6px 14px; background: #f8fafc; font-size: 0.75rem; font-weight: 800; color: #475569;">محصولات (' + prods.length + ')</div>';
    html += prods.slice(0, 3).map(p => `
      <div class="admin-search-item" onclick="switchAdminTab('products'); openEditProductModal(${p.id}); document.getElementById('admin-search-dropdown').classList.remove('open');">
        <div style="display: flex; align-items: center; gap: 8px;">
          <img src="${p.image}" style="width: 28px; height: 28px; object-fit: contain; border-radius: 4px;" />
          <strong style="font-size: 0.85rem;">${p.title}</strong>
        </div>
        <span style="font-size: 0.78rem; color: var(--text-muted);">${formatToman(p.price)}</span>
      </div>
    `).join("");
  }

  if (chats.length > 0) {
    html += '<div style="padding: 6px 14px; background: #f8fafc; font-size: 0.75rem; font-weight: 800; color: #475569;">گفتگوهای پشتیبانی (' + chats.length + ')</div>';
    html += chats.slice(0, 3).map(c => `
      <div class="admin-search-item" onclick="switchAdminTab('support'); adminSelectChat('${c.userId || c.userName}'); document.getElementById('admin-search-dropdown').classList.remove('open');">
        <div>
          <strong style="font-size: 0.85rem;">${c.userName}</strong>
          <p style="font-size: 0.75rem; color: var(--text-muted); margin-top: 2px;">${c.messages.length} پیام در گفتگو</p>
        </div>
        <span class="btn btn-sm btn-outline" style="font-size: 0.75rem; padding: 4px 8px;">مشاهده چت</span>
      </div>
    `).join("");
  }

  if (comments.length > 0) {
    html += '<div style="padding: 6px 14px; background: #f8fafc; font-size: 0.75rem; font-weight: 800; color: #475569;">نظرات کاربران (' + comments.length + ')</div>';
    html += comments.slice(0, 3).map(c => `
      <div class="admin-search-item" onclick="switchAdminTab('comments'); document.getElementById('admin-search-dropdown').classList.remove('open');">
        <div>
          <strong style="font-size: 0.85rem;">${c.userName}:</strong>
          <span style="font-size: 0.78rem; color: var(--text-subtle);">${c.text.slice(0, 40)}...</span>
        </div>
        <span style="font-size: 0.75rem; font-weight: 700; color: ${c.status === 'approved' ? '#059669' : '#d97706'};">${c.status === 'approved' ? 'تایید شده' : 'در انتظار'}</span>
      </div>
    `).join("");
  }

  if (blocked.length > 0) {
    html += '<div style="padding: 6px 14px; background: #fef2f2; font-size: 0.75rem; font-weight: 800; color: #991b1b;">کاربران مسدود (' + blocked.length + ')</div>';
    html += blocked.slice(0, 2).map(b => `
      <div class="admin-search-item" onclick="switchAdminTab('blocked'); document.getElementById('admin-search-dropdown').classList.remove('open');">
        <div>
          <strong style="font-size: 0.85rem; color: var(--accent-red);">${b.userName}</strong>
          <span style="font-size: 0.75rem; color: var(--text-muted);"> (${b.untilText})</span>
        </div>
        <span class="btn btn-sm btn-success" style="font-size: 0.72rem; padding: 3px 8px;" onclick="event.stopPropagation(); adminUnblockUser('${b.userId}');">رفع مسدودی</span>
      </div>
    `).join("");
  }

  dropdown.innerHTML = html;
  dropdown.classList.add("open");
}

// Quick Modals from Top Bar
function openDirectMessageModal() {
  const modal = document.getElementById("quick-direct-message-modal");
  if (modal) modal.classList.add("open");
}

function closeDirectMessageModal() {
  const modal = document.getElementById("quick-direct-message-modal");
  if (modal) modal.classList.remove("open");
}

function handleQuickDirectMessageSubmit(e) {
  e.preventDefault();
  const username = document.getElementById("quick-msg-username").value.trim();
  const text = document.getElementById("quick-msg-text").value.trim();
  if (!username || !text) return;

  const chats = getStoredChats();
  let chat = chats.find(c => c.userName === username || c.userId === username);

  const now = new Date();
  const timeStr = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;

  if (!chat) {
    chat = {
      id: Date.now(),
      userId: username,
      userName: username,
      userPhone: "",
      messages: []
    };
    chats.push(chat);
  }

  chat.messages.push({
    id: "m_admin_top_" + Date.now(),
    sender: "support",
    text: text,
    time: timeStr
  });

  saveChats(chats);
  closeDirectMessageModal();
  document.getElementById("quick-msg-username").value = "";
  document.getElementById("quick-msg-text").value = "";
  showToast(`پیام پشتیبانی برای کاربر «${username}» ارسال شد.`);
  updateAdminTopBarChips();
  renderAdminStats();
  if (document.getElementById("admin-view-support") && document.getElementById("admin-view-support").style.display !== "none") {
    adminSelectChat(chat.userId || chat.userName);
  }
}

function openQuickBanModal() {
  const targetUser = prompt("نام کاربری یا شناسه کاربری که می‌خواهید مسدود کنید را وارد کنید:");
  if (targetUser && targetUser.trim()) {
    openBanModal(targetUser.trim(), targetUser.trim());
  }
}

function adminResetDemoData() {
  if (!confirm("آیا از بازنشانی داده‌های نمونه اولیه (محصولات و تنظیمات دمو) به حالت پیش‌فرض اطمینان دارید؟")) return;
  localStorage.removeItem("kian_products");
  localStorage.removeItem("kian_comments");
  localStorage.removeItem("kian_support_chats");
  localStorage.removeItem("kian_blocked_users");
  localStorage.removeItem("kian_broadcast_banner");

  getStoredProducts();
  getStoredComments();
  getStoredChats();

  showToast("داده‌های پنل با موفقیت به حالت پیش‌فرض بازنشانی شدند.");
  switchAdminTab("products");
  updateAdminTopBarChips();
}

function switchAdminTab(tabName) {
  document.querySelectorAll(".admin-tab-btn, .admin-nav-item").forEach(btn => {
    if (btn.dataset.tab === tabName) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  const views = ["products", "support", "comments", "broadcast", "blocked"];
  views.forEach(v => {
    const el = document.getElementById(`admin-view-${v}`);
    if (el) el.style.display = (v === tabName) ? "block" : "none";
  });

  if (tabName === "products") renderAdminProducts();
  if (tabName === "support") renderAdminSupport();
  if (tabName === "comments") renderAdminComments();
  if (tabName === "broadcast") renderAdminBroadcastView();
  if (tabName === "blocked") renderAdminBlockedUsers();

  updateAdminTopBarChips();
}

let currentAdminProductCategory = 'all';

function adminFilterProductsByCategory(category, btnEl) {
  currentAdminProductCategory = category;
  if (btnEl && btnEl.parentElement) {
    btnEl.parentElement.querySelectorAll(".category-pill").forEach(b => b.classList.remove("active"));
    btnEl.classList.add("active");
  }
  renderAdminProducts();
}

// 1. Admin Products CRUD & Edit
function renderAdminProducts() {
  const listEl = document.getElementById("admin-products-table-body");
  if (!listEl) return;

  let prods = getStoredProducts();
  if (currentAdminProductCategory && currentAdminProductCategory !== 'all') {
    prods = prods.filter(p => p.category === currentAdminProductCategory);
  }

  if (prods.length === 0) {
    listEl.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 24px; color: var(--text-muted);">محصولی در این دسته‌بندی یافت نشد.</td></tr>';
    return;
  }

  listEl.innerHTML = prods.map(p => `
    <tr>
      <td><img src="${p.image}" style="width: 48px; height: 48px; object-fit: contain; border-radius: 8px; border: 1px solid var(--border-subtle); background: #fff;" /></td>
      <td><strong>${p.title}</strong></td>
      <td><span class="category-pill" style="font-size: 0.78rem; padding: 3px 10px;">${p.categoryName || p.category}</span></td>
      <td><strong>${formatToman(p.price)}</strong></td>
      <td style="text-align: left;">
        <div style="display: flex; gap: 6px; justify-content: flex-end;">
          <button class="btn btn-sm btn-outline" style="font-size: 0.82rem; padding: 6px 12px;" onclick="openEditProductModal(${p.id})">✏️ اصلاح و ویرایش</button>
          <button class="btn btn-sm btn-danger" style="font-size: 0.82rem; padding: 6px 10px;" onclick="adminDeleteProduct(${p.id})">🗑️ حذف</button>
        </div>
      </td>
    </tr>
  `).join("");
}

function handleAdminDirectSupportSubmit(e) {
  e.preventDefault();
  const userField = document.getElementById("admin-direct-support-user").value.trim();
  const textField = document.getElementById("admin-direct-support-text").value.trim();
  if (!userField || !textField) return;

  const chats = getStoredChats();
  let chat = chats.find(c => c.userName === userField || c.userId === userField);
  const now = new Date();
  const timeStr = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;

  if (!chat) {
    chat = {
      id: Date.now(),
      userId: userField,
      userName: userField,
      userPhone: "",
      messages: []
    };
    chats.push(chat);
  }

  chat.messages.push({
    id: "m_admin_" + Date.now(),
    sender: "support",
    text: textField,
    time: timeStr
  });

  saveChats(chats);
  document.getElementById("admin-direct-support-user").value = "";
  document.getElementById("admin-direct-support-text").value = "";
  showToast(`پیام برای کاربر «${userField}» با موفقیت ارسال شد.`);
  adminSelectChat(chat.userId || chat.userName);
  updateAdminTopBarChips();
}

function adminAddProduct(e) {
  e.preventDefault();
  const title = document.getElementById("new-p-title").value.trim();
  const category = document.getElementById("new-p-category").value;
  const categoryName = document.getElementById("new-p-category").options[document.getElementById("new-p-category").selectedIndex].text;
  const price = parseInt(document.getElementById("new-p-price").value, 10);
  const image = document.getElementById("new-p-image").value.trim() || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80";
  const desc = document.getElementById("new-p-desc").value.trim();

  const newP = {
    id: Date.now(),
    title,
    category,
    categoryName,
    price,
    image,
    description: desc
  };

  const prods = getStoredProducts();
  prods.unshift(newP);
  saveProducts(prods);

  showToast(`محصول «${title}» با موفقیت افزوده شد.`);
  document.getElementById("add-product-modal").classList.remove("open");
  renderAdminProducts();
  renderAdminStats();
}

function openEditProductModal(id) {
  const prods = getStoredProducts();
  const p = prods.find(x => x.id === id);
  if (!p) return;

  document.getElementById("edit-p-id").value = p.id;
  document.getElementById("edit-p-title").value = p.title;
  document.getElementById("edit-p-category").value = p.category;
  document.getElementById("edit-p-price").value = p.price;
  document.getElementById("edit-p-image").value = p.image;
  document.getElementById("edit-p-desc").value = p.description;

  document.getElementById("edit-product-modal").classList.add("open");
}

function closeEditProductModal() {
  document.getElementById("edit-product-modal").classList.remove("open");
}

function adminSaveEditedProduct(e) {
  e.preventDefault();
  const id = parseInt(document.getElementById("edit-p-id").value, 10);
  const title = document.getElementById("edit-p-title").value.trim();
  const category = document.getElementById("edit-p-category").value;
  const categoryName = document.getElementById("edit-p-category").options[document.getElementById("edit-p-category").selectedIndex].text;
  const price = parseInt(document.getElementById("edit-p-price").value, 10);
  const image = document.getElementById("edit-p-image").value.trim();
  const desc = document.getElementById("edit-p-desc").value.trim();

  let prods = getStoredProducts();
  const idx = prods.findIndex(x => x.id === id);
  if (idx !== -1) {
    prods[idx] = {
      ...prods[idx],
      title,
      category,
      categoryName,
      price,
      image,
      description: desc
    };
    saveProducts(prods);
    showToast(`محصول «${title}» با موفقیت اصلاح و بروزرسانی شد.`);
    closeEditProductModal();
    renderAdminProducts();
  }
}

function adminDeleteProduct(id) {
  if (!confirm("آیا از حذف این محصول اطمینان دارید؟")) return;
  let prods = getStoredProducts();
  prods = prods.filter(p => p.id !== id);
  saveProducts(prods);
  showToast("محصول حذف شد.");
  renderAdminProducts();
  renderAdminStats();
}

// 2. Admin Support Management (Enter Username + Reply)
function renderAdminSupport() {
  const chatListEl = document.getElementById("admin-chat-threads-list");
  if (!chatListEl) return;

  const chats = getStoredChats();
  if (chats.length === 0) {
    chatListEl.innerHTML = '<p style="padding: 20px; color: var(--text-muted); font-size: 0.88rem;">گفتگویی وجود ندارد.</p>';
    return;
  }

  chatListEl.innerHTML = chats.map(c => `
    <div class="admin-chat-thread-item ${adminActiveChatUserId === (c.userId || c.userName) ? 'active' : ''}" onclick="adminSelectChat('${c.userId || c.userName}')" style="padding: 12px; border-bottom: 1px solid var(--border-subtle); cursor: pointer; border-radius: 8px; margin-bottom: 4px;">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <strong>${c.userName}</strong>
        <span style="font-size: 0.75rem; color: var(--text-muted);">${c.messages.length} پیام</span>
      </div>
      <p style="font-size: 0.8rem; color: var(--text-subtle); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 4px;">
        ${c.messages.length ? c.messages[c.messages.length - 1].text : 'بدون پیام'}
      </p>
    </div>
  `).join("");

  if (!adminActiveChatUserId && chats.length > 0) {
    adminSelectChat(chats[0].userId || chats[0].userName);
  }
}

function adminSelectChat(userIdOrName) {
  adminActiveChatUserId = userIdOrName;
  renderAdminSupport();

  const chats = getStoredChats();
  const chat = chats.find(c => (c.userId === userIdOrName || c.userName === userIdOrName));
  const detailBox = document.getElementById("admin-chat-detail-box");
  if (!detailBox || !chat) return;

  detailBox.innerHTML = `
    <div style="padding: 16px; border-bottom: 1px solid var(--border-subtle); display: flex; justify-content: space-between; align-items: center;">
      <div>
        <h3 style="font-size: 1.1rem; font-weight: 800;">${chat.userName}</h3>
        <span style="font-size: 0.8rem; color: var(--text-subtle);">شناسه/شماره: ${chat.userPhone || chat.userId}</span>
      </div>
      <div style="display: flex; gap: 8px;">
        <button class="btn btn-sm btn-danger" onclick="openBanModal('${chat.userId || chat.userName}', '${chat.userName}')">مسدود کردن کاربر</button>
        <button class="btn btn-sm btn-outline" onclick="adminDeleteThread('${chat.userId || chat.userName}')">حذف کل گفتگو</button>
      </div>
    </div>
    <div id="admin-chat-messages-scroll" style="height: 300px; overflow-y: auto; padding: 16px; display: flex; flex-direction: column; gap: 12px; background: #fafbfc;">
      ${chat.messages.map(m => `
        <div style="display: flex; justify-content: space-between; align-items: flex-start; padding: 8px 12px; border-radius: 12px; background: ${m.sender === 'support' ? '#111' : '#fff'}; color: ${m.sender === 'support' ? '#fff' : '#111'}; border: 1px solid var(--border-subtle); max-width: 80%; align-self: ${m.sender === 'support' ? 'flex-end' : 'flex-start'};">
          <div>
            <div style="font-size: 0.88rem;">${m.text}</div>
            <span style="font-size: 0.68rem; opacity: 0.7;">${m.time}</span>
          </div>
          <button onclick="adminDeleteMessage('${chat.userId || chat.userName}', '${m.id}')" style="color: ${m.sender === 'support' ? '#f87171' : '#999'}; margin-right: 8px; font-size: 0.75rem;" title="حذف این پیام">✕</button>
        </div>
      `).join("")}
    </div>
    <form onsubmit="adminSendReply(event)" style="padding: 14px 16px; border-top: 1px solid var(--border-subtle); display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; gap: 10px; align-items: center;">
        <label style="font-size: 0.82rem; font-weight: 700; white-space: nowrap;">نام کاربری کاربر:</label>
        <input type="text" id="admin-reply-username" class="auth-input" value="${chat.userName}" style="margin: 0; padding: 8px 12px;" required />
      </div>
      <div style="display: flex; gap: 8px;">
        <input type="text" id="admin-reply-input" class="auth-input" placeholder="جواب کاربر را اینجا بنویسید..." style="margin: 0;" required />
        <button type="submit" class="btn btn-dark" style="white-space: nowrap; padding: 10px 20px;">ارسال پاسخ</button>
      </div>
    </form>
  `;

  const scrollEl = document.getElementById("admin-chat-messages-scroll");
  if (scrollEl) scrollEl.scrollTop = scrollEl.scrollHeight;
}

function adminSendDirectMessage(e) {
  e.preventDefault();
  const targetUsername = document.getElementById("direct-chat-username").value.trim();
  const text = document.getElementById("direct-chat-text").value.trim();
  if (!targetUsername || !text) return;

  const chats = getStoredChats();
  let chat = chats.find(c => c.userName === targetUsername || c.userId === targetUsername);

  const now = new Date();
  const timeStr = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;

  if (!chat) {
    chat = {
      id: Date.now(),
      userId: targetUsername,
      userName: targetUsername,
      userPhone: "",
      messages: []
    };
    chats.push(chat);
  }

  chat.messages.push({
    id: "m_admin_" + Date.now(),
    sender: "support",
    text: text,
    time: timeStr
  });

  saveChats(chats);
  showToast(`پیام برای کاربر «${targetUsername}» با موفقیت ارسال شد.`);
  document.getElementById("direct-chat-username").value = "";
  document.getElementById("direct-chat-text").value = "";
  adminSelectChat(targetUsername);
  renderAdminStats();
}

function adminSendReply(e) {
  e.preventDefault();
  const targetUsername = document.getElementById("admin-reply-username").value.trim();
  const input = document.getElementById("admin-reply-input");
  const text = input.value.trim();
  if (!text || !targetUsername) return;

  const chats = getStoredChats();
  let chat = chats.find(c => (c.userName === targetUsername || c.userId === targetUsername || c.userId === adminActiveChatUserId));
  if (!chat) {
    chat = {
      id: Date.now(),
      userId: targetUsername,
      userName: targetUsername,
      userPhone: "",
      messages: []
    };
    chats.push(chat);
  }

  const now = new Date();
  const timeStr = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;

  chat.messages.push({
    id: "m_admin_" + Date.now(),
    sender: "support",
    text: text,
    time: timeStr
  });

  saveChats(chats);
  input.value = "";
  adminSelectChat(chat.userId || chat.userName);
  showToast(`جواب کاربر با موفقیت ارسال شد.`);
}

function adminDeleteMessage(userId, msgId) {
  if (!confirm("آیا از حذف این پیام اطمینان دارید؟")) return;
  const chats = getStoredChats();
  const chat = chats.find(c => (c.userId === userId || c.userName === userId));
  if (!chat) return;

  chat.messages = chat.messages.filter(m => m.id !== msgId);
  saveChats(chats);
  adminSelectChat(userId);
  showToast("پیام حذف شد.");
}

function adminDeleteThread(userId) {
  if (!confirm("آیا از حذف کل تاریخچه این گفتگو اطمینان دارید؟")) return;
  let chats = getStoredChats();
  chats = chats.filter(c => c.userId !== userId && c.userName !== userId);
  saveChats(chats);
  adminActiveChatUserId = null;
  renderAdminSupport();
  showToast("گفتگو حذف شد.");
}

// 3. Admin Comments Moderation
function renderAdminComments() {
  const listEl = document.getElementById("admin-comments-table-body");
  if (!listEl) return;

  const comments = getStoredComments();
  const products = getStoredProducts();

  listEl.innerHTML = comments.map(c => {
    const prod = products.find(p => p.id === c.productId);
    const prodTitle = prod ? prod.title : "محصول نامشخص";

    return `
      <tr>
        <td><strong>${c.userName}</strong><br><span style="font-size: 0.75rem; color: var(--text-muted);">${c.userPhone || c.userId}</span></td>
        <td>${prodTitle}</td>
        <td>${'★'.repeat(c.rating)}</td>
        <td style="max-width: 280px; line-height: 1.5;">${c.text}</td>
        <td>
          ${c.status === 'approved' ? '<span class="review-status-badge status-approved">تایید شده</span>' : '<span class="review-status-badge status-pending">در انتظار تایید</span>'}
        </td>
        <td>
          <div style="display: flex; gap: 6px;">
            ${c.status !== 'approved' ? `<button class="btn btn-sm btn-success" onclick="adminApproveComment(${c.id})">تایید نظر</button>` : ''}
            <button class="btn btn-sm btn-danger" onclick="adminDeleteComment(${c.id})">حذف</button>
            <button class="btn btn-sm btn-outline" onclick="openBanModal('${c.userId || c.userName}', '${c.userName}')">مسدود کردن</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

function adminApproveComment(commentId) {
  const comments = getStoredComments();
  const c = comments.find(x => x.id === commentId);
  if (c) {
    c.status = "approved";
    saveComments(comments);
    showToast("نظر تایید و منتشر شد.");
    renderAdminComments();
    renderAdminStats();
  }
}

function adminDeleteComment(commentId) {
  if (!confirm("آیا از حذف این نظر اطمینان دارید؟")) return;
  let comments = getStoredComments();
  comments = comments.filter(x => x.id !== commentId);
  saveComments(comments);
  showToast("نظر حذف شد.");
  renderAdminComments();
  renderAdminStats();
}

// 4. Admin Broadcast Messages to ALL Users
function renderAdminBroadcastView() {
  const currentBanner = getBroadcastBanner();
  const currentBannerEl = document.getElementById("admin-current-broadcast-display");
  if (currentBannerEl) {
    if (currentBanner) {
      currentBannerEl.innerHTML = `
        <div style="padding: 16px; background: #fafbfc; border: 1px solid var(--border-subtle); border-radius: 12px; display: flex; justify-content: space-between; align-items: center;">
          <div>
            <span style="font-size: 0.8rem; color: var(--text-muted);">اطلاعیه فعال بالای سایت:</span>
            <p style="font-weight: 700; margin-top: 4px;">${currentBanner}</p>
          </div>
          <button class="btn btn-sm btn-danger" onclick="adminRemoveBroadcast()">حذف اطلاعیه</button>
        </div>
      `;
    } else {
      currentBannerEl.innerHTML = '<p style="color: var(--text-muted); font-size: 0.9rem;">هیچ اطلاعیه فعالی بالای سایت وجود ندارد.</p>';
    }
  }
}

function adminSendBroadcastToAll(e) {
  e.preventDefault();
  const title = document.getElementById("broadcast-title").value.trim();
  const text = document.getElementById("broadcast-text").value.trim();
  const setTopBanner = document.getElementById("broadcast-as-banner").checked;

  if (!text) return;

  // 1. Add as message to all users' support chats
  const chats = getStoredChats();
  const now = new Date();
  const timeStr = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;

  chats.forEach(chat => {
    chat.messages.push({
      id: "broadcast_" + Date.now(),
      sender: "support",
      text: `📢 اطلاعیه همگانی: ${title ? title + ' - ' : ''}${text}`,
      time: timeStr
    });
  });
  saveChats(chats);

  // 2. Set as top global banner if selected
  if (setTopBanner) {
    setBroadcastBanner(title ? `${title}: ${text}` : text);
  }

  showToast("پیام همگانی با موفقیت برای تمامی کاربران ارسال شد.");
  document.getElementById("broadcast-title").value = "";
  document.getElementById("broadcast-text").value = "";
  renderAdminBroadcastView();
}

function adminRemoveBroadcast() {
  setBroadcastBanner(null);
  showToast("اطلاعیه بالای سایت حذف شد.");
  renderAdminBroadcastView();
}

// 5. Admin Blocked Users Management
let banTargetUserId = null;
let banTargetUserName = null;

function openBanModal(userId, userName) {
  banTargetUserId = userId;
  banTargetUserName = userName;

  const modal = document.getElementById("ban-user-modal");
  const targetLabel = document.getElementById("ban-modal-target-name");
  if (targetLabel) targetLabel.textContent = userName;
  if (modal) modal.classList.add("open");
}

function closeBanModal() {
  const modal = document.getElementById("ban-user-modal");
  if (modal) modal.classList.remove("open");
}

function confirmBanUser(e) {
  e.preventDefault();
  if (!banTargetUserId) return;

  const durationHours = document.getElementById("ban-duration-select").value;
  const reason = document.getElementById("ban-reason-input").value.trim() || "تخلف و عدم رعایت قوانین سایت";

  let untilTimestamp = null;
  let untilText = "";

  if (durationHours === "permanent") {
    untilText = "دائم";
  } else {
    const hours = parseInt(durationHours, 10);
    untilTimestamp = Date.now() + (hours * 60 * 60 * 1000);
    untilText = `${hours} ساعت`;
  }

  const blockedList = getBlockedUsers();
  const existingIdx = blockedList.findIndex(b => b.userId === banTargetUserId || b.userName === banTargetUserName);

  const newBan = {
    userId: banTargetUserId,
    userName: banTargetUserName,
    until: durationHours === "permanent" ? "permanent" : "temporary",
    untilTimestamp: untilTimestamp,
    untilText: untilText,
    reason: reason,
    date: new Date().toLocaleDateString("fa-IR")
  };

  if (existingIdx !== -1) {
    blockedList[existingIdx] = newBan;
  } else {
    blockedList.push(newBan);
  }

  saveBlockedUsers(blockedList);
  closeBanModal();
  showToast(`کاربر «${banTargetUserName}» به مدت ${untilText} مسدود شد.`);
  renderAdminBlockedUsers();
  renderAdminStats();
}

function renderAdminBlockedUsers() {
  const listEl = document.getElementById("admin-blocked-table-body");
  if (!listEl) return;

  const blocked = getBlockedUsers();
  if (blocked.length === 0) {
    listEl.innerHTML = '<tr><td colspan="5" style="text-align: center; color: var(--text-muted); padding: 24px;">هیچ کاربری مسدود نیست.</td></tr>';
    return;
  }

  listEl.innerHTML = blocked.map(b => `
    <tr>
      <td><strong>${b.userName}</strong></td>
      <td>${b.userId}</td>
      <td><span style="color: var(--accent-red); font-weight: 700;">${b.untilText}</span></td>
      <td>${b.reason}</td>
      <td>
        <button class="btn btn-sm btn-success" onclick="adminUnblockUser('${b.userId}')">رفع مسدودی</button>
      </td>
    </tr>
  `).join("");
}

function adminUnblockUser(userId) {
  let list = getBlockedUsers();
  list = list.filter(b => b.userId !== userId && b.userName !== userId);
  saveBlockedUsers(list);
  showToast("کاربر با موفقیت رفع مسدودی شد.");
  renderAdminBlockedUsers();
  renderAdminStats();
}

/* ==========================================================================
   DOM Ready Initialization
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  getStoredProducts();
  getStoredComments();
  getStoredChats();

  updateAuthUI();
  updateCartBadge();
  renderBroadcastBanner();
  setupCatalog();
  setupFAQ();
  setupContactForm();
  setupAuthForms();

  // Global click listener to close dropdowns
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#header-user-btn") && !e.target.closest("#user-dropdown-menu")) {
      closeUserDropdown();
    }
  });

  if (window.location.pathname.includes("admin.html")) {
    initAdminPanel();
  }
});
