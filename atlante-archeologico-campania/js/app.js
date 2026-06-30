import { initializeMap, resetInitialView } from "./map.js";

const enterButton = document.querySelector("#enterAtlas");
const hero = document.querySelector("#home");
const app = document.querySelector("#app");
const homeViewButton = document.querySelector("#homeViewButton");

let mapReady = false;

enterButton?.addEventListener("click", () => {
  hero.classList.add("is-hidden");
  app.classList.remove("is-hidden");

  if (!mapReady) {
    initializeMap();
    mapReady = true;
  }
});

homeViewButton?.addEventListener("click", resetInitialView);
