# NutriTrack

Aplicación web fullstack de seguimiento nutricional. Permite registrar la alimentación diaria, gestionar recetas propias, hacer seguimiento del peso corporal y definir objetivos nutricionales, calculando calorías y macronutrientes de forma automática.

Proyecto desarrollado como práctica de empresa del Grado Superior en Desarrollo de Aplicaciones Web (DAW).

---

## Enlaces del proyecto

- **Aplicación en producción:** https://fullstack-project-iwnz.vercel.app
- **Repositorio:** https://github.com/Atogui/fullstack-project
- **Tablero de gestión (Trello):** https://trello.com/b/MxNkHgbj/nutristack

---

## Funcionalidades

- **Dashboard:** resumen diario de calorías y macros con barras de progreso respecto a los objetivos.
- **Diario:** registro de alimentos organizados por comida (desayuno, comida, cena, snack).
- **Buscador de alimentos:** búsqueda combinando un backend propio y la API de Open Food Facts.
- **Recetas:** creación de recetas propias con cálculo automático de macros totales.
- **Registro de peso:** seguimiento del peso con gráfica de evolución.
- **Objetivos:** configuración de metas de calorías, macros y peso.

---

## Stack tecnológico

| Capa | Tecnología |
|------|------------|
| Frontend | React + TypeScript + Tailwind CSS |
| Enrutado | React Router |
| Gráficas | Recharts |
| Fechas | date-fns |
| Backend | Node.js + Express |
| Persistencia | localStorage (datos personales) |
| API externa | Open Food Facts |
| Build | Vite |
| Despliegue | Vercel |

---

## Estructura del proyecto

```
nutritrack/
├── api/                    # Punto de entrada serverless para Vercel
├── src/                    # Frontend (React + TypeScript)
│   ├── api/                # Capa de red (cliente HTTP)
│   ├── components/         # Componentes reutilizables
│   ├── context/            # Context API (estado global)
│   ├── hooks/              # Custom hooks
│   ├── pages/              # Páginas de la aplicación
│   ├── types/              # Tipos e interfaces de TypeScript
│   └── utils/              # Utilidades
├── server/                 # Backend (Node.js + Express)
│   └── src/
│       ├── routes/         # Definición de rutas
│       ├── controllers/    # Controladores
│       ├── services/       # Lógica de negocio y datos
│       └── middleware/     # Middleware de validación
├── docs/                   # Documentación del proyecto
└── vercel.json             # Configuración de despliegue
```

---

## Instalación y uso en local

### Requisitos previos
- Node.js 18 o superior
- npm

### Frontend

Desde la raíz del proyecto:

```bash
npm install
npm run dev
```

El frontend queda disponible en `http://localhost:5173`.

### Backend

En otra terminal, desde la carpeta `server/`:

```bash
cd server
npm install
npm run dev
```

El backend queda disponible en `http://localhost:3000`.

Para el desarrollo en local conviene tener ambas terminales corriendo a la vez.

---

## Variables de entorno

El frontend usa la variable `VITE_API_URL` para localizar la API:

- En **local**, si no se define, usa `http://localhost:3000/api/v1` por defecto.
- En **producción** (Vercel), está configurada como `/api/v1`, ya que frontend y backend comparten dominio.

---

## API

El backend expone los siguientes endpoints bajo `/api/v1`:

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/alimentos` | Lista todos los alimentos |
| GET | `/alimentos?q=texto` | Filtra alimentos por nombre |
| GET | `/alimentos/:id` | Obtiene un alimento por id |

La documentación completa de la API está en `docs/api.md`.

---

## Documentación

La carpeta `docs/` contiene la documentación completa del proyecto:

| Documento | Contenido |
|-----------|-----------|
| `agile.md` | Investigación sobre metodologías ágiles |
| `idea.md` | Concepto, problema, usuarios y funcionalidades |
| `project-management.md` | Gestión del proyecto y metodología |
| `design.md` | Arquitectura y decisiones técnicas |
| `components.md` | Componentes reutilizables |
| `hooks.md` | Hooks usados y custom hooks |
| `context.md` | Implementación del Context API |
| `routing.md` | Estructura de rutas |
| `forms.md` | Formularios y validación |
| `api.md` | Documentación del backend |
| `api-client.md` | Capa de red del frontend |
| `testing.md` | Pruebas realizadas |
| `deployment.md` | Proceso de despliegue |
| `retrospective.md` | Reflexión final |

---

## Autor

Abraham Nieto — Prácticas de empresa, Grado Superior DAW.

## Capturas

![Dashboard](docs/screenshots/dashboard.png)
![Objetivos](docs/screenshots/objetivos.png)