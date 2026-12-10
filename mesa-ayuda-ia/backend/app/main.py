from fastapi import FastAPI
from sqlalchemy import text

from app.core.config import settings
from app.database.session import engine
from app.modules.auth.presentation.router import router as auth_router
from app.modules.users.presentation.router import (
    router as users_router,
)
app = FastAPI(
    title=settings.APP_NAME,
    version="1.0.0"
)

app.include_router(auth_router)
app.include_router(users_router)


@app.get("/")
def health():
    return {
        "status": "ok",
        "app": settings.APP_NAME
    }


@app.get("/db-test")
def db_test():

    with engine.connect() as conn:

        result = conn.execute(
            text("SELECT 1")
        )

        return {
            "database": "connected",
            "result": result.scalar()
        }