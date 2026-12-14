/* ============================================================
   DesiWear — Shared Store (products, cart, user, shared UI)
   Loaded on every page.
   ============================================================ */

const U = (id, w = 500) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80`;

const IMG = {
  teeWhite:     U("1521572163474-6864f9cf17ab"),
  teeHang:      U("1576566588028-4147f3842f27"),
  teeGraphic:   U("1583743814966-8936f5b7be1a"),
  teeRelaxed:   U("1620799140408-edc6dcb6d633"),
  shirtCrisp:   U("1602810318383-e386cc2a3ccf"),
  shirtSet:     U("1596755094514-f87e34085b2c"),
  shirtLinen:   U("1598033129183-c4f50c736f10"),
  jeansSlim:    U("1542272604-787c3835535d"),
  jeansStraight:U("1602293589930-45aad59ba3ab"),
  denimBlue:    U("1594633312681-425c7b97ccd1"),
  jacketLeather:U("1551028719-00167b16eac5"),
  jacketDenim:  U("1523205771623-e0faa4d2813d"),
  jacketBomber: U("1591047139829-d91aecb6caea"),
  hoodieCozy:   U("1556821840-3a63f95609a7"),
  hoodieOver:   U("1620799140188-3b2a02fd9a77"),
  dressParty:   U("1595777457583-95e059d581b8"),
  dressFloral:  U("1572804013309-59a88b7e92f1"),
  sweatStreet:  U("1618354691373-d851c5c3a990"),
  rack:         U("1483985988355-763728e1935b", 900),
  clothing:     U("1516257984-b1b4d707412e", 900),
};

const products = [
  { id: 1,  name: "Classic White Tee",      desc: "Soft premium cotton, har outfit ke saath perfect.",   price: 799,  old: 1199, img: IMG.teeWhite,      cat: "T-Shirts",   tag: "Bestseller" },
  { id: 2,  name: "Graphic Print Tee",      desc: "Bold graphic, street style ka naya look.",            price: 899,  old: 1299, img: IMG.teeGraphic,    cat: "T-Shirts",   tag: "New" },
  { id: 3,  name: "Relaxed Fit Tee",        desc: "Loose comfortable fit, daily wear ke liye.",          price: 749,  old: 1099, img: IMG.teeRelaxed,    cat: "T-Shirts",   tag: "Value" },
  { id: 4,  name: "Hanging Cotton Tee",     desc: "Breathable cotton, garmi mein bhi cool.",             price: 699,  old: 999,  img: IMG.teeHang,       cat: "T-Shirts",   tag: "Hot" },

  { id: 5,  name: "Crisp Cotton Shirt",     desc: "Formal aur casual — dono ke liye ideal shirt.",       price: 1299, old: 1899, img: IMG.shirtCrisp,    cat: "Shirts",     tag: "Bestseller" },
  { id: 6,  name: "Everyday Shirt Set",     desc: "Multi-pack comfortable daily shirts.",                price: 1899, old: 2599, img: IMG.shirtSet,      cat: "Shirts",     tag: "Value" },
  { id: 7,  name: "Linen Casual Shirt",     desc: "Light linen, summer ka perfect pick.",                price: 1499, old: 2099, img: IMG.shirtLinen,    cat: "Shirts",     tag: "New" },

  { id: 8,  name: "Slim Fit Denim",         desc: "Stretch denim, din bhar comfortable.",                price: 1599, old: 2199, img: IMG.jeansSlim,     cat: "Jeans",      tag: "Trending" },
  { id: 9,  name: "Straight Leg Jeans",     desc: "Classic straight fit, timeless look.",                price: 1799, old: 2399, img: IMG.jeansStraight, cat: "Jeans",      tag: "New" },
  { id: 10, name: "Classic Blue Denim",     desc: "Deep blue wash, durable denim fabric.",               price: 1699, old: 2299, img: IMG.denimBlue,     cat: "Jeans",      tag: "Bestseller" },

  { id: 11, name: "Vintage Leather Jacket", desc: "Winter ka ultimate style statement.",                 price: 3499, old: 4999, img: IMG.jacketLeather, cat: "Jackets",    tag: "-30%" },
  { id: 12, name: "Denim Jacket",           desc: "Rugged denim jacket, layering ke liye best.",         price: 2299, old: 3099, img: IMG.jacketDenim,   cat: "Jackets",    tag: "Hot" },
  { id: 13, name: "Bomber Jacket",          desc: "Sleek bomber, modern streetwear vibe.",               price: 2599, old: 3499, img: IMG.jacketBomber,  cat: "Jackets",    tag: "New" },

  { id: 14, name: "Cozy Fleece Hoodie",     desc: "Ultra-soft fleece, thand mein warm rakhe.",           price: 1499, old: 2099, img: IMG.hoodieCozy,    cat: "Hoodies",    tag: "Hot" },
  { id: 15, name: "Oversized Hoodie",       desc: "Relaxed oversized fit, comfort ka dhamaka.",          price: 1699, old: 2299, img: IMG.hoodieOver,    cat: "Hoodies",    tag: "New" },

  { id: 16, name: "Elegant Party Dress",    desc: "Occasion wear ke liye graceful silhouette.",          price: 2799, old: 3899, img: IMG.dressParty,    cat: "Dresses",    tag: "-28%" },
  { id: 17, name: "Summer Floral Dress",    desc: "Halka floral dress, summer vibes ke liye.",           price: 1999, old: 2799, img: IMG.dressFloral,   cat: "Dresses",    tag: "Trending" },

  { id: 18, name: "Streetwear Sweatshirt",  desc: "Relaxed fit, urban streetwear vibe.",                 price: 1399, old: 1999, img: IMG.sweatStreet,   cat: "Sweatshirts",tag: "New" },
];

const CATEGORY_ORDER = ["T-Shirts", "Shirts", "Jeans", "Jackets", "Hoodies", "Dresses", "Sweatshirts"];

/* ---------------- Helpers ---------------- */
const $  = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const money = (n) => "₹" + Number(n).toLocaleString("en-IN");

/* ---------------- Cart (localStorage) ---------------- */
const CART_KEY = "desiwear_cart";
let cart = (() => { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { return []; } })();

function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }
function cartCount() { return cart.reduce((s, i) => s + i.qty, 0); }
function cartTotal() { return cart.reduce((s, i) => s + i.price * i.qty, 0); }

function refreshBadge(bump) {
  $$("#cart-count").forEach((el) => {
    el.textContent = cartCount();
    if (bump && cartCount() > 0) {
      el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump");
    }
  });
}

function addToCart(p, size) {
  const ex = cart.find((i) => i.id === p.id && i.size === size);
  if (ex) ex.qty += 1;
  else cart.push({ id: p.id, name: p.name, price: p.price, img: p.img, size, qty: 1 });
  saveCart(); refreshBadge(true); renderCart();
}

function removeFromCart(id, size) {
  cart = cart.filter((i) => !(i.id === id && i.size === size));
  saveCart(); refreshBadge(false); renderCart();
}

function clearCart() { cart = []; saveCart(); refreshBadge(false); renderCart(); }

function renderCart() {
  const box = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  if (!box) return;
  if (cart.length === 0) {
    box.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛍️</div>
        <p>Cart khali hai</p>
        <a class="btn btn-ghost" href="shop.html">Shopping shuru karo</a>
      </div>`;
    if (totalEl) totalEl.textContent = money(0);
    return;
  }
  box.innerHTML = cart.map((i) => `
    <div class="cart-item">
      <img src="${i.img}" alt="${i.name}" />
      <div class="info">
        <div class="nm">${i.name}</div>
        <div class="sz">Size: ${i.size} · Qty: ${i.qty}</div>
        <div class="pr">${money(i.price * i.qty)}</div>
      </div>
      <button class="rm" onclick="removeFromCart(${i.id},'${i.size}')">×</button>
    </div>`).join("");
  if (totalEl) totalEl.textContent = money(cartTotal());
}

