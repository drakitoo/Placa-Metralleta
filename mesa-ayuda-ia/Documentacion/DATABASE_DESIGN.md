# DATABASE DESIGN DOCUMENT

## Proyecto

Agente IA para Gestión de Mesa de Ayuda

Versión: 1.0

Motor de Base de Datos:

PostgreSQL 16+

ORM:

SQLAlchemy 2.0

Migraciones:

Alembic

---

# 1. Objetivo

Definir la estructura física de la base de datos del MVP.

El diseño debe soportar:

- Autenticación
- Autorización RBAC
- Gestión de Tickets
- Comentarios
- Historial
- Dashboard

---

# 2. Convenciones

## Nombres de tablas

Formato:

snake_case

Ejemplo:

ticket_statuses

ticket_priorities

---

## Nombres de columnas

Formato:

snake_case

Ejemplo:

created_at

assigned_to

password_hash

---

## Claves primarias

Formato:

id BIGSERIAL

---

## Claves foráneas

Formato:

tabla_referenciada_id

Ejemplo:

role_id

ticket_id

category_id

---

## Fechas

Tipo:

TIMESTAMP WITH TIME ZONE

Timezone:

UTC

---

# 3. Esquema General

users

roles

permissions

user_roles

role_permissions

ticket_statuses

ticket_priorities

categories

tickets

ticket_comments

ticket_history

---

# 4. Tabla users

Descripción:

Usuarios del sistema.

Campos:

id BIGSERIAL PRIMARY KEY

first_name VARCHAR(100) NOT NULL

last_name VARCHAR(100) NOT NULL

email VARCHAR(150) NOT NULL UNIQUE

password_hash VARCHAR(255) NOT NULL

active BOOLEAN NOT NULL DEFAULT TRUE

created_at TIMESTAMPTZ NOT NULL

updated_at TIMESTAMPTZ NOT NULL

Índices:

idx_users_email

Restricciones:

unique(email)

---

# 5. Tabla roles

Descripción:

Roles del sistema.

Campos:

id BIGSERIAL PRIMARY KEY

name VARCHAR(50) NOT NULL

description VARCHAR(255)

created_at TIMESTAMPTZ NOT NULL

updated_at TIMESTAMPTZ NOT NULL

Restricciones:

unique(name)

---

# 6. Tabla permissions

Descripción:

Permisos del sistema.

Campos:

id BIGSERIAL PRIMARY KEY

code VARCHAR(100) NOT NULL

description VARCHAR(255)

created_at TIMESTAMPTZ NOT NULL

updated_at TIMESTAMPTZ NOT NULL

Restricciones:

unique(code)

---

# 7. Tabla user_roles

Descripción:

Relación usuarios-roles.

Campos:

user_id BIGINT NOT NULL

role_id BIGINT NOT NULL

assigned_at TIMESTAMPTZ NOT NULL

Primary Key:

(user_id, role_id)

Foreign Keys:

user_id → users(id)

role_id → roles(id)

---

# 8. Tabla role_permissions

Descripción:

Relación roles-permisos.

Campos:

role_id BIGINT NOT NULL

permission_id BIGINT NOT NULL

assigned_at TIMESTAMPTZ NOT NULL

Primary Key:

(role_id, permission_id)

Foreign Keys:

role_id → roles(id)

permission_id → permissions(id)

---

# 9. Tabla ticket_statuses

Descripción:

Estados permitidos.

Campos:

id BIGSERIAL PRIMARY KEY

name VARCHAR(50) NOT NULL

description VARCHAR(255)

Restricciones:

unique(name)

---

# 10. Tabla ticket_priorities

Descripción:

Prioridades.

Campos:

id BIGSERIAL PRIMARY KEY

name VARCHAR(20) NOT NULL

level INTEGER NOT NULL

description VARCHAR(255)

Restricciones:

unique(name)

unique(level)

---

# 11. Tabla categories

Descripción:

Categorías.

Campos:

id BIGSERIAL PRIMARY KEY

name VARCHAR(100) NOT NULL

description TEXT

Restricciones:

unique(name)

---

# 12. Tabla tickets

Descripción:

Solicitud de soporte.

Campos:

id BIGSERIAL PRIMARY KEY

code VARCHAR(20) NOT NULL

title VARCHAR(200) NOT NULL

description TEXT NOT NULL

status_id BIGINT NOT NULL

priority_id BIGINT NOT NULL

category_id BIGINT NOT NULL

created_by BIGINT NOT NULL

assigned_to BIGINT NULL

