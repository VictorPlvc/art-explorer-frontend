import { useCallback, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Header from "../Header/Header";
import Main from "../Main/Main";
import ArtworkPage from "../ArtworkPage/ArtworkPage";
import NotFoundPage from "../NotFoundPage/NotFoundPage";
import Footer from "../Footer/Footer";
import { getArtwork, getArtworks, searchArtworkIds } from "../../utils/metApi";
import { loadSavedSearch, saveSearch } from "../../utils/searchStorage";
import { ARTWORKS_PER_PAGE } from "../../utils/constants";
import "./App.css";

// Estados posibles de la búsqueda (searchStatus): idle, loading, success, empty, error
function App() {
  // La última búsqueda guardada se lee una sola vez, al montar la app
  const [savedSearch] = useState(loadSavedSearch);
  const [query, setQuery] = useState(savedSearch?.query ?? "");
  const [artworkIds, setArtworkIds] = useState(savedSearch?.artworkIds ?? []);
  const [artworks, setArtworks] = useState(savedSearch?.artworks ?? []);
  const [shownCount, setShownCount] = useState(savedSearch?.shownCount ?? 0);
  const [searchStatus, setSearchStatus] = useState(() => {
    if (!savedSearch) return "idle";
    return savedSearch.artworks.length ? "success" : "empty";
  });
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Pide obras a partir de la posición start hasta reunir ARTWORKS_PER_PAGE
  // con imagen (algunas obras del Met no tienen imagen pública) o agotar los resultados
  function collectArtworks(ids, start, collected = []) {
    if (collected.length >= ARTWORKS_PER_PAGE || start >= ids.length) {
      return Promise.resolve({ collected, nextStart: start });
    }
    const missingCount = ARTWORKS_PER_PAGE - collected.length;
    const batchIds = ids.slice(start, start + missingCount);
    return getArtworks(batchIds).then((newArtworks) =>
      collectArtworks(ids, start + batchIds.length, [...collected, ...newArtworks]),
    );
  }

  // Agrega el siguiente grupo de obras y guarda la búsqueda en localStorage
  function loadArtworkBatch(ids, start, previousArtworks, searchQuery) {
    return collectArtworks(ids, start).then(({ collected, nextStart }) => {
      const nextArtworks = [...previousArtworks, ...collected];
      setArtworks(nextArtworks);
      setShownCount(nextStart);
      saveSearch({
        query: searchQuery,
        artworkIds: ids,
        artworks: nextArtworks,
        shownCount: nextStart,
      });
      return nextArtworks;
    });
  }

  function handleSearch(searchQuery) {
    setQuery(searchQuery);
    setSearchStatus("loading");
    setArtworks([]);
    setArtworkIds([]);
    setShownCount(0);

    searchArtworkIds(searchQuery)
      .then((ids) => {
        setArtworkIds(ids);
        if (!ids.length) {
          saveSearch({ query: searchQuery, artworkIds: [], artworks: [], shownCount: 0 });
          setSearchStatus("empty");
          return null;
        }
        return loadArtworkBatch(ids, 0, [], searchQuery).then((loadedArtworks) => {
          setSearchStatus(loadedArtworks.length ? "success" : "empty");
        });
      })
      .catch((err) => {
        console.error(err);
        setSearchStatus("error");
      });
  }

  function handleShowMore() {
    setIsLoadingMore(true);
    loadArtworkBatch(artworkIds, shownCount, artworks, query)
      .catch((err) => {
        console.error(err);
        setSearchStatus("error");
      })
      .finally(() => setIsLoadingMore(false));
  }

  // Pide los datos de una obra para su página de detalle
  const handleLoadArtwork = useCallback((artworkId) => getArtwork(artworkId), []);

  return (
    <div className="page">
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <Main
              query={query}
              artworks={artworks}
              searchStatus={searchStatus}
              hasMore={shownCount < artworkIds.length}
              isLoadingMore={isLoadingMore}
              onSearch={handleSearch}
              onShowMore={handleShowMore}
            />
          }
        />
        <Route
          path="/obra/:artworkId"
          element={<ArtworkPage onLoadArtwork={handleLoadArtwork} />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