function toggleCart() {
  const sb = document.getElementById("cart-sidebar");
  const ov = document.getElementById("cart-overlay");
  if (!sb) return;
  const open = sb.classList.toggle("open");
  if (ov) ov.classList.toggle("show", open);
  document.body.style.overflow = open ? "hidden" : "";
  if (open) renderCart();
}

function checkoutGo() {
  if (cart.length === 0) { toast("🛒 Cart khali hai — pehle kuch add karo!"); return; }
  // Cart ko URL se pass karo taaki har environment mein checkout mein items dikhein
  const data = encodeURIComponent(JSON.stringify(cart));
  location.href = "checkout.html?cart=" + data;
}

/* ---------------- Toast ---------------- */
function toast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove("show"), 2600);
}

/* ---------------- User (Gmail / OTP) ---------------- */
const USER_KEY = "desiwear_user";
function getUser() { try { return JSON.parse(localStorage.getItem(USER_KEY)); } catch (e) { return null; } }
function setUser(u) { localStorage.setItem(USER_KEY, JSON.stringify(u)); refreshUserUI(); }
function logoutUser() { localStorage.removeItem(USER_KEY); refreshUserUI(); }

function refreshUserUI() {
  const user = getUser();
  $$(".btn-signin").forEach((btn) => {
    if (user) {
      btn.textContent = "Hi, " + (user.name ? user.name.split(" ")[0] : "You");
      btn.onclick = (e) => {
        e.preventDefault();
        if (confirm("Logout karna hai?")) { logoutUser(); toast("👋 Logout ho gaya"); }
      };
    } else {
      btn.textContent = "Sign In";
      btn.onclick = (e) => { e.preventDefault(); openSignIn(); };
    }
  });
}

