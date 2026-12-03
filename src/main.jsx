// Importo StrictMode de React (detecta problemas en desarrollo, no afecta en producción)
import { StrictMode } from 'react'

// Importo createRoot de react-dom (la funcion que renderiza React en el HTML)
import { createRoot } from 'react-dom/client'

// Importo el CSS de Bootstrap vanilla (justo esto, lo que tengo en los apuntes:
// estilos: cards, grid, navbar, accordion, etc.)
import 'bootstrap/dist/css/bootstrap.min.css'

// Importo el JS de Bootstrap vanilla (funcionalidad: carrusel, accordion, toggle, etc.)
// "bundle" incluye Popper.js (necesario para dropdowns y tooltips)
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

// Importo nuestro CSS propio (por ahora solo "body { margin: 0 }")
// Va DESPUÉS de Bootstrap para que pueda sobreescribir estilos si hace falta
import './index.css'

// Le importo el componente principal de la app (que a su vez importa Layout y CestaCompra)
import App from './App.jsx'

// Le importo el componente variables
import './variables.css'

// Busco el <div id="root"> en index.html y renderizamos la app dentro
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

/* aquí también faltaba el import del boot strap*/

