from app.modules.users.infrastructure.models import (
    Permission,
)
from app.modules.users.infrastructure.repository import (
    UserRepository,
)


class PermissionService:

    def __init__(
        self,
        repository: UserRepository
    ):
        self.repository = repository

    def create_permission(
        self,
        code: str,
        description: str | None = None
    ) -> Permission:

        if self.repository.permission_exists(
            code
        ):
            raise ValueError(
                "Permission already exists"
            )

        permission = Permission(
            code=code,
            description=description
        )

        return self.repository.create_permission(
            permission
        )

    def get_all_permissions(
        self
    ) -> list[Permission]:

        return (
            self.repository.get_all_permissions()
        )