function googleLogin() {
  const msg = document.getElementById("otp-msg");
  const btn = document.getElementById("gmail-btn");
  if (btn) { btn.classList.add("loading"); btn.disabled = true; }
  if (msg) { msg.style.color = "#2563eb"; msg.textContent = "⏳ Google se connect ho raha hai..."; }
  setTimeout(() => {
    setUser({ name: "Demo User", email: "demo.user@gmail.com", method: "google" });
    if (msg) { msg.style.color = "#16a34a"; msg.textContent = "✅ Signed in as demo.user@gmail.com"; }
    if (btn) { btn.classList.remove("loading"); btn.disabled = false; }
    setTimeout(() => { closeSignIn(); toast("🎉 Google se login successful!"); }, 900);
  }, 1400);
}

/* ---------------- Sign In Modal ---------------- */
function openSignIn() {
  resetOTP();
  const m = document.getElementById("signin-modal");
  if (m) m.classList.add("show");
  document.body.style.overflow = "hidden";
}
function closeSignIn() {
  const m = document.getElementById("signin-modal");
  if (m) m.classList.remove("show");
  document.body.style.overflow = "";
  resetOTP();
}
function resetOTP() {
  const s1 = document.getElementById("otp-step-1");
  const s2 = document.getElementById("otp-step-2");
  const msg = document.getElementById("otp-msg");
  if (s1) s1.style.display = "block";
  if (s2) s2.style.display = "none";
  if (msg) msg.textContent = "";
  const phone = document.getElementById("phone-input");
  if (phone) phone.value = "";
  $$(".otp-digit").forEach((i) => (i.value = ""));
}
function sendOTP() {
  const phone = document.getElementById("phone-input");
  const msg = document.getElementById("otp-msg");
  if (!phone || !/^\d{10}$/.test(phone.value.trim())) {
    if (msg) { msg.style.color = "#ef4444"; msg.textContent = "⚠️ 10 digit ka valid mobile number darj karein."; }
    return;
  }
  if (msg) { msg.style.color = "#16a34a"; msg.textContent = `✅ OTP bhej diya gaya ${phone.value.trim()} par (Demo).`; }
  document.getElementById("otp-step-1").style.display = "none";
  document.getElementById("otp-step-2").style.display = "block";
  setTimeout(() => {
    const demo = "123456";
    $$(".otp-digit").forEach((d, i) => (d.value = demo[i] || ""));
    const d = $$(".otp-digit")[5]; if (d) d.focus();
  }, 500);
}
function verifyOTP() {
  let otp = "";
  $$(".otp-digit").forEach((d) => (otp += d.value));
  const msg = document.getElementById("otp-msg");
  if (otp.length !== 6) {
    if (msg) { msg.style.color = "#ef4444"; msg.textContent = "⚠️ 6 digit ka pura OTP darj karein."; }
    return;
  }
  if (msg) { msg.style.color = "#16a34a"; msg.textContent = "✅ Sign in successful!"; }
  setUser({ name: "Mobile User", phone: document.getElementById("phone-input").value.trim(), method: "otp" });
  setTimeout(() => { closeSignIn(); toast("🎉 Welcome to DesiWear!"); }, 900);
}

