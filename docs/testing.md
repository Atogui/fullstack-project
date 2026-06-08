# Testing y pruebas

## Enfoque de pruebas

Dado el alcance del proyecto y el tiempo disponible, las pruebas se han realizado de forma **manual**, recorriendo cada funcionalidad de la aplicación en el navegador y comprobando tanto el comportamiento esperado como la persistencia de datos en localStorage. También se ha revisado el diseño responsive y la consola del navegador en busca de errores.

---

## Pruebas funcionales por página

### Dashboard
- Se comprobó que las tarjetas de resumen muestran los totales correctos de calorías y macros del día actual. **Correcto.**
- Se comprobó que las barras de progreso reflejan el avance respecto a los objetivos definidos. **Correcto.**
- Se verificó que los totales se actualizan al añadir o eliminar entradas del diario. **Correcto.**

### Diario
- Se comprobó que las entradas aparecen agrupadas por tipo de comida (desayuno, comida, cena, snack). **Correcto.**
- Se verificó que solo se muestran las entradas del día actual. **Correcto.**
- Se probó el botón de eliminar y se confirmó que la entrada desaparece y deja de contar en el Dashboard. **Correcto.**

### Alimentos
- Se comprobó que el buscador devuelve resultados combinando el backend propio y Open Food Facts. **Correcto.**
- Se verificó que al seleccionar un alimento aparece el formulario de cantidad. **Correcto.**
- Se probó añadir un alimento al diario con un tipo de comida concreto y se confirmó que se guarda correctamente en localStorage. **Correcto.**

### Peso
- Se comprobó que se puede registrar un peso con su fecha. **Correcto.**
- Se verificó que el registro persiste y aparece reflejado en la gráfica de evolución. **Correcto.**
- Se probó la validación de peso menor o igual a 0 y se confirmó que muestra el mensaje de error. **Correcto.**

### Objetivos
- Se comprobó que los objetivos se guardan y persisten al recargar la página. **Correcto.**
- Se verificó que los cambios en los objetivos se reflejan en las barras del Dashboard. **Correcto.**
- Se probó la validación de valores menores o iguales a 0 y se confirmó el mensaje de error. **Correcto.**

### Recetas
- Se comprobó que se puede crear una receta añadiendo varios ingredientes. **Correcto.**
- Se verificó que la receta se guarda con sus macros totales calculados. **Correcto.**
- Se probó la lista de recetas guardadas y el botón de eliminar. **Correcto.**

### Navegación general
- Se comprobó la navegación entre todas las páginas mediante el sidebar. **Correcto.**
- Se verificó que el enlace activo se marca visualmente. **Correcto.**
- Se probó una URL inexistente y se confirmó que aparece la página 404. **Correcto.**

---

## Revisión de la consola

Se revisó la consola del navegador (F12) durante el uso de la aplicación. No se detectaron errores en el flujo normal de uso.

Durante el desarrollo se observaron errores puntuales relacionados con la API externa de Open Food Facts (respuestas 503 y bloqueos CORS cuando el servicio no estaba disponible). Estos errores no son atribuibles a la aplicación, y gracias al uso de `Promise.allSettled` en la capa de red, la búsqueda sigue funcionando con el backend propio aunque la API externa falle.

---

## Pruebas de diseño responsive

Se probó la aplicación en modo dispositivo móvil mediante las herramientas de desarrollador del navegador.

### Problema detectado
En la primera versión, el sidebar tenía un ancho fijo y altura completa, lo que provocaba que en pantallas pequeñas se solapara con el contenido principal, haciendo la aplicación incómoda de usar.

### Solución aplicada
Se hizo el layout responsive utilizando los prefijos de Tailwind:

- El contenedor principal pasa de columna en móvil a fila en escritorio (`flex-col md:flex-row`).
- El sidebar ocupa todo el ancho en móvil y un ancho fijo en escritorio (`w-full md:w-60`).
- Los enlaces del sidebar se muestran en horizontal con scroll lateral en móvil y en vertical en escritorio (`flex-row md:flex-col` con `overflow-x-auto`).
- Las tarjetas de resumen del Dashboard pasan de 2 columnas en móvil a 4 en escritorio (`grid-cols-2 md:grid-cols-4`).

### Resultado
Tras los cambios, la aplicación se visualiza y se usa correctamente tanto en móvil como en escritorio.

---

## Bugs corregidos durante el desarrollo

- **Tipado de tupla en useLocalStorage:** TypeScript no infería correctamente el tipo del valor devuelto por el hook. Se resolvió añadiendo `as const` al return para convertirlo en una tupla.
- **Dependencias de React Router no instaladas:** un error de "Invalid hook call" se debía a que `react-router-dom` no estaba correctamente instalado. Se resolvió reinstalando las dependencias.
- **alimentoSelec posiblemente null:** al extraer el handler con `useCallback`, TypeScript detectó que `alimentoSelec` podía ser null. Se resolvió añadiendo una comprobación temprana `if (!alimentoSelec) return`.

---

## Limitaciones conocidas

- La precisión de los resultados de Open Food Facts es variable, ya que es una base de datos colaborativa. El backend propio ofrece resultados más fiables.
- La cantidad de cada entrada del diario se guarda como dato pero no se muestra de forma detallada en la interfaz actual.

---