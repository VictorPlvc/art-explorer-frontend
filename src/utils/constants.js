// Valores fijos de la aplicación

export const API_BASE_URL = "https://collectionapi.metmuseum.org/public/collection";

// Número máximo de resultados que se piden a la búsqueda
export const SEARCH_RESULTS_LIMIT = 60;

// Obras que se muestran al principio y en cada clic de "Mostrar más"
export const ARTWORKS_PER_PAGE = 3;

// Clave de localStorage para recordar la última búsqueda
export const SEARCH_STORAGE_KEY = "art-explorer-last-search";

export const EMPTY_QUERY_MESSAGE = "Por favor, introduzca una palabra clave";
export const NOTHING_FOUND_MESSAGE = "No se ha encontrado nada";
export const REQUEST_ERROR_MESSAGE =
  "Lo sentimos, algo ha salido mal durante la solicitud. Es posible que haya un problema de conexión o que el servidor no funcione. Por favor, inténtalo más tarde";

export const SUGGESTED_QUERIES = ["Van Gogh", "samurai", "jaguar", "Monet", "mapa"];

export const AUTHOR_GITHUB_URL = "https://github.com/VictorPlvc";
export const MET_API_DOCS_URL = "https://metmuseum.github.io/";

// Dirección de la API propia (back-end). En producción llega desde VITE_API_URL
export const MAIN_API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// Clave de localStorage donde se guarda el JWT
export const TOKEN_STORAGE_KEY = "art-explorer-jwt";

// Palabras clave que se muestran completas en la página de obras guardadas
export const VISIBLE_KEYWORDS_LIMIT = 2;
export const MIN_PASSWORD_LENGTH = 8;
export const MIN_NAME_LENGTH = 2;
export const MAX_NAME_LENGTH = 30;
