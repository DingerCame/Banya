// Общие функции: эффект пара, открытие/закрытие окон
var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
function puff(host, cls) {
  if (calm) return;
  var v = document.createElement("div");
  v.className = "veil " + (cls || "");
  v.setAttribute("aria-hidden", "true");
  host.appendChild(v);
  v.addEventListener("animationend", function () { v.remove(); });
}
puff(document.body); // пар при входе на сайт

function openDlg(d) { if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
function closeDlg(d) { if (d.close) d.close(); else d.removeAttribute("open"); }
