# BACKEND DESIGN DOCUMENT

## Proyecto

Agente IA para Gestión de Mesa de Ayuda

---

# 1. Arquitectura

## Estructura General

app/
├── core/
├── database/
├── shared/
├── modules/
│ ├── auth/
│ ├── users/
│ ├── tickets/
│ ├── dashboard/
│ ├── ai/
│ ├── knowledge/
│ └── whatsapp/
├── tests/
└── main.py

---

# 2. Roles del Sistema

## ADMIN

Permisos completos del sistema.

Responsabilidades:

- Gestionar usuarios
- Gestionar roles
- Gestionar permisos
- Configurar sistema
- Ver dashboard completo

---

## SUPERVISOR

Responsable del área de soporte.

Responsabilidades:

- Ver todos los tickets
- Asignar técnicos
- Reasignar tickets
- Modificar prioridades
- Ver dashboard

---

## TECHNICIAN

Responsable de resolver tickets.

Responsabilidades:

- Ver tickets asignados
- Actualizar estado
- Agregar comentarios
- Resolver tickets

---

## USER

Solicitante del soporte.

Responsabilidades:

- Crear tickets
- Consultar sus tickets
- Agregar comentarios

---

# 3. Permisos RBAC

## Usuarios

USER_CREATE
USER_READ
USER_UPDATE
USER_DELETE

---

## Roles

ROLE_CREATE
ROLE_READ
ROLE_UPDATE
ROLE_DELETE

---

## Permisos

PERMISSION_CREATE
PERMISSION_READ
PERMISSION_UPDATE
PERMISSION_DELETE

---

## Tickets

TICKET_CREATE
TICKET_READ
TICKET_UPDATE
TICKET_ASSIGN
TICKET_CLOSE

---

## Comentarios

COMMENT_CREATE
COMMENT_READ

---

## Historial

HISTORY_READ

---

## Dashboard

DASHBOARD_READ

---

# 4. Estados del Ticket

OPEN

ASSIGNED

IN_PROGRESS

WAITING_USER

RESOLVED

CLOSED

---

# 5. Prioridades del Ticket

P1 - Crítica

P2 - Alta

P3 - Media

P4 - Baja

---

# 6. Categorías Iniciales

Hardware

Software

Redes

Correo

Accesos

Base de Datos

Otros

---

# 7. Casos de Uso

## Auth

CU-01 Login

CU-02 Obtener Usuario Actual

CU-03 Refresh Token

CU-04 Logout

---

## Users

CU-05 Crear Usuario

CU-06 Listar Usuarios

CU-07 Obtener Usuario

CU-08 Actualizar Usuario

CU-09 Desactivar Usuario

CU-10 Asignar Rol

CU-11 Remover Rol

---

## Tickets

CU-12 Crear Ticket

CU-13 Consultar Ticket

CU-14 Listar Tickets

CU-15 Actualizar Ticket

CU-16 Asignar Técnico

CU-17 Cambiar Estado

CU-18 Cambiar Prioridad

CU-19 Cerrar Ticket

---

## Comentarios

CU-20 Agregar Comentario

CU-21 Listar Comentarios

---

## Historial

CU-22 Consultar Historial

---

## Dashboard

CU-23 Obtener Estadísticas

CU-24 Tickets por Estado

CU-25 Tickets por Prioridad

---

# 8. API REST

Base URL

/api/v1

---

# 9. Endpoints Auth

POST /auth/login

GET /auth/me

POST /auth/refresh

POST /auth/logout

---

# 10. Endpoints Users

POST /users

GET /users

GET /users/{id}

PUT /users/{id}

DELETE /users/{id}

POST /users/{id}/roles/{role_id}

DELETE /users/{id}/roles/{role_id}

---

# 11. Endpoints Tickets

POST /tickets

GET /tickets

GET /tickets/{id}

PUT /tickets/{id}

PATCH /tickets/{id}/assign

PATCH /tickets/{id}/status

PATCH /tickets/{id}/priority

PATCH /tickets/{id}/close

---

# 12. Endpoints Comentarios

POST /tickets/{id}/comments

GET /tickets/{id}/comments

---

# 13. Endpoints Historial

GET /tickets/{id}/history

---

# 14. Endpoints Dashboard

GET /dashboard/stats

GET /dashboard/status

GET /dashboard/priorities

---

# 15. DTOs

## LoginRequest

{
  "email": "admin@test.com",
  "password": "123456"
}

## TokenResponse

{
  "access_token": "",
  "refresh_token": "",
  "token_type": "bearer"
}

## CreateUserRequest

{
  "first_name": "",
  "last_name": "",
  "email": "",
  "password": ""
}

## UserResponse

{
  "id": 1,
  "first_name": "",
  "last_name": "",
  "email": "",
  "active": true
}

## CreateTicketRequest

{
  "title": "",
  "description": "",
  "category_id": 1
}

## TicketResponse

{
  "id": 1,
  "code": "TIC-00001",
  "title": "",
  "description": "",
  "status": "OPEN",
  "priority": "P3",
  "category": "Software"
}

## CommentRequest

{
  "comment": ""
}

---

# 16. Reglas de Negocio

RN-01

Todo ticket debe tener un creador.

RN-02

Todo ticket inicia en estado OPEN.

RN-03

Solo SUPERVISOR o ADMIN puede asignar tickets.

RN-04

Solo TECHNICIAN, SUPERVISOR o ADMIN pueden cambiar estados.

RN-05

Un ticket cerrado no puede modificarse.

RN-06

Toda modificación genera registro en ticket_history.

RN-07

El código del ticket debe ser único.

Formato:

TIC-00001

RN-08

Un usuario solo podrá visualizar sus propios tickets salvo que posea permisos superiores.

---

# 17. MVP Fase 1

Incluye:

✅ Autenticación JWT

✅ Gestión de usuarios

✅ Gestión de roles

✅ Gestión de permisos

✅ Gestión de tickets

✅ Comentarios

✅ Historial

✅ Dashboard básico

No incluye:

❌ IA

❌ Ollama

❌ RAG

❌ WhatsApp

❌ Knowledge Base

Estas funcionalidades pertenecen a fases posteriores.