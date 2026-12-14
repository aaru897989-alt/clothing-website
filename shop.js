/* ============================================================
   DesiWear — Shop All page script
   ============================================================ */

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function renderPills() {
  const wrap = document.getElementById("cat-pills");
  if (!wrap) return;
  wrap.innerHTML = `<a href="#shop-top" class="cat-pill active">All</a>` +
    CATEGORY_ORDER.map((c) => `<a href="#cat-${slug(c)}" class="cat-pill">${c}</a>`).join("");
}

function renderSections() {
  const wrap = document.getElementById("shop-sections");
  if (!wrap) return;
  wrap.innerHTML = CATEGORY_ORDER.map((cat) => {
    const items = products.filter((p) => p.cat === cat);
    if (!items.length) return "";
    return `
      <section class="cat-section reveal" id="cat-${slug(cat)}">
        <div class="cat-head">
          <h2>${cat}</h2>
          <span>${items.length} item${items.length > 1 ? "s" : ""}</span>
        </div>
        <div class="featured-grid">
          ${items.map(productCardHTML).join("")}
        </div>
      </section>`;
  }).join("");
  bindCards(wrap);
}

function initPills() {
  const pills = document.querySelectorAll(".cat-pill");
  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
    });
  });
}

function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("open");
}

window.addEventListener("scroll", () => {
  const nav = document.querySelector(".navbar");
  if (nav) nav.classList.toggle("scrolled", window.scrollY > 20);
});

/* Init */
renderPills();
renderSections();
initPills();
initReveal();
