import { initializeFilters } from "./filters.js";
import { initializeMap, resetInitialView } from "./map.js";
import { initializeSearch } from "./search.js";
import { closeSidebar } from "./sidebar.js";
import { initializeMobileControls } from "./ui.js";
import { initializeLegend } from "./legend.js";

const enterButton = document.querySelector("#enterAtlas");
const hero = document.querySelector("#home");
const app = document.querySelector("#app");
const homeViewButton = document.querySelector("#homeViewButton");
const closeSidebarButton = document.querySelector("#closeSidebar");

let mapReady = false;

enterButton?.addEventListener("click", async () => {
  hero.classList.add("is-hidden");
  app.classList.remove("is-hidden");

  if (!mapReady) {
    await initializeMap();
    initializeFilters();
    initializeSearch();
    mapReady = true;
  }
});

homeViewButton?.addEventListener("click", resetInitialView);
closeSidebarButton?.addEventListener("click", closeSidebar);
initializeMobileControls();
initializeLegend();
