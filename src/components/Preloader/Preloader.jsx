import "./Preloader.css";

function Preloader() {
  return (
    <div className="preloader" role="status">
      <span className="preloader__circle" />
      <p className="preloader__text">Buscando obras…</p>
    </div>
  );
}

export default Preloader;
