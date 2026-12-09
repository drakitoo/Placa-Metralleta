# TICKETS DESIGN DOCUMENT

## Proyecto

Agente IA para Gestión de Mesa de Ayuda

Versión: 1.0

---

# 1. Objetivo

Administrar el ciclo de vida completo de los tickets de soporte.

El módulo permitirá:

- Registrar solicitudes.
- Asignar técnicos.
- Gestionar estados.
- Gestionar prioridades.
- Registrar comentarios.
- Mantener auditoría.
- Consultar historial.
- Generar indicadores para dashboard.

---

# 2. Tablas Involucradas

ticket_statuses

ticket_priorities

categories

tickets

ticket_comments

ticket_history

---

# 3. Responsabilidades del Módulo

Crear tickets.

Consultar tickets.

Actualizar tickets.

Asignar responsables.

Gestionar comentarios.

Mantener historial completo.

Controlar flujo de estados.

Alimentar dashboard.

---

# 4. Casos de Uso

## Tickets

CU-01 Crear Ticket

CU-02 Obtener Ticket

CU-03 Listar Tickets

CU-04 Actualizar Ticket

CU-05 Asignar Ticket

CU-06 Reasignar Ticket

CU-07 Cambiar Estado

CU-08 Cambiar Prioridad

CU-09 Cerrar Ticket

---

## Comentarios

CU-10 Agregar Comentario

CU-11 Listar Comentarios

---

## Historial

CU-12 Consultar Historial

---

# 5. Entidad Ticket

Representa una solicitud de soporte.

Campos:

id

code

title

description

status_id

priority_id

category_id

created_by

assigned_to

created_at

updated_at

resolved_at

closed_at

---

# 6. Entidad TicketStatus

Estados válidos del ticket.

Campos:

id

name

description

---

# 7. Estados del Sistema

OPEN

Descripción:

Ticket recién creado.

---

ASSIGNED

Descripción:

Ticket asignado a un técnico.

---

IN_PROGRESS

Descripción:

Técnico trabajando en el incidente.

---

WAITING_USER

Descripción:

Se requiere respuesta del usuario.

---

RESOLVED

Descripción:

Incidente solucionado.

---

CLOSED

Descripción:

Ticket finalizado.

---

# 8. Entidad TicketPriority

Campos:

id

name

level

description

---

# 9. Prioridades del Sistema

P1

Crítica

Impacto alto.

Servicio detenido.

---

P2

Alta

Impacto importante.

Operación afectada parcialmente.

---

P3

Media

Impacto moderado.

Existe alternativa temporal.

---

P4

Baja

Solicitud informativa o mejora.

---

# 10. Entidad Category

Campos:

id

name

description

---

# 11. Categorías Iniciales

Hardware

Software

Redes

Correo

Accesos

Base de Datos

Otros

---

# 12. Entidad TicketComment

Campos:

id

ticket_id

user_id

comment

created_at

---

# 13. Entidad TicketHistory

Campos:

id

ticket_id

user_id

action

old_value

new_value

created_at

---

# 14. Flujo Principal del Ticket

OPEN
↓
ASSIGNED
↓
IN_PROGRESS
↓
RESOLVED
↓
CLOSED

---

# 15. Flujo Alternativo

OPEN
↓
ASSIGNED
↓
IN_PROGRESS
↓
WAITING_USER
↓
IN_PROGRESS
↓
RESOLVED
↓
CLOSED

---

# 16. Transiciones Permitidas

OPEN → ASSIGNED

Permitido

---

ASSIGNED → IN_PROGRESS

Permitido

---

IN_PROGRESS → WAITING_USER

Permitido

---

WAITING_USER → IN_PROGRESS

Permitido

---

IN_PROGRESS → RESOLVED

Permitido

---

RESOLVED → CLOSED

Permitido

---

# 17. Transiciones Prohibidas

OPEN → CLOSED

No permitido

---

OPEN → RESOLVED

No permitido

---

ASSIGNED → CLOSED

No permitido

---

WAITING_USER → CLOSED

No permitido

---

CLOSED → OPEN

No permitido

---

CLOSED → IN_PROGRESS

No permitido

---

# 18. Reglas de Asignación

Un ticket puede estar asignado a un único técnico.

---

Solo ADMIN y SUPERVISOR pueden asignar tickets.

---

Solo ADMIN y SUPERVISOR pueden reasignar tickets.

---

Un ticket no puede pasar a IN_PROGRESS sin técnico asignado.

---

# 19. Endpoints Tickets

POST /api/v1/tickets

GET /api/v1/tickets

GET /api/v1/tickets/{id}

PUT /api/v1/tickets/{id}

PATCH /api/v1/tickets/{id}/assign

PATCH /api/v1/tickets/{id}/priority

PATCH /api/v1/tickets/{id}/status

PATCH /api/v1/tickets/{id}/close

---

# 20. Endpoints Comentarios

POST /api/v1/tickets/{id}/comments

GET /api/v1/tickets/{id}/comments

---

# 21. Endpoints Historial

