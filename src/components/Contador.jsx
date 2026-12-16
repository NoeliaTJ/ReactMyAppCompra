import styles from "../Styles/Contador.module.css";
import { traducciones } from "../data/traducciones";

// Ahora recibo totalTareas como prop: muestro cuántas tareas tiene el usuario
function Contador({ idioma, totalTareas }) {
  const t = traducciones[idioma];

  return (
    <div className={styles.contador}>
      <h1 className={styles.titulo}>{t.misTareas}</h1>
      <p className={styles.puntos}>
        {totalTareas} {totalTareas === 1 ? t.tarea : t.tareas}
      </p>
    </div>
  );
}

export default Contador;

