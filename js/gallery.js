// Карусели: листаются сами, пальцем или стрелками при наведении
function initCarousel(root) {
  var slides = root.querySelector(".slides");
  var every = +root.getAttribute("data-interval") || 4500;
  var timer = null, hovering = false, inView = !("IntersectionObserver" in window);
  function slideW() { return slides.firstElementChild.offsetWidth + 16; }
  function scrolls() { return slides.scrollWidth > slides.clientWidth + 4; }
  function atEnd() { return slides.scrollLeft + slides.clientWidth >= slides.scrollWidth - 4; }
  function step(dir) {
    if (!scrolls()) return;
    if (dir > 0 && atEnd()) { slides.scrollTo({ left: 0, behavior: "auto" }); return; }
    if (dir < 0 && slides.scrollLeft <= 4) { slides.scrollTo({ left: slides.scrollWidth, behavior: "auto" }); return; }
    slides.scrollBy({ left: dir * slideW(), behavior: "smooth" });
  }
  function check() { root.classList.toggle("gal--static", !scrolls()); }
  function schedule() {
    clearInterval(timer);
    if (!calm && inView && !hovering && scrolls() && !document.hidden && !viewer.open) timer = setInterval(function () { step(1); }, every);
  }
  root.querySelector(".g-prev").addEventListener("click", function () { step(-1); });
  root.querySelector(".g-next").addEventListener("click", function () { step(1); });
  slides.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  });
  root.addEventListener("mouseenter", function () { hovering = true; schedule(); });
  root.addEventListener("mouseleave", function () { hovering = false; schedule(); });
  root.addEventListener("focusin", function () { hovering = true; schedule(); });
  root.addEventListener("focusout", function () { hovering = false; schedule(); });
  slides.addEventListener("touchstart", function () { hovering = true; schedule(); }, { passive: true });
  slides.addEventListener("touchend", function () { setTimeout(function () { hovering = false; schedule(); }, 3000); }, { passive: true });
  document.addEventListener("visibilitychange", schedule);
  window.addEventListener("resize", function () { check(); schedule(); });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { inView = en[0].isIntersecting; schedule(); }, { threshold: 0.3 }).observe(slides);
  }
  root._schedule = schedule;
  check();
  schedule();
}

// Просмотр фото на весь экран
var viewer = document.getElementById("viewer");
var vImg = document.getElementById("v-img");
var vList = [];
var vIndex = 0;
function show(i) {
  if (!vList.length) return;
  vIndex = (i + vList.length) % vList.length;
  vImg.src = vList[vIndex].src; vImg.alt = vList[vIndex].alt;
}
// Любая карусель с фото открывается в просмотрщике в пределах своей серии
Array.prototype.forEach.call(document.querySelectorAll(".gal .slide img"), function (img) {
  img.parentElement.addEventListener("click", function () {
    vList = Array.prototype.slice.call(img.closest(".gal").querySelectorAll(".slide img"));
    show(vList.indexOf(img));
    openDlg(viewer);
  });
});
viewer.querySelector(".v-close").addEventListener("click", function () { closeDlg(viewer); });
viewer.querySelector(".v-prev").addEventListener("click", function () { show(vIndex - 1); });
viewer.querySelector(".v-next").addEventListener("click", function () { show(vIndex + 1); });
viewer.addEventListener("click", function (e) { if (e.target === viewer) closeDlg(viewer); });
viewer.addEventListener("keydown", function (e) {
  if (e.key === "ArrowRight") show(vIndex + 1);
  if (e.key === "ArrowLeft") show(vIndex - 1);
});
var tx = null;
viewer.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
viewer.addEventListener("touchend", function (e) {
  if (tx === null) return;
  var dx = e.changedTouches[0].clientX - tx; tx = null;
  if (Math.abs(dx) > 40) show(vIndex + (dx < 0 ? 1 : -1));
}, { passive: true });

var carousels = document.querySelectorAll(".gal");
carousels.forEach(initCarousel);
viewer.addEventListener("close", function () { carousels.forEach(function (c) { c._schedule(); }); });
