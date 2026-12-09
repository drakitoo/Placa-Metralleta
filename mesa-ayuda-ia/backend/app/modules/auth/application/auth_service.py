from app.core.security import create_access_token
from app.core.security import verify_password
from app.modules.users.infrastructure.repository import UserRepository


class AuthService:

    def __init__(
        self,
        user_repository: UserRepository
    ):
        self.user_repository = user_repository

    def login(
        self,
        email: str,
        password: str
    ) -> str:

        user = self.user_repository.get_by_email(
            email
        )

        if not user:
            raise ValueError(
                "Invalid credentials"
            )

        if not user.active:
            raise ValueError(
                "User is disabled"
            )

        if not verify_password(
            password,
            user.password_hash
        ):
            raise ValueError(
                "Invalid credentials"
            )

        access_token = create_access_token(
            {
                "sub": str(user.id),
                "email": user.email
            }
        )

        return access_token