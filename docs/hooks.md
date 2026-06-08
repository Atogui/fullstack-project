# Hooks

## Descripción general

Los hooks son funciones especiales de React que permiten usar características como el estado o los efectos secundarios dentro de componentes funcionales. Todos los hooks empiezan por `use` por convención, lo que permite a React identificarlos y aplicar sus reglas internas.

En NutriTrack se usan tanto hooks nativos de React como un custom hook propio.

---

## Hooks nativos de React

### useState

Permite guardar un valor dentro de un componente y re-renderizarlo automáticamente cuando ese valor cambia.

**Sintaxis:**
```ts
const [valor, setValor] = useState(valorInicial)
```

- `valor` — el valor actual
- `setValor` — la función para actualizarlo
- `valorInicial` — el valor con el que empieza

**Cuándo se usa en NutriTrack:**
Se usa para gestionar estado local de un componente que no necesita compartirse con otros. Por ejemplo, la cantidad introducida en `FormularioCantidad`, el estado de un modal abierto o cerrado, o el texto de un input de búsqueda.

**Ejemplo en el proyecto:**
```tsx
// En FormularioCantidad.tsx
const [cantidad, setCantidad] = useState(100)

<input
  type="number"
  value={cantidad}
  onChange={(e) => setCantidad(Number(e.target.value))}
/>
```

---

### useEffect

Permite ejecutar código como efecto secundario cuando el componente se monta, se actualiza o se desmonta. Se usa para operaciones que están fuera del flujo de renderizado, como peticiones a la API o suscripciones.

**Sintaxis:**
```ts
useEffect(() => {
  // código a ejecutar
}, [dependencias])
```

- El array de dependencias controla cuándo se ejecuta el efecto:
  - `[]` — solo al montar el componente
  - `[variable]` — cada vez que `variable` cambie
  - Sin array — en cada renderizado

**Cuándo se usa en NutriTrack:**
Se usa para cargar los alimentos del backend cuando se monta el buscador, o para cargar los datos del diario al entrar en la página correspondiente.

**Ejemplo en el proyecto:**
```tsx
// Cargar alimentos al montar el componente
useEffect(() => {
  getAlimentos().then(datos => setAlimentos(datos))
}, [])
```

---

### useMemo

Memoriza el resultado de un cálculo costoso y solo lo recalcula cuando cambian sus dependencias. Evita recalcular en cada renderizado.

**Sintaxis:**
```ts
const resultado = useMemo(() => calculo(), [dependencias])
```

**Cuándo se usa en NutriTrack:**
Se usa para calcular los totales de calorías y macros del día a partir del array de entradas del diario. Sin `useMemo`, ese cálculo se repetiría en cada renderizado aunque las entradas no hayan cambiado.

**Ejemplo en el proyecto:**
```tsx
const totalesDia = useMemo(() => {
  return entradasDia.reduce((acc, entrada) => ({
    kcal: acc.kcal + entrada.kcal,
    proteinas: acc.proteinas + entrada.proteinas,
    carbos: acc.carbos + entrada.carbos,
    grasas: acc.grasas + entrada.grasas,
  }), { kcal: 0, proteinas: 0, carbos: 0, grasas: 0 })
}, [entradasDia])
```

---

### useCallback

Memoriza una función para que no se recree en cada renderizado. Es útil cuando esa función se pasa como prop a un componente hijo, evitando renders innecesarios del hijo.

**Sintaxis:**
```ts
const funcionMemorizada = useCallback(() => {
  // función
}, [dependencias])
```

**Cuándo se usa en NutriTrack:**
Se usa cuando se pasan callbacks como `onConfirmar` o `onEliminar` a componentes hijos como `FormularioCantidad` o `AlimentoCard`, para evitar que esos componentes se re-rendericen innecesariamente.

**Ejemplo en el proyecto:**
```tsx
const handleConfirmar = useCallback((alimento: Alimento) => {
  const nuevaEntrada: EntradaDiario = {
    id: crypto.randomUUID(),
    fecha: fechaActual,
    tipoComida: comidaSeleccionada,
    alimento,
    cantidad,
    kcal: alimento.kcal,
    proteinas: alimento.proteinas,
    carbos: alimento.carbos,
    grasas: alimento.grasas,
  }
  guardarEntrada(nuevaEntrada)
}, [fechaActual, comidaSeleccionada, cantidad])
```

---

## Custom hooks

### useLocalStorage

**Archivo:** `src/hooks/useLocalStorage.ts`

Hook personalizado que funciona igual que `useState` pero persiste el valor en `localStorage` del navegador. Cuando el componente se monta, lee el valor guardado. Cuando se actualiza, lo escribe en localStorage además de actualizar el estado de React.

**Sintaxis:**
```ts
const [valor, guardar] = useLocalStorage<T>(clave, valorInicial)
```

- `clave` — nombre con el que se identifica el dato en localStorage
- `valorInicial` — valor usado si no hay nada guardado todavía
- `valor` — el valor actual
- `guardar` — función para actualizar el valor (equivalente a `setValor`)

**Implementación:**
```ts
function useLocalStorage<T>(clave: string, valorInicial: T) {
  const [valor, setValor] = useState<T>(
    JSON.parse(localStorage.getItem(clave) ?? "null") ?? valorInicial
  )

  function guardar(nuevoValor: T) {
    localStorage.setItem(clave, JSON.stringify(nuevoValor))
    setValor(nuevoValor)
  }

  return [valor, guardar]
}
```

**Cuándo se usa en NutriTrack:**
Se usa en el Context y en las páginas para persistir todos los datos del usuario: diario, recetas, registro de peso y objetivos.

**Ejemplo de uso:**
```ts
// Guardar y recuperar las entradas del diario
const [diario, guardarDiario] = useLocalStorage<EntradaDiario[]>("diario", [])

// Guardar y recuperar los objetivos
const [objetivos, guardarObjetivos] = useLocalStorage<Objetivos>("objetivos", {
  kcalDiarias: 2000,
  proteinas: 150,
  carbos: 250,
  grasas: 65,
  pesoMeta: 75
})
```

**Diferencia con useState:**

| | useState | useLocalStorage |
|---|---|---|
| Persiste al recargar | ❌ | ✅ |
| Persiste al cerrar el navegador | ❌ | ✅ |
| API de uso | `[valor, setValor]` | `[valor, guardar]` |
| Parámetros | `(valorInicial)` | `(clave, valorInicial)` |

---