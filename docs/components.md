# Componentes

## Descripción general

Los componentes de NutriTrack se dividen en dos categorías: componentes de layout, que definen la estructura visual de la aplicación, y componentes reutilizables, que se usan en varias páginas y encapsulan una funcionalidad concreta.

Todos los componentes están en `src/components/` y tienen sus props tipadas con interfaces definidas en `src/types/index.ts`.

---

## Componentes de layout

### Layout

**Archivo:** `src/components/Layout.tsx`

Componente raíz que envuelve todas las páginas de la aplicación. Renderiza el `Sidebar` de navegación y el `Outlet` de React Router, que muestra la página correspondiente a la ruta actual.

No recibe props. Define internamente el array de links de navegación.

**Uso:**
```tsx
// Se usa en la configuración de rutas de App.tsx
<Route element={<Layout />}>
  <Route path="/" element={<Dashboard />} />
  <Route path="/diario" element={<Diario />} />
</Route>
```

---

### Sidebar

**Archivo:** `src/components/Sidebar.tsx`

Barra de navegación lateral. Recibe un array de links y renderiza un `NavLink` de React Router por cada uno. Marca automáticamente el enlace activo según la URL actual.

**Props:**
| Prop | Tipo | Descripción |
|------|------|-------------|
| `links` | `SideLink[]` | Array de enlaces de navegación |

**Tipo SideLink:**
| Campo | Tipo | Descripción |
|-------|------|-------------|
| `nombre` | `string` | Texto del enlace |
| `ruta` | `string` | Ruta de navegación |

**Uso:**
```tsx
const links = [
  { nombre: "Dashboard", ruta: "/" },
  { nombre: "Diario", ruta: "/diario" }
]

<Sidebar links={links} />
```

---

## Componentes reutilizables

### MacroProgressBar

**Archivo:** `src/components/MacroProgressBar.tsx`

Barra de progreso para un macronutriente. Muestra el nombre del macro, los valores actual y objetivo, y una barra cuyo ancho se calcula proporcionalmente.

**Props:**
| Prop | Tipo | Descripción |
|------|------|-------------|
| `nombre` | `string` | Nombre del macronutriente |
| `actual` | `number` | Cantidad consumida en gramos |
| `objetivo` | `number` | Cantidad objetivo en gramos |
| `color` | `string` | Color de la barra de progreso |

**Cálculo del ancho:**
```ts
width = `${(actual / objetivo) * 100}%`
```

**Uso:**
```tsx
<MacroProgressBar
  nombre="Proteínas"
  actual={108}
  objetivo={150}
  color="#1D9E75"
/>
```

---

### AlimentoCard

**Archivo:** `src/components/AlimentoCard.tsx`

Tarjeta que muestra la información nutricional de un alimento: nombre, calorías y los tres macronutrientes. Los valores mostrados corresponden a los del objeto `Alimento` recibido, que pueden ser por 100g o ya calculados para una cantidad concreta.

**Props:**
| Prop | Tipo | Descripción |
|------|------|-------------|
| `alimento` | `Alimento` | Objeto con los datos nutricionales |

**Uso:**
```tsx
<AlimentoCard
  alimento={{
    id: "1",
    nombre: "Pechuga de pollo",
    kcal: 165,
    proteinas: 31,
    carbos: 0,
    grasas: 3.6,
    fuente: "local"
  }}
/>
```

---

### FormularioCantidad

**Archivo:** `src/components/FormularioCantidad.tsx`

Formulario con un input numérico para introducir una cantidad en gramos. Al confirmar, calcula los macros proporcionales a esa cantidad y llama a la función `onConfirmar` con el resultado.

El valor inicial del input es 100g.

**Props:**
| Prop | Tipo | Descripción |
|------|------|-------------|
| `alimento` | `Alimento` | Alimento base con valores por 100g |
| `onConfirmar` | `(alimento: Alimento) => void` | Función llamada al confirmar con los macros calculados |

**Cálculo de macros:**
```ts
kcal = (alimento.kcal * cantidad) / 100
proteinas = (alimento.proteinas * cantidad) / 100
carbos = (alimento.carbos * cantidad) / 100
grasas = (alimento.grasas * cantidad) / 100
```

**Uso:**
```tsx
<FormularioCantidad
  alimento={alimentoSeleccionado}
  onConfirmar={(alimentoCalculado) => {
    // añadir al diario, guardar en localStorage, etc.
  }}
/>
```

---

## Páginas

Las páginas no son componentes reutilizables sino vistas completas asociadas a una ruta. Se crearán en `src/pages/` y se documentarán conforme se desarrollen.

| Página | Ruta | Descripción |
|--------|------|-------------|
| Dashboard | `/` | Resumen del día: calorías y macros |
| Diario | `/diario` | Registro de alimentos por comida |
| Recetas | `/recetas` | Listado y creación de recetas propias |
| Alimentos | `/alimentos` | Buscador de alimentos |
| Peso | `/peso` | Registro y gráfica de evolución del peso |
| Objetivos | `/objetivos` | Configuración de metas nutricionales |

---