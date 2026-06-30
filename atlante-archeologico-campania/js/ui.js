const toggleFiltersButton = document.querySelector("#toggleFilters");
const controls = document.querySelector("#controls");

export function initializeMobileControls() {
  toggleFiltersButton?.addEventListener("click", () => {
    const isOpen = controls?.classList.toggle("is-open") || false;
    toggleFiltersButton.setAttribute("aria-expanded", String(isOpen));
  });
}
