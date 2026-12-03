import { traducciones } from "../data/traducciones";

// Recibo cesta, quitarDeCesta, total e idioma como props desde App.jsx
function DetallesCesta({ cesta, quitarDeCesta, total, idioma }) {
  // Accedo a las traducciones del idioma actual
  const t = traducciones[idioma];

  return (
    <div className="row mt-4">
      <div className="col-md-6">
        <h4>{t.detalles}</h4>
        <div className="accordion" id="accordionCesta">

          {/* Sección 1: Mi cesta (abierta por defecto) */}
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapse1">
                Mi cesta ({cesta.length} {cesta.length === 1 ? "producto" : "productos"})
              </button>
            </h2>
            <div id="collapse1" className="accordion-collapse collapse show" data-bs-parent="#accordionCesta">
              <div className="accordion-body">
                {/* Si la cesta está vacía, muestro un texto */}
                {cesta.length === 0 && <p className="text-muted">Tu cesta está vacía.</p>}
                {/* Recorro la cesta y muestro cada producto con su cantidad */}
                <ul className="list-group">
                  {cesta.map((c) => (
                    <li key={c.id} className="list-group-item d-flex justify-content-between align-items-center">
                      <span>{c.nombre} × {c.cantidad} — {c.precio * c.cantidad} €</span>
                      {/* Botón para quitar de la cesta */}
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => quitarDeCesta(c.id)}
                      >
                        ✕
                      </button>
                    </li>
                  ))}
                </ul>
                {/* Total de la cesta */}
                {cesta.length > 0 && (
                  <p className="mt-2 fw-bold mb-0">Total: {total} €</p>
                )}
              </div>
            </div>
          </div>

          {/* Sección 2: Envío y pago (cerrada) */}
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse2">
                {t.envio}
              </button>
            </h2>
            <div id="collapse2" className="accordion-collapse collapse" data-bs-parent="#accordionCesta">
              <div className="accordion-body">
                <p>{t.envioGratis}</p>
                <p>{t.pago}</p>
              </div>
            </div>
          </div>

          {/* Sección 3: Devoluciones (cerrada) */}
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse3">
                {t.devoluciones}
              </button>
            </h2>
            <div id="collapse3" className="accordion-collapse collapse" data-bs-parent="#accordionCesta">
              <div className="accordion-body">
                <p>{t.devolucionTexto}</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default DetallesCesta;