import { useState } from "react";
import Layout from "./components/Layout";
import CestaCompra from "./components/CestaCompra";
import Contador from "./components/Contador";
import Favoritos from "./components/Favoritos";
import DetallesCesta from "./components/DetallesCesta";
import ProductForm from "./components/ProductForm";
import ProductListForm from "./components/ProductListForm";
import TaskPage from "./components/TaskPage";

const PRODUCTOS_INICIALES = [
  { id: 1, title: 'Gatito Pro 15"', price: 1299, category: "electronica" },
  { id: 2, title: "Gatete BT", price: 89, category: "accesorios" },
  { id: 3, title: "Gatin Mecánico", price: 149, category: "accesorios" },
];

function App() {
  // === Estados ===
  const [favoritos, setFavoritos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [idioma, setIdioma] = useState("es");
  const [cesta, setCesta] = useState([]);
  const [productos, setProductos] = useState(PRODUCTOS_INICIALES);
  const [editandoProducto, setEditandoProducto] = useState(null);

  // Estado de tareas lo muevo aquí para poder pasarlo al Contador
  const [tareas, setTareas] = useState([
    { id: 1, title: "Aprender React", done: true },
    { id: 2, title: "Hacer ejercicio", done: false },
  ]);

  // === Favoritos ===
  const toggleFavorito = (producto) => {
    setFavoritos((prev) => {
      if (prev.some((f) => f.id === producto.id)) {
        return prev.filter((f) => f.id !== producto.id);
      }
      return [...prev, producto];
    });
  };

  // === Cesta ===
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

  // === CRUD de productos ===
  const crearProducto = (datos) => {
    const nuevo = { ...datos, id: Date.now(), price: Number(datos.price) };
    setProductos((prev) => [...prev, nuevo]);
  };

  const actualizarProducto = (datos) => {
    setProductos((prev) =>
      prev.map((p) =>
        p.id === datos.id ? { ...p, ...datos, price: Number(datos.price) } : p
      )
    );
    setEditandoProducto(null);
  };

  const borrarProducto = (id) => {
    setProductos((prev) => prev.filter((p) => p.id !== id));
    if (editandoProducto && editandoProducto.id === id) setEditandoProducto(null);
  };

  const guardarProducto = (datos) => {
    if (editandoProducto) {
      actualizarProducto(datos);
    } else {
      crearProducto(datos);
    }
  };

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

      {/* Pasé totalTareas al Contador para que muestre el número de tareas */}
      <div id="contador">
        <Contador idioma={idioma} totalTareas={tareas.length} />
      </div>

      <div id="favoritos">
        <Favoritos
          favoritos={favoritos}
          toggleFavorito={toggleFavorito}
          idioma={idioma}
        />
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

      <div
        id="formulario"
        style={{ marginTop: "4rem", paddingTop: "2rem", borderTop: "3px solid #dee2e6" }}
      >
        <ProductForm
          productoEditando={editandoProducto}
          onSave={guardarProducto}
          onCancel={() => setEditandoProducto(null)}
          idioma={idioma}
        />
        <ProductListForm
          productos={productos}
          onEdit={setEditandoProducto}
          onDelete={borrarProducto}
          idioma={idioma}
        />
      </div>

      {/* Pasé anadirACesta y quitarDeCesta a TaskPage para conectar tareas ↔ carrito */}
      <div id="tareas">
        <TaskPage
          idioma={idioma}
          anadirACesta={anadirACesta}
          quitarDeCesta={quitarDeCesta}
        />
      </div>
    </Layout>
  );
}

export default App;

