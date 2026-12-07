import { SEARCH_STORAGE_KEY } from "./constants";

// Lee la última búsqueda guardada; devuelve null si no hay o está dañada
export function loadSavedSearch() {
  try {
    const savedSearch = JSON.parse(localStorage.getItem(SEARCH_STORAGE_KEY));
    if (savedSearch && Array.isArray(savedSearch.artworkIds)) {
      return savedSearch;
    }
  } catch {
    localStorage.removeItem(SEARCH_STORAGE_KEY);
  }
  return null;
}

export function saveSearch(search) {
  localStorage.setItem(SEARCH_STORAGE_KEY, JSON.stringify(search));
}
