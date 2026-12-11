# Guía para agentes de programación

## Contexto del proyecto

Ciegas Lin es una aplicación web para organizar torneos de futbolín. Usa React, TypeScript y Vite para la aplicación, Supabase para la persistencia remota y Netlify para el despliegue. Escribe la interfaz y la documentación en español.

## Reglas de negocio

- Cada equipo está formado por un portero y un delantero.
- El torneo es de doble eliminación y los partidos se disputan al mejor de tres (BO3).
- Los equipos que pierden en Winners pasan a Losers. Los que pierden en Losers quedan eliminados.
- Los equipos sin rival avanzan automáticamente cuando corresponda.
- El finalista de Winners necesita ganar un BO3 para ganar el torneo. El finalista de Losers necesita ganar dos BO3.
- Muestra la Gran Final en un único cuadro con un indicador de si Losers ha ganado el primer BO3.
- Una vez realizado el sorteo, solo se puede volver a sortear después de reiniciar el torneo.

## Normas de desarrollo

- Trabaja únicamente en ramas de desarrollo.
- No modifiques las reglas del torneo sin autorización.
- Separa la lógica de negocio de la interfaz gráfica.
- Reutiliza la lógica existente y evita duplicar código.
- Mantén un tipado estricto en TypeScript.
- Evita introducir dependencias innecesarias.
- Mantén la compatibilidad con los datos existentes, tanto locales como remotos.
- Incorpora pruebas automatizadas para los cambios de lógica.

## Seguridad

- No accedas a credenciales ni las muestres.
- No modifiques la base de datos de producción.
- No ejecutes pruebas contra Supabase de producción.
- No hagas commits, push, merge ni despliegues sin autorización.

## Flujo de trabajo

- Analiza la tarea y su impacto antes de implementar.
- Ejecuta las comprobaciones y pruebas correspondientes cuando estén autorizadas.
- Explica los cambios realizados e indica qué archivos modificaste.
- Informa de los errores, las limitaciones y las comprobaciones que queden pendientes.