import { useState, useEffect } from 'react';

function useMensaje() {
  // Declaro el estado del mensaje, empieza vacío
  const [mensaje, setMensaje] = useState("");

  // Cada vez que mensaje cambia, arranco un temporizador de 3000ms
  // Si llega otro mensaje antes, cancelo el anterior (cleanup)
  useEffect(() => {
    // Si el mensaje está vacío, no hago nada
    if (mensaje === "") return;

    // Creo el temporizador: pasados 3000ms, vacío el mensaje
    const temporizador = setTimeout(() => {
      setMensaje("");
    }, 3000);

    // Limpieza: si llega otro mensaje antes de 3s o el componente se desmonta,
    // cancelo el temporizador que estaba corriendo
    return () => clearTimeout(temporizador);
  }, [mensaje]);

  // Devuelvo el mensaje y la función para actualizarlo
  return [mensaje, setMensaje];
}

export default useMensaje;

