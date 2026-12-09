import styles from "../styles/ProductListForm.module.css";
import { traducciones } from "../data/traducciones";

// Recibo productos, onEdit, onDelete e idioma como props desde App.jsx
function ProductListForm({ productos, onEdit, onDelete, idioma }) {
  // Accedo a las traducciones del idioma actual
  const t = traducciones[idioma];

  return (
    <div className={styles.productList}>
      <h3 className={styles.titulo}>{t.misProductos} ({productos.length})</h3>

      {/* Si no hay productos, muestro un texto */}
      {productos.length === 0 && <p className="text-muted">{t.noProductos}</p>}

      {/* Recorro los productos y creo una lista */}
      <ul className="list-group">
        {productos.map((p) => (
          <li
            key={p.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <span>
              {p.title} · {p.price} € · {p.category}
            </span>
            <div>
              <button className="btn btn-outline-primary btn-sm me-1" onClick={() => onEdit(p)}>
                {t.editar}
              </button>
              <button className="btn btn-outline-danger btn-sm" onClick={() => onDelete(p.id)}>
                {t.borrar}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductListForm;

