/* =========================================
   script.js — عبدالله هارون Personal Site
   ========================================= */

/* ---------- Year ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- Mobile Menu ---------- */
const burger     = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");

burger?.addEventListener("click", () => {
  const isOpen = mobileMenu.style.display === "block";
  mobileMenu.style.display = isOpen ? "none" : "block";
});

mobileMenu?.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => { mobileMenu.style.display = "none"; });
});

/* ---------- Counter Animation ---------- */
function animateCount(el, target) {
  const duration = 1200;
  const t0 = performance.now();

  function step(t) {
    const progress = Math.min((t - t0) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const value    = Math.floor(eased * target);
    el.textContent = value.toLocaleString("en-US");
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString("en-US");
  }

  requestAnimationFrame(step);
}

const counters = document.querySelectorAll("[data-count]");
const countObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el  = e.target;
    const val = Number(el.getAttribute("data-count"));
    animateCount(el, val);
    countObserver.unobserve(el);
  });
}, { threshold: 0.4 });

counters.forEach(c => countObserver.observe(c));

/* ---------- Courses Carousel (scroll-based) ---------- */
const coursesCarousel = document.getElementById("coursesCarousel");
const coursesPrev     = document.getElementById("coursesPrev");
const coursesNext     = document.getElementById("coursesNext");

function scrollCarousel(carousel, direction) {
  const cardWidth = carousel.querySelector(".course-card")?.offsetWidth || 300;
  carousel.scrollBy({ left: direction * (cardWidth + 16), behavior: "smooth" });
}

coursesPrev?.addEventListener("click", () => scrollCarousel(coursesCarousel, 1));
coursesNext?.addEventListener("click", () => scrollCarousel(coursesCarousel, -1));

/* ---------- Testimonials Carousel ---------- */
(function initTestimonials() {
  const track   = document.getElementById("testimonialsTrack");
  const dots    = document.querySelectorAll("#testimonialsDots .dot");
  const prevBtn = document.getElementById("testimonialsPrev");
  const nextBtn = document.getElementById("testimonialsNext");
  if (!track) return;

  const cards = Array.from(track.querySelectorAll(".testimonial-card"));
  const GAP   = 18;
  let current = 0;
  let timer   = null;

  function perPage() { return window.innerWidth <= 820 ? 1 : 3; }
  function maxIdx()  { return Math.max(0, cards.length - perPage()); }

  function goTo(idx) {
    current = Math.max(0, Math.min(idx, maxIdx()));
    const cardW  = cards[0].getBoundingClientRect().width;
    const offset = -(current * (cardW + GAP));
    track.style.transform = `translateX(${offset}px)`;
    dots.forEach((d, i) => d.classList.toggle("active", i === current));
  }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current >= maxIdx() ? 0 : current + 1), 4000);
  }

  prevBtn?.addEventListener("click", () => { goTo(current - 1); startAuto(); });
  nextBtn?.addEventListener("click", () => { goTo(current + 1); startAuto(); });

  dots.forEach(dot => {
    dot.addEventListener("click", () => { goTo(+dot.dataset.index); startAuto(); });
  });

  window.addEventListener("resize", () => goTo(0));

  goTo(0);
  startAuto();
})();

/* ---------- Sticky Nav shadow on scroll ---------- */
window.addEventListener("scroll", () => {
  const nav = document.getElementById("nav");
  if (!nav) return;
  nav.style.boxShadow = window.scrollY > 20
    ? "0 4px 30px rgba(0,0,0,.35)"
    : "none";
}, { passive: true });
