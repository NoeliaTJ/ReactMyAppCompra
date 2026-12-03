import { useState, useEffect } from 'react';
import styles from '../Styles/Contador.module.css';
import { traducciones } from '../data/traducciones';

// Recibo idioma como prop desde App.jsx
function Contador({ idioma }) {
  // Declaro el estado del contador, empieza en 0
  const [count, setCount] = useState(0);

  // Accedo a las traducciones del idioma actual
  const t = traducciones[idioma];

  // Este efecto se ejecuta solo al montar el componente (dependencias vacías)
  // Uso esto para dar la bienvenida al usuario la primera vez
  useEffect(() => {
    console.log('¡Bienvenido!');
  }, []);

  // Este efecto se ejecuta al montar y cada vez que count cambia
  // Actualizo el título del documento y muestro el número de clics en consola
  useEffect(() => {
    document.title = `Clis: ${count}`;
    console.log(`Número de clics: ${count}`);
  }, [count]);

  // Devuelvo el JSX del componente
  return (
    <div className={styles.contador}>
      <h1 className={styles.titulo}>{t.contador}</h1>
      <p className={styles.puntos}>{t.clics}: {count}</p>

      {/* Botón +1: incrementa el contador en 1 */}
      <button className={styles.boton} onClick={() => setCount(count + 1)}>+1</button>

      {/* Botón -1: decrementa, no baja de 0 (ternario) */}
      <button className={styles.boton} onClick={() => setCount(count > 0 ? count - 1 : 0)}>-1</button>

      {/* Botón Reiniciar: pone el contador a 0 */}
      <button className={styles.boton} onClick={() => setCount(0)}>{t.reiniciar}</button>
    </div>
  );
}

// Exporto el componente para poder importarlo en App.jsx
export default Contador;

