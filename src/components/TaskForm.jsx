import { useState, useEffect } from "react";
import styles from "../styles/TaskForm.module.css";
import { traducciones } from "../data/traducciones";

const TASK_VACIA = { title: "", done: false };

// Recibo tareaEditando, onSave, onCancel e idioma como props desde TaskPage
function TaskForm({ tareaEditando, onSave, onCancel, idioma }) {
  // Accedo a las traducciones del idioma actual
  const t = traducciones[idioma];

  // Estado del formulario y del mensaje de error
  const [form, setForm] = useState(TASK_VACIA);
  const [error, setError] = useState("");

  // Cargar el formulario: si hay tarea en edición, la carga; si no, la vacía
  useEffect(() => {
    if (tareaEditando) {
      setForm(tareaEditando);
    } else {
      setForm(TASK_VACIA);
    }
    setError("");
  }, [tareaEditando, setForm, setError]);

  // Al enviar: valido que el título no esté vacío y llamo a onSave
  const enviar = (event) => {
    event.preventDefault(); // Evita que el navegador recargue la página
    if (form.title.trim() === "") {
      setError(t.escribeTitulo);
      return;
    }
    onSave(form);
    setForm(TASK_VACIA);
    setError("");
  };

  // Maneja el cambio de inputs (text y checkbox)
  const manejarCambio = (event) => {
    const { name, value, type, checked } = event.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  return (
    <div className={styles.taskForm}>
      <form onSubmit={enviar}>
        <h3 className={styles.titulo}>
          {tareaEditando ? t.editarTarea : t.nuevaTarea}
        </h3>

        <input
          className="form-control mb-2"
          name="title"
          placeholder={t.tituloTarea}
          value={form.title}
          onChange={manejarCambio}
        />
        <div className="form-check mb-2">
          <input
            className="form-check-input"
            type="checkbox"
            name="done"
            checked={form.done}
            onChange={manejarCambio}
          />
          <label className="form-check-label">{t.completada}</label>
        </div>

        {/* Mensaje de error (solo si hay uno) */}
        {error !== "" && <p className="text-danger">{error}</p>}

        <button type="submit" className="btn btn-primary btn-sm">
          {tareaEditando ? t.guardarCambios : t.anadirTarea}
        </button>

        {/* Botón Cancelar: solo visible si se está editando */}
        {tareaEditando && (
          <button type="button" className="btn btn-secondary btn-sm ms-2" onClick={onCancel}>
            {t.cancelar}
          </button>
        )}
      </form>
    </div>
  );
}

export default TaskForm;

