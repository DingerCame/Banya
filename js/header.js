// Шапка темнеет при прокрутке, кнопка Telegram появляется после первого экрана
var hdr = document.querySelector("header"), tg = document.getElementById("tg");
function onScroll() {
  hdr.classList.toggle("scrolled", window.scrollY > 40);
  tg.classList.toggle("show", window.scrollY > window.innerHeight * 0.7);
}
window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

// Меню на телефоне
var menu = document.getElementById("menu"), burger = document.getElementById("burger");
function closeMenu() { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
burger.addEventListener("click", function () {
  var open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open ? "true" : "false");
});
menu.addEventListener("click", function (e) { if (e.target.tagName === "A") closeMenu(); });
