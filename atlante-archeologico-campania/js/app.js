const enterButton = document.querySelector("#enterAtlas");
const hero = document.querySelector("#home");
const app = document.querySelector("#app");

enterButton?.addEventListener("click", () => {
  hero.classList.add("is-hidden");
  app.classList.remove("is-hidden");
  app.focus({ preventScroll: true });
});
