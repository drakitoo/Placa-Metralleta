from fastapi import APIRouter
from fastapi import Depends
from sqlalchemy.orm import Session

from app.database.dependencies import get_db
from app.modules.auth.application.auth_service import AuthService
from app.modules.auth.presentation.schemas import (
    LoginRequest,
    TokenResponse,
)
from app.modules.users.infrastructure.repository import UserRepository
from app.modules.auth.application.dependencies import (
    get_current_user,
)

from app.modules.auth.presentation.schemas import (
    CurrentUserResponse,
)
router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


@router.get("/health")
def health_check():
    return {
        "module": "auth",
        "status": "ok"
    }


@router.post(
    "/login",
    response_model=TokenResponse
)
def login(
    request: LoginRequest,
    db: Session = Depends(get_db)
):

    repository = UserRepository(db)

    service = AuthService(
        repository
    )

    access_token = service.login(
        request.email,
        request.password
    )

    return TokenResponse(
        access_token=access_token,
        token_type="bearer"
    )

@router.get(
    "/me",
    response_model=CurrentUserResponse
)
def get_me(
    current_user=Depends(
        get_current_user
    )
):

    return CurrentUserResponse(
        id=current_user.id,
        first_name=current_user.first_name,
        last_name=current_user.last_name,
        email=current_user.email
    )