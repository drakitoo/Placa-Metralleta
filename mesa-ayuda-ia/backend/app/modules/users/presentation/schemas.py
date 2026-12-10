from pydantic import BaseModel
from pydantic import EmailStr


class CreateUserRequest(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: int
    first_name: str
    last_name: str
    email: str
    active: bool

class UpdateUserRequest(BaseModel):
    first_name: str
    last_name: str

class CreateRoleRequest(BaseModel):
    name: str
    description: str | None = None


class RoleResponse(BaseModel):
    id: int
    name: str
    description: str | None = None

class CreatePermissionRequest(BaseModel):
    code: str
    description: str | None = None


class PermissionResponse(BaseModel):
    id: int
    code: str
    description: str | None = None