from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.database.dependencies import get_db

from app.modules.users.application.user_service import (
    UserService,
)

from app.modules.users.infrastructure.repository import (
    UserRepository,
)

from app.modules.users.presentation.schemas import (
    CreateUserRequest,
    UserResponse,
    UpdateUserRequest,
)

from app.modules.users.application.role_service import (
    RoleService,
)

from app.modules.users.presentation.schemas import (
    CreateRoleRequest,
    RoleResponse,
)

from app.modules.users.application.permission_service import (
    PermissionService,
)

from app.modules.users.presentation.schemas import (
    CreatePermissionRequest,
    PermissionResponse,
)

from app.modules.users.application.user_role_service import (
    UserRoleService,
)
router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


@router.post(
    "",
    response_model=UserResponse
)
def create_user(
    request: CreateUserRequest,
    db: Session = Depends(get_db)
):

    repository = UserRepository(db)

    service = UserService(
        repository
    )

    try:

        user = service.create_user(
            first_name=request.first_name,
            last_name=request.last_name,
            email=request.email,
            password=request.password
        )

        return UserResponse(
            id=user.id,
            first_name=user.first_name,
            last_name=user.last_name,
            email=user.email,
            active=user.active
        )

    except ValueError as error:

        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

@router.post(
    "",
    response_model=UserResponse
)
def create_user(
    request: CreateUserRequest,
    db: Session = Depends(get_db)
):

    repository = UserRepository(db)

    service = UserService(
        repository
    )

    try:

        user = service.create_user(
            first_name=request.first_name,
            last_name=request.last_name,
            email=request.email,
            password=request.password
        )

        return UserResponse(
            id=user.id,
            first_name=user.first_name,
            last_name=user.last_name,
            email=user.email,
            active=user.active
        )

    except ValueError as error:

        raise HTTPException(
            status_code=400,
            detail=str(error)
        )


@router.get(
    "",
    response_model=list[UserResponse]
)
def get_users(
    db: Session = Depends(get_db)
):

    repository = UserRepository(db)

    service = UserService(
        repository
    )

    users = service.get_all_users()

    return [
        UserResponse(
            id=user.id,
            first_name=user.first_name,
            last_name=user.last_name,
            email=user.email,
            active=user.active
        )
        for user in users
    ]

@router.post(
    "/roles",
    response_model=RoleResponse
)
def create_role(
    request: CreateRoleRequest,
    db: Session = Depends(get_db)
):

    repository = UserRepository(db)

    service = RoleService(
        repository
    )

    try:

        role = service.create_role(
            name=request.name,
            description=request.description
        )

        return RoleResponse(
            id=role.id,
            name=role.name,
            description=role.description
        )

    except ValueError as error:

        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

@router.get(
    "/roles",
    response_model=list[RoleResponse]
)
def get_roles(
    db: Session = Depends(get_db)
):

    repository = UserRepository(db)

    service = RoleService(
        repository
    )

    roles = service.get_all_roles()

    return [
        RoleResponse(
            id=role.id,
            name=role.name,
            description=role.description
        )
        for role in roles
    ]

@router.post(
    "/permissions",
    response_model=PermissionResponse
)
def create_permission(
    request: CreatePermissionRequest,
    db: Session = Depends(get_db)
):

    repository = UserRepository(db)

    service = PermissionService(
        repository
    )

    try:

        permission = service.create_permission(
            code=request.code,
            description=request.description
        )

        return PermissionResponse(
            id=permission.id,
            code=permission.code,
            description=permission.description
        )

    except ValueError as error:

        raise HTTPException(
            status_code=400,
            detail=str(error)
        )


@router.get(
    "/permissions",
    response_model=list[PermissionResponse]
)
def get_permissions(
    db: Session = Depends(get_db)
):

    repository = UserRepository(db)

    service = PermissionService(
        repository
    )

    permissions = service.get_all_permissions()

    return [
        PermissionResponse(
            id=permission.id,
            code=permission.code,
            description=permission.description
        )
        for permission in permissions
    ]


@router.get(
    "/{user_id}",
    response_model=UserResponse
)
def get_user(
    user_id: int,
    db: Session = Depends(get_db)
):

    repository = UserRepository(db)

    service = UserService(
        repository
    )

    user = service.get_user_by_id(
        user_id
    )

    if not user:

        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    return UserResponse(
        id=user.id,
        first_name=user.first_name,
        last_name=user.last_name,
        email=user.email,
        active=user.active
    )

@router.put(
    "/{user_id}",
    response_model=UserResponse
)
def update_user(
    user_id: int,
    request: UpdateUserRequest,
    db: Session = Depends(get_db)
):

    repository = UserRepository(db)

    service = UserService(
        repository
    )

    try:

        user = service.update_user(
            user_id=user_id,
            first_name=request.first_name,
            last_name=request.last_name
        )

        return UserResponse(
            id=user.id,
            first_name=user.first_name,
            last_name=user.last_name,
            email=user.email,
            active=user.active
        )

    except ValueError as error:

        raise HTTPException(
            status_code=404,
            detail=str(error)
        )

@router.patch(
    "/{user_id}/activate",
    response_model=UserResponse
)
def activate_user(
    user_id: int,
    db: Session = Depends(get_db)
):

    repository = UserRepository(db)

    service = UserService(
        repository
    )

    try:

        user = service.activate_user(
            user_id
        )

        return UserResponse(
            id=user.id,
            first_name=user.first_name,
            last_name=user.last_name,
            email=user.email,
            active=user.active
        )

    except ValueError as error:

        raise HTTPException(
            status_code=404,
            detail=str(error)
        )

@router.patch(
    "/{user_id}/deactivate",
    response_model=UserResponse
)
def deactivate_user(
    user_id: int,
    db: Session = Depends(get_db)
):

    repository = UserRepository(db)

    service = UserService(
        repository
    )

    try:

        user = service.deactivate_user(
            user_id
        )

        return UserResponse(
            id=user.id,
            first_name=user.first_name,
            last_name=user.last_name,
            email=user.email,
            active=user.active
        )

    except ValueError as error:

        raise HTTPException(
            status_code=404,
            detail=str(error)
        )

@router.post(
    "/{user_id}/roles/{role_id}"
)
def assign_role(
    user_id: int,
    role_id: int,
    db: Session = Depends(get_db)
):

    repository = UserRepository(db)

    service = UserRoleService(
        repository
    )

    try:

        service.assign_role(
            user_id=user_id,
            role_id=role_id
        )

        return {
            "message": "Role assigned successfully"
        }

    except ValueError as error:

        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

@router.delete(
    "/{user_id}/roles/{role_id}"
)
def remove_role(
    user_id: int,
    role_id: int,
    db: Session = Depends(get_db)
):

    repository = UserRepository(db)

    service = UserRoleService(
        repository
    )

    try:

        service.remove_role(
            user_id=user_id,
            role_id=role_id
        )

        return {
            "message": "Role removed successfully"
        }

    except ValueError as error:

        raise HTTPException(
            status_code=404,
            detail=str(error)
        )