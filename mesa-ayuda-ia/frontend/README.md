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

El botón «Actualizar datos» vuelve a consultar el endpoint. La interfaz incluye estados de carga, error y ausencia de tickets. Las opciones de navegación distintas del Dashboard se muestran deshabilitadas hasta que sus módulos existan.

Para comprobar la compilación de producción: `npm run build`.
