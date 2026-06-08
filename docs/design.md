# Arquitectura y diseño técnico

## Visión general

NutriTrack es una aplicación fullstack compuesta por un frontend en React + TypeScript y un backend en Node.js + Express. La persistencia de datos se divide entre el backend (alimentos de ejemplo) y el localStorage del navegador (diario, recetas, peso y objetivos). Opcionalmente se consume la API pública de Open Food Facts para ampliar el catálogo de alimentos.

---

## Estructura de componentes

### Componentes de página

Cada sección de la aplicación tiene su propia página, accesible mediante una ruta de React Router:

- **Dashboard** — Resumen del día: calorías y macros consumidos vs objetivo
- **Diario** — Registro de alimentos por comida y por fecha
- **Recetas** — Listado y creación de recetas propias
- **Buscador** — Búsqueda de alimentos para añadir al diario
- **Peso** — Registro histórico y gráfica de evolución del peso
- **Objetivos** — Configuración de metas nutricionales y de peso

### Componentes reutilizables

Estos componentes se usan en varias páginas y no pertenecen a ninguna en concreto:

- **Layout** — Envuelve todas las páginas, incluye el Sidebar
- **Sidebar** — Navegación principal entre secciones
- **MacroProgressBar** — Barra de progreso para proteínas, carbos y grasas
- **AlimentoCard** — Tarjeta con nombre, calorías y macros de un alimento
- **FormularioCantidad** — Input de gramos con cálculo automático de macros

---

## Gestión del estado

Se combinan dos estrategias según el alcance de los datos:

**Estado local (useState):** datos que solo necesita un componente, como el valor de un input o si un modal está abierto.

**Context API (NutriContext):** datos que necesitan varios componentes a la vez, como los objetivos del usuario y las entradas del diario del día actual. El contexto actúa como fuente de verdad en el cliente y sincroniza con localStorage.

---

## Tipos TypeScript

Todos los tipos de la aplicación están definidos en `src/types/index.ts`.

### Alimento
Representa un alimento con sus valores nutricionales por 100g. El campo `fuente` indica si viene del backend propio, de Open Food Facts o lo ha creado el usuario.

### Ingrediente
Un alimento con una cantidad concreta en gramos. Se usa dentro de las recetas.

### Receta
Agrupación de ingredientes con los macros totales calculados y el número de raciones.

### TipoComida
Unión de literales: `'desayuno' | 'comida' | 'cena' | 'snack'`.

### EntradaDiario
Registro de un alimento consumido en una comida concreta de un día concreto. Almacena los macros ya calculados para no tener que recalcularlos cada vez.

### RegistroPeso
Peso corporal registrado en una fecha concreta.

### Objetivos
Metas nutricionales diarias del usuario: calorías, macros en gramos y peso objetivo.

### ApiResponse\<T\>
Envoltorio genérico para todas las respuestas exitosas del backend: `{ data: T, mensaje?: string }`.

### ApiError
Estructura de las respuestas de error del backend: `{ error: string, codigo: number }`.

### EstadoRed\<T\>
Agrupa los tres estados posibles de una petición HTTP: `{ loading, data, error }`. Se usa en los componentes para gestionar la UI durante las peticiones.

---

## API REST

**Base URL desarrollo:** `http://localhost:3000/api/v1`  
**Base URL producción:** definida en la variable de entorno `VITE_API_URL`

### Endpoints

#### GET /api/v1/alimentos
Devuelve la lista completa de alimentos de ejemplo.

**Respuesta 200:**
```json
{
  "data": [
    {
      "id": "1",
      "nombre": "Pechuga de pollo",
      "kcal": 165,
      "proteinas": 31,
      "carbos": 0,
      "grasas": 3.6,
      "fuente": "local"
    }
  ]
}
```

#### GET /api/v1/alimentos?q=nombre
Filtra los alimentos por nombre. El parámetro `q` es case-insensitive.

