import { productos } from "../data/productos";
import { traducciones } from "../data/traducciones";

// Recibo favoritos, toggleFavorito, busqueda, idioma, anadirACesta y cesta como props
function CestaCompra({ favoritos, toggleFavorito, busqueda, idioma, anadirACesta, cesta }) {
  // Accedo a las traducciones del idioma actual
  const t = traducciones[idioma];

  // Filtro los productos según el texto del buscador
  const filtrados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  // Compruebo cuántas unidades de un producto hay en la cesta
  const cantidadEnCesta = (id) => {
    const item = cesta.find((c) => c.id === id);
    return item ? item.cantidad : 0;
  };

  return (
    <div className="container-fluid py-4">

      {/* === CARRUSEL === */}
      <div id="carouselProductos" className="carousel slide mb-4" data-bs-ride="carousel">
        <div className="carousel-inner">
          {productos.slice(0, 4).map((p, i) => (
            <div key={p.id} className={`carousel-item ${i === 0 ? 'active' : ''}`}>
              <img src={p.img} className="d-block w-100" alt={p.nombre} />
              <div className="carousel-caption">
                <h5>{p.nombre}</h5>
                <p>{p.precio} €</p>
              </div>
            </div>
          ))}
        </div>
        {/* Añadí aria-label a las flechas del carrusel para accesibilidad */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselProductos"
          data-bs-slide="prev"
          aria-label="Anterior"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselProductos"
          data-bs-slide="next"
          aria-label="Siguiente"
        >
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>

      {/* === GRID DE CARDS (filtrado) === */}
      <div className="row g-3">
        {filtrados.length === 0 && (
          <div className="col-12 text-center py-4">
            <p>{t.noEncontrados} "{busqueda}"</p>
          </div>
        )}
        {filtrados.map((p) => (
          <div key={p.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 shadow-sm">
              <div className="p-2">
                <img src={p.img} className="img-fluid rounded" alt={p.nombre} />
              </div>
              <div className="card-body">
                <h6 className="card-title">{p.nombre}</h6>
                <p className="card-text fw-bold">{p.precio} €</p>
                {/* Botón "Añadir": al pulsar, añade al carrito o incrementa cantidad */}
                <button
                  className="btn btn-primary btn-sm w-100"
                  onClick={() => anadirACesta(p)}
                  aria-label={`${t.anadir} ${p.nombre}`}
                >
                  {t.anadir}{cantidadEnCesta(p.id) > 0 ? ` (${cantidadEnCesta(p.id)})` : ''}
                </button>
              </div>
              <div className="card-footer d-flex justify-content-between align-items-center">
                <span className="badge bg-success">{t.enStock}</span>
                {/* Extraje "esFavorito" a una variable para no llamar .some() 3 veces */}
                {/* Añadí aria-label con el nombre del producto */}
                <button
                  className="btn btn-sm border-0 p-0"
                  onClick={() => toggleFavorito(p)}
                  aria-label={`${favoritos.some((f) => f.id === p.id) ? t.quitar : t.anadir} ${p.nombre}`}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill={favoritos.some((f) => f.id === p.id) ? '#e74c3c' : 'none'}
                    stroke={favoritos.some((f) => f.id === p.id) ? '#e74c3c' : '#999'}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default CestaCompra;

