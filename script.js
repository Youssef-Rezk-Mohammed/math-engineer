/* ===================================================================
   المهندس في الرياضيات — front-end logic (static, no backend)
   Edit the data arrays below to manage courses & honor board.
   =================================================================== */

/* ---------- EDITABLE DATA ---------- */
const COURSES = [
  {
    grade: "٣ ث",
    title: "كورس التفاضل والتكامل السنوي — تالتة ثانوي",
    meta: "٨ شهور · الأوفر · عام وأزهر",
    priceNow: 1350,
    priceWas: 1600,
    free: false,
    cta: "الدخول للكورس"
  },
  {
    grade: "٣ ث",
    title: "كورس الجبر والهندسة — تالتة ثانوي",
    meta: "٧ شهور تقريباً",
    priceNow: 450,
    priceWas: 650,
    free: false,
    cta: "الدخول للكورس"
  },
  {
    grade: "٣ ث",
    title: "المحاضرة الأولى: مقدمة في الاتياء — مجاني",
    meta: "تجربة مجانية",
    priceNow: 0,
    priceWas: 0,
    free: true,
    cta: "ابدأ مجاناً"
  },
  {
    grade: "٢ ث",
    title: "كورس التفاضل والتكامل — تانية ثانوي",
    meta: "٦ شهور · متواليات واتياء",
    priceNow: 700,
    priceWas: 900,
    free: false,
    cta: "الدخول للكورس"
  },
  {
    grade: "٢ ث",
    title: "كورس الهندسة التحليلية — تانية ثانوي",
    meta: "٥ شهور",
    priceNow: 480,
    priceWas: 600,
    free: false,
    cta: "الدخول للكورس"
  },
  {
    grade: "١ ث",
    title: "كورس الجبر والإحصاء — أولى ثانوي",
    meta: "٦ شهور · أساس قوي",
    priceNow: 520,
    priceWas: 700,
    free: false,
    cta: "الدخول للكورس"
  }
];

const HONOR = [
  { cls: "tier--diamond", label: "الفئة الماسية", count: 12, note: "طلاب متفوقون" },
  { cls: "tier--gold",    label: "الفئة الذهبية",  count: 8,  note: "مستوى ممتاز" },
  { cls: "tier--silver",  label: "الفئة الفضية",   count: 6,  note: "تقدّم ملحوظ" }
];

/* ---------- Render courses ---------- */
const EGP = n => n.toLocaleString("ar-EG") + " جنيهاً";

function courseCard(c) {
  const badge = c.free ? `<span class="course-card__badge">مجاني</span>` : "";
  const price = c.free
    ? `<span class="now">مجاني</span>`
    : `<span class="now">${EGP(c.priceNow)}</span><span class="was">${EGP(c.priceWas)}</span>`;
  return `
    <article class="course-card" data-search="${(c.title + " " + c.grade).replace(/[٠-٩]/g, d => "0123456789"[d.charCodeAt(0)-1632]).toLowerCase()}">
      ${badge}
      <span class="course-card__grade">${c.grade}</span>
      <h3>${c.title}</h3>
      <p class="course-card__meta">${c.meta}</p>
      <div class="course-card__price">${price}</div>
      <div class="course-card__cta">
        <a class="btn btn--primary btn--lg course-card__btn" href="#register">${c.cta}</a>
      </div>
    </article>`;
}

function renderCourses(filter = "") {
  const grid = document.getElementById("courseGrid");
  const empty = document.getElementById("courseEmpty");
  const q = filter.trim().toLowerCase();
  const list = q
    ? COURSES.filter(c => {
        const hay = (c.title + " " + c.grade + " " + c.meta).toLowerCase();
        return hay.includes(q);
      })
    : COURSES;
  grid.innerHTML = list.map(courseCard).join("");
  empty.hidden = list.length > 0;
}

/* ---------- Render honor ---------- */
function renderHonor() {
  document.getElementById("honorGrid").innerHTML = HONOR.map(t => `
    <div class="tier ${t.cls}">
      <div class="tier__label">${t.label}</div>
      <div class="tier__count">${t.count}</div>
      <div class="tier__note">${t.note}</div>
    </div>`).join("");
}

/* ---------- Theme ---------- */
const themeToggle = document.getElementById("themeToggle");
function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  themeToggle.textContent = t === "dark" ? "☀️" : "🌙";
  try { localStorage.setItem("me-theme", t); } catch (e) {}
}
themeToggle.addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(cur);
});

/* ---------- Search ---------- */
const searchToggle = document.getElementById("searchToggle");
const searchBar = document.getElementById("searchBar");
const searchInput = document.getElementById("searchInput");
searchToggle.addEventListener("click", () => {
  searchBar.hidden = !searchBar.hidden;
  if (!searchBar.hidden) searchInput.focus();
});
searchInput.addEventListener("input", e => renderCourses(e.target.value));

/* ---------- Mobile nav ---------- */
const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");
navToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

/* ---------- Contact form (front-end only) ---------- */
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const note = document.getElementById("formNote");
  note.hidden = false;
  note.textContent = "تم استلام رسالتك ✅ (هذا نموذج تجريبي — سيتم ربطه بوسيلة تواصل لاحقاً).";
  e.target.reset();
});

/* ---------- Year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Init ---------- */
(function init() {
  let saved = "light";
  try { saved = localStorage.getItem("me-theme") || "light"; } catch (e) {}
  applyTheme(saved);
  renderCourses();
  renderHonor();
})();
