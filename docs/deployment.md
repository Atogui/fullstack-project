# Despliegue

## Plataforma

La aplicación se ha desplegado en **Vercel**, alojando tanto el frontend como el backend en la misma plataforma. El frontend se sirve como una aplicación estática de Vite, y el backend de Express se ejecuta como función serverless.

**URL de producción:** https://fullstack-project-iwnz.vercel.app

---

## Arquitectura del despliegue

En lugar de tener el backend corriendo como un servidor permanente, Vercel lo ejecuta como **función serverless**: el código de Express se activa bajo demanda cuando llega una petición a una ruta `/api/...`.

Frontend y backend comparten el mismo dominio, lo que simplifica la configuración: el frontend llama a la API mediante rutas relativas (`/api/v1/...`) sin necesidad de gestionar CORS entre dominios distintos en producción.

---

## Preparación del proyecto

### 1. Adaptar el backend para serverless

El archivo `server/src/index.ts` se modificó para exportar la app de Express y ejecutar `listen()` solo en desarrollo local, no en Vercel:

```ts
if (!process.env.VERCEL) {
  const PORT = 3000
  app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`)
  })
}

export default app
```

Vercel define automáticamente la variable de entorno `VERCEL` en producción, por lo que el `listen()` solo se ejecuta en local.

### 2. Punto de entrada serverless

Se creó una carpeta `api/` en la raíz del proyecto con un archivo `index.ts` que reexporta la app de Express:

```ts
import app from "../server/src/index"
export default app
```

Vercel convierte automáticamente los archivos de la carpeta `api/` en funciones serverless.

### 3. Configuración de rutas

Se añadió un archivo `vercel.json` en la raíz que redirige las peticiones de la API a la función serverless:

```json
{
  "rewrites": [
    { "source": "/api/(.*)", "destination": "/api" }
  ]
}
```

### 4. Variable de entorno

En el panel de Vercel se configuró la variable `VITE_API_URL` con el valor `/api/v1`. El cliente de red la usa como URL base en producción, mientras que en local cae al valor por defecto `http://localhost:3000/api/v1`.

---

## Proceso de despliegue

1. Conectar el repositorio de GitHub con Vercel mediante **Add New → Project**.
2. Configurar el **Framework Preset** como Vite.
3. Mantener el **Root Directory** en la raíz del proyecto.
4. Añadir la variable de entorno `VITE_API_URL`.
5. Lanzar el despliegue.

Vercel instala las dependencias, ejecuta el build del frontend (`npm run build`) y publica tanto la app estática como la función serverless.

---

## Problemas encontrados y soluciones

El despliegue presentó varios problemas que sirvieron de aprendizaje sobre cómo funciona el proceso en un entorno real:

### Repositorio con estructura incorrecta
El repositorio inicial se había creado por error en la carpeta de usuario del sistema, arrastrando una estructura de carpetas anidada muy profunda y archivos ajenos al proyecto. Vercel no encontraba el `package.json` en la raíz esperada.

**Solución:** se recreó el repositorio desde cero, inicializando Git directamente en la carpeta del proyecto, de forma que todos los archivos quedaran en la raíz. Esto dejó el repositorio limpio y con la estructura correcta.

### Binario nativo de lightningcss
Durante el build aparecía el error `Cannot find module lightningcss.linux-x64-gnu.node`. Este binario lo usa Tailwind v4 internamente y no estaba disponible en el entorno Linux de Vercel, ya que el lockfile se había generado en Windows. Este problema dejó de aparecer al recrear el repositorio con un lockfile limpio.

### Dependencia faltante
El build fallaba con `Cannot find module @tailwindcss/vite`. La dependencia no estaba registrada en el `package.json`.

**Solución:** se instaló explícitamente con `npm install @tailwindcss/vite tailwindcss` y se subió el `package.json` actualizado.

---

## Verificación en producción

Tras el despliegue se comprobó que:

- El frontend carga correctamente con todas sus páginas y estilos.
- La navegación entre páginas funciona.
- El buscador de alimentos devuelve resultados, confirmando que la función serverless del backend responde correctamente.
- Los datos se persisten en localStorage del navegador.

---

## Despliegue continuo

Vercel está conectado al repositorio de GitHub, de modo que cada push a la rama `main` dispara automáticamente un nuevo despliegue. Esto permite que cualquier cambio subido al repositorio se publique en producción sin pasos manuales adicionales.
