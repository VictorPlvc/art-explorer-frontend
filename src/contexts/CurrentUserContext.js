import { createContext } from "react";

// Datos del usuario conectado ({ name, email }) o null si no hay sesión
const CurrentUserContext = createContext(null);

export default CurrentUserContext;
