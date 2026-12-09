import { useState } from "react";
import styles from "../styles/TaskPage.module.css";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { traducciones } from "../data/traducciones";

const TAREAS_INICIALES = [
  { id: 1, title: "Aprender React", done: true },
  { id: 2, title: "Hacer ejercicio", done: false },
];

// Recibo idioma como prop desde App.jsx
function TaskPage({ idioma }) {
  // Accedo a las traducciones del idioma actual
  const t = traducciones[idioma];

  // Estado de las tareas y de la tarea en edición
  const [tareas, setTareas] = useState(TAREAS_INICIALES);
  const [editando, setEditando] = useState(null);

  // C -> CREAR: añade una tarea nueva con id único (Date.now())
  const crearTarea = (datos) => {
    const nueva = { ...datos, id: Date.now() };
    setTareas([...tareas, nueva]);
  };

  // D -> DELETE: filtra la lista quitando la tarea con el id indicado
  const borrarTarea = (id) => {
    setTareas(tareas.filter((task) => task.id !== id));
    // Si la tarea que borro estaba en edición, la deselecciono
    if (editando && editando.id === id) setEditando(null);
  };

  // U -> UPDATE: recorre la lista y reemplaza la tarea que coincide con el id
  const actualizarTarea = (datos) => {
    setTareas(tareas.map((task) => (task.id === datos.id ? datos : task)));
    setEditando(null);
  };

  // Función central: si hay tarea en edición → actualizar; si no → crear
  const guardar = (datos) => {
    if (editando) {
      actualizarTarea(datos);
    } else {
      crearTarea(datos);
    }
  };

  return (
    <div className={styles.taskPage}>
      <h2>{t.panelTareas}</h2>

      <TaskForm
        tareaEditando={editando}
        onSave={guardar}
        onCancel={() => setEditando(null)}
        idioma={idioma}
      />

      <TaskList
        tareas={tareas}
        onEdit={setEditando}
        onDelete={borrarTarea}
        idioma={idioma}
      />
    </div>
  );
}

export default TaskPage;