created_at TIMESTAMPTZ NOT NULL

updated_at TIMESTAMPTZ NOT NULL

resolved_at TIMESTAMPTZ NULL

closed_at TIMESTAMPTZ NULL

Restricciones:

unique(code)

Foreign Keys:

status_id → ticket_statuses(id)

priority_id → ticket_priorities(id)

category_id → categories(id)

created_by → users(id)

assigned_to → users(id)

Índices:

idx_ticket_code

idx_ticket_status

idx_ticket_priority

idx_ticket_created_by

idx_ticket_assigned_to

idx_ticket_created_at

---

# 13. Tabla ticket_comments

Descripción:

Comentarios del ticket.

Campos:

id BIGSERIAL PRIMARY KEY

ticket_id BIGINT NOT NULL

user_id BIGINT NOT NULL

comment TEXT NOT NULL

created_at TIMESTAMPTZ NOT NULL

Foreign Keys:

ticket_id → tickets(id)

user_id → users(id)

Índices:

idx_comment_ticket

idx_comment_user

---

# 14. Tabla ticket_history

Descripción:

Auditoría.

Campos:

id BIGSERIAL PRIMARY KEY

ticket_id BIGINT NOT NULL

user_id BIGINT NOT NULL

action VARCHAR(100) NOT NULL

old_value TEXT

new_value TEXT

created_at TIMESTAMPTZ NOT NULL

Foreign Keys:

ticket_id → tickets(id)

user_id → users(id)

Índices:

idx_history_ticket

idx_history_action

idx_history_created_at

---

# 15. Política de Soft Delete

MVP:

No se utilizará soft delete.

Excepto:

users.active

Todos los demás registros serán permanentes.

---

# 16. Estrategia de Auditoría

Toda acción relevante en tickets generará un registro.

Acciones:

TICKET_CREATED

TICKET_UPDATED

TECHNICIAN_ASSIGNED

STATUS_CHANGED

PRIORITY_CHANGED

COMMENT_ADDED

TICKET_RESOLVED

TICKET_CLOSED

---

# 17. Datos Iniciales (Seeds)

## Roles

ADMIN

SUPERVISOR

TECHNICIAN

USER

---

## Estados

OPEN

ASSIGNED

IN_PROGRESS

WAITING_USER

RESOLVED

CLOSED

---

## Prioridades

P1

P2

P3

P4

---

## Categorías

Hardware

Software

Redes

Correo

Accesos

Base de Datos

Otros

---

# 18. Usuario Administrador Inicial

email:

admin@helpdesk.local

active:

true

rol:

ADMIN

La contraseña deberá configurarse mediante variable de entorno durante la instalación.

---

# 19. Permisos Iniciales

USER_CREATE

USER_READ

USER_UPDATE

USER_DELETE

ROLE_CREATE

ROLE_READ

ROLE_UPDATE

ROLE_DELETE

PERMISSION_CREATE

PERMISSION_READ

PERMISSION_UPDATE

PERMISSION_DELETE

TICKET_CREATE

TICKET_READ

TICKET_UPDATE

TICKET_ASSIGN

TICKET_CLOSE

COMMENT_CREATE

COMMENT_READ

HISTORY_READ

DASHBOARD_READ

---

# 20. Reglas de Integridad

DB-RN-01

No pueden existir emails duplicados.

---

DB-RN-02

No pueden existir roles duplicados.

---

DB-RN-03

No pueden existir permisos duplicados.

---

DB-RN-04

No pueden existir categorías duplicadas.

---

DB-RN-05

No pueden existir prioridades duplicadas.

---

DB-RN-06

No pueden existir estados duplicados.

---

DB-RN-07

No puede existir un ticket sin creador.

---

DB-RN-08

No puede existir un comentario sin ticket.

---

DB-RN-09

No puede existir historial sin ticket.

---

DB-RN-10

Todo ticket debe tener categoría, prioridad y estado.

---

# 21. Consideraciones para Versiones Futuras

Reservado para:

ai_analysis

ai_summary

knowledge_articles

knowledge_documents

whatsapp_conversations

whatsapp_messages

No forman parte del MVP y se incorporarán mediante nuevas migraciones de Alembic.

---

# 22. Orden de Migraciones

V1__create_users.sql

V2__create_roles_permissions.sql

V3__create_rbac_relationships.sql

V4__create_ticket_catalogs.sql

V5__create_tickets.sql

V6__create_ticket_comments.sql

V7__create_ticket_history.sql

V8__seed_initial_data.sql