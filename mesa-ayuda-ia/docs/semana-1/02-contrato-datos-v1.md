# Contrato de datos inicial — Frontend ↔ Backend

**Estado:** propuesta v1 para revisión conjunta; no es una API ya implementada.
**Base:** `frontend/src/types/models.js`, `frontend/src/services/mock/tickets.js` y componentes de `/prototipo`.

## 1. Decisiones de interoperabilidad propuestas

- El JSON público conserva los nombres `camelCase` del frontend. Python puede usar atributos `snake_case` internamente y serializar aliases acordados.
- `id` en el JSON es el identificador público legible (`TK-1042`), no el entero interno de SQLAlchemy. El modelo actual tiene `id` entero y `ticket_number` texto; se propone mapear `ticket_number` ↔ `id`.
- Fechas y horas viajan como ISO 8601/RFC 3339 con zona horaria, preferentemente UTC (`Z`).
- Estados, prioridades y catálogos se validan en servidor contra los valores permitidos aquí descritos.
- El mock guarda el ticket completo en `localStorage`; el backend debe persistir ticket e historial de manera que cada actualización no reemplace ni pierda eventos anteriores.
- Estos nombres y decisiones deben aprobarse con Backend antes de implementar la API. El backend actual solo ofrece estadísticas del Dashboard; no existen aún rutas de tickets ni estos esquemas.

## 2. Modelos del frontend

`*` = requerido en el modelo/muestra actual. `nullable` indica que el valor puede ser `null`; no implica que la propiedad pueda omitirse.

### Ticket

| Campo JSON | Tipo | Requerido | Valores/reglas |
|---|---|---:|---|
| `id` | `string` | Sí, respuesta | Identificador público, por ejemplo `TK-1042`. Generado por servidor. |
| `subject` | `string` | Sí | En el formulario: 1–120 caracteres. |
| `description` | `string` | Sí | En el formulario: 1–1000 caracteres. |
| `requester` | `string` | Sí | Nombre de quien reporta. |
| `email` | `string` | Sí | Correo de contacto válido. |
| `category` | `string` | Sí | Valor de `Catalogs.categories`. |
| `type` | `string` | Sí | Valor de `Catalogs.types`. |
| `affectedSystem` | `string` | Sí | Valor de `Catalogs.affectedSystems`. |
| `priority` | `TicketPriority` | Sí | `P1`, `P2`, `P3` o `P4`. En el formulario actual inicia en `P3`. |
| `status` | `TicketStatus` | Sí, respuesta | En creación el mock asigna `Abierto`. |
| `assignee` | `string` | Sí | El mock usa `Sin asignar` cuando aún no hay responsable. Acordar si la API mantendrá ese literal o usará `null` y lo adaptará el frontend. |
| `createdAt` | `string` fecha-hora | Sí, respuesta | ISO 8601/RFC 3339 con zona. Lo asigna servidor. |
| `updatedAt` | `string` fecha-hora | Sí, respuesta | ISO 8601/RFC 3339 con zona. Lo actualiza servidor. |
| `history` | `TicketHistory[]` | Sí | El servidor agrega eventos; no aceptar reemplazo arbitrario del historial desde el cliente. |
| `aiSuggestion` | `AISuggestion` | Sí en el mock actual | Propuesta editable. Definir respuesta de API cuando IA no esté disponible; el modelo actual de UI asume un objeto. |

### TicketHistory

| Campo JSON | Tipo | Requerido | Regla |
|---|---|---:|---|
| `id` | `string` | Sí | Identificador único del evento. |
| `date` | `string` fecha-hora | Sí | ISO 8601/RFC 3339 con zona. |
| `author` | `string` | Sí | Actor visible del evento. En producción, derivarlo de la identidad autenticada, no confiar en un nombre libre enviado por cliente. |
| `message` | `string` | Sí | Texto del evento/comentario. |
| `kind` | `string` | Sí | `system` o `comment`. |

### AISuggestion

| Campo JSON | Tipo | Requerido | Regla |
|---|---|---:|---|
| `category` | `string` | Sí | Valor permitido del catálogo. |
| `type` | `string` | Sí | Valor permitido del catálogo. |
| `affectedSystem` | `string` | Sí | Valor permitido del catálogo. |
| `priority` | `TicketPriority` | Sí | `P1`–`P4`. |
| `justification` | `string` | Sí | Explicación breve de la propuesta; no ejecutar una acción. |
| `validated` | `boolean` | Sí | `false` hasta revisión humana. |
| `validatedBy` | `string \| null` | Sí | `null` si no está validada; identidad del técnico cuando se valida. |
| `validatedAt` | `string` fecha-hora `\| null` | Sí | `null` si no está validada; fecha-hora si se valida. |

Regla de consistencia propuesta: si `validated` es `false`, `validatedBy` y `validatedAt` son `null`; si es `true`, ambos deben estar informados. La API debería determinar el validador desde la sesión autenticada.

