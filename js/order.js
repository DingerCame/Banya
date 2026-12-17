// Окно заказа
var dlg = document.getElementById("order");
var form = document.getElementById("order-form");
var body = document.getElementById("order-body");
var thanks = document.getElementById("thanks");
var statusEl = document.getElementById("status");
var submitBtn = document.getElementById("submit");
var program = document.getElementById("program");

var d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
document.getElementById("date").min = d.toISOString().slice(0, 10);

function openOrder(pre) {
  body.style.display = ""; thanks.style.display = "none"; statusEl.textContent = "";
  program.value = pre || "";
  openDlg(dlg);
  closeMenu();
}
document.querySelectorAll("[data-order]").forEach(function (el) {
  el.addEventListener("click", function (e) { e.preventDefault(); openOrder(el.getAttribute("data-program")); });
});
dlg.querySelector(".close").addEventListener("click", function () { closeDlg(dlg); });
document.getElementById("thanks-close").addEventListener("click", function () { closeDlg(dlg); });
dlg.addEventListener("click", function (e) { if (e.target === dlg) closeDlg(dlg); });

form.addEventListener("submit", function (e) {
  e.preventDefault();
  if (form.elements.website.value) return;
  var data = {};
  new FormData(form).forEach(function (v, k) { if (k !== "website") data[k] = v; });
  submitBtn.disabled = true; statusEl.textContent = "Отправляем…";
  var send = ENDPOINT
    ? fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); })
    : new Promise(function (ok) { setTimeout(ok, 500); });
  send.then(function () {
    document.getElementById("thanks-text").textContent =
      data.name + ", мы получили заявку: " + data.program + ", " + data.date + ", гостей: " + data.people + ". Свяжемся с вами по номеру " + data.phone + ".";
    body.style.display = "none"; thanks.style.display = "block";
    puff(dlg, "veil--dlg"); // пар при оформлении заказа
    form.reset();
  }).catch(function () {
    statusEl.textContent = "Не удалось отправить. Позвоните нам: +7 926 353-18-68.";
  }).then(function () { submitBtn.disabled = false; });
});
