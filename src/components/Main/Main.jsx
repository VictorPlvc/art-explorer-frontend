import SearchForm from "../SearchForm/SearchForm";
import SearchResults from "../SearchResults/SearchResults";
import About from "../About/About";
import "./Main.css";

function Main({
  query,
  artworks,
  searchStatus,
  hasMore,
  isLoadingMore,
  savedObjectIds,
  onSearch,
  onShowMore,
  onSaveArtwork,
}) {
  return (
    <main className="main">
      <section className="hero">
        <div className="hero__content">
          <h1 className="hero__title">Explora la colección del Met</h1>
          <p className="hero__subtitle">
            Busca entre miles de obras del Museo Metropolitano de Arte de Nueva
            York: pinturas, esculturas, fotografías y objetos de todo el mundo.
          </p>
          <SearchForm initialQuery={query} onSearch={onSearch} />
        </div>
      </section>

      {searchStatus !== "idle" && (
        <SearchResults
          query={query}
          artworks={artworks}
          searchStatus={searchStatus}
          hasMore={hasMore}
          isLoadingMore={isLoadingMore}
          savedObjectIds={savedObjectIds}
          onShowMore={onShowMore}
          onSaveArtwork={onSaveArtwork}
        />
      )}

      <About />
    </main>
  );
}

export default Main;
