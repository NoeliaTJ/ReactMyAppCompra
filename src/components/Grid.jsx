// Importo el css del grid 
// Display: grid, 5 columnas, 6 filas
import "../grid.css";

const Grid = () => {
  // le creo el array con 30 elementos, con el i+1.
  // osea, se añade +1
  const items = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    // este es contenedor con display que dije al inicio
    <div className="grid">
      {items.map((n) => (
        <div key={n}>{n}</div>
      ))}
    </div>
  );
};

// exporto el componente para usarlo en otros archivos
export default Grid;

