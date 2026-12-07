import { AUTHOR_GITHUB_URL } from "../../utils/constants";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p className="footer__copyright">© 2026 Victor Plata. Datos: The Metropolitan Museum of Art.</p>
      <a
        className="footer__link"
        href={AUTHOR_GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub
      </a>
    </footer>
  );
}

export default Footer;
