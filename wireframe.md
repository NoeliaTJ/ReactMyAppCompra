# Wireframe – MyApp

## 1. Header / Navbar

┌──────────────────────────────────────────────────────────┐
│ [Logo] MyApp [Nav links] [🔍] │
└──────────────────────────────────────────────────────────┘

- Componente: `<Navbar>` + `<Nav>`
- Sticky arriba, responsive (hamburguesa en móvil)

## 2. Hero / Sección principal

┌──────────────────────────────────────────────────────────┐
│ │
│ Título grande de la app │
│ Subtítulo / descripción breve │
│ │
│ [ Botón CTA principal ] │
│ │
└──────────────────────────────────────────────────────────┘

- `<Jumbotron>` o `<div class="text-center py-5">`
- Fondo opcional (imagen o color)

## 3. Sección de contenido (Cards)

┌──────────────────────────────────────────────────────────┐
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ │
│ │ [img] │ │ [img] │ │ [img] │ │
│ │ Título 1 │ │ Título 2 │ │ Título 3 │ │
│ │ Texto… │ │ Texto… │ │ Texto… │ │
│ │ [Ver →] │ │ [Ver →] │ │ [Ver →] │ │
│ └──────────┘ └──────────┘ └──────────┘ │
└──────────────────────────────────────────────────────────┘

- `<Row>` + `<Col md={4}>` + `<Card>`
- 3 columnas en desktop, 1 en móvil

## 4. Formulario (opcional)

┌──────────────────────────────────────────────────────────┐
│ Título del formulario │
│ │
│ Nombre: [] │
│ Email: [] │
│ Mensaje: [________________________] │
│ │
│ [ Enviar ] │
└──────────────────────────────────────────────────────────┘

- `<Form>` con `<Form.Group>`, `<Form.Control>`
- Máx. 600px de ancho, centrado

## 5. Footer

┌──────────────────────────────────────────────────────────┐
│ © 2026 MyApp · [Link 1] [Link 2] [Link 3] │
└──────────────────────────────────────────────────────────┘

- `<Footer>` con `bg-dark text-white py-4`

---
## Notas
- Breakpoints: `sm` ≥576, `md` ≥768, `lg` ≥992, `xl` ≥1200
- Colores: usar variables CSS de Bootstrap (`--bs-primary`, etc.)
- Tipografía: default Bootstrap (system font stack)
