# Metodologías ágiles: Agile, Scrum y Kanban

---

## ¿Qué es Agile?

Agile no es una herramienta ni un proceso concreto: es una **filosofía de trabajo** para el desarrollo de software. Nació en 2001 cuando un grupo de desarrolladores publicó el llamado *Manifiesto Ágil*, un documento breve en el que proponían una forma distinta de entender los proyectos de software frente a los métodos tradicionales que dominaban la época.

La idea central de Agile es que los requisitos de un proyecto cambian constantemente, y que intentar planificarlo todo al detalle desde el principio suele acabar mal. En lugar de eso, Agile propone trabajar en ciclos cortos y repetitivos, entregando valor real al cliente de forma frecuente y adaptándose a los cambios según van apareciendo.

El Manifiesto Ágil resume esta filosofía en cuatro valores fundamentales:

- Las **personas y sus interacciones** importan más que los procesos y las herramientas.
- El **software funcionando** importa más que la documentación exhaustiva.
- La **colaboración con el cliente** importa más que la negociación de contratos.
- La **respuesta al cambio** importa más que seguir un plan rígido.

Esto no significa que los procesos, la documentación, los contratos o los planes no tengan valor, sino que cuando entran en conflicto con lo anterior, Agile da prioridad a las personas y a la adaptabilidad.

### Objetivo de Agile en el desarrollo de software

El objetivo principal es **reducir el riesgo** de construir algo que no sirve. En los modelos tradicionales (llamados en cascada o *waterfall*), el cliente no veía el producto hasta el final, cuando ya era difícil y caro hacer cambios. Con Agile, el equipo entrega partes funcionales del software de forma continua, el cliente puede dar feedback real, y el equipo ajusta el rumbo antes de invertir más tiempo en la dirección equivocada.

En resumen: Agile busca **entregar valor rápido, iterar con feedback y adaptarse al cambio**.

---

## ¿Qué es Scrum?

Scrum es un **marco de trabajo concreto** que implementa los principios de Agile. Es la metodología ágil más extendida en la industria del software. A diferencia de Agile, que es una filosofía, Scrum define roles específicos, eventos con duración fija y artefactos concretos que estructuran el trabajo del equipo.

La idea detrás de Scrum es dividir un proyecto grande en piezas pequeñas y manejables, trabajar en ellas durante periodos cortos, y revisar constantemente si se va en la dirección correcta.

### Roles en Scrum

Scrum define tres roles principales dentro del equipo:

**Product Owner (Propietario del producto):** Es la persona responsable de decidir *qué* se construye y en qué orden. Representa los intereses del cliente o del negocio, y es quien gestiona y prioriza la lista de funcionalidades pendientes. No tiene por qué saber programar, pero debe conocer bien el producto y tener capacidad de tomar decisiones.

**Scrum Master:** Es el encargado de que el equipo aplique Scrum correctamente. No es el jefe del equipo, sino más bien un facilitador: elimina obstáculos, organiza las reuniones, protege al equipo de interrupciones externas y ayuda a mejorar el proceso continuamente. Tiene un rol de servicio hacia el equipo y hacia la organización.

**Development Team (Equipo de desarrollo):** Son las personas que construyen el producto: desarrolladores, diseñadores, testers, etc. En Scrum, el equipo es autoorganizado, es decir, decide internamente cómo distribuirse el trabajo para alcanzar los objetivos del sprint. Se recomienda que sea un equipo pequeño, de entre tres y nueve personas.

### Sprints

Un sprint es el corazón de Scrum. Se trata de un **ciclo de trabajo de duración fija**, generalmente de una a cuatro semanas, durante el cual el equipo se compromete a completar un conjunto de tareas seleccionadas previamente.

Cada sprint empieza con una reunión de planificación (*Sprint Planning*), en la que el equipo elige qué elementos del backlog va a abordar y cómo. Al finalizar el sprint, el resultado debe ser un incremento de producto funcional y potencialmente entregable, es decir, algo que realmente funciona, no trabajo a medias.

Durante el sprint, el equipo tiene una reunión corta diaria (*Daily Scrum* o *Daily Standup*) de no más de 15 minutos donde cada persona responde tres preguntas: qué hizo ayer, qué va a hacer hoy y si hay algo que le está bloqueando.

### Backlog

El backlog (o pila del producto) es una **lista ordenada de todo lo que se quiere construir** en el producto. Cada elemento del backlog describe una funcionalidad, una mejora o una corrección, habitualmente escrita en formato de *user story* (historia de usuario): "Como [tipo de usuario], quiero [acción] para [objetivo]."

El Product Owner es el responsable de mantener esta lista ordenada por prioridad: lo más importante y urgente va arriba, lo menos relevante va abajo. El backlog no es fijo; se va actualizando continuamente conforme el equipo aprende más sobre el producto y los requisitos evolucionan.

Además del backlog general del producto (*Product Backlog*), existe el **Sprint Backlog**: el subconjunto de tareas que el equipo se ha comprometido a completar durante el sprint en curso.

### Reviews y Retrospectivas

Al finalizar cada sprint se realizan dos eventos importantes:

La **Sprint Review** es una reunión en la que el equipo presenta al cliente o stakeholders el trabajo completado durante el sprint. Se demuestra el producto funcionando, se recoge feedback y se decide cómo afecta eso al backlog. Es el momento en que el cliente puede ver resultados reales y dar su opinión antes de que el equipo continúe.

