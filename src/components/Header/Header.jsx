import { Link } from "react-router-dom";
import Navigation from "../Navigation/Navigation";
import logo from "../../images/logo.svg";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <Link className="header__logo-link" to="/">
        <img className="header__logo" src={logo} alt="Logotipo de Explorador de arte" />
        <span className="header__title">Explorador de arte</span>
      </Link>
      <Navigation />
    </header>
  );
}

export default Header;
