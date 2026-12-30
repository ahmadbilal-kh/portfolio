/* Theme is applied before rendering to prevent a flash of the wrong theme. */
try {
  const saved = localStorage.getItem("portfolio-theme");
  document.documentElement.dataset.theme = saved === "light" ? "light" : "dark";
} catch (_) {}

document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  root.classList.add("js");
  const toggle = document.querySelector("#theme-toggle");
  const menu = document.querySelector(".menu");
  const nav = document.querySelector("#navigation");
  const year = document.querySelector("#year");

  function updateTheme() {
    const dark = root.dataset.theme === "dark";
    toggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    toggle.setAttribute("title", dark ? "Switch to light theme" : "Switch to dark theme");
    toggle.querySelector("span").textContent = dark ? "☀" : "☾";
    document.querySelector('meta[name="theme-color"]').content = dark ? "#0e0f13" : "#f7f7f4";
  }
  updateTheme();
  toggle.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("portfolio-theme", root.dataset.theme); } catch (_) {}
    updateTheme();
  });

  const mobile = matchMedia("(max-width: 760px)");
  function setMenu(open, focusMenu = false) {
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
    if (focusMenu) menu.focus();
  }
  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    setMenu(false);
    if (mobile.matches) {
      const target = document.querySelector(link.hash);
      if (target) {
        target.setAttribute("tabindex", "-1");
        target.focus({preventScroll:true});
      }
    }
  }));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") setMenu(false, true);
  });
  mobile.addEventListener("change", () => setMenu(false));
  year.textContent = new Date().getFullYear();

  // Keep the native cursor; a small decorative ring follows only a mouse.
  const ring = document.querySelector(".cursor-ring");
  const fine = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  const hideRing = () => ring.classList.remove("visible");
  window.addEventListener("pointermove", event => {
    if (!fine.matches || event.pointerType !== "mouse") return hideRing();
    ring.style.left = event.clientX + "px";
    ring.style.top = event.clientY + "px";
    ring.classList.add("visible");
    ring.classList.toggle("hover", Boolean(event.target.closest?.("a, button, summary")));
  }, { passive: true });
  fine.addEventListener("change", hideRing);
  document.documentElement.addEventListener("pointerleave", hideRing);
  window.addEventListener("blur", hideRing);
});