### Catalogs

| Campo | Tipo | Valores actuales |
|---|---|---|
| `categories` | `string[]` | `Hardware`, `Software`, `Accesos`, `Redes`, `Correo` |
| `types` | `string[]` | `Incidente`, `Solicitud de servicio`, `Consulta` |
| `affectedSystems` | `string[]` | `Equipo de usuario`, `ERP`, `Correo corporativo`, `Red interna`, `Portal web` |
| `priorities` | `TicketPriority[]` | `P1`, `P2`, `P3`, `P4` |
| `statuses` | `TicketStatus[]` | `Abierto`, `Asignado`, `En proceso`, `Esperando usuario`, `Resuelto`, `Cerrado` |

El frontend también exporta `priorityDescriptions` como mapa de `P1`–`P4`; sus textos y criterios iniciales están descritos en `01-levantamiento-y-requerimientos.md`. Los catálogos son valores iniciales, pendientes de validación con soporte.

## 3. Ejemplo de respuesta JSON

```json
{
  "id": "TK-1042",
  "subject": "No puedo ingresar al ERP desde esta mañana",
  "description": "Al iniciar sesión aparece el mensaje «usuario no autorizado».",
  "requester": "Lucía Fernández",
  "email": "lucia.fernandez@empresa.local",
  "category": "Accesos",
  "type": "Incidente",
  "affectedSystem": "ERP",
  "priority": "P2",
  "status": "En proceso",
  "assignee": "Carlos Méndez",
  "createdAt": "2026-12-08T09:00:00Z",
  "updatedAt": "2026-12-08T13:00:00Z",
  "history": [
    {
      "id": "h-1042-1",
      "date": "2026-12-08T09:00:00Z",
      "author": "Lucía Fernández",
      "message": "Ticket registrado desde el portal.",
      "kind": "system"
    },
    {
      "id": "h-1042-2",
      "date": "2026-12-08T11:00:00Z",
      "author": "Carlos Méndez",
      "message": "Se verificará el estado del acceso con el área responsable.",
      "kind": "comment"
    }
  ],
  "aiSuggestion": {
    "category": "Accesos",
    "type": "Incidente",
    "affectedSystem": "ERP",
    "priority": "P2",
    "justification": "La persona no puede acceder a un sistema de trabajo; impacto individual con posible bloqueo de tareas.",
    "validated": false,
    "validatedBy": null,
    "validatedAt": null
  }
}
```

## 4. Operaciones HTTP sugeridas para acordar

Estas rutas son una propuesta de integración; no existen aún en el backend del repositorio.

| Operación | Uso | Datos relevantes |
|---|---|---|
| `GET /api/catalogs` | Consultar valores de catálogo | Respuesta `Catalogs`. |
| `GET /api/tickets?q=&status=&priority=` | Consultar/buscar tickets | Filtros opcionales; definir paginación y orden antes de implementarlos. |
| `GET /api/tickets/{id}` | Consultar detalle e historial | Respuesta `Ticket`. |
| `POST /api/tickets` | Registrar ticket | Recibe `subject`, `description`, `requester`, `email`, `category`, `type`, `affectedSystem`, `priority`. El servidor genera ID, estado inicial, fechas e historial. |
| `PATCH /api/tickets/{id}` | Actualizar ticket | Recibe solo campos editables. Al cambiar estado o añadir una nota, el servidor agrega el evento al historial y actualiza `updatedAt`. |

En la integración actual el mock envía `historyMessage` y `author` junto con actualizaciones, y al validar envía `aiSuggestion` más los campos de clasificación del ticket. Acordar un payload explícito para esos cambios; recomendado: el cliente envía la nota/cambio y la sugerencia revisada, mientras el servidor resuelve el actor desde autenticación, valida catálogos y crea los eventos. No permitir que el cliente sobrescriba `history`, `createdAt`, `updatedAt` ni el validador autenticado.

## 5. Decisiones pendientes para Backend

1. Confirmar nombres JSON (`camelCase`) y mapeo al modelo SQL (`snake_case`); definir si `id` representa `ticket_number`.
2. Acordar `assignee` sin asignación: literal `Sin asignar` o `null`.
3. Definir comportamiento y presentación cuando `aiSuggestion` no exista o falle la inferencia.
4. Acordar actor autenticado, permisos, validación de sugerencias y política de auditoría.
5. Definir límites de texto, paginación, orden, transiciones de estado y códigos de error.
6. Confirmar migración de SQLite actual a PostgreSQL y el esquema relacional de historial/sugerencias; el README del backend documenta SQLite, no PostgreSQL.
7. Versionar el contrato antes de sustituir `frontend/src/services/mock/tickets.js` por llamadas HTTP.
8. Confirmar si se requiere un resumen asistivo del historial: no existe actualmente en `Ticket` ni en `AISuggestion`; definir campo/operación y ciclo de vida antes de añadirlo al contrato.
