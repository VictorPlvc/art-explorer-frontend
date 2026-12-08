import Preloader from "../Preloader/Preloader";
import ArtworkCard from "../ArtworkCard/ArtworkCard";
import { NOTHING_FOUND_MESSAGE, REQUEST_ERROR_MESSAGE } from "../../utils/constants";
import "./SearchResults.css";

function SearchResults({
  query,
  artworks,
  searchStatus,
  hasMore,
  isLoadingMore,
  savedObjectIds,
  onShowMore,
  onSaveArtwork,
}) {
  return (
    <section className="search-results" aria-live="polite">
      {searchStatus === "loading" && <Preloader />}

      {searchStatus === "empty" && (
        <p className="search-results__message">{NOTHING_FOUND_MESSAGE}</p>
      )}

      {searchStatus === "error" && (
        <p className="search-results__message search-results__message_type_error">
          {REQUEST_ERROR_MESSAGE}
        </p>
      )}

      {searchStatus === "success" && (
        <>
          <h2 className="search-results__title">
            Resultados para «{query}»
          </h2>
          <ul className="search-results__list">
            {artworks.map((artwork) => (
              <li key={artwork.id}>
                <ArtworkCard
                  artwork={artwork}
                  isSaved={savedObjectIds.has(artwork.id)}
                  onSave={onSaveArtwork}
                />
              </li>
            ))}
          </ul>
          {isLoadingMore && <Preloader />}
          {hasMore && !isLoadingMore && (
            <button className="search-results__more" type="button" onClick={onShowMore}>
              Mostrar más
            </button>
          )}
        </>
      )}
    </section>
  );
}

export default SearchResults;
