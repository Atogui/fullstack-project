# API REST — Backend

## Descripción general

El backend de NutriTrack es una API REST construida con Node.js y Express. Su única responsabilidad es servir el catálogo de alimentos de ejemplo. El resto de datos de la aplicación (diario, recetas, peso, objetivos) se gestionan en el cliente mediante localStorage.

El backend sigue una **arquitectura por capas** que separa responsabilidades: rutas, controladores y servicios.

---

## Estructura del proyecto

```
server/
└── src/
    ├── index.ts                      → arranque del servidor y configuración
    ├── routes/
    │   └── alimentosRoutes.ts        → definición de las rutas
    ├── controllers/
    │   └── alimentosController.ts    → lógica de petición/respuesta HTTP
    └── services/
        ├── alimentosService.ts       → lógica de negocio (búsqueda y filtrado)
        └── alimentosData.ts          → datos de ejemplo (40 alimentos)
```

### Responsabilidad de cada capa

**Rutas (routes):** definen las URLs disponibles y a qué controlador llaman. No contienen lógica.

**Controladores (controllers):** reciben la petición HTTP, extraen los parámetros, llaman al servicio correspondiente y devuelven la respuesta con el código HTTP adecuado.

**Servicios (services):** contienen la lógica de negocio. Buscan, filtran y devuelven los datos sin saber nada de HTTP.

Esta separación permite que la lógica de negocio sea independiente de Express y facilita el mantenimiento y las pruebas.

---

## Configuración del servidor

El servidor se configura en `src/index.ts`:

- **Puerto:** 3000
- **CORS:** habilitado para permitir peticiones desde el frontend (que corre en otro puerto)
- **express.json():** middleware para parsear cuerpos JSON
- **Prefijo de rutas:** todas las rutas de alimentos se montan bajo `/api/v1/alimentos`

---

## Base URL

```
http://localhost:3000/api/v1
```

---

## Endpoints

### GET /api/v1/alimentos

Devuelve la lista completa de alimentos de ejemplo.

**Parámetros de query (opcionales):**

| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `q` | string | Filtra los alimentos cuyo nombre contenga este texto (no distingue mayúsculas) |

**Ejemplo de petición:**
```
GET /api/v1/alimentos
GET /api/v1/alimentos?q=pollo
```

**Respuesta 200 OK:**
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

---

### GET /api/v1/alimentos/:id

Devuelve un único alimento identificado por su id.

**Parámetros de ruta:**

| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `id` | string | Identificador único del alimento |

**Ejemplo de petición:**
```
GET /api/v1/alimentos/1
```

**Respuesta 200 OK:**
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

**Respuesta 404 Not Found:**
```json
{
  "error": "Alimento no encontrado",
  "codigo": 404
}
```

---

## Códigos de estado HTTP

| Código | Significado | Cuándo se usa |
|--------|-------------|---------------|
| 200 | OK | La petición se completó correctamente y devuelve datos |
| 404 | Not Found | Se solicita un alimento por id que no existe |

---

## Modelo de datos: Alimento

Cada alimento devuelto por la API tiene la siguiente estructura, con los valores nutricionales expresados por cada 100 g de producto:

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | string | Identificador único |
| `nombre` | string | Nombre del alimento |
| `kcal` | number | Calorías por 100 g |
| `proteinas` | number | Proteínas en gramos por 100 g |
| `carbos` | number | Carbohidratos en gramos por 100 g |
| `grasas` | number | Grasas en gramos por 100 g |
| `fuente` | string | Origen del dato (`"local"` para el backend propio) |

---

## Catálogo de alimentos

El backend incluye 40 alimentos de ejemplo organizados por categorías: carnes y aves, pescados, huevos y lácteos, cereales y derivados, legumbres, verduras y hortalizas, frutas, y frutos secos y grasas. Los valores nutricionales son aproximados y sirven como datos de muestra para el desarrollo y las pruebas.

---

## Cómo arrancar el servidor

Desde la carpeta `server/`:

```bash
npm install
npm run dev
```

El script `dev` usa nodemon y ts-node para ejecutar el servidor en TypeScript y recargarlo automáticamente al detectar cambios. El servidor queda disponible en `http://localhost:3000`.

---