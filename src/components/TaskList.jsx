import styles from "../styles/TaskList.module.css";
import { traducciones } from "../data/traducciones";

// Recibo tareas, onEdit, onDelete e idioma como props desde TaskPage
function TaskList({ tareas, onEdit, onDelete, idioma }) {
  // Accedo a las traducciones del idioma actual
  const t = traducciones[idioma];

  return (
    <div className={styles.taskList}>
      <h3 className={styles.titulo}>{t.misTareas} ({tareas.length})</h3>

      {/* Si no hay tareas, muestro un texto */}
      {tareas.length === 0 && <p className="text-muted">{t.noTareas}</p>}

      {/* Recorro las tareas y creo una lista */}
      <ul className="list-group">
        {tareas.map((task) => (
          <li
            key={task.id}
            className="list-group-item d-flex justify-content-between align-items-center"
            style={{ textDecoration: task.done ? "line-through" : "none" }}
          >
            <span>{task.title}</span>
            <div>
              <button className="btn btn-outline-primary btn-sm me-1" onClick={() => onEdit(task)}>
                {t.editar}
              </button>
              <button className="btn btn-outline-danger btn-sm" onClick={() => onDelete(task.id)}>
                {t.borrar}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;

