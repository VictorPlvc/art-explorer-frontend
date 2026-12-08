import { MAIN_API_URL } from "./constants";

// Devuelve el JSON; si el servidor responde con error, rechaza con su mensaje
function checkResponse(res) {
  return res.json().then((data) => {
    if (res.ok) {
      return data;
    }
    return Promise.reject(new Error(data.message || `Error: ${res.status}`));
  });
}

function request(endpoint, { method = "GET", token, body } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return fetch(`${MAIN_API_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  }).then(checkResponse);
}

export function signup({ email, password, name }) {
  return request("/signup", { method: "POST", body: { email, password, name } });
}

export function signin({ email, password }) {
  return request("/signin", { method: "POST", body: { email, password } });
}

export function getCurrentUser(token) {
  return request("/users/me", { token });
}

export function getSavedArtworks(token) {
  return request("/artworks", { token });
}

export function saveArtwork(artwork, token) {
  return request("/artworks", { method: "POST", token, body: artwork });
}

export function deleteSavedArtwork(savedArtworkId, token) {
  return request(`/artworks/${savedArtworkId}`, { method: "DELETE", token });
}
