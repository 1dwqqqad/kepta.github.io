// Сайт KepKep, страницы с языком в браузере: политика, удаление учётной записи, «нет такой страницы». Шапка и подвал у
// них — те же, что у страниц сайта, но несут слова и адреса двух языков сразу (data-en / data-ru, data-href-*); этот
// сценарий ставит нужные. Какой язык выбрать и что показать в теле — решает сама страница: она зовёт paint() и, если
// умеет сменить язык на месте, onSwitch().
(function () {
  "use strict";
  var LANGS = ["en", "ru"];
  var KEY = "kepkep-lang";
  var current = null;
  var button = document.querySelector("[data-switch]");

  function known(code) { return LANGS.indexOf(code) >= 0 ? code : null; }
  function asked() {
    try { return known(new URLSearchParams(location.search).get("lang")); } catch (e) { return null; }
  }
  function stored() {
    try { return known(localStorage.getItem(KEY)); } catch (e) { return null; }
  }
  function browser() { return (navigator.language || "en").toLowerCase().indexOf("ru") === 0 ? "ru" : "en"; }

  function paint(lang) {
    current = lang;
    document.querySelectorAll("[data-" + lang + "]").forEach(function (node) {
      node.textContent = node.getAttribute("data-" + lang);
    });
    document.querySelectorAll("[data-href-" + lang + "]").forEach(function (node) {
      node.setAttribute("href", node.getAttribute("data-href-" + lang));
    });
    document.querySelectorAll("[data-label-" + lang + "]").forEach(function (node) {
      node.setAttribute("aria-label", node.getAttribute("data-label-" + lang));
    });
    // Кнопка языка называет ДРУГОЙ язык его собственным словом — и произносится на нём.
    if (button) button.setAttribute("lang", lang === "ru" ? "en" : "ru");
  }

  window.KepKepChrome = {
    // Язык, названный в адресе (?lang=ru или ?lang=en); иначе null.
    asked: asked,
    // Язык страницы: названный в адресе, выбранный прежде в шапке сайта, язык браузера.
    pick: function () { return asked() || stored() || browser(); },
    paint: paint,
    // Кнопка языка появляется, только когда странице есть чем на неё ответить: орган без исхода не рисуется.
    onSwitch: function (go) {
      if (!button) return;
      button.hidden = false;
      button.addEventListener("click", function () {
        var next = current === "ru" ? "en" : "ru";
        try { localStorage.setItem(KEY, next); } catch (e) { /* хранилища нет */ }
        go(next);
      });
    }
  };
})();
