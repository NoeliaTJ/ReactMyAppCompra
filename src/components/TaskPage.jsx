import { useState, useEffect } from "react";
import styles from "../styles/TaskPage.module.css";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import { traducciones } from "../data/traducciones";

// Importo la base de datos y las funciones de Firestore
import db from "../firebase";
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc, onSnapshot } from "firebase/firestore";

// Recibo idioma, anadirACesta, quitarDeCesta y onTareasChange
function TaskPage({ idioma, anadirACesta, quitarDeCesta, onTareasChange }) {
  const t = traducciones[idioma];

  const [tareas, setTareas] = useState([]);
  const [editando, setEditando] = useState(null);
  const [cargando, setCargando] = useState(true);

  // Cuando tareas cambia, le aviso a App (para el Contador)
  useEffect(() => {
    onTareasChange?.(tareas);
  }, [tareas]);

  // Me suscribo a la colección "tareas" de Firestore.
  // onSnapshot me actualiza en tiempo real: si alguien añade/borra/edita,
  // el array se refresca solo sin recargar la página.
  useEffect(() => {
    const tareasRef = collection(db, "tareas");

    const unsubscribe = onSnapshot(tareasRef, (snapshot) => {
      // Convierto el snapshot de Firestore a un array de objetos
      const lista = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setTareas(lista);
      setCargando(false);
    });

    // Al desmontar, me desuscribo para no seguir recibiendo actualizaciones
    return () => unsubscribe();
  }, []);

  // C -> CREAR: añado el documento a Firestore
  const crearTarea = async (datos) => {
    await addDoc(collection(db, "tareas"), datos);
  };

  // D -> DELETE: borro el documento por su id
  const borrarTarea = async (id) => {
    const task = tareas.find((task) => task.id === id);
    await deleteDoc(doc(db, "tareas", id));
    if (editando && editando.id === id) setEditando(null);
    if (task && task.done) {
      quitarDeCesta(id);
    }
  };

  // U -> UPDATE: actualizo el documento en Firestore
  const actualizarTarea = async (datos) => {
    const anterior = tareas.find((task) => task.id === datos.id);
    const { id, ...datosSinId } = datos; // No guardo el id en el documento

    await updateDoc(doc(db, "tareas", id), datosSinId);

    if (datos.done && !anterior?.done) {
      anadirACesta({ id: datos.id, nombre: datos.title, precio: 0 });
    }
    if (!datos.done && anterior?.done) {
      quitarDeCesta(datos.id);
    }

    setEditando(null);
  };

  // Función central: crear o actualizar
  const guardar = (datos) => {
    if (editando) {
      actualizarTarea(datos);
    } else {
      crearTarea(datos);
    }
  };

  // Mientras carga desde Firestore, muestro un texto
  if (cargando) {
    return (
      <div className={styles.taskPage}>
        <p className="text-muted">Cargando tareas...</p>
      </div>
    );
  }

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

