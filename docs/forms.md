# Formularios e interacción

## Descripción general

NutriTrack usa **formularios controlados** de React. En un formulario controlado, el valor de cada campo está vinculado a un estado del componente: el campo muestra el valor del estado y, cuando el usuario escribe, un manejador `onChange` actualiza ese estado. De esta forma React es siempre la única fuente de verdad del contenido del formulario.

Todos los formularios de la aplicación siguen el mismo patrón base e incluyen validación de campos y mensajes de error o confirmación.

---

## Patrón de formulario controlado

La estructura común de cualquier input controlado es:

```tsx
const [valor, setValor] = useState(valorInicial)

<input
  value={valor}
  onChange={(e) => setValor(e.target.value)}
/>
```

- `value={valor}` — el input muestra siempre el valor del estado
- `onChange` — cada pulsación actualiza el estado con el nuevo valor

Para inputs numéricos, el valor del evento siempre es un string, así que se convierte con `Number()`:

```tsx
onChange={(e) => setValor(Number(e.target.value))}
```

---

## Formulario de objetivos

**Archivo:** `src/pages/Objetivos.tsx`

Gestiona los cinco campos de los objetivos del usuario con un único estado de tipo objeto. Al cambiar un campo, se usa el spread operator para actualizar solo ese campo sin perder los demás:

```tsx
const [objetivosLocal, setObjetivos] = useState(objetivos)

<input
  type="number"
  value={objetivosLocal.kcalDiarias}
  onChange={(e) => setObjetivos({ ...objetivosLocal, kcalDiarias: Number(e.target.value) })}
/>
```

**Validación:** al pulsar Guardar, comprueba que ningún valor sea menor o igual a 0 usando `Object.values().some()`:

```tsx
if (Object.values(objetivosLocal).some(valor => valor <= 0)) {
  setError("Los valores no pueden ser inferiores a 0")
  return
}
guardarObjetivos(objetivosLocal)
setError(null)
```

**Mensaje de error:** se muestra condicionalmente cuando `error` no es null:

```tsx
{error && <p className="text-red-500 text-sm">{error}</p>}
```

---

## Formulario de registro de peso

**Archivo:** `src/pages/Peso.tsx`

Tiene dos campos: el peso (numérico) y la fecha (selector de fecha). La fecha se inicializa con el día actual usando `date-fns`:

```tsx
const hoy = format(new Date(), "yyyy-MM-dd")
const [peso, setPeso] = useState(70)
const [fecha, setFecha] = useState(hoy)
```

El input de fecha usa `type="date"` y su valor ya es un string, por lo que no necesita conversión:

```tsx
<input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
```

**Validación:** el peso debe ser mayor que 0. Si es válido, crea un `RegistroPeso` con un id único y lo añade al historial:

```tsx
if (peso <= 0) {
  setError("El peso no puede ser inferior a 0")
  return
}
const pesoLocal: RegistroPeso = { id: crypto.randomUUID(), fecha, peso }
guardarRegistro([...registro, pesoLocal])
setError(null)
```

---

## Formulario de añadir alimento al diario

**Archivo:** `src/pages/Alimentos.tsx`

Combina varios elementos de formulario:

- Un **input de búsqueda** de texto que filtra alimentos en tiempo real
- Un **select** para elegir el tipo de comida
- El componente `FormularioCantidad` para introducir los gramos

El select es un campo controlado igual que los inputs:

```tsx
<select value={comida} onChange={(e) => setComida(e.target.value as TipoComida)}>
  <option value="desayuno">Desayuno</option>
  <option value="comida">Comida</option>
  <option value="cena">Cena</option>
  <option value="snack">Snack</option>
</select>
```

Al confirmar la cantidad, se crea una `EntradaDiario` con los macros ya calculados y se añade al diario.

---

## Componente FormularioCantidad

**Archivo:** `src/components/FormularioCantidad.tsx`

Es un formulario reutilizable que recibe un alimento y una función `onConfirmar`. Tiene un input numérico para la cantidad en gramos (valor inicial 100) y un botón.

Al confirmar, calcula los macros proporcionales a la cantidad introducida y llama a `onConfirmar` con el resultado:

```tsx
const [cantidad, setCantidad] = useState(100)

const alimentoCalculado: Alimento = {
  ...alimento,
  kcal: (alimento.kcal * cantidad) / 100,
  proteinas: (alimento.proteinas * cantidad) / 100,
  carbos: (alimento.carbos * cantidad) / 100,
  grasas: (alimento.grasas * cantidad) / 100,
}
onConfirmar(alimentoCalculado)
```

Este componente se reutiliza tanto en la página de Alimentos (para añadir al diario) como en la de Recetas (para añadir ingredientes), demostrando la composición de componentes.

---

## Formulario de creación de recetas

**Archivo:** `src/pages/Recetas.tsx`

Es el formulario más complejo porque combina varios elementos:

- Un input para el **nombre** de la receta
- Un **buscador** de alimentos (reutilizando la lógica de búsqueda)
- El `FormularioCantidad` para añadir cada ingrediente
- Una lista dinámica de **ingredientes añadidos**

Los ingredientes se acumulan en un array de estado. Al guardar, se calculan los totales de la receta con `reduce` y se persiste:

```tsx
const totales = ingredientes.reduce((acc, ing) => ({
  kcal: acc.kcal + ing.kcal,
  proteinas: acc.proteinas + ing.proteinas,
  carbos: acc.carbos + ing.carbos,
  grasas: acc.grasas + ing.grasas,
}), { kcal: 0, proteinas: 0, carbos: 0, grasas: 0 })
```

---

## Tipos de validación aplicados

| Formulario | Validación | Mensaje |
|------------|------------|---------|
| Objetivos | Todos los valores > 0 | "Los valores no pueden ser inferiores a 0" |
| Peso | Peso > 0 | "El peso no puede ser inferior a 0" |
| Cantidad | Valor inicial 100, numérico | — |

Las validaciones se ejecutan al pulsar el botón de guardar. Si la validación falla, se muestra un mensaje de error y no se guarda. Si es correcta, se guarda y se limpia cualquier error previo.

---

## Detalle técnico: botones dentro de formularios

Los botones llevan `type="button"` explícitamente. Sin ese atributo, un botón dentro de un formulario tiene `type="submit"` por defecto, lo que provocaría una recarga de la página al pulsarlo. Como la aplicación gestiona el envío con manejadores `onClick`, se evita el comportamiento de submit nativo.

---