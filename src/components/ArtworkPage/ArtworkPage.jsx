import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Preloader from "../Preloader/Preloader";
import ImageModal from "../ImageModal/ImageModal";
import { REQUEST_ERROR_MESSAGE } from "../../utils/constants";
import externalIcon from "../../images/external.svg";
import "./ArtworkPage.css";

function ArtworkPage({ onLoadArtwork }) {
  const { artworkId } = useParams();
  const [artwork, setArtwork] = useState(null);
  const [hasError, setHasError] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Evita actualizar el estado si el usuario cambia de página antes de la respuesta
    let isCurrent = true;
    setArtwork(null);
    setHasError(false);

    onLoadArtwork(artworkId)
      .then((data) => {
        if (isCurrent) setArtwork(data);
      })
      .catch((err) => {
        console.error(err);
        if (isCurrent) setHasError(true);
      });

    return () => {
      isCurrent = false;
    };
  }, [artworkId, onLoadArtwork]);

  if (hasError) {
    return (
      <main className="artwork-page">
        <p className="artwork-page__error">{REQUEST_ERROR_MESSAGE}</p>
        <Link className="artwork-page__back" to="/">
          ← Volver a la búsqueda
        </Link>
      </main>
    );
  }

  if (!artwork) {
    return (
      <main className="artwork-page">
        <Preloader />
      </main>
    );
  }

  const details = [
    ["Fecha", artwork.date],
    ["Técnica", artwork.medium],
    ["Dimensiones", artwork.dimensions],
    ["Cultura", artwork.culture],
    ["Departamento", artwork.department],
    ["Procedencia", artwork.creditLine],
  ].filter(([, value]) => value);

  return (
    <main className="artwork-page">
      <Link className="artwork-page__back" to="/">
        ← Volver a la búsqueda
      </Link>
      <article className="artwork-page__content">
        <button
          className="artwork-page__image-button"
          type="button"
          onClick={() => setIsModalOpen(true)}
          aria-label="Ver la imagen ampliada"
        >
          {artwork.image ? (
            <img
              className="artwork-page__image"
              src={artwork.image}
              alt={`${artwork.title}, de ${artwork.artist}`}
            />
          ) : (
            <span className="artwork-page__no-image">Sin imagen disponible</span>
          )}
        </button>
        <div className="artwork-page__info">
          <h1 className="artwork-page__title">{artwork.title}</h1>
          <p className="artwork-page__artist">{artwork.artist}</p>
          {artwork.artistBio && (
            <p className="artwork-page__bio">{artwork.artistBio}</p>
          )}
          <dl className="artwork-page__details">
            {details.map(([label, value]) => (
              <div className="artwork-page__detail" key={label}>
                <dt className="artwork-page__term">{label}</dt>
                <dd className="artwork-page__value">{value}</dd>
              </div>
            ))}
          </dl>
          {artwork.url && (
            <a
              className="artwork-page__external"
              href={artwork.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver en el sitio del Met
              <img src={externalIcon} alt="" />
            </a>
          )}
        </div>
      </article>
      {artwork.image && (
        <ImageModal
          isOpen={isModalOpen}
          image={artwork.largeImage}
          title={artwork.title}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </main>
  );
}

export default ArtworkPage;
