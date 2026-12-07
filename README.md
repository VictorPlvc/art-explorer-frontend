# Explorador de arte

Proyecto final del bootcamp de Desarrollo Web de TripleTen. Es una aplicación en React para buscar obras en la colección abierta del Museo Metropolitano de Arte de Nueva York (The Met) y consultar los datos de cada obra.

**Aplicación desplegada:** https://art-explorer.34-46-37-95.sslip.io

## Funcionalidad

- Búsqueda por palabra clave (artista, tema o lugar) con validación: si el campo está vacío aparece «Por favor, introduzca una palabra clave».
- Búsquedas sugeridas con un solo clic.
- Mientras llegan los datos se muestra un preloader. Si no hay resultados aparece «No se ha encontrado nada», y si falla la conexión se muestra un mensaje de error.
- Los resultados se muestran de tres en tres, en filas que se reacomodan según el ancho de la pantalla. El botón «Mostrar más» carga tres obras más y desaparece al terminar los resultados.
- La última búsqueda se guarda en `localStorage` y se recupera al volver a abrir la página.
- Página de detalle en `/obra/:id` con técnica, fecha, dimensiones, departamento y procedencia, más un enlace al sitio del Met que se abre en una pestaña nueva.
- Ventana modal con la imagen ampliada, que se cierra con la X, haciendo clic en el fondo o pulsando Esc.
- Sección «Sobre el autor» y página 404 para rutas inexistentes.
- Diseño adaptable desde 320 px, sin desplazamiento horizontal.

## Tecnologías y técnicas

- React 19 con componentes funcionales y hooks (`useState`, `useEffect`, `useCallback`, un hook propio `useEscapeKey`).
- React Router para las rutas `/`, `/obra/:artworkId` y la página 404.
- Vite para el entorno de desarrollo y la compilación. ESLint sin advertencias.
- API pública del Met ([documentación](https://metmuseum.github.io/)), consultada con `fetch` desde `src/utils/metApi.js`. Cada cadena de promesas termina en `catch`.
- CSS con metodología BEM, Flexbox y Grid. Fuente Inter conectada con `@font-face` y `normalize.css`.
- Constantes en mayúsculas en `src/utils/constants.js`.

## Estructura

```
src/
  components/   un directorio por componente con su .jsx y su .css
  fonts/        fuentes Inter en woff2
  hooks/        useEscapeKey
  images/       iconos SVG
  utils/        API del Met, constantes y localStorage
  vendor/       normalize.css y @font-face
```

## Ejecutar localmente

```sh
npm install
npm run dev
```

La aplicación se abre en http://localhost:3000. Para compilar, usa `npm run build`, y para revisar el código, `npm run lint`.

## Autor

Victor Plata · [GitHub](https://github.com/VictorPlvc)
