from sqlalchemy.orm import Session

from app.modules.users.infrastructure.models import User

from app.modules.users.infrastructure.models import Role
from app.modules.users.infrastructure.models import Permission
from app.modules.users.infrastructure.models import (
    UserRole,
)


class UserRepository:

    def __init__(self, db: Session):
        self.db = db

    def get_by_email(
        self,
        email: str
    ) -> User | None:

        return (
            self.db.query(User)
            .filter(User.email == email)
            .first()
        )

    def get_by_id(
        self,
        user_id: int
    ) -> User | None:

        return (
            self.db.query(User)
            .filter(User.id == user_id)
            .first()
        )

    def create_user(
        self,
        user: User
    ) -> User:

        self.db.add(user)

        self.db.commit()

        self.db.refresh(user)

        return user
    def email_exists(
        self,
        email: str
    ) -> bool:

        return (
            self.db.query(User)
            .filter(User.email == email)
            .first()
            is not None
        )

    
    def get_all(
        self
    ) -> list[User]:

        return (
            self.db.query(User)
            .all()
        )

    def update_user(
        self,
        user: User
    ) -> User:

        self.db.commit()

        self.db.refresh(user)

        return user

    def create_role(
        self,
        role: Role
    ) -> Role:

        self.db.add(role)

        self.db.commit()

        self.db.refresh(role)

        return role

    def get_all_roles(
        self
    ) -> list[Role]:

        return (
            self.db.query(Role)
            .all()
        )

    def role_exists(
        self,
        name: str
    ) -> bool:

        return (
            self.db.query(Role)
            .filter(Role.name == name)
            .first()
            is not None
        )

    def create_permission(
        self,
        permission: Permission
    ) -> Permission:

        self.db.add(permission)

        self.db.commit()

        self.db.refresh(permission)

        return permission

    def permission_exists(
        self,
        code: str
    ) -> bool:

        return (
            self.db.query(Permission)
            .filter(Permission.code == code)
            .first()
            is not None
        )

    def get_all_permissions(
        
        self
    ) -> list[Permission]:

        return (
            self.db.query(Permission)
            .all()
        )


    def assign_role(
        self,
        user_role: UserRole
    ) -> UserRole:

        self.db.add(user_role)

        self.db.commit()

        self.db.refresh(user_role)

        return user_role

    def has_role(
        self,
        user_id: int,
        role_id: int
    ) -> bool:

        return (
            self.db.query(UserRole)
            .filter(
                UserRole.user_id == user_id,
                UserRole.role_id == role_id
            )
            .first()
            is not None
        )

    def get_role_by_id(
        self,
        role_id: int
    ):

        return (
            self.db.query(Role)
            .filter(Role.id == role_id)
            .first()
        )

    def get_user_role(
        self,
        user_id: int,
        role_id: int
    ) -> UserRole | None:

        return (
            self.db.query(UserRole)
            .filter(
                UserRole.user_id == user_id,
                UserRole.role_id == role_id
            )
            .first()
        )

    def remove_role(
        self,
        user_role: UserRole
    ) -> None:

        self.db.delete(user_role)

        self.db.commit()