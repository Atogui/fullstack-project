# Rutas y navegación

## Descripción general

NutriTrack es una SPA (Single Page Application). Esto significa que el navegador carga el HTML una sola vez y React Router se encarga de mostrar el componente correcto según la URL, sin recargar la página en cada navegación.

---

## Librería utilizada

Se usa **React Router v6** (`react-router-dom`). Los componentes principales que se usan son:

- `BrowserRouter` — activa el sistema de rutas basado en la URL del navegador
- `Routes` — contenedor que agrupa todas las rutas
- `Route` — define qué componente se renderiza para cada URL
- `NavLink` — enlace de navegación que detecta automáticamente si está activo
- `Outlet` — marca el punto donde se renderiza el contenido de la ruta hija activa

---

## Estructura de rutas

Las rutas están configuradas en `src/App.tsx`. El `Layout` actúa como ruta padre sin `path`, lo que hace que se renderice en todas las rutas hijas y el `Outlet` muestre el contenido de cada página.

```
/              → Dashboard
/diario        → Diario
/recetas       → Recetas
/alimentos     → Alimentos
/peso          → Peso
/objetivos     → Objetivos
/*             → NotFound (cualquier URL no reconocida)
```

---

## Configuración en App.tsx

```tsx
<BrowserRouter>
  <Routes>
    <Route element={<Layout />}>
      <Route path="/" element={<Dashboard />} />
      <Route path="/diario" element={<Diario />} />
      <Route path="/recetas" element={<Recetas />} />
      <Route path="/alimentos" element={<Alimentos />} />
      <Route path="/peso" element={<Peso />} />
      <Route path="/objetivos" element={<Objetivos />} />
      <Route path="/*" element={<NotFound />} />
    </Route>
  </Routes>
</BrowserRouter>
```

---

## Cómo funciona el Layout con Outlet

El `Layout` es una ruta padre sin `path`. Esto significa que se renderiza siempre, independientemente de la URL. Dentro del `Layout` hay un `Outlet` que actúa como hueco donde React Router inserta la página correspondiente a la ruta activa.

```
┌─────────────────────────────────┐
│  Layout                         │
│  ┌──────────┐  ┌──────────────┐ │
│  │ Sidebar  │  │   Outlet     │ │
│  │          │  │  (página     │ │
│  │ Dashboard│  │   activa)    │ │
│  │ Diario   │  │              │ │
│  │ Recetas  │  └──────────────┘ │
│  │ ...      │                   │
│  └──────────┘                   │
└─────────────────────────────────┘
```

---

## Navegación con NavLink

En el `Sidebar` se usa `NavLink` en lugar de `<a>` para navegar entre páginas. La diferencia es que `NavLink` sabe automáticamente si la ruta actual coincide con su `to` y permite aplicar estilos diferentes cuando está activo.

```tsx
<NavLink to="/diario">Diario</NavLink>
```

---

## Página 404

La ruta `/*` captura cualquier URL que no coincida con las rutas definidas y renderiza el componente `NotFound`. Esto evita que el usuario vea una pantalla en blanco si escribe una URL incorrecta.

---

## Páginas

Todas las páginas están en `src/pages/`:

| Archivo | Ruta | Descripción |
|---------|------|-------------|
| `Dashboard.tsx` | `/` | Resumen del día |
| `Diario.tsx` | `/diario` | Registro de alimentos |
| `Recetas.tsx` | `/recetas` | Gestión de recetas propias |
| `Alimentos.tsx` | `/alimentos` | Buscador de alimentos |
| `Peso.tsx` | `/peso` | Registro y gráfica de peso |
| `Objetivos.tsx` | `/objetivos` | Configuración de metas |
| `NotFound.tsx` | `/*` | Página 404 |

---