La **Sprint Retrospective** es una reunión interna del equipo donde se reflexiona sobre el proceso: qué ha ido bien, qué ha fallado y qué se puede mejorar en el próximo sprint. No se habla del producto, sino de cómo trabaja el equipo.

---

## ¿Qué es Kanban?

Kanban es otro método de trabajo ágil, aunque con una filosofía diferente a Scrum. Su origen está en el sistema de producción de Toyota en los años 40, donde se usaban tarjetas físicas para gestionar el flujo de materiales en la fábrica. En el mundo del software, fue adaptado por David J. Anderson a principios de los 2000.

La idea principal de Kanban es **visualizar el trabajo y limitar la cantidad de tareas en curso** para mejorar el flujo y detectar cuellos de botella. No impone ciclos fijos ni roles específicos: se adapta al flujo de trabajo que ya tiene el equipo.

### Cómo se usa Kanban para organizar tareas

El elemento central de Kanban es el **tablero Kanban**, una representación visual del estado de todas las tareas del equipo. El tablero se divide en columnas que representan las fases del proceso, y cada tarea es una tarjeta que avanza de izquierda a derecha conforme progresa.

Un tablero básico tiene tres columnas: **Por hacer**, **En progreso** y **Hecho**. Pero en proyectos más complejos se pueden añadir más columnas como *Revisión*, *Testing*, *Bloqueado*, etc., adaptándolas al proceso real del equipo.

La clave de Kanban es el concepto de **WIP Limit** (*Work In Progress Limit*): cada columna tiene un número máximo de tarjetas permitidas al mismo tiempo. Si una columna está llena, nadie puede añadir más tareas a esa fase hasta que alguna avance. Esto obliga al equipo a terminar las cosas antes de empezar nuevas, reduciendo el multitasking y los trabajos a medias.

Kanban también pone énfasis en la **mejora continua del flujo**: el equipo mide el tiempo que tarda una tarea desde que empieza hasta que termina (*lead time*) y busca formas de reducirlo y estabilizarlo.

---

## Diferencias entre Scrum y Kanban

Aunque ambos son enfoques ágiles y comparten la idea de visualizar el trabajo y mejorar continuamente, tienen diferencias importantes:

| Aspecto | Scrum | Kanban |
|---|---|---|
| **Estructura temporal** | Trabaja en sprints de duración fija | No tiene ciclos fijos, el trabajo es continuo |
| **Roles** | Define roles específicos (Product Owner, Scrum Master, Dev Team) | No impone roles; se adapta a la estructura existente |
| **Planificación** | Se planifica al inicio de cada sprint | La planificación es continua y bajo demanda |
| **Cambios durante el trabajo** | No se añaden tareas a un sprint en curso | Se pueden añadir tareas en cualquier momento |
| **Control del flujo** | Mediante sprints y compromisos del equipo | Mediante límites de trabajo en curso (WIP Limits) |
| **Entregas** | Al final de cada sprint | Cuando una tarea está lista, sin esperar a un ciclo |
| **Métricas** | Velocidad del equipo (puntos por sprint) | Lead time y throughput (tiempo de ciclo) |
| **Cambio de proceso** | Cambios en el proceso se aplican en el siguiente sprint | Los cambios se pueden aplicar en cualquier momento |

En términos simples: Scrum da estructura y ritmo al trabajo mediante ciclos predefinidos, mientras que Kanban da flexibilidad y visibilidad del flujo sin imponer una cadencia.

---

## ¿Cuándo usar cada metodología?

### Cuándo usar Scrum

Scrum encaja especialmente bien cuando:

- El proyecto tiene un **objetivo claro pero los requisitos pueden cambiar** a lo largo del tiempo, como el desarrollo de un producto nuevo.
- El equipo trabaja de forma **dedicada y estable** en un único proyecto.
- Es importante tener **entregas periódicas** para mostrar avance a clientes o stakeholders.
- Se trabaja en **funcionalidades de cierta complejidad** que requieren planificación y estimación previa.
- El equipo es relativamente nuevo y necesita una **estructura clara** que le ayude a organizarse.

Ejemplos típicos: desarrollo de una aplicación web desde cero, creación de un producto SaaS, un proyecto de cliente con fases definidas.

### Cuándo usar Kanban

Kanban encaja mejor cuando:

- El trabajo es **continuo y el volumen de tareas varía** sin un ritmo fijo, como el soporte técnico o el mantenimiento de un sistema.
- Las tareas tienen **prioridades que cambian frecuentemente** y no tiene sentido encerrarlas en sprints.
- El equipo **ya tiene un proceso propio** y solo quiere visualizarlo y mejorarlo sin imponer una estructura nueva.
- Se busca **reducir cuellos de botella** en un flujo de trabajo existente.
- El equipo es pequeño o trabaja en varios proyectos a la vez.

Ejemplos típicos: equipo de soporte, mantenimiento de software, gestión de bugs, operaciones de DevOps, equipos de contenido o diseño.

### ¿Y si se combinan?

En la práctica, muchos equipos usan una mezcla de ambos, a veces llamada **Scrumban**: adoptan los sprints y las ceremonias de Scrum pero aplican los WIP Limits de Kanban para controlar mejor el flujo dentro del sprint. No es una metodología oficial, pero refleja que en el mundo real las metodologías se adaptan a las necesidades del equipo, no al revés.

---

