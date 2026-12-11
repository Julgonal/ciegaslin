# Ciegas Lin

Aplicación web para organizar torneos de futbolín con React, TypeScript y Vite. La rama `develop` se usa para desarrollo y `main` para el despliegue de producción en Netlify.

## Desarrollo y vistas previas

Ejecuta `npm run dev` desde `develop`. El servidor de desarrollo guarda el torneo en `localStorage` con la clave `ciegaslin-tournament-state-dev-v1`, incluso si recibe `VITE_PERSISTENCE_MODE=supabase` en su entorno. Puedes introducir jugadores ficticios desde el formulario y reiniciar el torneo al terminar.

Las compilaciones también usan almacenamiento local por defecto. Para una compilación local explícita, define `VITE_PERSISTENCE_MODE=local` en la sesión antes de ejecutar `npm run build`. En PowerShell:

~~~powershell
$env:VITE_PERSISTENCE_MODE = 'local'
npm run lint
npm run build
node --test persistence.test.mjs
~~~

`npm run preview` sirve la compilación ya generada. Genera primero una compilación local para probarla sin conexión remota.

## Producción en Netlify

Confirma que `main` es la rama de producción. En las variables de compilación de Netlify, configura los siguientes nombres únicamente para el contexto **Production**:

| Variable | Configuración |
| --- | --- |
| `VITE_PERSISTENCE_MODE` | `supabase` |
| `VITE_SUPABASE_URL` | URL del proyecto Supabase de producción |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Clave publicable del mismo proyecto |
| `VITE_SUPABASE_TOURNAMENT_ID` | Identificador actual del torneo. Si se omite, se usa `main`. |

En **Deploy Previews** y **Branch Deploys**, omite el modo o configúralo en `local` y mantén las variables de conexión de producción fuera de esos contextos. Las variables `VITE_*` son visibles en el navegador. Usa únicamente una clave publicable, con los permisos de acceso definidos en Supabase.

El modo Supabase conserva la fila actual de `tournament_states`, el formato guardado y la clave de la copia local de producción. Si el modo es inválido, faltan los datos de conexión o falla la carga inicial, la aplicación muestra un error junto al título y evita escribir o borrar el torneo y su copia guardada durante esa sesión. Corrige la configuración o restablece la conexión y vuelve a cargar la aplicación.
