from app.modules.users.infrastructure.models import Role
from app.modules.users.infrastructure.repository import (
    UserRepository,
)


class RoleService:

    def __init__(
        self,
        repository: UserRepository
    ):
        self.repository = repository

    def create_role(
        self,
        name: str,
        description: str | None = None
    ) -> Role:

        if self.repository.role_exists(
            name
        ):
            raise ValueError(
                "Role already exists"
            )

        role = Role(
            name=name,
            description=description
        )

        return self.repository.create_role(
            role
        )

    def get_all_roles(
        self
    ) -> list[Role]:

        return self.repository.get_all_roles()