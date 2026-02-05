/* =====================================================
   UTILIDADES
===================================================== */
function $(id) {
  return document.getElementById(id);
}

function $q(selector) {
  return document.querySelector(selector);
}

function $qa(selector) {
  return document.querySelectorAll(selector);
}

/* =====================================================
   MENU MOBILE
===================================================== */
const menuToggle = $("menuToggle");
const navMenu = $q(".nav-menu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
}

/* =====================================================
   SCROLL SUAVE
===================================================== */
const links = $qa('a[href^="#"]');

links.forEach(link => {
  link.addEventListener("click", e => {
    const target = $q(link.getAttribute("href"));
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });

    if (navMenu?.classList.contains("active")) {
      navMenu.classList.remove("active");
    }
  });
});

/* =====================================================
   CARROSSEL DE AVALIAÇÕES (AVANÇADO)
===================================================== */
const wrapper = $q(".reviews-wrapper");
const track = $q(".reviews-track");
const cards = $qa(".review-card");
const nextBtn = $q(".slider-btn.next");
const prevBtn = $q(".slider-btn.prev");
const dots = $qa(".dot");

if (wrapper && track && cards.length) {
  let index = 0;
  let startX = 0;
  let currentTranslate = 0;
  let prevTranslate = 0;
  let isDragging = false;
  let autoPlay;

  const GAP = 30;
  const AUTO_TIME = 6000;
  const THRESHOLD = 80;

  function cardWidth() {
    return cards[0].offsetWidth + GAP;
  }

  function setPosition() {
    currentTranslate = -index * cardWidth();
    track.style.transform = `translateX(${currentTranslate}px)`;
  }

  function updateDots() {
    dots.forEach(d => d.classList.remove("active"));
    if (dots[index]) dots[index].classList.add("active");
  }

  function goTo(i) {
    index = (i + cards.length) % cards.length;
    setPosition();
    updateDots();
  }

  nextBtn?.addEventListener("click", () => goTo(index + 1));
  prevBtn?.addEventListener("click", () => goTo(index - 1));

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => goTo(i));
  });

  function startAuto() {
    autoPlay = setInterval(() => goTo(index + 1), AUTO_TIME);
  }

  function stopAuto() {
    clearInterval(autoPlay);
  }

  startAuto();

  function startDrag(e) {
    stopAuto();
    isDragging = true;
    startX = e.type.includes("mouse") ? e.pageX : e.touches[0].clientX;
    prevTranslate = currentTranslate;
    track.style.transition = "none";
  }

  function dragging(e) {
    if (!isDragging) return;
    const x = e.type.includes("mouse") ? e.pageX : e.touches[0].clientX;
    currentTranslate = prevTranslate + (x - startX);
    track.style.transform = `translateX(${currentTranslate}px)`;
  }

  function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    track.style.transition = "transform 0.5s ease";

    const moved = currentTranslate - prevTranslate;
    if (moved < -THRESHOLD) index++;
    if (moved > THRESHOLD) index--;

    goTo(index);
    startAuto();
  }

  wrapper.addEventListener("mousedown", startDrag);
  wrapper.addEventListener("touchstart", startDrag, { passive: true });

  wrapper.addEventListener("mousemove", dragging);
  wrapper.addEventListener("touchmove", dragging, { passive: true });

  wrapper.addEventListener("mouseup", endDrag);
  wrapper.addEventListener("mouseleave", endDrag);
  wrapper.addEventListener("touchend", endDrag);

  wrapper.addEventListener("mouseenter", stopAuto);
  wrapper.addEventListener("mouseleave", startAuto);
  wrapper.addEventListener("touchstart", stopAuto);
  wrapper.addEventListener("touchend", startAuto);

  window.addEventListener("resize", setPosition);
}
