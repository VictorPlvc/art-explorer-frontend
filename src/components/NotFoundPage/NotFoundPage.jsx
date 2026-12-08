import { Link } from "react-router-dom";
import "./NotFoundPage.css";

function NotFoundPage() {
  return (
    <main className="not-found">
      <h1 className="not-found__title">404</h1>
      <p className="not-found__text">Esta página no existe.</p>
      <Link className="not-found__link" to="/">
        Ir a la búsqueda
      </Link>
    </main>
  );
}

export default NotFoundPage;
