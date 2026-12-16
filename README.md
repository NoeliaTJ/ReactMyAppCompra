# Compriaume App

Es una app de gestión de compras de práctica para el curso de React <3  
Tienes un catálogo de productos, una lista de la compra (CRUD de tareas), un carrito unificado, favoritos y búsqueda. Las tareas se sincronizan con Firebase Firestore para que persistan al recargar la página.

## ¿Qué hace?

- Catálogo de productos con carrusel, grid responsive y búsqueda en tiempo real
- CRUD de tareas (lista de la compra): crear, editar, borrar, marcar como completada
- Al marcar una tarea como completada, se añade automáticamente al carrito
- Carrito unificado con cantidad (+/−), eliminar y total calculado
- Favoritos con corazón SVG (se sincroniza entre la card y la lista)
- Cambiador de idioma (ES / EN / IT / FR) que traduce toda la interfaz
- Contador dinámico: muestra el número de tareas actuales
- Acordeón con detalles de envío y devoluciones
- CRUD de productos (crear, editar, borrar) con formulario controlado y validación
- Mensajes temporales de feedback (desaparecen a los 3s)
- **Persistencia en Firebase Firestore** (las tareas no se pierden al recargar)
- Accesibilidad WCAG AA: labels, aria-labels, contraste de color

## ¿Por qué está hecho así?

Cada componente está separado para demostrar un concepto concreto del curso, así que es un proyecto que se irá actualizando con el tiempo. Actualmente llevo dos meses con esto.

| Componente | Concepto que demuestra |
|---|---|
| `App.jsx` | Estado global compartido (favoritos, cesta, búsqueda, idioma, productos, tareas) |
| `Layout.jsx` | Props + children, navbar responsive, aria-expanded en toggler |
| `CestaCompra.jsx` | Filtrado con `.filter()`, renderizado condicional, SVG inline, aria-labels |
| `Contador.jsx` | Prop dinámica (muestra número de tareas en tiempo real) |
| `Favoritos.jsx` | Hook personalizado (`useMensaje`), feedback temporal con auto-cleanup |
| `DetallesCesta.jsx` | Acordeón Bootstrap vanilla, cambiar cantidad (+/−), eliminar |
| `ProductForm.jsx` | Formulario con validación, `useEffect` para cargar datos en edición, labels accesibles |
| `ProductListForm.jsx` | Lista con acciones (editar/borrar), props para callbacks |
| `TaskPage.jsx` | CRUD completo + **Firebase Firestore** (`onSnapshot`, `addDoc`, `updateDoc`, `deleteDoc`), sincronización tareas ↔ carrito |
| `TaskForm.jsx` | Formulario con checkbox, `useEffect` + validación, labels accesibles |
| `TaskList.jsx` | Lista con strikethrough condicional, acciones por item |
| `useMensaje.js` | Hook personalizado con `setTimeout` + cleanup en `useEffect` |
| `firebase.js` | Inicialización de Firebase + conexión a Firestore |
| `data/productos.js` | Datos separados del componente (evita dependencias circulares) |
| `data/traducciones.js` | Objeto de traducciones (i18n manual, 4 idiomas) |
| `index.css` | CSS global: variables, contraste WCAG AA, flex layout para footer |

## Tecnologías

- **React 19** — componentes funcionales + hooks
- **Vite 8** — dev server y bundler
- **Bootstrap 5** — vanilla (sin react-bootstrap)
- **Firebase Firestore** — persistencia de datos en la nube
- **CSS Modules** — estilos locales por componente
- **CSS variables** — color principal (azul Ryanair `#073590`)
- **Google Fonts** — Poppins
- **WCAG AA** — accesibilidad (labels, aria, contraste)

## Cómo arrancarlo

```bash
npm install
npm run dev   
