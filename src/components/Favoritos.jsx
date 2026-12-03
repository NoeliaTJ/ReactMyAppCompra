import styles from "../styles/Favoritos.module.css";
import useMensaje from "../hooks/useMensaje";
import { traducciones } from "../data/traducciones";

// Recibo favoritos, toggleFavorito e idioma como props desde App.jsx
function Favoritos({ favoritos, toggleFavorito, idioma }) {
  // Uso el hook de mensaje para mostrar feedback temporal (desaparece a los 3s)
  const [mensaje, setMensaje] = useMensaje();

  // Accedo a las traducciones del idioma actual
  const t = traducciones[idioma];

  // Cuando el usuario quita un favorito, llamo a toggleFavorito y actualizo el mensaje
  const quitar = (producto) => {
    toggleFavorito(producto);
    // Uso t.eliminado ("eliminado de favoritos") en vez de t.quitar ("Quitar")
    setMensaje(`${producto.nombre} ${t.eliminado}`);
  };

  // Devuelvo el JSX del componente
  return (
    <div className={styles.favoritos}>
      {/* Título con el número de favoritos actuales */}
      <h3>{t.misFavoritos} ({favoritos.length})</h3>

      {/* Muestro el mensaje si hay uno (alert con animación fadeIn, desaparece solo a los 3s) */}
      {/* btn-close = botón X para cerrar antes de los 3s */}
      {mensaje && (
        <div className="alert alert-info d-flex align-items-center justify-content-between py-2 px-3 mb-3" role="alert">
          <span>{mensaje}</span>
          <button type="button" className="btn-close" onClick={() => setMensaje("")} aria-label="Cerrar"></button>
        </div>
      )}

      {/* Si no hay favoritos, muestro un texto indicando cómo añadirlos */}
      {favoritos.length === 0 && <p>{t.noFavoritos}</p>}

      {/* Recorro los favoritos y creo una lista */}
      <ul className="list-group">
        {favoritos.map((f) => (
          <li key={f.id} className="list-group-item d-flex justify-content-between align-items-center">
            {/* Nombre y precio del producto */}
            <span>{f.nombre} — {f.precio} €</span>
            {/* Botón de corazón SVG (siempre relleno rojo porque ya está en favoritos) */}
            {/* Al pulsarlo, se quita de la lista y se dispara el mensaje */}
            <button
              className="btn btn-sm border-0 p-0"
              onClick={() => quitar(f)}
              title={t.quitar}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="#e74c3c"
                stroke="#e74c3c"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Exporto el componente para poder importarlo en App.jsx
export default Favoritos;

