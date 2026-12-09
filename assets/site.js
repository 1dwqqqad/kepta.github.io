// Сайт KepKep. Два дела: помнить выбранный язык и показать на первом экране, что делает «+».
(function () {
  "use strict";

  // Выбор языка в шапке и подвале запоминается: главная без запроса ?lang= встаёт на него (сценарий в её шапке).
  document.querySelectorAll("a[data-lang]").forEach(function (link) {
    link.addEventListener("click", function () {
      try { localStorage.setItem("kepkep-lang", link.getAttribute("data-lang")); } catch (e) { /* хранилища нет */ }
    });
  });

  // Показ: «+» на снимке экрана поднимает лист новой записи, касание листа или Esc — убирает. Один раз показ играет
  // сам — пока страницу не трогали и если движение не просили уменьшить.
  var demo = document.querySelector("[data-demo]");
  if (!demo) return;
  var plus = demo.querySelector(".demo-plus");
  var shut = demo.querySelector(".demo-shut");
  var touched = false;

  function set(open, byHand) {
    demo.classList.toggle("open", open);
    plus.setAttribute("aria-expanded", String(open));
    if (byHand) (open ? shut : plus).focus();
  }
  plus.addEventListener("click", function () { touched = true; set(true, true); });
  shut.addEventListener("click", function () { touched = true; set(false, true); });
  demo.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && demo.classList.contains("open")) { touched = true; set(false, true); }
  });

  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calm) return;
  ["pointerdown", "keydown", "wheel", "touchstart"].forEach(function (name) {
    window.addEventListener(name, function () { touched = true; }, { once: true, passive: true });
  });
  setTimeout(function () {
    if (touched) return;
    set(true, false);
    setTimeout(function () { if (!touched) set(false, false); }, 3200);
  }, 1800);
})();
