# Backend — Mesa de Ayuda IA

API inicial con FastAPI, SQLAlchemy y SQLite. La primera ejecución crea la tabla `tickets` y carga datos demostrativos si la tabla está vacía.

## Requisitos

- Python 3.12

## Ejecución

Desde esta carpeta:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```

La API queda disponible en `http://localhost:8000` y la documentación interactiva en `http://localhost:8000/docs`.

## Endpoint disponible

- `GET /api/dashboard/stats`: totales, agrupaciones por estado y prioridad, actividad reciente y conteo diario de los últimos siete días.

La base de datos se crea en `backend/mesa_ayuda.db` por defecto. Se puede cambiar con `DATABASE_URL`. Configura `CORS_ORIGINS` como una lista de orígenes separados por comas. `.env.example` documenta las variables; el archivo no se carga automáticamente.

La organización separa modelos, esquemas, rutas, servicios y utilidades para extenderla más adelante. Los únicos datos del dominio que se incluyen son tickets de demostración usados por el dashboard.
