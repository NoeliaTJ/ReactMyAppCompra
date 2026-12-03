// Layout.jsx - Envuelve toda la app: navbar arriba, footer abajo
// Recibo children (el contenido), busqueda, setBusqueda, idioma y setIdioma como props desde App.jsx
import { traducciones, idiomas } from "../data/traducciones";

function Layout({ children, busqueda, setBusqueda, idioma, setIdioma }) {
  // Accedo a las traducciones del idioma actual (es, en, it, fr)
  const t = traducciones[idioma];

  return (
    <>
      {/* Navbar: sticky-top = se queda fija arriba al hacer scroll */}
      {/* navbar-dark bg-dark = tema oscuro (el azul Ryanair lo pongo con CSS) */}
      <nav className="navbar navbar-dark bg-dark sticky-top">
        <div className="container">

          {/* Brand: nombre de la app, enlaza al inicio (href="#") */}
          <a className="navbar-brand" href="#">Compriaume</a>

          {/* Buscador: input controlado, el estado vive en App.jsx */}
          {/* onSubmit={e => e.preventDefault()} = evita que la página recargue al pulsar Enter */}
          {/* flex-grow-1 = el input ocupa el espacio disponible entre el brand y el menú */}
          <form className="d-flex mx-3 my-2 my-lg-0 flex-grow-1" onSubmit={(e) => e.preventDefault()}>
            <input
              className="form-control me-2"
              type="search"
              placeholder={t.buscar}
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              aria-label="Buscar"
            />
          </form>

          {/* Selector de idioma: <select> con los 4 idiomas */}
          {/* value={idioma} = muestra el idioma actual seleccionado */}
          {/* onChange = al cambiar, actualizo el estado en App.jsx → todo se re-renderiza con el nuevo idioma */}
          {/* w-auto = el select no ocupa toda la fila, solo lo que necesita */}
          <select
            className="form-select form-select-sm w-auto me-2"
            value={idioma}
            onChange={(e) => setIdioma(e.target.value)}
            aria-label="Idioma"
          >
            {/* Recorro la lista de idiomas y creo un <option> para cada uno */}
            {idiomas.map((id) => (
              <option key={id.code} value={id.code}>{id.name}</option>
            ))}
          </select>

          {/* Botón hamburguesa: solo visible en móvil (Bootstrap lo maneja con media queries) */}
          {/* data-bs-toggle="collapse" = al pulsar, expande/colapsa el menú */}
          {/* data-bs-target="#navbarNav" = apunta al div del menú */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Menú de navegación: colapsado en móvil, visible en desktop */}
          {/* justify-content-end = los links se alinean a la derecha */}
          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul className="navbar-nav">
              {/* href="#productos" = hace scroll hasta el div con id="productos" */}
              {/* {t.productos} = el texto cambia según el idioma seleccionado */}
              <li className="nav-item">
                <a className="nav-link active" href="#productos">{t.productos}</a>
              </li>
              {/* href="#contador" = hace scroll hasta el div con id="contador" */}
              <li className="nav-item">
                <a className="nav-link" href="#contador">{t.contador}</a>
              </li>
              {/* href="#favoritos" = hace scroll hasta el div con id="favoritos" */}
              <li className="nav-item">
                <a className="nav-link" href="#favoritos">{t.favoritos}</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Contenido principal: aquí se inyecta todo lo que pasa como children desde App.jsx */}
      <div className="container py-4">
        {children}
      </div>

      {/* Footer: mt-auto = se empuja al fondo si el contenido no llena la pantalla */}
      {/* El color azul Ryanair lo pongo con CSS (index.css) */}
      <footer className="text-white text-center py-3 mt-auto">
        <div className="container">
          <small>© 2026 Compriaume</small>
        </div>
      </footer>
    </>
  )
}

// Exporto el componente para poder importarlo en App.jsx
export default Layout

