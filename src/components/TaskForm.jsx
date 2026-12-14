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
  }, [tareaEditando]);

  // Al enviar: valido que el título no esté vacío y llamo a onSave
  const enviar = (event) => {
    event.preventDefault();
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

        {/* Añadí label con htmlFor para que los screen readers sepan qué es el campo */}
        <label className="form-label" htmlFor="task-title">{t.tituloTarea}</label>
        <input
          id="task-title"
          className="form-control mb-2"
          name="title"
          value={form.title}
          onChange={manejarCambio}
        />

        <div className="form-check mb-2">
          <input
            id="task-done"
            className="form-check-input"
            type="checkbox"
            name="done"
            checked={form.done}
            onChange={manejarCambio}
          />
          {/* Conecté el label al checkbox con htmlFor */}
          <label className="form-check-label" htmlFor="task-done">{t.completada}</label>
        </div>

        {/* role="alert" hace que el screen reader anuncie el error al aparecer */}
        {error !== "" && <p className="text-danger" role="alert">{error}</p>}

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

