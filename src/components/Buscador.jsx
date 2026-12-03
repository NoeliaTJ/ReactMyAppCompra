import { useState } from 'react';
import styles from "../styles/Buscador.module.css";
import useMensaje from "../hooks/useMensaje";

// Lista de productos para buscar (misma que en CestaCompra)
const productos = [
  { id: 1, nombre: 'Gatito Pro 15"', precio: 1299 },
  { id: 2, nombre: 'Gatete BT', precio: 89 },
  { id: 3, nombre: 'gatin Mecánico', precio: 149 },
  { id: 4, nombre: 'GatiGordo 27" 4K', precio: 449 },
  { id: 5, nombre: 'Gatón Gaming', precio: 59 },
  { id: 6, nombre: 'Gato SSD 1TB', precio: 109 },
  { id: 7, nombre: 'GatoCam 1080p', precio: 79 },
  { id: 8, nombre: 'Gato USB-C', precio: 45 },
];

function Buscador() {
  // Declaro el estado del texto de búsqueda
  const [busqueda, setBusqueda] = useState("");

  // Uso el hook de mensaje para mostrar cuántos resultados hay
  const [mensaje, setMensaje] = useMensaje();

  // Filtro los productos según lo que escriba el usuario
  const filtrados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  // Al buscar, actualizo el mensaje con el número de resultados
  const manejarBusqueda = (e) => {
    const texto = e.target.value;
    setBusqueda(texto);

    const resultado = productos.filter((p) =>
      p.nombre.toLowerCase().includes(texto.toLowerCase())
    );
    setMensaje(`${resultado.length} producto(s) encontrado(s)`);
  };

  return (
    <div className={styles.buscador}>
      <h3>Buscador</h3>

      {/* Input de búsqueda */}
      <input
        type="text"
        className="form-control mb-2"
        placeholder="Buscar producto..."
        value={busqueda}
        onChange={manejarBusqueda}
      />

      {/* Muestro el mensaje de resultados */}
      {mensaje && <p className={styles.mensaje}>{mensaje}</p>}

      {/* Muestro los productos filtrados */}
      <ul className="list-group">
        {filtrados.map((p) => (
          <li key={p.id} className="list-group-item">
            {p.nombre} — {p.precio} €
          </li>
        ))}
      </ul>
    </div>
  );
}

// Exporto el componente
export default Buscador;

