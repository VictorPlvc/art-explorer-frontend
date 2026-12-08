import {
  API_BASE_URL,
  SEARCH_RESULTS_LIMIT,
} from "./constants";

// Devuelve el JSON si la respuesta es correcta y rechaza la promesa si no
function checkResponse(res) {
  if (res.ok) {
    return res.json();
  }
  return Promise.reject(new Error(`Error: ${res.status}`));
}

// Convierte un objeto de la API en los datos que usa la interfaz
function mapArtwork(item) {
  return {
    id: item.objectID,
    title: item.title || "Sin título",
    artist: item.artistDisplayName || "Artista desconocido",
    artistBio: item.artistDisplayBio,
    date: item.objectDate,
    image: item.primaryImageSmall,
    largeImage: item.primaryImage || item.primaryImageSmall,
    medium: item.medium,
    dimensions: item.dimensions,
    department: item.department,
    culture: item.culture,
    creditLine: item.creditLine,
    url: item.objectURL,
  };
}

// Busca obras con imagen y devuelve la lista de sus identificadores
export function searchArtworkIds(query) {
  const params = new URLSearchParams({
    q: query,
    hasImages: "true",
    offset: "0",
    limit: String(SEARCH_RESULTS_LIMIT),
  });
  return fetch(`${API_BASE_URL}/v1.1/search?${params}`)
    .then(checkResponse)
    .then((data) => data.objectIDs || []);
}

// Pide los datos completos de una obra
export function getArtwork(artworkId) {
  return fetch(`${API_BASE_URL}/v1/objects/${artworkId}`)
    .then(checkResponse)
    .then(mapArtwork);
}

// Pide varias obras a la vez y descarta las que no tienen imagen
export function getArtworks(artworkIds) {
  return Promise.all(
    artworkIds.map((artworkId) => getArtwork(artworkId).catch(() => null)),
  ).then((artworks) => artworks.filter((artwork) => artwork && artwork.image));
}