/* ---------------- Product Modal ---------------- */
let currentProduct = null;
let currentSize = "L";

function openProduct(p) {
  currentProduct = p;
  currentSize = "L";
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set("modal-name", p.name);
  set("modal-desc", p.desc);
  set("modal-price", money(p.price));
  set("modal-old", money(p.old));
  set("modal-save", "Bachao " + money(p.old - p.price));
  set("modal-tag", "-" + Math.round((1 - p.price / p.old) * 100) + "%");
  const img = document.getElementById("modal-img");
  if (img) { img.src = p.img; img.alt = p.name; }
  $$(".size-chip").forEach((c) => c.classList.toggle("active", c.textContent.trim() === "L"));
  $$(".cloth").forEach((c) => c.classList.remove("active"));
  const match = [...$$(".cloth")].find((c) => c.dataset.id == p.id);
  if (match) match.classList.add("active");
  const m = document.getElementById("product-modal");
  if (m) m.classList.add("show");
  document.body.style.overflow = "hidden";
}
function closeProduct() {
  const m = document.getElementById("product-modal");
  if (m) m.classList.remove("show");
  $$(".cloth").forEach((c) => c.classList.remove("active"));
  document.body.style.overflow = "";
}
function addToCartCurrent() {
  if (!currentProduct) return;
  addToCart(currentProduct, currentSize);
  toast(`✅ ${currentProduct.name} (${currentSize}) cart mein add ho gaya`);
  closeProduct();
}

/* ---------------- Shared card helpers ---------------- */
function productCardHTML(p) {
  return `
    <article class="feature-card reveal" data-id="${p.id}">
      <div class="feature-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
        <span class="feature-badge">${p.tag}</span>
        <button class="feature-wish" onclick="likeWish(this,event)">🤍</button>
      </div>
      <div class="feature-body">
        <span class="cat">${p.cat}</span>
        <h3>${p.name}</h3>
        <div class="feature-price-row">
          <div class="feature-price">${money(p.price)} <s>${money(p.old)}</s></div>
          <button class="feature-add" onclick="quickAdd(${p.id}, event)" title="Add to cart">+</button>
        </div>
      </div>
    </article>`;
}

function likeWish(btn, e) {
  e.stopPropagation();
  btn.classList.toggle("liked");
  btn.textContent = btn.classList.contains("liked") ? "❤️" : "🤍";
}

function quickAdd(id, e) {
  e.stopPropagation();
  const p = products.find((x) => x.id === id);
  addToCart(p, "M");
  toast(`✅ ${p.name} cart mein add ho gaya`);
}

function attachTilt(card) {
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateY(-6px)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(900px) rotateX(0) rotateY(0) translateY(0)";
  });
}

function bindCards(scope) {
  scope.querySelectorAll(".feature-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".feature-wish") || e.target.closest(".feature-add")) return;
      const p = products.find((x) => x.id == card.dataset.id);
      if (p) openProduct(p);
    });
    attachTilt(card);
  });
}

/* ---------------- Shared animations ---------------- */
function initReveal() {
  const els = $$(".reveal");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  els.forEach((el) => io.observe(el));
}

function initCounters() {
  const counters = $$("[data-count]");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const target = parseFloat(el.dataset.count);
      const isDecimal = !Number.isInteger(target);
      const dur = 1400, start = performance.now();
      function tick(now) {
        const prog = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - prog, 3);
        const val = target * eased;
        el.textContent = isDecimal ? val.toFixed(1) : Math.floor(val).toLocaleString("en-IN");
        if (prog < 1) requestAnimationFrame(tick);
        else el.textContent = isDecimal ? target.toFixed(1) : target.toLocaleString("en-IN");
      }
      requestAnimationFrame(tick);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach((c) => io.observe(c));
}

