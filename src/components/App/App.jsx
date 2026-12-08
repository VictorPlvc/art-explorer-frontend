import { useCallback, useEffect, useMemo, useState } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Header from "../Header/Header";
import Main from "../Main/Main";
import ArtworkPage from "../ArtworkPage/ArtworkPage";
import NotFoundPage from "../NotFoundPage/NotFoundPage";
import Footer from "../Footer/Footer";
import SavedArtworks from "../SavedArtworks/SavedArtworks";
import ProtectedRoute from "../ProtectedRoute/ProtectedRoute";
import LoginModal from "../LoginModal/LoginModal";
import RegisterModal from "../RegisterModal/RegisterModal";
import InfoTooltip from "../InfoTooltip/InfoTooltip";
import CurrentUserContext from "../../contexts/CurrentUserContext";
import * as mainApi from "../../utils/mainApi";
import { getArtwork, getArtworks, searchArtworkIds } from "../../utils/metApi";
import { loadSavedSearch, saveSearch } from "../../utils/searchStorage";
import { ARTWORKS_PER_PAGE, TOKEN_STORAGE_KEY } from "../../utils/constants";
import "./App.css";

// Las obras guardadas usan objectId del Met; la tarjeta enlaza con id
function normalizeSavedArtwork(savedArtwork) {
  return { ...savedArtwork, id: savedArtwork.objectId };
}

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

  // Sesión: el usuario conectado es el valor del contexto global
  const [currentUser, setCurrentUser] = useState(null);
  const [savedArtworks, setSavedArtworks] = useState([]);
  const [isCheckingAuth, setIsCheckingAuth] = useState(
    () => Boolean(localStorage.getItem(TOKEN_STORAGE_KEY)),
  );
  const [activeModal, setActiveModal] = useState(null);
  const [authError, setAuthError] = useState("");
  const [isAuthLoading, setIsAuthLoading] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const isLoggedIn = Boolean(currentUser);

  // Comprueba el token con el servidor y carga los datos del usuario
  const loadUserData = useCallback((token) => Promise
    .all([mainApi.getCurrentUser(token), mainApi.getSavedArtworks(token)])
    .then(([userData, artworks]) => {
      setCurrentUser(userData);
      setSavedArtworks(artworks.map(normalizeSavedArtwork));
    }), []);

  // Al montar la app, valida el JWT guardado en localStorage
  useEffect(() => {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (!token) return;
    loadUserData(token)
      .catch((err) => {
        console.error(err);
        localStorage.removeItem(TOKEN_STORAGE_KEY);
      })
      .finally(() => setIsCheckingAuth(false));
  }, [loadUserData]);

  // ProtectedRoute redirige a / con openLogin: abre la ventana de inicio de sesión
  useEffect(() => {
    if (location.state?.openLogin) {
      setAuthError("");
      setActiveModal("login");
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location, navigate]);

  const savedObjectIds = useMemo(
    () => new Set(savedArtworks.map((artwork) => artwork.objectId)),
    [savedArtworks],
  );

  const closeModal = useCallback(() => setActiveModal(null), []);

  function openModal(modalName) {
    setAuthError("");
    setActiveModal(modalName);
  }

  function handleRegister({ email, password, name }) {
    setIsAuthLoading(true);
    setAuthError("");
    mainApi.signup({ email, password, name })
      .then(() => setActiveModal("success"))
      .catch((err) => setAuthError(err.message))
      .finally(() => setIsAuthLoading(false));
  }

  function handleLogin({ email, password }) {
    setIsAuthLoading(true);
    setAuthError("");
    mainApi.signin({ email, password })
      .then(({ token }) => {
        localStorage.setItem(TOKEN_STORAGE_KEY, token);
        return loadUserData(token);
      })
      .then(() => setActiveModal(null))
      .catch((err) => setAuthError(err.message))
      .finally(() => setIsAuthLoading(false));
  }

  function handleSignOut() {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setCurrentUser(null);
    setSavedArtworks([]);
    navigate("/");
  }

  function handleDeleteSavedArtwork(savedArtwork) {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    mainApi.deleteSavedArtwork(savedArtwork._id, token)
      .then(() => {
        setSavedArtworks((previousArtworks) => previousArtworks
          .filter((artwork) => artwork._id !== savedArtwork._id));
      })
      .catch(console.error);
  }

  // Guarda la obra o la quita si ya estaba guardada; sin sesión pide iniciarla
  function handleSaveArtwork(artwork) {
    if (!isLoggedIn) {
      openModal("login");
      return;
    }
    const existingArtwork = savedArtworks.find((saved) => saved.objectId === artwork.id);
    if (existingArtwork) {
      handleDeleteSavedArtwork(existingArtwork);
      return;
    }
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    mainApi.saveArtwork({
      keyword: query,
      objectId: artwork.id,
      title: artwork.title,
      artist: artwork.artist,
      date: artwork.date || "",
      image: artwork.image,
      link: artwork.url || `https://www.metmuseum.org/art/collection/search/${artwork.id}`,
    }, token)
      .then((savedArtwork) => {
        setSavedArtworks((previousArtworks) => [
          normalizeSavedArtwork(savedArtwork),
          ...previousArtworks,
        ]);
      })
      .catch(console.error);
  }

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
    <CurrentUserContext.Provider value={currentUser}>
      <div className="page">
        <Header
          isLoggedIn={isLoggedIn}
          onLoginClick={() => openModal("login")}
          onSignOut={handleSignOut}
        />
        <Routes>
          <Route
            path="/"
            element={(
              <Main
                query={query}
                artworks={artworks}
                searchStatus={searchStatus}
                hasMore={shownCount < artworkIds.length}
                isLoadingMore={isLoadingMore}
                savedObjectIds={savedObjectIds}
                onSearch={handleSearch}
                onShowMore={handleShowMore}
                onSaveArtwork={handleSaveArtwork}
              />
            )}
          />
          <Route
            path="/obra/:artworkId"
            element={<ArtworkPage onLoadArtwork={handleLoadArtwork} />}
          />
          <Route
            path="/guardadas"
            element={(
              <ProtectedRoute isLoggedIn={isLoggedIn} isCheckingAuth={isCheckingAuth}>
                <SavedArtworks
                  savedArtworks={savedArtworks}
                  onDelete={handleDeleteSavedArtwork}
                />
              </ProtectedRoute>
            )}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Footer />

        <LoginModal
          isOpen={activeModal === "login"}
          isLoading={isAuthLoading}
          serverError={authError}
          onClose={closeModal}
          onLogin={handleLogin}
          onSwitchToRegister={() => openModal("register")}
        />
        <RegisterModal
          isOpen={activeModal === "register"}
          isLoading={isAuthLoading}
          serverError={authError}
          onClose={closeModal}
          onRegister={handleRegister}
          onSwitchToLogin={() => openModal("login")}
        />
        <InfoTooltip
          isOpen={activeModal === "success"}
          onClose={closeModal}
          onSwitchToLogin={() => openModal("login")}
        />
      </div>
    </CurrentUserContext.Provider>
  );
}

export default App;
