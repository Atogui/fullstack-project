# Gestión del proyecto

## Herramienta utilizada

Para gestionar el desarrollo de NutriTrack se ha utilizado **Trello** como tablero de gestión de tareas, aplicando una metodología basada en **Kanban**.

El tablero está disponible en el repositorio de GitHub (enlace en el README.md).

---

## Metodología: Kanban

Se ha optado por Kanban en lugar de Scrum porque el proyecto lo desarrolla una única persona, lo que hace innecesarios los roles de Scrum (Product Owner, Scrum Master, equipo). Kanban se adapta mejor a este contexto: permite visualizar todas las tareas pendientes, limitar el trabajo en curso y avanzar a un ritmo continuo sin la rigidez de los sprints.

El objetivo es mantener en **In Progress** únicamente la tarea en la que se está trabajando en cada momento, completarla antes de empezar la siguiente y mover cada tarjeta por las columnas conforme avanza el desarrollo.

---

## Estructura del tablero

El tablero tiene cinco columnas que representan el ciclo de vida de cada tarea:

**Backlog** — Todas las tareas identificadas para el proyecto que aún no se han priorizado. Es el inventario completo del trabajo pendiente.

**Todo** — Tareas priorizadas y listas para empezar. Son las siguientes en la cola, con todos los requisitos claros para poder abordarlas.

**In Progress** — Tarea en la que se está trabajando activamente en este momento. Se intenta mantener una sola tarjeta aquí para evitar el multitasking.

**Review** — Tarea técnicamente completada pero pendiente de revisión: comprobar que funciona correctamente, que el código está limpio y que la documentación asociada está escrita.

**Done** — Tarea completada, revisada y documentada. No se vuelve a tocar salvo que aparezca un bug relacionado.

---

## Organización de las tarjetas

Cada tarjeta del tablero corresponde a una funcionalidad o bloque de trabajo del proyecto. Dentro de cada tarjeta se han definido subtareas técnicas concretas (checklists en Trello) que detallan exactamente qué hay que implementar.

Las tarjetas están organizadas en 12 fases que siguen el orden natural del desarrollo:

1. Setup inicial del proyecto
2. Arquitectura de la aplicación
3. Desarrollo de componentes
4. Estado y hooks de React
5. Context y estado global
6. Rutas y navegación
7. Formularios e interacción
8. Backend y API REST
9. Capa de red en el frontend
10. Testing y mejoras
11. Despliegue
12. Documentación final y retrospectiva

---

## Flujo de trabajo diario

Al comenzar a trabajar, se revisa la columna **Todo** y se mueve la siguiente tarea a **In Progress**. Una vez completada, se revisa el resultado y se mueve a **Done**. Si durante el desarrollo aparece una nueva tarea no prevista, se añade al **Backlog** para priorizarla después.

Este flujo mantiene el tablero actualizado en todo momento y permite ver de un vistazo el estado real del proyecto.

---
