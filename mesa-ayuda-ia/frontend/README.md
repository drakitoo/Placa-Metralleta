# Frontend — Mesa de Ayuda IA

Dashboard responsive desarrollado con React, Vite, React Router, Axios, Recharts y Lucide.

## Requisitos

- Node.js 20 o posterior

## Ejecución

Desde esta carpeta:

```powershell
npm install
npm run dev
```

La aplicación se sirve en `http://localhost:5173`. El dashboard consume `GET /api/dashboard/stats` desde `VITE_API_URL` (por defecto `http://localhost:8000`). Copia `.env.example` a `.env` si necesitas cambiar el origen y reinicia Vite.

El botón «Actualizar datos» vuelve a consultar el endpoint. La interfaz incluye estados de carga, error y ausencia de tickets. La navegación incluye **Prototipo Semana 1**, una ruta independiente (`/prototipo`) que se puede recorrer sin backend. Permite crear tickets, buscar y filtrar, actualizar estado y notas, consultar el historial y editar/validar manualmente las sugerencias IA simuladas. Tickets y notas de levantamiento se guardan en `localStorage` del navegador. Si se desea empezar de nuevo, borra las claves `mesa-ayuda-prototipo-tickets-v1` y `mesa-ayuda-levantamiento-notas-v1` desde el almacenamiento local del sitio.

La pestaña **Checklist / Notas** permite revisar los RF-01, RF-02, RF-03, RF-05, RF-06 y RF-11, los catálogos propuestos y registrar acuerdos de entrevistas para el contrato JSON con el backend. Los modelos y catálogos compartidos están en `src/types/models.js`; el servicio mock (`src/services/mock/tickets.js`) es el límite a sustituir al integrar FastAPI. La IA del prototipo es exclusivamente asistiva: no ejecuta comandos ni realiza acciones de infraestructura.

El dashboard de `/` mantiene su consumo real de `GET /api/dashboard/stats`; la ruta del prototipo no hace llamadas a la API ni a Ollama. Las opciones de navegación aún no implementadas se muestran deshabilitadas.

El botón de tema de la barra superior alterna entre modo claro y oscuro en todas las rutas. La preferencia se guarda en `localStorage` con la clave `mesa_ayuda_theme`; si no existe, la aplicación inicia en modo claro.

Para comprobar la compilación de producción: `npm run build`.
