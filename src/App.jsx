import { useState } from "react";
import Layout from "./components/Layout";
import CestaCompra from "./components/CestaCompra";
import Contador from "./components/Contador";
import Favoritos from "./components/Favoritos";
import DetallesCesta from "./components/DetallesCesta";
import Formulario from "./components/Formulario";
import TaskPage from "./components/TaskPage";

function App() {
  const [favoritos, setFavoritos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [idioma, setIdioma] = useState("es");
  const [cesta, setCesta] = useState([]);

  const toggleFavorito = (producto) => {
    setFavoritos((prev) => {
      if (prev.some((f) => f.id === producto.id)) {
        return prev.filter((f) => f.id !== producto.id);
      }
      return [...prev, producto];
    });
  };

  const anadirACesta = (producto) => {
    setCesta((prev) => {
      const existe = prev.find((c) => c.id === producto.id);
      if (existe) {
        return prev.map((c) =>
          c.id === producto.id ? { ...c, cantidad: c.cantidad + 1 } : c
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
  };

  const quitarDeCesta = (id) => {
    setCesta((prev) => prev.filter((c) => c.id !== id));
  };

  const cambiarCantidad = (id, delta) => {
    setCesta((prev) =>
      prev
        .map((c) =>
          c.id === id ? { ...c, cantidad: c.cantidad + delta } : c
        )
        .filter((c) => c.cantidad > 0)
    );
  };

  const total = cesta.reduce((sum, c) => sum + c.precio * c.cantidad, 0);

  return (
    <Layout
      idioma={idioma}
      setIdioma={setIdioma}
      busqueda={busqueda}
      setBusqueda={setBusqueda}
    >
      <div id="productos">
        <CestaCompra
          favoritos={favoritos}
          toggleFavorito={toggleFavorito}
          busqueda={busqueda}
          idioma={idioma}
          anadirACesta={anadirACesta}
          cesta={cesta}
        />
      </div>
      <div id="contador">
        <Contador idioma={idioma} />
      </div>
      <div id="favoritos">
        <Favoritos favoritos={favoritos} toggleFavorito={toggleFavorito} idioma={idioma} />
      </div>
      <div id="cesta">
        <DetallesCesta
          cesta={cesta}
          quitarDeCesta={quitarDeCesta}
          total={total}
          idioma={idioma}
          cambiarCantidad={cambiarCantidad}
        />
      </div>
      <div id="formulario" style={{ marginTop: "4rem", paddingTop: "2rem", borderTop: "3px solid #dee2e6" }}>
        <Formulario />
      </div>
      <div id="tareas">
        <TaskPage idioma={idioma} />
      </div>
    </Layout>
  );
}

export default App;

