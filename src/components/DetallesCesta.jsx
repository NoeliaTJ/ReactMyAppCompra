import { traducciones } from "../data/traducciones";

// Ahora recibo cambiarCantidad como prop adicional
function DetallesCesta({ cesta, quitarDeCesta, total, idioma, cambiarCantidad }) {
  const t = traducciones[idioma];

  return (
    <div className="row mt-4">
      <div className="col-md-6">
        <h4>{t.detalles}</h4>
        <div className="accordion" id="accordionCesta">

          <div className="accordion-item">
            <h2 className="accordion-header">
              <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapse1">
                Mi cesta ({cesta.length} {cesta.length === 1 ? "producto" : "productos"})
              </button>
            </h2>
            <div id="collapse1" className="accordion-collapse collapse show" data-bs-parent="#accordionCesta">
              <div className="accordion-body">
                {cesta.length === 0 && <p className="text-muted">Tu cesta está vacía.</p>}
                <ul className="list-group">
                  {cesta.map((c) => (
                    <li key={c.id} className="list-group-item d-flex justify-content-between align-items-center">
                      <span>{c.nombre} — {c.precio * c.cantidad} €</span>
                      <div className="d-flex align-items-center gap-1">
                        {/* Botón menos: resta 1 unidad */}
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => cambiarCantidad(c.id, -1)}
                          aria-label={`Restar ${c.nombre}`}
                        >
                          −
                        </button>
                        <span className="badge bg-secondary">{c.cantidad}</span>
                        {/* Botón más: suma 1 unidad */}
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => cambiarCantidad(c.id, 1)}
                          aria-label={`Añadir ${c.nombre}`}
                        >
                          +
                        </button>
                        {/* Botón eliminar */}
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => quitarDeCesta(c.id)}
                          aria-label={`Quitar ${c.nombre}`}
                        >
                          ✕
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                {cesta.length > 0 && (
                  <p className="mt-2 fw-bold mb-0">Total: {total} €</p>
                )}
              </div>
            </div>
          </div>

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

