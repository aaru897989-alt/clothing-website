/* ============================================================
   DesiWear — Checkout page script
   ============================================================ */

let discountRate = 0;
let paymentMethod = "upi";

/* Cart URL se load karo (storage isolated ho tab bhi kaam kare) */
(function loadCartFromURL() {
  try {
    const raw = new URLSearchParams(location.search).get("cart");
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length) {
      cart = parsed;
      saveCart();
      refreshBadge(false);
      renderCart();
    }
  } catch (e) {}
})();

/* ---------------- Totals ---------------- */
function subtotal() { return cartTotal(); }
function shipping() { return subtotal() === 0 ? 0 : (subtotal() >= 999 ? 0 : 49); }
function discountAmount() { return Math.round(subtotal() * discountRate); }
function grandTotal() { return subtotal() - discountAmount() + shipping(); }

/* ---------------- Summary ---------------- */
function renderSummary() {
  const items = document.getElementById("summary-items");
  if (!items) return;

  if (cart.length === 0) {
    items.innerHTML = `<p class="summary-empty">Cart khali hai.</p>`;
  } else {
    items.innerHTML = cart.map((i) => `
      <div class="summary-item">
        <img src="${i.img}" alt="${i.name}" />
        <div>
          <div class="si-name">${i.name}</div>
          <div class="si-meta">${i.size} × ${i.qty}</div>
        </div>
        <div class="si-price">${money(i.price * i.qty)}</div>
      </div>`).join("");
  }

  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set("sum-subtotal", money(subtotal()));
  set("sum-discount", "-" + money(discountAmount()));
  set("sum-shipping", shipping() === 0 ? "FREE" : money(shipping()));
  set("sum-total", money(grandTotal()));
}

/* ---------------- Coupon ---------------- */
function applyCheckoutCoupon() {
  const input = document.getElementById("checkout-coupon");
  const note = document.getElementById("coupon-note");
  const code = input.value.trim().toUpperCase();
  if (code === "DESI30") {
    discountRate = 0.30;
    if (note) { note.style.color = "#16a34a"; note.textContent = "✅ DESI30 apply hua — 30% OFF!"; }
    renderSummary();
  } else if (code === "") {
    if (note) { note.style.color = "#ef4444"; note.textContent = "⚠️ Coupon code darj karein."; }
  } else {
    if (note) { note.style.color = "#ef4444"; note.textContent = "❌ Invalid coupon. Try DESI30."; }
  }
}

/* ---------------- Steps ---------------- */
function setStepUI(n) {
  document.querySelectorAll(".cstep").forEach((s) => {
    const step = Number(s.dataset.step);
    s.classList.toggle("active", step === n);
    s.classList.toggle("done", step < n);
  });
}

function showPanel(id) {
  ["step-1", "step-2", "step-3", "order-success", "checkout-empty"].forEach((p) => {
    const el = document.getElementById(p);
    if (el) el.style.display = p === id ? "block" : "none";
  });
}

function goStep(n) {
  if (n === 2) {
    if (!validateAddress()) return;
  }
  if (n === 3) {
    const sel = document.querySelector('input[name="pay"]:checked');
    paymentMethod = sel ? sel.value : "upi";
    renderReview();
  }
  setStepUI(n);
  showPanel("step-" + n);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function validateAddress() {
  const name = document.getElementById("addr-name").value.trim();
  const phone = document.getElementById("addr-phone").value.trim();
  const line = document.getElementById("addr-line").value.trim();
  const city = document.getElementById("addr-city").value.trim();
  const pin = document.getElementById("addr-pin").value.trim();

  if (!name) return fail("⚠️ Naam darj karein.", "addr-name");
  if (!/^\d{10}$/.test(phone)) return fail("⚠️ 10 digit mobile number darj karein.", "addr-phone");
  if (!line) return fail("⚠️ Address darj karein.", "addr-line");
  if (!city) return fail("⚠️ City darj karein.", "addr-city");
  if (!/^\d{6}$/.test(pin)) return fail("⚠️ 6 digit pincode darj karein.", "addr-pin");
  return true;
}

function fail(msg, focusId) {
  toast(msg);
  const el = document.getElementById(focusId);
  if (el) { el.focus(); el.classList.add("input-error"); setTimeout(() => el.classList.remove("input-error"), 1500); }
  return false;
}

function renderReview() {
  const name = document.getElementById("addr-name").value.trim();
  const phone = document.getElementById("addr-phone").value.trim();
  const line = document.getElementById("addr-line").value.trim();
  const city = document.getElementById("addr-city").value.trim();
  const pin = document.getElementById("addr-pin").value.trim();

  const addr = document.getElementById("review-address");
  if (addr) addr.innerHTML = `
    <h4>📍 Delivery To</h4>
    <p><b>${name}</b><br>${line}, ${city} — ${pin}<br>📞 ${phone}</p>`;

  const payLabels = { upi: "UPI / GPay / PhonePe", card: "Credit / Debit Card", cod: "Cash on Delivery" };
  const pay = document.getElementById("review-payment");
  if (pay) pay.innerHTML = `<h4>💳 Payment</h4><p>${payLabels[paymentMethod] || paymentMethod}</p>`;

  const items = document.getElementById("review-items");
  if (items) items.innerHTML = `
    <h4>🛍️ Items (${cartCount()})</h4>
    ${cart.map((i) => `<p class="review-line"><span>${i.name} <small>(${i.size} × ${i.qty})</small></span><span>${money(i.price * i.qty)}</span></p>`).join("")}
    <p class="review-line total"><span>Total</span><span>${money(grandTotal())}</span></p>`;
}

/* ---------------- Place order ---------------- */
function placeOrder() {
  const orderId = "DW" + Date.now().toString().slice(-8) + Math.floor(Math.random() * 90 + 10);
  const box = document.getElementById("order-id");
  if (box) box.textContent = orderId;

  clearCart();
  discountRate = 0;
  setStepUI(0);
  showPanel("order-success");
  document.getElementById("stepper").style.display = "none";
  window.scrollTo({ top: 0, behavior: "smooth" });
  toast("🎉 Order placed successfully!");
}

/* ---------------- Nav ---------------- */
function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("open");
}
window.addEventListener("scroll", () => {
  const nav = document.querySelector(".navbar");
  if (nav) nav.classList.toggle("scrolled", window.scrollY > 20);
});

/* Payment option highlight */
document.querySelectorAll(".pay-option").forEach((opt) => {
  opt.addEventListener("click", () => {
    document.querySelectorAll(".pay-option").forEach((o) => o.classList.remove("active"));
    opt.classList.add("active");
  });
});

/* ---------------- Init ---------------- */
if (cart.length === 0) {
  const stepper = document.getElementById("stepper");
  if (stepper) stepper.style.display = "none";
  showPanel("checkout-empty");
} else {
  renderSummary();
  setStepUI(1);
  showPanel("step-1");
}
renderSummary();