**Respuesta 200:** misma estructura que el endpoint anterior, con los resultados filtrados.

#### GET /api/v1/alimentos/:id
Devuelve un único alimento por su id.

**Respuesta 200:**
```json
{
  "data": {
    "id": "1",
    "nombre": "Pechuga de pollo",
    "kcal": 165,
    "proteinas": 31,
    "carbos": 0,
    "grasas": 3.6,
    "fuente": "local"
  }
}
```

**Respuesta 404:**
```json
{
  "error": "Alimento no encontrado",
  "codigo": 404
}
```

### Códigos HTTP utilizados

| Código | Significado | Cuándo se usa |
|--------|-------------|---------------|
| 200 | OK | Petición exitosa con datos |
| 201 | Created | Recurso creado correctamente |
| 400 | Bad Request | Datos de entrada inválidos |
| 404 | Not Found | Recurso no encontrado |
| 500 | Internal Server Error | Error inesperado en el servidor |

---

## Capa de red en el frontend

El archivo `src/api/client.ts` centraliza todas las peticiones HTTP. Exporta funciones tipadas que el resto de la aplicación consume sin conocer los detalles de fetch ni de las URLs.

Las funciones disponibles son:

- `getAlimentos()` — obtiene todos los alimentos del backend
- `buscarAlimentosLocales(query)` — filtra alimentos del backend por nombre
- `getAlimentoById(id)` — obtiene un alimento concreto del backend
- `buscarEnOpenFoodFacts(query)` — busca en la API externa y mapea al tipo Alimento
- `buscarAlimentos(query)` — combina las dos fuentes en paralelo con Promise.allSettled

---

## Diagrama de flujo de datos

```
┌─────────────────────────────────────────────────┐
│                   FRONTEND                       │
│                                                  │
│  ┌──────────┐    ┌─────────────┐                 │
│  │ Context  │◄──►│ localStorage│                 │
│  │  API     │    │             │                 │
│  └────┬─────┘    └─────────────┘                 │
│       │                                          │
│  ┌────▼─────────────────────┐                    │
│  │     src/api/client.ts    │                    │
│  └────┬──────────────┬──────┘                    │
└───────┼──────────────┼──────────────────────────┘
        │              │
        ▼              ▼
┌───────────────┐  ┌──────────────────────┐
│    BACKEND    │  │   OPEN FOOD FACTS    │
│   Express     │  │     API pública      │
│               │  │                      │
│ /api/v1/      │  │ world.openfoodfacts  │
│ alimentos     │  │ .org/cgi/search.pl   │
└───────────────┘  └──────────────────────┘
```

**Flujo según tipo de dato:**

- **Alimentos de ejemplo** → frontend solicita al backend Express → `client.ts` → componente
- **Búsqueda de alimentos** → `client.ts` lanza dos peticiones en paralelo (backend + Open Food Facts) → combina resultados → componente
- **Diario, recetas, peso, objetivos** → Context API → localStorage → sin pasar por el backend

---

## Decisiones de arquitectura

**¿Por qué localStorage para el diario y no el backend?**
El proyecto no requiere base de datos. Guardar los datos personales en localStorage simplifica la arquitectura y permite que la app funcione sin conexión para las funciones principales.

**¿Por qué Context API y no Redux?**
La aplicación tiene un estado global relativamente sencillo. Context API es suficiente y evita añadir una dependencia externa innecesaria.

**¿Por qué Promise.allSettled y no Promise.all?**
Con `Promise.all`, si una de las dos fuentes falla toda la búsqueda falla. Con `Promise.allSettled` cada promesa se resuelve de forma independiente: si Open Food Facts no responde, el backend local sigue funcionando y viceversa.

**¿Por qué separar la capa de red en `client.ts`?**
Centralizar las peticiones en un único archivo facilita cambiar la URL base, añadir cabeceras de autenticación en el futuro, o sustituir fetch por axios sin tocar los componentes.

---
