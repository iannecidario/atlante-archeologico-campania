import { getAllFeatures, renderMarkers } from "./map.js";

const searchInput = document.querySelector("#siteSearch");
const resultCount = document.querySelector("#resultCount");

export function initializeSearch() {
  searchInput?.addEventListener("input", () => {
    applySearch(searchInput.value);
  });
  updateResultCount(getAllFeatures().length, getAllFeatures().length);
}

export function applySearch(value) {
  const query = normalize(value);
  const allFeatures = getAllFeatures();
  const visibleFeatures = query
    ? allFeatures.filter((feature) => normalize(searchableText(feature.properties)).includes(query))
    : allFeatures;

  renderMarkers(visibleFeatures);
  updateResultCount(visibleFeatures.length, allFeatures.length);
}

function searchableText(props) {
  return [
    props.nome,
    props.comune,
    props.provincia,
    props.descrizioneBreve,
    props.descrizioneEstesa,
    props.tipologia,
    props.periodoStorico,
    ...(props.paroleChiave || [])
  ].join(" ");
}

function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function updateResultCount(visible, total) {
  if (!resultCount) return;
  resultCount.textContent = visible === total
    ? `Tutti i siti visibili (${total})`
    : `${visible} siti su ${total}`;
}
