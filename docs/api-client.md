# Capa de red del frontend

## Descripción general

La capa de red centraliza todas las peticiones HTTP de la aplicación en un único archivo, `src/api/client.ts`. El resto de la aplicación consume funciones tipadas sin conocer los detalles de `fetch` ni las URLs concretas.

Esta capa habla con dos fuentes de datos:

- El **backend propio** (Express) para los alimentos de ejemplo
- **Open Food Facts**, una API pública externa, para ampliar el catálogo con productos reales

---

## Por qué centralizar la capa de red

Tener todas las llamadas en un solo archivo aporta varias ventajas:

- Cambiar la URL base solo requiere tocar un sitio
- Si en el futuro hay que añadir autenticación o cabeceras, se hace en un único lugar
- Los componentes no dependen de `fetch` directamente, solo llaman a funciones con nombres claros
- Es fácil sustituir `fetch` por otra librería como axios sin tocar los componentes

---

## Configuración de la URL base

```ts
const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api/v1'
```

La URL base se lee de la variable de entorno `VITE_API_URL`. Si no está definida (en desarrollo), usa `localhost:3000` por defecto. En producción se configurará esa variable con la URL del backend desplegado.

---

## Función base: request

```ts
async function request<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`)

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error ?? 'Error desconocido')
  }

  const json: ApiResponse<T> = await response.json()
  return json.data
}
```

Es una función genérica que centraliza la lógica común de todas las peticiones al backend:

1. Construye la URL completa con la base y el endpoint
2. Hace la petición con `fetch`
3. Si la respuesta no es exitosa, lanza un error con el mensaje del backend
4. Si es exitosa, parsea el JSON y devuelve directamente el campo `data`

El tipo genérico `<T>` permite reutilizar esta función para cualquier tipo de respuesta.

---

## Funciones del backend propio

### getAlimentos
```ts
export async function getAlimentos(): Promise<Alimento[]>
```
Obtiene la lista completa de alimentos del backend.

### buscarAlimentosLocales
```ts
export async function buscarAlimentosLocales(query: string): Promise<Alimento[]>
```
Filtra los alimentos del backend por nombre usando el parámetro de query `q`.

### getAlimentoById
```ts
export async function getAlimentoById(id: string): Promise<Alimento>
```
Obtiene un único alimento del backend por su id.

---

## Integración con Open Food Facts

### buscarEnOpenFoodFacts
```ts
export async function buscarEnOpenFoodFacts(query: string): Promise<Alimento[]>
```

Esta función consulta la API pública de Open Food Facts y **mapea** la respuesta al tipo `Alimento` propio de la aplicación. La API externa devuelve los datos en un formato distinto (con campos como `product_name` y `nutriments`), así que la función los transforma para que encajen con la estructura interna.

El mapeo también filtra los productos que no tienen nombre o información nutricional, para evitar resultados inservibles.

---

## Combinación de fuentes

### buscarAlimentos
```ts
export async function buscarAlimentos(query: string): Promise<Alimento[]>
```

Esta es la función principal que usa la aplicación para buscar. Lanza las dos búsquedas (backend y Open Food Facts) **en paralelo** y combina los resultados.

```ts
const [locales, externos] = await Promise.allSettled([
  buscarAlimentosLocales(query),
  buscarEnOpenFoodFacts(query)
])
```

Se usa `Promise.allSettled` en lugar de `Promise.all` porque permite que cada búsqueda se resuelva de forma independiente. Si una de las dos fuentes falla (por ejemplo, si Open Food Facts no está disponible o el backend no está levantado), la otra sigue funcionando y la aplicación no se rompe.

---

## Gestión de los estados de red en la UI

Cada vez que un componente hace una petición, gestiona los tres estados posibles usando el tipo `EstadoRed<T>`:

```ts
interface EstadoRed<T> {
  loading: boolean
  data: T | null
  error: string | null
}
```

El flujo típico en un componente es:

```tsx
const [estado, setEstado] = useState<EstadoRed<Alimento[]>>({
  loading: false,
  data: null,
  error: null
})

useEffect(() => {
  async function buscar() {
    if (busqueda.trim() === "") {
      setEstado({ loading: false, data: null, error: null })
      return
    }
    setEstado({ loading: true, data: null, error: null })
    try {
      const datos = await buscarAlimentos(busqueda)
      setEstado({ loading: false, data: datos, error: null })
    } catch (e) {
      setEstado({ loading: false, data: null, error: "Error al buscar" })
    }
  }
  buscar()
}, [busqueda])
```

Y en el JSX se reflejan los tres estados:

```tsx
{estado.loading && <p>Buscando...</p>}
{estado.error && <p>{estado.error}</p>}
{estado.data && /* mostrar resultados */}
```

---

## Contrato de tipos

Los tipos que conectan el frontend con el backend están definidos en `src/types/index.ts`:

- `Alimento` — estructura de un alimento, alineada con la respuesta del backend
- `ApiResponse<T>` — envoltorio genérico de las respuestas exitosas: `{ data: T }`
- `ApiError` — estructura de los errores: `{ error: string, codigo: number }`
- `EstadoRed<T>` — los tres estados de una petición en la UI

Mantener estos tipos alineados con lo que devuelve el backend garantiza que TypeScript detecte cualquier desajuste en tiempo de compilación.

---

## Datos que viven en el backend vs en el cliente

| Dato | Fuente de verdad | Motivo |
|------|------------------|--------|
| Alimentos de ejemplo | Backend (API) | Catálogo común servido por el servidor |
| Búsqueda de alimentos | Backend + Open Food Facts | Combinación de fuentes |
| Diario | localStorage | Dato personal del usuario, no requiere servidor |
| Recetas | localStorage | Dato personal del usuario |
| Registro de peso | localStorage | Dato personal del usuario |
| Objetivos | localStorage | Configuración personal del usuario |

Los datos del catálogo usan la API como única fuente de verdad. Los datos personales se guardan solo en el cliente, sin duplicarse en el servidor.

---