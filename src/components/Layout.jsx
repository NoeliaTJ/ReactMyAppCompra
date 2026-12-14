// Layout.jsx - Envuelve toda la app: navbar arriba, footer abajo
// Recibo children (el contenido), busqueda, setBusqueda, idioma y setIdioma como props desde App.jsx
import { traducciones, idiomas } from "../data/traducciones";

function Layout({ children, busqueda, setBusqueda, idioma, setIdioma }) {
  // Accedo a las traducciones del idioma actual (es, en, it, fr)
  const t = traducciones[idioma];

  return (
    <>
      <nav className="navbar navbar-dark bg-dark sticky-top">
        <div className="container">

          <a className="navbar-brand" href="#">Compriaume</a>

          <form className="d-flex mx-3 my-2 my-lg-0 flex-grow-1" onSubmit={(e) => e.preventDefault()}>
            <input
              className="form-control me-2"
              type="search"
              placeholder={t.buscar}
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              aria-label={t.buscar}
            />
          </form>

          <select
            className="form-select form-select-sm w-auto me-2"
            value={idioma}
            onChange={(e) => setIdioma(e.target.value)}
            aria-label={t.idioma}
          >
            {idiomas.map((id) => (
              <option key={id.code} value={id.code}>{id.name}</option>
            ))}
          </select>

          {/* Añadí aria-expanded y aria-controls para que el screen reader
              sepa que este botón abre/cierra el menú de navegación */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-expanded="false"
            aria-controls="navbarNav"
            aria-label="Abrir menú"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link active" href="#productos">{t.productos}</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contador">{t.contador}</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#favoritos">{t.favoritos}</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#formulario">{t.formulario}</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#tareas">{t.tareas}</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container py-4">
        {children}
      </div>

      <footer className="text-white text-center py-3 mt-auto">
        <div className="container">
          <small>© 2026 Compriaume</small>
        </div>
      </footer>
    </>
  );
}

export default Layout;

