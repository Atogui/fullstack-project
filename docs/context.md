# Context API

## ¿Qué es el Context API?

El Context API es una herramienta de React que permite compartir datos entre componentes sin necesidad de pasarlos como props de componente en componente. Es útil cuando varios componentes en distintos niveles del árbol necesitan acceder a los mismos datos.

Sin Context, si el Dashboard y el Diario necesitan los mismos datos, habría que pasarlos como props a través de todos los componentes intermedios aunque no los necesiten. Esto se llama **prop drilling** y hace el código difícil de mantener.

Con Context, los datos se publican una vez en el Provider y cualquier componente los consume directamente sin importar dónde esté en el árbol.

---

## Cuándo usar Context vs estado local

No todo el estado tiene que ir en el Context. La regla general es:

**Usar useState local cuando:**
- El dato solo lo necesita un componente (por ejemplo, el valor de un input)
- El dato es temporal y no necesita compartirse (por ejemplo, si un modal está abierto)

**Usar Context cuando:**
- El dato lo necesitan varios componentes en distintas partes de la app
- Pasar el dato como prop obligaría a atravesar componentes intermedios que no lo necesitan

---

## Implementación en NutriTrack

### Archivo: `src/context/NutriContext.tsx`

El contexto de NutriTrack comparte dos datos que necesitan varias páginas:

- **diario** — las entradas del diario, usadas en Dashboard y Diario
- **objetivos** — las metas nutricionales, usadas en Dashboard y Objetivos

Junto con los datos se comparten también las funciones para actualizarlos.

---

### El contexto

```ts
const NutriContext = createContext<NutriContextType | null>(null)
```

Se crea con `createContext` tipado como `NutriContextType | null`. El `null` es el valor por defecto cuando no hay ningún Provider activo — la comprobación en `useNutri` se encarga de detectar ese caso.

---

### El Provider

```tsx
function NutriProvider({ children }: NutriProviderProps) {
  const [objetivos, guardarObjetivos] = useLocalStorage("objetivos", {
    kcalDiarias: 2000,
    proteinas: 150,
    carbos: 250,
    grasas: 65,
    pesoMeta: 75
  })

  const [diario, guardarDiario] = useLocalStorage<EntradaDiario[]>("diario", [])

  return (
    <NutriContext.Provider value={{ diario, guardarDiario, objetivos, guardarObjetivos }}>
      {children}
    </NutriContext.Provider>
  )
}
```

El Provider usa `useLocalStorage` para que los datos persistan entre sesiones. Recibe `children` como prop — todos los componentes que envuelve — y los renderiza dentro del `NutriContext.Provider` con los datos disponibles en `value`.

Se usa en `src/main.tsx` envolviendo toda la aplicación:

```tsx
<NutriProvider>
  <App />
</NutriProvider>
```

---

### El hook useNutri

```ts
function useNutri() {
  const context = useContext(NutriContext)
  if (!context) throw new Error("useNutri debe usarse dentro de NutriProvider")
  return context
}
```

En lugar de importar `NutriContext` y usar `useContext` directamente en cada componente, se crea un hook personalizado `useNutri` que encapsula esa lógica. La comprobación `if (!context)` lanza un error claro si alguien intenta usar el hook fuera del Provider.

**Uso en un componente:**
```tsx
import { useNutri } from "../context/NutriContext"

function Dashboard() {
  const { diario, objetivos } = useNutri()
  // ya tienes acceso a los datos
}
```

---

## Tipo NutriContextType

Definido en `src/types/index.ts`:

```ts
interface NutriContextType {
  diario: EntradaDiario[]
  guardarDiario: (diario: EntradaDiario[]) => void
  objetivos: Objetivos
  guardarObjetivos: (objetivos: Objetivos) => void
}
```

---