# Compriaume App

Es una app de tienda online de práctica para el curso de React <3  
Muestra cómo funciona el estado, los hooks y la comunicación entre componentes en un contexto real: una pequeña tienda con productos, carrito, favoritos y buscador.

## ¿Qué hace?

- Buscador en la navbar que filtra los productos en tiempo real
- Carrito de compra con cantidad (+/−), eliminar y total calculado
- Favoritos con corazón SVG (se sincroniza entre la card y la lista)
- Cambiador de idioma (ES / EN / IT / FR) que traduce toda la interfaz. (Los idiomas son un guiño a unes compañeres del curso :3 )
- Contador de clics para practicar `useEffect` (mount + dependencias)
- Acordeón con detalles de envío y devoluciones
- CRUD de productos (crear, editar, borrar) con formulario controlado y validación
- CRUD de tareas (crear, editar, borrar, marcar como completada)
- Mensajes temporales de feedback (desaparecen a los 3s)
- Accesibilidad WCAG AA: labels, aria-labels, contraste de color

## ¿Por qué está hecho así?

Cada componente está separado para demostrar un concepto concreto del curso, así que es un proyecto que se irá actualizando con el tiempo. Actualmente llevo dos meses con esto.

| Componente | Concepto que demuestra |
|---|---|
| `App.jsx` | Estado global compartido (favoritos, cesta, búsqueda, idioma, productos) |
| `Layout.jsx` | Props + children, navbar responsive, aria-expanded en toggler |
| `CestaCompra.jsx` | Filtrado con `.filter()`, renderizado condicional, SVG inline, aria-labels |
| `Contador.jsx` | `useState` + `useEffect` (mount, deps, cleanup) |
| `Favoritos.jsx` | Hook personalizado (`useMensaje`), feedback temporal con auto-cleanup |
| `DetallesCesta.jsx` | Acordeón Bootstrap vanilla, cambiar cantidad (+/−), eliminar |
| `ProductForm.jsx` | Formulario con validación, `useEffect` para cargar datos en edición, labels accesibles |
| `ProductListForm.jsx` | Lista con acciones (editar/borrar), props para callbacks |
| `TaskPage.jsx` | CRUD completo, estado local de página, patrón guardar/crear/editar |
| `TaskForm.jsx` | Formulario con checkbox, `useEffect` + validación, labels accesibles |
| `TaskList.jsx` | Lista con strikethrough condicional, acciones por item |
| `useMensaje.js` | Hook personalizado con `setTimeout` + cleanup en `useEffect` |
| `data/productos.js` | Datos separados del componente (evita dependencias circulares) |
| `data/traducciones.js` | Objeto de traducciones (i18n manual, 4 idiomas) |
| `index.css` | CSS global: variables, contraste WCAG AA, flex layout para footer |

## Tecnologías

- **React 19** — componentes funcionales + hooks
- **Vite 8** — dev server y bundler
- **Bootstrap 5** — vanilla (sin react-bootstrap)
- **CSS Modules** — estilos locales por componente
- **CSS variables** — color principal (azul Ryanair `#073590`)
- **Google Fonts** — Poppins
- **WCAG AA** — accesibilidad (labels, aria, contraste)

## Cómo arrancarlo

```bash
npm install
npm run dev   
