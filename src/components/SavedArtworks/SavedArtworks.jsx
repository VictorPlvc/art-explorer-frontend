import { useContext } from "react";
import ArtworkCard from "../ArtworkCard/ArtworkCard";
import CurrentUserContext from "../../contexts/CurrentUserContext";
import { VISIBLE_KEYWORDS_LIMIT } from "../../utils/constants";
import "./SavedArtworks.css";

// Ordena las palabras clave de mayor a menor número de obras guardadas
function getSortedKeywords(artworks) {
  const counts = artworks.reduce((result, artwork) => {
    result[artwork.keyword] = (result[artwork.keyword] || 0) + 1;
    return result;
  }, {});
  return Object.keys(counts).sort((first, second) => counts[second] - counts[first]);
}

// "A, B y C" si hay 3 o menos; "A, B y 2 más" si hay más
function formatKeywords(keywords) {
  if (keywords.length <= VISIBLE_KEYWORDS_LIMIT + 1) {
    if (keywords.length === 1) return keywords[0];
    return `${keywords.slice(0, -1).join(", ")} y ${keywords[keywords.length - 1]}`;
  }
  const visibleKeywords = keywords.slice(0, VISIBLE_KEYWORDS_LIMIT).join(", ");
  return `${visibleKeywords} y ${keywords.length - VISIBLE_KEYWORDS_LIMIT} más`;
}

function SavedArtworks({ savedArtworks, onDelete }) {
  const currentUser = useContext(CurrentUserContext);
  const keywords = getSortedKeywords(savedArtworks);

  return (
    <main className="saved-artworks">
      <section className="saved-artworks__intro">
        <p className="saved-artworks__label">Obras guardadas</p>
        <h1 className="saved-artworks__title">
          {currentUser?.name}, tienes {savedArtworks.length}{" "}
          {savedArtworks.length === 1 ? "obra guardada" : "obras guardadas"}
        </h1>
        {keywords.length > 0 && (
          <p className="saved-artworks__keywords">
            Por palabras clave: <strong>{formatKeywords(keywords)}</strong>
          </p>
        )}
      </section>

      <section className="saved-artworks__content">
        {savedArtworks.length === 0 ? (
          <p className="saved-artworks__empty">
            Todavía no guardas ninguna obra. Busca algo que te guste y pulsa el marcador.
          </p>
        ) : (
          <ul className="saved-artworks__list">
            {savedArtworks.map((artwork) => (
              <li key={artwork._id}>
                <ArtworkCard artwork={artwork} variant="saved" onDelete={onDelete} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default SavedArtworks;
