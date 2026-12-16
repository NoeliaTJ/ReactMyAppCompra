import { useState, useEffect } from "react";
import styles from "../styles/TaskPage.module.css";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import { traducciones } from "../data/traducciones";

const TAREAS_INICIALES = [
  { id: 1, title: "Aprender React", done: true },
  { id: 2, title: "Hacer ejercicio", done: false },
];

// Recibo idioma, anadirACesta, quitarDeCesta y onTareasChange
function TaskPage({ idioma, anadirACesta, quitarDeCesta, onTareasChange }) {
  const t = traducciones[idioma];

  const [tareas, setTareas] = useState(TAREAS_INICIALES);
  const [editando, setEditando] = useState(null);

  // Cuando tareas cambia, le aviso a App para que el Contador se actualice
  useEffect(() => {
    onTareasChange?.(tareas);
  }, [tareas]);

  // C -> CREAR: añade una tarea nueva con id único
  const crearTarea = (datos) => {
    const nueva = { ...datos, id: Date.now() };
    setTareas([...tareas, nueva]);
  };

  // D -> DELETE: filtra la lista. Si estaba completada, la quito del carrito
  const borrarTarea = (id) => {
    const task = tareas.find((task) => task.id === id);
    setTareas(tareas.filter((task) => task.id !== id));
    if (editando && editando.id === id) setEditando(null);
    if (task && task.done) {
      quitarDeCesta(id);
    }
  };

  // U -> UPDATE: reemplaza la tarea. Si cambia "done", sincronizo con el carrito
  const actualizarTarea = (datos) => {
    const anterior = tareas.find((task) => task.id === datos.id);
    setTareas(tareas.map((task) => (task.id === datos.id ? datos : task)));

    // Si pasó de "no completada" a "completada" → añado al carrito
    if (datos.done && !anterior?.done) {
      anadirACesta({ id: datos.id, nombre: datos.title, precio: 0 });
    }
    // Si pasó de "completada" a "no completada" → quito del carrito
    if (!datos.done && anterior?.done) {
      quitarDeCesta(datos.id);
    }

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

