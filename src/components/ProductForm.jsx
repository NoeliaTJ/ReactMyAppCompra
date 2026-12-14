import { useState, useEffect } from "react";
import styles from "../styles/ProductForm.module.css";
import { traducciones } from "../data/traducciones";

const FORM_VACIO = { title: "", price: "", category: "" };

// Recibo productoEditando, onSave, onCancel e idioma como props desde App.jsx
function ProductForm({ productoEditando, onSave, onCancel, idioma }) {
  // Accedo a las traducciones del idioma actual
  const t = traducciones[idioma];

  // Estado del formulario y del mensaje de error
  const [form, setForm] = useState(FORM_VACIO);
  const [error, setError] = useState("");

  // Cargar el formulario: si hay producto en edición, lo carga; si no, lo vacía
  useEffect(() => {
    if (productoEditando) {
      setForm(productoEditando);
    } else {
      setForm(FORM_VACIO);
    }
    setError("");
  }, [productoEditando]);

  // Al enviar: valido campos, precio > 0, y llamo a onSave
  const enviar = (event) => {
    event.preventDefault();
    if (form.title.trim() === "" || form.price === "" || form.category === "") {
      setError(t.rellenaCampos);
      return;
    }
    if (Number(form.price) <= 0) {
      setError(t.precioInvalido);
      return;
    }
    onSave(form);
    setForm(FORM_VACIO);
    setError("");
  };

  // Maneja el cambio de cualquier input/select del formulario
  const manejarCambio = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  return (
    <div className={styles.productForm}>
      <form onSubmit={enviar}>
        <h3 className={styles.titulo}>
          {productoEditando ? t.editarProducto : t.nuevoProducto}
        </h3>

        {/* Añadí labels con htmlFor para accesibilidad (WCAG 1.3.1) */}
        <label className="form-label" htmlFor="prod-title">{t.titulo}</label>
        <input
          id="prod-title"
          className="form-control mb-2"
          name="title"
          value={form.title}
          onChange={manejarCambio}
        />

        <label className="form-label" htmlFor="prod-price">{t.precio}</label>
        <input
          id="prod-price"
          className="form-control mb-2"
          name="price"
          type="number"
          value={form.price}
          onChange={manejarCambio}
        />

        <label className="form-label" htmlFor="prod-category">{t.eligeCategoria}</label>
        <select
          id="prod-category"
          className="form-select mb-2"
          name="category"
          value={form.category}
          onChange={manejarCambio}
        >
          <option value="">{t.eligeCategoria}</option>
          <option value="electronica">{t.electronica}</option>
          <option value="accesorios">{t.accesorios}</option>
          <option value="hogar">{t.hogar}</option>
        </select>

        {/* role="alert" para que el screen reader anuncie el error */}
        {error !== "" && <p className="text-danger" role="alert">{error}</p>}

        <button type="submit" className="btn btn-primary btn-sm">
          {productoEditando ? t.guardarCambios : t.anadirProducto}
        </button>

        {/* Botón Cancelar: solo visible si se está editando */}
        {productoEditando && (
          <button type="button" className="btn btn-secondary btn-sm ms-2" onClick={onCancel}>
            {t.cancelar}
          </button>
        )}
      </form>
    </div>
  );
}

export default ProductForm;

