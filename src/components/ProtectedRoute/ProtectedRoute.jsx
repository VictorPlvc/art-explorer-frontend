import { Navigate } from "react-router-dom";
import Preloader from "../Preloader/Preloader";

// Muestra la página solo con sesión iniciada. Si no hay sesión, vuelve a /
// y pide a App que abra la ventana de inicio de sesión
function ProtectedRoute({ isLoggedIn, isCheckingAuth, children }) {
  if (isCheckingAuth) {
    return <Preloader />;
  }
  if (!isLoggedIn) {
    return <Navigate to="/" replace state={{ openLogin: true }} />;
  }
  return children;
}

export default ProtectedRoute;
