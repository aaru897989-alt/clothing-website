/* ============================================================
   DesiWear — Home page script
   (uses shared store.js)
   ============================================================ */

/* ---------------- Wardrobe hangers ---------------- */
function renderWardrobe() {
  const rail = document.getElementById("wardrobe-rail");
  if (!rail) return;
  rail.innerHTML = "";
  products.forEach((p) => {
    const item = document.createElement("div");
    item.className = "hanger-item";
    item.style.animationDelay = `-${(Math.random() * 3).toFixed(2)}s`;

    const hanger = document.createElement("div");
    hanger.className = "hanger";
    hanger.innerHTML = `<div class="hanger-shoulders"></div>`;

    const cloth = document.createElement("div");
    cloth.className = "cloth";
    cloth.dataset.id = p.id;
    cloth.innerHTML = `
      <img src="${p.img}" alt="${p.name}" loading="lazy" />
      <div class="tag">${p.tag}</div>
      <div class="quick">👁</div>
      <div class="meta">
        <div class="name">${p.name}</div>
        <div class="price">${money(p.price)} <s>${money(p.old)}</s></div>
      </div>`;
    cloth.addEventListener("click", () => openProduct(p));

    item.appendChild(hanger);
    item.appendChild(cloth);
    rail.appendChild(item);
  });
}

/* ---------------- Featured grid ---------------- */
function renderFeatured() {
  const grid = document.getElementById("featured-grid");
  if (!grid) return;
  const featured = products.slice(0, 4);
  grid.innerHTML = featured.map(productCardHTML).join("");
  bindCards(grid);
}

/* ---------------- Fashion in Motion (video-type) ---------------- */
const motionSlides = [
  { img: IMG.rack, cap: "The full wardrobe" },
  { img: IMG.clothing, cap: "Everyday essentials" },
  { img: IMG.jacketLeather, cap: "Winter statement" },
  { img: IMG.dressParty, cap: "Evening glam" },
  { img: IMG.hoodieCozy, cap: "Cozy comfort" },
  { img: IMG.jeansSlim, cap: "Denim days" },
  { img: IMG.teeWhite, cap: "Classic basics" },
];
let motionIndex = 0;
let motionPlaying = true;
let motionTimer = null;
const MOTION_MS = 4200;

function renderMotion() {
  const box = document.getElementById("motion-slides");
  if (!box) return;
  box.innerHTML = motionSlides.map((s, i) => `
    <div class="motion-slide${i === 0 ? " active" : ""}">
      <img src="${s.img}" alt="${s.cap}" />
    </div>`).join("");
  updateCaption(0);
}

function updateCaption(i) {
  const cap = document.getElementById("motion-caption");
  if (cap) cap.textContent = motionSlides[i].cap;
}

function showMotion(i) {
  const slides = document.querySelectorAll(".motion-slide");
  slides.forEach((s, idx) => s.classList.toggle("active", idx === i));
  updateCaption(i);
  resetMotionProgress();
}

function resetMotionProgress() {
  const bar = document.getElementById("motion-progress");
  if (!bar) return;
  bar.style.transition = "none";
  bar.style.width = "0%";
  void bar.offsetWidth;
  bar.style.transition = `width ${MOTION_MS}ms linear`;
  bar.style.width = "100%";
}

function startMotion() {
  stopMotion();
  motionTimer = setInterval(() => {
    motionIndex = (motionIndex + 1) % motionSlides.length;
    showMotion(motionIndex);
  }, MOTION_MS);
  resetMotionProgress();
}

function stopMotion() {
  if (motionTimer) clearInterval(motionTimer);
  motionTimer = null;
}

function toggleMotion() {
  motionPlaying = !motionPlaying;
  const btn = document.getElementById("motion-play");
  if (motionPlaying) {
    startMotion();
    if (btn) btn.textContent = "❚❚";
  } else {
    stopMotion();
    const bar = document.getElementById("motion-progress");
    if (bar) {
      const w = getComputedStyle(bar).width;
      bar.style.transition = "none";
      bar.style.width = w;
    }
    if (btn) btn.textContent = "▶";
  }
}

/* ---------------- Coupon ---------------- */
function applyCoupon() {
  const code = document.getElementById("coupon-code").value.trim();
  const msg = document.getElementById("coupon-msg");
  navigator.clipboard?.writeText(code).catch(() => {});
  if (msg) {
    msg.style.color = "#4ade80";
    msg.textContent = `✅ Code "${code}" copy ho gaya! Checkout par 30% OFF milega.`;
  }
  toast("🎉 Coupon copied: " + code);
}

/* ---------------- Nav / scroll ---------------- */
function scrollToWardrobe() {
  const w = document.getElementById("wardrobe");
  if (w) w.scrollIntoView({ behavior: "smooth" });
}
function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("open");
}

window.addEventListener("scroll", () => {
  const nav = document.querySelector(".navbar");
  if (nav) nav.classList.toggle("scrolled", window.scrollY > 20);
});

/* Parallax hero */
window.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 2;
  const y = (e.clientY / window.innerHeight - 0.5) * 2;
  document.querySelectorAll(".float-card").forEach((card, i) => {
    const depth = (i + 1) * 6;
    card.style.setProperty("--mx", x * depth + "px");
    card.style.setProperty("--my", y * depth + "px");
  });
});

/* ---------------- Init home ---------------- */
renderWardrobe();
renderFeatured();
renderMotion();
initReveal();
initCounters();
startMotion();
