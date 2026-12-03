// CestaCompra.jsx - Mi cesta de la compra con HTML puro y clases de Bootstrap vanilla

// Lista de 8 productos (cada uno tiene id, nombre, precio e imagen)
const productos = [
  { id: 1, nombre: 'Gatito Pro 15"', precio: 1299, img: 'https://via.placeholder.com/300x200' },
  { id: 2, nombre: 'Gatete BT', precio: 89, img: 'https://via.placeholder.com/300x200' },
  { id: 3, nombre: 'gatin Mecánico', precio: 149, img: 'https://via.placeholder.com/300x200' },
  { id: 4, nombre: 'GatiGordo 27" 4K', precio: 449, img: 'https://via.placeholder.com/300x200' },
  { id: 5, nombre: 'Gatón Gaming', precio: 59, img: 'https://via.placeholder.com/300x200' },
  { id: 6, nombre: 'Gato SSD 1TB', precio: 109, img: 'https://via.placeholder.com/300x200' },
  { id: 7, nombre: 'GatoCam 1080p', precio: 79, img: 'https://via.placeholder.com/300x200' },
  { id: 8, nombre: 'Gato USB-C', precio: 45, img: 'https://via.placeholder.com/300x200' },
]

function CestaCompra() {
  return (
    // Contenedor a ancho completo (100% viewport), con padding vertical
    <div className="container-fluid py-4">

      {/* === CARRUSEL === */}
      {/* Muestro los 4 primeros productos en un carrusel con autoplay */}
      {/* mb-4 = margen abajo para separarlo del grid de cards */}
      <div id="carouselProductos" className="carousel slide mb-4" data-bs-ride="carousel">
        <div className="carousel-inner">
          {/* Recorro los 4 primeros y creo un slide para cada uno */}
          {productos.slice(0, 4).map((p, i) => (
            // El primer slide (i === 0) se muestra al cargar, los demás ocultos
            <div key={p.id} className={`carousel-item ${i === 0 ? 'active' : ''}`}>
              {/* Imagen a ancho completo del carrusel */}
              <img src={p.img} className="d-block w-100" alt={p.nombre} />
              {/* Texto superpuesto sobre la imagen */}
              <div className="carousel-caption">
                <h5>{p.nombre}</h5>
                <p>{p.precio} €</p>
              </div>
            </div>
          ))}
        </div>
        {/* Flecha anterior */}
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselProductos" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        {/* Flecha siguiente */}
        <button className="carousel-control-next" type="button" data-bs-target="#carouselProductos" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>

      {/* === GRID DE CARDS (8 productos) === */}
      {/* Row = fila del grid (flex container horizontal) */}
      <div className="row">
        {/* Recorro los 8 productos y creo una card para cada uno */}
        {productos.map((p) => (
          <div key={p.id} className="col-12 col-sm-6 col-md-4 col-lg-3 col-xl-3 col-xxl-2">
            {/* h-100 = altura 100% para que todas las cards se igualen */}
            {/* shadow-sm = sombra sutil */}
            <div className="card h-100 shadow-sm">
              {/* Imagen arriba de la card */}
              <img src={p.img} className="card-img-top" alt={p.nombre} />
              {/* Cuerpo de la card */}
              <div className="card-body">
                {/* Nombre del producto (tamaño h6) */}
                <h6 className="card-title">{p.nombre}</h6>
                {/* Precio en negrita */}
                <p className="card-text fw-bold">{p.precio} €</p>
                {/* Botón "Añadir" a ancho completo */}
                <button className="btn btn-primary btn-sm w-100">Añadir</button>
              </div>
              {/* Pie de la card con badge de stock */}
              <div className="card-footer">
                <span className="badge bg-success">En stock</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* === ACORDION === */}
      {/* mt-4 = margen arriba para separarlo del grid */}
      <div className="row mt-4">
        {/* col-md-6 → ocupa la mitad de la pantalla en tablet y arriba */}
        <div className="col-md-6">
          <h4>Detalles de la cesta</h4>
          <div className="accordion" id="accordionCesta">

            {/* Sección 1: lista con todos los productos y sus precios */}
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapse1">
                  Resumen (8 productos)
                </button>
              </h2>
              {/* "show" → se abre por defecto al cargar */}
              <div id="collapse1" className="accordion-collapse collapse show" data-bs-parent="#accordionCesta">
                <div className="accordion-body">
                  <ul className="list-group">
                    {productos.map((p) => (
                      <li key={p.id} className="list-group-item">
                        {p.nombre} — {p.precio} €
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Sección 2: info de envío y métodos de pago */}
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse2">
                  Envío y pago
                </button>
              </h2>
              {/* "collapsed" → se cierra por defecto */}
              <div id="collapse2" className="accordion-collapse collapse" data-bs-parent="#accordionCesta">
                <div className="accordion-body">
                  <p>Envío gratis a partir de 50 €.</p>
                  <p>Pago: tarjeta, PayPal, Bizum, Aplázalo.</p>
                </div>
              </div>
            </div>

            {/* Sección 3: política de devoluciones */}
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse3">
                  Devoluciones
                </button>
              </h2>
              <div id="collapse3" className="accordion-collapse collapse" data-bs-parent="#accordionCesta">
                <div className="accordion-body">
                  <p>30 días para devolver sin coste.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  )
}

// Exporto el componente para que App.jsx pueda usarlo
export default CestaCompra

