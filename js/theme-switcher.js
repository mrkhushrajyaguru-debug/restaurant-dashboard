/* =====================================================================
   theme-switcher.js – light / dark theme using CSS variables
   ---------------------------------------------------------------------
   How it works:
   1. The colours are CSS variables in css/main.css (:root = light,
      [data-theme="dark"] = dark).
   2. This script only sets data-theme="light|dark" on <html>.
   3. Order of preference: saved choice (localStorage) → the operating
      system setting (prefers-color-scheme) → light.
   4. The script is loaded in <head>, so the theme is applied before
      the page is drawn (no flash of the wrong theme).
   ===================================================================== */
(function () {
  "use strict";

  var STORAGE_KEY = "spiceRoute_dashboard_theme";
  var root = document.documentElement;
  var systemDark = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function getSavedTheme() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function saveTheme(theme) {
    try { localStorage.setItem(STORAGE_KEY, theme); } catch (e) { /* storage blocked: theme still works for this visit */ }
  }

  function getPreferredTheme() {
    var saved = getSavedTheme();
    if (saved === "light" || saved === "dark") return saved;
    return systemDark && systemDark.matches ? "dark" : "light";
  }

  /* update <html data-theme> and the button's label/state */
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    var button = document.querySelector(".theme-switcher");
    if (!button) return;
    var isDark = theme === "dark";
    button.setAttribute("aria-pressed", String(isDark));
    button.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    button.querySelector(".theme-switcher__text").textContent = isDark ? "Light" : "Dark";
  }

  // 1) apply immediately (runs in <head>, before the body is painted)
  applyTheme(getPreferredTheme());

  // 2) wire up the button once the page has loaded
  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(getPreferredTheme());

    document.querySelector(".theme-switcher").addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      saveTheme(next);
    });
  });

  // 3) follow the operating system setting while the user has not chosen manually
  if (systemDark && systemDark.addEventListener) {
    systemDark.addEventListener("change", function (e) {
      if (!getSavedTheme()) applyTheme(e.matches ? "dark" : "light");
    });
  }
})();
