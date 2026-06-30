const legend = document.querySelector("#legend");
const toggle = document.querySelector("#legendToggle");

export function initializeLegend() {
  toggle?.addEventListener("click", () => {
    const isCollapsed = legend?.classList.toggle("is-collapsed") || false;
    toggle.setAttribute("aria-expanded", String(!isCollapsed));
  });
}
