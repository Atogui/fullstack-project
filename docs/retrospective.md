# Retrospectiva del proyecto

## Introducción

Este documento recoge una reflexión final sobre el desarrollo de NutriTrack, la aplicación fullstack de seguimiento nutricional construida durante las prácticas. Repasa qué se ha aprendido, los principales retos encontrados, cómo se conectaron las distintas piezas del proyecto y el papel que tuvo la IA durante el desarrollo.

---

## Qué he aprendido

El mayor aprendizaje de este proyecto ha sido **el conjunto completo**: no una tecnología concreta, sino entender cómo encajan todas las piezas de una aplicación fullstack moderna.

Al empezar, conceptos como los componentes, las props, los hooks o el tipado eran ideas sueltas. A lo largo del proyecto se fueron conectando: los tipos de TypeScript definen la forma de los datos, los componentes los reciben mediante props tipadas, los hooks gestionan el estado, el Context comparte ese estado entre páginas, y la capa de red trae los datos del backend. Ver cómo cada parte depende de las demás y se apoya en ellas ha sido lo más valioso.

También he aprendido la importancia de **estructurar bien desde el principio**: definir los tipos antes de programar, separar el backend en capas, centralizar las peticiones de red. Al principio parecía que ralentizaba el trabajo, pero después facilitó mucho construir cada nueva funcionalidad.

---

## Cómo conecté frontend, backend y API

La aplicación combina tres fuentes de datos que tuve que coordinar:

**Frontend (React + TypeScript):** la interfaz de usuario, con sus páginas, componentes reutilizables y estado.

**Backend (Express):** una API REST propia con arquitectura por capas que sirve el catálogo de alimentos de ejemplo.

**API externa (Open Food Facts):** una fuente pública para ampliar el catálogo con productos reales.

La pieza que conecta todo es la capa de red (`src/api/client.ts`), que centraliza las peticiones y combina el backend propio con la API externa. Los datos personales (diario, recetas, peso, objetivos) se guardan en localStorage mediante un custom hook, mientras que el catálogo de alimentos viene del servidor.

Coordinar estas tres fuentes, manteniendo los tipos alineados entre el backend y el frontend, fue uno de los ejercicios más completos del proyecto.

---

## Principales problemas encontrados

**El Context API fue lo que más me costó.** Entender cuándo usar estado local y cuándo estado global, cómo crear el contexto, el provider y el hook personalizado para consumirlo, y cómo tipar todo correctamente, fue la parte más abstracta del proyecto. Una vez implementado y viéndolo funcionar en varias páginas a la vez, el concepto quedó mucho más claro.

**Problemas de tipado con TypeScript.** Hubo varios momentos en que TypeScript no infería bien los tipos: la tupla del hook `useLocalStorage` que hubo que resolver con `as const`, o el caso de `alimentoSelec` que podía ser `null` al extraer un handler. Aunque frustrantes al principio, estos errores enseñan a entender mejor cómo razona el compilador.

**Integración con la API externa.** Durante el desarrollo, Open Food Facts dejó de responder en algún momento (errores 503 y CORS). Esto, lejos de ser solo un problema, sirvió para entender el valor de gestionar bien los fallos de red: gracias a `Promise.allSettled`, la aplicación siguió funcionando con el backend propio aunque la API externa fallara.

---

## El momento más satisfactorio

El momento que más recuerdo fue cuando todo empezó a conectar entre sí: ver que los datos tenían permanencia, que lo que registraba en el diario aparecía en el Dashboard, que los objetivos afectaban a las barras de progreso, y que todo se guardaba y seguía ahí al recargar.

Fue la primera vez que el proyecto se sintió como una **posible aplicación real** y no solo como un ejercicio de clase. Pasar de piezas sueltas a algo que funciona de principio a fin, con su propia lógica y persistencia, fue lo más gratificante de todo el proceso.

---

## Cómo utilicé la IA durante el desarrollo

La IA tuvo un papel de apoyo en tres frentes a lo largo del proyecto:

**Como tutor que guiaba paso a paso.** En lugar de pedir el código terminado, fui construyendo cada parte yo mismo con orientación: la IA me explicaba los conceptos, me proponía la estructura y me dejaba escribir el código, corrigiéndome cuando algo no estaba bien. Esto me obligó a entender lo que hacía en cada momento en vez de copiar y pegar.

**Para resolver errores concretos.** Cuando aparecía un error de TypeScript o de configuración que no sabía interpretar, la IA me ayudaba a entender la causa y a encontrar la solución, explicándome por qué ocurría.

**Para generar la documentación.** Los documentos de la carpeta `docs/` se redactaron con ayuda de la IA a partir del trabajo ya hecho, lo que permitió mantener una documentación completa y coherente sin restar tiempo al desarrollo.

El equilibrio fue importante: usar la IA para aprender y avanzar, pero escribiendo yo el código y entendiendo cada decisión, en lugar de delegar el desarrollo por completo.

---

## Conclusión

NutriTrack ha sido un proyecto completo que ha integrado todo lo aprendido durante las prácticas: React, TypeScript, gestión de estado, hooks, Context, una API REST propia con arquitectura por capas, integración con una API externa y persistencia de datos. Más allá de las tecnologías concretas, lo que me llevo es la experiencia de haber construido una aplicación fullstack de principio a fin y haber entendido cómo encajan todas sus partes.

---