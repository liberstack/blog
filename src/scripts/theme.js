// theme.js
// Tema claro/escuro: aplica o tema salvo (ou o do sistema), injeta o botão
// na navbar e o reinjeta sempre que a página é re-renderizada pelo main.js.
// Script clássico: carregue com <script src="..." defer></script>.

(function () {
  "use strict";

  var STORAGE_KEY = "devlore-theme";
  var root = document.documentElement;
  var media = window.matchMedia("(prefers-color-scheme: dark)");

  function getSaved() {
    try {
      var v = localStorage.getItem(STORAGE_KEY);
      return v === "dark" || v === "light" ? v : null;
    } catch (e) {
      return null;
    }
  }

  function save(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {
      /* armazenamento indisponível: o tema vale só nesta sessão */
    }
  }

  function currentTheme() {
    return root.getAttribute("data-theme") || "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    updateButtons();
  }

  function updateButtons() {
    var isDark = currentTheme() === "dark";
    var buttons = document.querySelectorAll(".theme-toggle");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].textContent = isDark ? "\u2600" : "\u263E"; // ☀ / ☾
      buttons[i].setAttribute(
        "aria-label",
        isDark ? "Ativar tema claro" : "Ativar tema escuro",
      );
      buttons[i].setAttribute("title", isDark ? "Tema claro" : "Tema escuro");
    }
  }

  function toggle() {
    var next = currentTheme() === "dark" ? "light" : "dark";
    save(next);
    applyTheme(next);
  }

  // A navbar é recriada a cada rota; este método garante que o botão exista.
  function ensureButton() {
    var navbar = document.querySelector(".navbar");
    if (!navbar || navbar.querySelector(".theme-toggle")) return;

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "theme-toggle";
    btn.addEventListener("click", toggle);
    navbar.appendChild(btn);
    updateButtons();
  }

  // 1) Aplica o tema o quanto antes (salvo > preferência do sistema).
  applyTheme(getSaved() || (media.matches ? "dark" : "light"));

  // 2) Segue o sistema enquanto o usuário não escolher manualmente.
  var onSystemChange = function (e) {
    if (!getSaved()) applyTheme(e.matches ? "dark" : "light");
  };
  if (media.addEventListener) media.addEventListener("change", onSystemChange);
  else if (media.addListener) media.addListener(onSystemChange);

  // 3) Injeta o botão e observa re-renderizações do #app.
  function init() {
    ensureButton();

    var target = document.getElementById("app") || document.body;
    new MutationObserver(ensureButton).observe(target, { childList: true });

    // Habilita transições só depois do primeiro paint (evita "flash" animado).
    requestAnimationFrame(function () {
      root.classList.add("theme-ready");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
