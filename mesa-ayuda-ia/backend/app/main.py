import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, SessionLocal, engine
from app.routes.dashboard import router as dashboard_router
from app.utils.seed import seed_demo_tickets

Base.metadata.create_all(bind=engine)
with SessionLocal() as db:
    seed_demo_tickets(db)

app = FastAPI(
    title="Mesa de Ayuda IA",
    description="API inicial para el dashboard de la mesa de ayuda.",
    version="0.1.0",
)
allowed_origins = os.getenv(
    "CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173"
).split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in allowed_origins],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(dashboard_router)
