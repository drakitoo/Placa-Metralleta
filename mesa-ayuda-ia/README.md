# Mesa de Ayuda IA

Proyecto inicial con API FastAPI/SQLAlchemy/SQLite y una interfaz React/Vite independiente. Actualmente solo está implementado el dashboard y los datos de tickets demostrativos que lo alimentan.

## Iniciar el backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```

API: `http://localhost:8000` · Documentación: `http://localhost:8000/docs`

## Iniciar el frontend

En otra terminal:

```powershell
cd frontend
npm install
npm run dev
```

Aplicación: `http://localhost:5173`. Si cambias la URL de la API, define `VITE_API_URL` en `frontend/.env` (ver `.env.example`) y reinicia Vite.

La base de datos SQLite se crea en `backend/mesa_ayuda.db`; los datos de demostración se insertan únicamente cuando la tabla está vacía. Consulta los README de cada carpeta para configuración adicional.

## Cierre de Semana 1

Los entregables de levantamiento, requerimientos y contrato inicial Frontend–Backend están en [`docs/semana-1/`](docs/semana-1/): [requerimientos](docs/semana-1/01-levantamiento-y-requerimientos.md), [contrato de datos v1](docs/semana-1/02-contrato-datos-v1.md) y [guía de cierre Git](docs/semana-1/03-guia-cierre-git.md). El contrato es una propuesta para revisión; la API de tickets aún no está implementada.
