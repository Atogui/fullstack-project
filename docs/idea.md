# NutriTrack — Documentación de la idea

---

## Descripción general

NutriTrack es una aplicación web de seguimiento nutricional que permite a los usuarios registrar lo que comen cada día, calcular sus calorías y macronutrientes, crear sus propias recetas personalizadas y hacer un seguimiento de su peso corporal a lo largo del tiempo. Todo ello orientado a alcanzar objetivos de salud definidos por el propio usuario.

La aplicación no requiere base de datos propia: los datos se almacenan en `localStorage` del navegador, y los alimentos de ejemplo se cargan desde la API pública **Open Food Facts**, lo que elimina la necesidad de infraestructura de servidor para los datos.

---

## Problema que intenta resolver

Llevar un control de la alimentación es una de las herramientas más efectivas para mejorar la salud y alcanzar objetivos físicos, pero la mayoría de las aplicaciones existentes en el mercado (MyFitnessPal, Cronometer, etc.) son complejas, están en inglés, requieren registro obligatorio o están llenas de funcionalidades de pago que distraen del uso básico.

NutriTrack resuelve esto ofreciendo una herramienta **sencilla, en español, sin registro y que funciona directamente en el navegador**, centrada en lo esencial: registrar lo que comes, conocer tus macros y ver tu evolución.

---

## Usuario objetivo

El usuario objetivo de NutriTrack es una persona que:

- Quiere empezar a llevar un control de su alimentación sin complicaciones técnicas ni de registro.
- Tiene entre 18 y 40 años y cierta familiaridad con el uso de aplicaciones web.
- Busca perder peso, ganar músculo o simplemente comer de forma más consciente.
- No necesita funcionalidades avanzadas de nutricionista, sino un registro diario claro y visual.
- Prefiere una herramienta en español adaptada al contexto local (productos típicos, etc.).

---

## Funcionalidades principales

Estas son las funcionalidades que forman el núcleo de la aplicación y estarán implementadas en la versión inicial:

1. **Dashboard diario** — Pantalla principal con resumen del día: calorías consumidas vs objetivo, barras de progreso de los tres macronutrientes (proteínas, carbohidratos y grasas) y navegación por fechas.

2. **Diario alimentario** — Registro de alimentos por comida (desayuno, comida, cena y snacks). Cada entrada muestra el nombre del alimento, la cantidad en gramos y los valores nutricionales calculados automáticamente.

3. **Buscador de alimentos** — Búsqueda de alimentos mediante la API de Open Food Facts. El usuario busca por nombre y selecciona el alimento con la cantidad deseada para añadirlo al diario.

4. **Creador de recetas** — Módulo para crear recetas propias combinando ingredientes. La aplicación calcula automáticamente las calorías y macros totales de la receta según las cantidades introducidas. Las recetas se guardan en `localStorage` y se pueden añadir al diario como si fueran un alimento más.

5. **Registro de peso** — Formulario para apuntar el peso corporal con fecha. Los datos se almacenan en `localStorage` y se muestran en una gráfica de evolución temporal.

6. **Objetivos personales** — Configuración del objetivo calórico diario, distribución de macronutrientes en gramos y meta de peso. Estos valores se usan en el dashboard para calcular el progreso.

---

## Funcionalidades opcionales

Estas funcionalidades añaden valor a la aplicación pero no son imprescindibles para el funcionamiento básico. Se implementarán si el tiempo lo permite:

- **Alimentos favoritos** — Marcar alimentos como favoritos para acceder a ellos rápidamente sin tener que buscar de nuevo.
- **Copia de un día anterior** — Botón para copiar el diario de un día concreto al día actual, útil para usuarios con rutinas de alimentación repetitivas.
- **Cálculo automático de calorías objetivo** — Formulario con datos básicos (altura, peso, edad, sexo, nivel de actividad) que aplica la fórmula de Harris-Benedict para calcular el TDEE (*Total Daily Energy Expenditure*) y sugerirlo como objetivo calórico.
- **Resumen semanal** — Vista con los promedios de calorías y macros de los últimos 7 días.
- **Modo oscuro** — Alternativa visual en tonos oscuros para uso nocturno.
- **Exportar datos** — Descarga de los datos del diario en formato `.json` o `.csv` para que el usuario pueda guardarlos externamente.

---

## Mejoras futuras

Una vez completada la versión inicial, estas serían las líneas de evolución más interesantes para el proyecto:

- **Base de datos propia con backend** — Migrar el almacenamiento de `localStorage` a una base de datos real (por ejemplo MySQL con Node.js + Express) para que los datos persistan entre dispositivos y no dependan del navegador.
- **Sistema de usuarios y autenticación** — Registro e inicio de sesión para que cada usuario tenga su propio perfil y acceda a sus datos desde cualquier dispositivo.
- **Aplicación móvil o PWA** — Convertir la aplicación en una *Progressive Web App* para que pueda instalarse en el móvil y funcionar sin conexión.
- **Escáner de códigos de barras** — Integración con la cámara del dispositivo para escanear productos y añadirlos automáticamente al diario usando el código EAN y la API de Open Food Facts.
- **Integración con wearables** — Sincronización con dispositivos como Fitbit o Garmin para importar datos de actividad física y ajustar el objetivo calórico dinámicamente.
- **Base de datos de alimentos propia** — Construir y mantener una base de datos de alimentos típicos españoles que complemente o sustituya a la API externa para mejorar la precisión y la disponibilidad offline.
- **Recomendaciones nutricionales** — Sugerencias básicas basadas en el historial del usuario, como alertas cuando algún macronutriente está sistemáticamente por debajo del objetivo.

---

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| Frontend | React + TypeScript |
| Backend | Node.js + Express |
| Persistencia | localStorage (navegador) |
| API externa | Open Food Facts (gratuita, sin API key) |
| Gráficas | Recharts |
| Estilos | CSS Modules / TailwindCSS |
| Fechas | date-fns |
| Control de versiones | Git + GitHub |

---