GET /api/v1/tickets/{id}/history

---

# 22. DTOs

## CreateTicketRequest

{
  "title": "Error acceso correo",
  "description": "No puedo ingresar al correo institucional",
  "category_id": 4
}

---

## UpdateTicketRequest

{
  "title": "Error acceso correo corporativo",
  "description": "Nueva descripción"
}

---

## AssignTicketRequest

{
  "technician_id": 5
}

---

## ChangePriorityRequest

{
  "priority_id": 2
}

---

## ChangeStatusRequest

{
  "status_id": 3
}

---

## CloseTicketRequest

{
  "resolution_notes": "Contraseña restablecida"
}

---

## TicketResponse

{
  "id": 1,
  "code": "TIC-000001",
  "title": "Error acceso correo",
  "description": "No puedo ingresar",
  "status": "OPEN",
  "priority": "P3",
  "category": "Correo",
  "created_by": 2,
  "assigned_to": null,
  "created_at": "2026-01-10T10:00:00"
}

---

## CommentRequest

{
  "comment": "Se solicitó más información al usuario."
}

---

## CommentResponse

{
  "id": 1,
  "comment": "Se solicitó más información al usuario.",
  "created_by": 5,
  "created_at": "2026-01-10T11:00:00"
}

---

# 23. Auditoría

Se registrará automáticamente en ticket_history:

Creación de ticket.

---

Asignación de técnico.

---

Cambio de estado.

---

Cambio de prioridad.

---

Actualización de ticket.

---

Cierre de ticket.

---

# 24. Acciones Auditables

TICKET_CREATED

TICKET_UPDATED

TECHNICIAN_ASSIGNED

STATUS_CHANGED

PRIORITY_CHANGED

COMMENT_ADDED

TICKET_RESOLVED

TICKET_CLOSED

---

# 25. Reglas de Negocio

TICKET-RN-01

Todo ticket debe tener creador.

---

TICKET-RN-02

Todo ticket inicia en estado OPEN.

---

TICKET-RN-03

Todo ticket inicia con prioridad P3.

---

TICKET-RN-04

Todo ticket debe tener categoría.

---

TICKET-RN-05

El código del ticket debe ser único.

Formato:

TIC-000001

---

TICKET-RN-06

No se puede asignar un técnico inexistente.

---

TICKET-RN-07

No se permiten transiciones inválidas.

---

TICKET-RN-08

No se puede cerrar un ticket no resuelto.

---

TICKET-RN-09

No se puede modificar un ticket CLOSED.

---

TICKET-RN-10

Todo cambio relevante debe crear historial.

---

TICKET-RN-11

Los usuarios normales solo pueden visualizar sus propios tickets.

---

TICKET-RN-12

Los técnicos únicamente podrán modificar tickets asignados a ellos.

---

# 26. Permisos Requeridos

Crear Ticket

TICKET_CREATE

---

Consultar Ticket

TICKET_READ

---

Actualizar Ticket

TICKET_UPDATE

---

Asignar Ticket

TICKET_ASSIGN

---

Cerrar Ticket

TICKET_CLOSE

---

Consultar Historial

HISTORY_READ

---

Agregar Comentario

COMMENT_CREATE

---

Consultar Comentarios

COMMENT_READ

---

# 27. Códigos de Error

400

BAD_REQUEST

---

401

UNAUTHORIZED

---

403

FORBIDDEN

---

404

TICKET_NOT_FOUND

---

409

INVALID_STATUS_TRANSITION

---

409

TECHNICIAN_REQUIRED

---

422

VALIDATION_ERROR

---

# 28. Pruebas Mínimas

TICKET-TEST-01

Crear ticket.

Resultado esperado:

201 Created

---

TICKET-TEST-02

Consultar ticket.

Resultado esperado:

200 OK

---

TICKET-TEST-03

Asignar técnico.

Resultado esperado:

200 OK

---

TICKET-TEST-04

Cambiar estado OPEN → ASSIGNED.

Resultado esperado:

200 OK

---

TICKET-TEST-05

Cambiar estado ASSIGNED → IN_PROGRESS.

Resultado esperado:

200 OK

---

TICKET-TEST-06

Intentar OPEN → CLOSED.

Resultado esperado:

409 Conflict

---

TICKET-TEST-07

Agregar comentario.

Resultado esperado:

201 Created

---

TICKET-TEST-08

Consultar historial.

Resultado esperado:

200 OK

---

TICKET-TEST-09

Cerrar ticket resuelto.

Resultado esperado:

200 OK

---

TICKET-TEST-10

Modificar ticket cerrado.

Resultado esperado:

409 Conflict

---

# MVP FASE 1

Incluye:

✅ Tickets

✅ Estados

✅ Prioridades

✅ Categorías

✅ Comentarios

✅ Historial

✅ Auditoría

✅ Asignación de técnicos

No Incluye:

❌ Clasificación IA

❌ Priorización IA

❌ Resúmenes IA

❌ Integración WhatsApp

❌ Base de conocimiento

Estas funcionalidades serán implementadas en módulos posteriores.