/* ---------------- Shared UI injection ---------------- */
function injectSharedUI() {
  if (document.getElementById("cart-sidebar")) return;
  document.body.insertAdjacentHTML("beforeend", `
    <div id="cart-overlay" class="overlay" onclick="toggleCart()"></div>
    <div id="cart-sidebar" class="cart-sidebar">
      <div class="cart-header">
        <h3>🛒 Your Cart</h3>
        <button onclick="toggleCart()">✕</button>
      </div>
      <div id="cart-items" class="cart-items"></div>
      <div class="cart-footer">
        <div class="cart-total"><span>Total</span><span id="cart-total">₹0</span></div>
        <button class="btn btn-primary btn-full" onclick="checkoutGo()">Checkout →</button>
      </div>
    </div>

    <div id="signin-modal" class="modal">
      <div class="modal-content signin-card">
        <button class="close-btn" onclick="closeSignIn()">&times;</button>
        <div class="modal-header">
          <div class="modal-icon">🔐</div>
          <h2>Sign In</h2>
          <p class="modal-hint">Continue to shop your favourites</p>
        </div>
        <button id="gmail-btn" class="gmail-btn" onclick="googleLogin()">
          <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
          </svg>
          <span>Continue with Google</span>
        </button>
        <div class="divider"><span>or continue with mobile OTP</span></div>
        <div id="otp-step-1" class="otp-step">
          <label>Aapka mobile number</label>
          <div class="input-wrap"><span>+91</span><input type="tel" id="phone-input" placeholder="9XXXXXXXXX" maxlength="10" /></div>
          <button class="btn btn-primary btn-full" onclick="sendOTP()">OTP Bhejein</button>
        </div>
        <div id="otp-step-2" class="otp-step" style="display:none;">
          <label>6 digit OTP darj karein</label>
          <div class="otp-inputs">
            <input maxlength="1" class="otp-digit" data-index="0" />
            <input maxlength="1" class="otp-digit" data-index="1" />
            <input maxlength="1" class="otp-digit" data-index="2" />
            <input maxlength="1" class="otp-digit" data-index="3" />
            <input maxlength="1" class="otp-digit" data-index="4" />
            <input maxlength="1" class="otp-digit" data-index="5" />
          </div>
          <button class="btn btn-primary btn-full" onclick="verifyOTP()">Verify &amp; Sign In</button>
        </div>
        <p id="otp-msg" class="msg"></p>
        <p class="otp-note">Demo mode: koi bhi 6-digit OTP kaam karega.</p>
      </div>
    </div>

    <div id="product-modal" class="modal">
      <div class="modal-content product-card">
        <button class="close-btn" onclick="closeProduct()">&times;</button>
        <div class="product-top">
          <div class="product-swing">
            <div class="hanger-big"></div>
            <div class="product-frame"><img id="modal-img" src="" alt="Product" /></div>
          </div>
          <div class="product-tag" id="modal-tag">-28%</div>
        </div>
        <div class="product-info">
          <div class="product-meta"><span class="dot"></span> In Stock</div>
          <h2 id="modal-name">Product Name</h2>
          <p id="modal-desc">Stylish aur comfortable kapda.</p>
          <div class="product-price">
            <span id="modal-price" class="price">₹999</span>
            <span id="modal-old" class="old-price">₹1499</span>
            <span class="save-tag" id="modal-save">Bachao ₹500</span>
          </div>
          <div class="size-row">
            <span>Size:</span>
            <div class="sizes">
              <button class="size-chip">S</button>
              <button class="size-chip">M</button>
              <button class="size-chip active">L</button>
              <button class="size-chip">XL</button>
            </div>
          </div>
          <div class="product-actions">
            <button class="btn btn-primary btn-lg" onclick="addToCartCurrent()">Add to Cart 🛒</button>
            <button class="btn btn-ghost" onclick="closeProduct()">Band karein</button>
          </div>
        </div>
      </div>
    </div>

    <div id="toast" class="toast"></div>
  `);
}

function bindSharedUI() {
  $$(".otp-digit").forEach((input, i) => {
    input.addEventListener("input", () => {
      if (input.value && i < 5) $$(".otp-digit")[i + 1].focus();
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && !input.value && i > 0) $$(".otp-digit")[i - 1].focus();
    });
  });
  $$(".size-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      $$(".size-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      currentSize = chip.textContent.trim();
    });
  });
}

window.addEventListener("click", (e) => {
  if (e.target === document.getElementById("signin-modal")) closeSignIn();
  if (e.target === document.getElementById("product-modal")) closeProduct();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeProduct(); closeSignIn();
    const sb = document.getElementById("cart-sidebar");
    if (sb && sb.classList.contains("open")) toggleCart();
  }
});

/* ---------------- Init shared ---------------- */
injectSharedUI();
bindSharedUI();
refreshBadge(false);
renderCart();
refreshUserUI();
