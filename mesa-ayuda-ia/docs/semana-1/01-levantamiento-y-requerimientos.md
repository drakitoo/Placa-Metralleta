# Levantamiento y requerimientos — Fase 0 / Semana 1

**Proyecto:** Agente IA Local para Gestión de Mesa de Ayuda
**Estado:** baseline de cierre para revisión con soporte y Backend; los acuerdos aún no validados se identifican como pendientes.

## 1. Fuentes, alcance y supuestos

No se encontró en el repositorio un documento formal de requisitos del proyecto. Este documento toma como baseline el alcance acordado para el portal de mesa de ayuda, el prototipo de `frontend/src/pages/Prototype.jsx`, sus modelos y mocks, y el backend inicial. Debe reconciliarse con cualquier documento externo del proyecto antes de declarar los requisitos aprobados.

El backend actual solo expone `GET /api/dashboard/stats` y mantiene un modelo SQLAlchemy parcial de ticket. No existe aún una API de tickets, persistencia de historial ni contrato de datos implementado para el prototipo.

**En alcance inicial:** portal web, registro y consulta de tickets, detalle, estados, historial y propuesta asistiva revisable por un técnico. El prototipo usa datos locales (`localStorage`) y no realiza llamadas a FastAPI ni a Ollama.

**Fuera de alcance de esta fase:** integración de WhatsApp, dashboard avanzado y cualquier operación automatizada sobre infraestructura.

## 2. Levantamiento del proceso actual

Completar una ficha por entrevista. Usar ejemplos anonimizados; no copiar credenciales, datos personales innecesarios ni información sensible de producción.

| Dato | Registro |
|---|---|
| Fecha, área y rol entrevistado | |
| Entrevistador | |
| Canal(es) de entrada y horario | |
| Herramientas usadas actualmente | |
| Tipos de solicitud/incidente más frecuentes | |
| Participantes y responsabilidades | |
| Restricciones de privacidad/retención | |

### Mapa del proceso observado

Documentar cada paso tal como ocurre hoy; no asumir que el flujo objetivo ya está acordado.

| Paso | Actor/herramienta | Entrada y decisión | Registro actual | Dolor/excepción | Necesidad por validar |
|---|---|---|---|---|---|
| Recepción | | | | | |
| Clasificación y prioridad | | | | | |
| Asignación | | | | | |
| Atención / espera de usuario | | | | | |
| Resolución y cierre | | | | | |

### Guía de preguntas para entrevistas

1. ¿Por qué canales llegan hoy las solicitudes? ¿Cuál es el canal oficial y qué canales quedan fuera de la primera fase?
2. ¿Qué información mínima necesitan para registrar un caso sin tener que contactar de nuevo a la persona?
3. ¿Qué categorías, tipos y sistemas afectados usan? ¿Qué ejemplos suelen ser ambiguos o difíciles de clasificar?
4. ¿Cómo deciden actualmente la prioridad? Para impacto, urgencia y alcance, ¿qué diferencia un P1 de un P2, P3 o P4? ¿Hay SLA o umbrales existentes?
5. ¿Quién puede asignar o reasignar un ticket? ¿Cómo se manejan los casos sin asignar y los cambios de turno?
6. ¿Qué significan en la práctica los estados Abierto, Asignado, En proceso, Esperando usuario, Resuelto y Cerrado? ¿Qué transiciones están permitidas y quién puede ejecutarlas?
7. ¿Dónde queda el historial de conversaciones y acciones? ¿Qué información se pierde, duplica o no es visible para el siguiente técnico?
8. ¿Qué datos necesitan ver el solicitante y el técnico? ¿Qué datos deben restringirse?
9. ¿Cuánto tarda hoy la primera respuesta y la resolución? ¿Qué casos se atrasan y qué mediciones usan realmente?
10. ¿Qué debería resumir un asistente sobre el historial? ¿Qué errores de resumen serían riesgosos?
11. ¿Qué sugerencias de categoría, sistema y prioridad serían útiles? ¿Qué debe revisar obligatoriamente el técnico antes de aceptarlas?
12. ¿Qué datos no deberían enviarse a un modelo local? ¿Qué reglas aplican a retención, borrado, auditoría y acceso a los tickets?
13. ¿Qué caso real anonimizado usarían para aceptar el flujo de registro, consulta y actualización?

### Registro de hallazgos y acuerdos

| ID | Hallazgo/decisión | Evidencia anonimizada | Impacto en flujo/datos | Responsable | Estado/fecha |
|---|---|---|---|---|---|
| H-01 | | | | | Pendiente |

## 3. Requerimientos funcionales

Los requisitos siguientes reflejan lo que el alcance y el prototipo permiten afirmar hoy. Los IDs sin definición disponible no se completan por inferencia: deben acordarse con soporte y el equipo antes de baselinar el backlog.

| ID | Requerimiento | Criterio de aceptación inicial | Estado |
|---|---|---|---|
| RF-01 | El portal permitirá registrar un ticket con asunto, descripción, solicitante, correo, categoría, tipo, sistema afectado y prioridad inicial. El sistema asignará ID, estado inicial, responsable y fechas. | Al guardar un formulario válido se crea un ticket identificable con estado `Abierto`, historial de creación y datos visibles en la bandeja. Los campos obligatorios y límites se documentan en el contrato de datos. | Representado en el prototipo local; validar campos con soporte. |
| RF-02 | El técnico podrá consultar tickets y filtrar por texto, estado y prioridad. | La búsqueda encuentra por ID, asunto o solicitante; los filtros se combinan y pueden dejarse sin seleccionar. | Representado en el prototipo; alcance de filtros adicional por acordar. |
| RF-03 | El técnico podrá consultar el detalle, cambiar el estado y agregar una nota de seguimiento. Cada actualización relevante quedará en el historial con actor y fecha. | El detalle muestra datos del ticket e historial; guardar estado o nota actualiza la fecha y agrega el evento correspondiente. | Representado en el prototipo local; reglas de transición y permisos pendientes. |
| RF-04 | Sin definición verificable en el documento base disponible ni en el checklist del prototipo. | Acordar si este ID aplica al alcance inicial y documentar su criterio de aceptación antes de implementarlo. | Pendiente de definición. |
| RF-05 | El asistente podrá proponer categoría, tipo y sistema afectado a partir del caso. La propuesta será editable y no actualizará el ticket como decisión final sin revisión humana. | La sugerencia identifica sus valores y puede revisarse/editarse por un técnico; el prototipo actual simula la propuesta. | Representado como simulación; no hay inferencia real conectada. |
| RF-06 | El asistente podrá proponer prioridad P1–P4 y una justificación breve basada en impacto, urgencia y alcance. | Se presenta prioridad y justificación; el técnico puede corregir la propuesta antes de validarla. | Representado como simulación; rúbrica y umbrales por validar. |
| RF-07 | Sin definición verificable en el documento base disponible ni en el checklist del prototipo. | Acordar si este ID aplica al alcance inicial y documentar su criterio de aceptación antes de implementarlo. | Pendiente de definición. |
| RF-08 | Sin definición verificable en el documento base disponible ni en el checklist del prototipo. | Acordar si este ID aplica al alcance inicial y documentar su criterio de aceptación antes de implementarlo. | Pendiente de definición. |
| RF-09 | Sin definición verificable en el documento base disponible ni en el checklist del prototipo. | Acordar si este ID aplica al alcance inicial y documentar su criterio de aceptación antes de implementarlo. | Pendiente de definición. |
| RF-10 | Sin definición verificable en el documento base disponible ni en el checklist del prototipo. | Acordar si este ID aplica al alcance inicial y documentar su criterio de aceptación antes de implementarlo. | Pendiente de definición. |
| RF-11 | Toda sugerencia de IA requiere intervención humana para corregirse/validarse. La IA no ejecuta comandos, usa SSH/root ni realiza cambios sobre infraestructura. | Antes de aceptar una sugerencia, el técnico puede editarla; al validar se conserva quién y cuándo la validó. No existe operación de infraestructura iniciada por la IA. | Representado en el flujo asistivo del prototipo; identidad/permisos reales pendientes de Backend. |

**Brecha detectada:** el alcance inicial también pide resumir el historial. El prototipo muestra los eventos completos y `AISuggestion` solo contiene una justificación de clasificación/prioridad; no hay campo ni RF confirmado para un resumen. Acordar el ID, el contenido y si se calcula al solicitarlo o se persiste. No confundir la justificación de prioridad con un resumen del historial.

## 4. Requerimientos no funcionales iniciales

Son requisitos de diseño para acordar; no implican que ya estén implementados.

| ID | Requisito | Verificación propuesta |
|---|---|---|
| RNF-01 Seguridad y mínimo privilegio | Separar permisos de solicitante, técnico y administrador según decisiones del equipo. Validar entradas en cliente y servidor; proteger API y base de datos; no exponer secretos en logs o respuestas. | Revisar matriz de permisos, controles de API, validación de servidor y gestión de secretos antes de habilitar datos reales. |
| RNF-02 Privacidad de IA local | La futura inferencia debe ejecutarse localmente, sin enviar tickets a servicios externos salvo aprobación explícita. Minimizar datos enviados al modelo y acordar tratamiento de datos personales, retención y logs. El prototipo actual no invoca Ollama. | Probar configuración sin salida a servicios de IA externos y acordar política de datos, prompts y retención con los responsables. |
| RNF-03 Límite operativo de IA | La IA es exclusivamente asistiva: clasifica, prioriza y resume. No tendrá acceso root, SSH, terminal, credenciales ni herramientas para cambiar sistemas productivos. Toda decisión del ticket queda en manos de una persona. | Revisar permisos y herramientas disponibles al agente; probar que no existen acciones ejecutables y que la validación humana queda registrada. |
| RNF-04 Trazabilidad | Registrar actor, fecha/hora y cambios relevantes del ticket, comentarios y validación de sugerencias. El historial debe ser consultable y conservar el orden temporal. | Verificar eventos de creación, cambio de estado, nota y validación contra el registro persistido. Retención y protección contra alteración quedan por acordar. |
| RNF-05 Usabilidad y accesibilidad | Interfaz en español, legible, utilizable por teclado y adaptable a escritorio/móvil. Los estados no deben depender únicamente del color; los errores deben explicar cómo corregir el formulario. | Recorrido de tareas con técnicos; pruebas de teclado, contraste, tamaños y anchos objetivo acordados con usuarios. |
| RNF-06 Integración y consistencia | Definir un JSON estable, validar enums y fechas en API, y mantener separado el servicio mock del acceso futuro a FastAPI. No depender del mock/localStorage para persistencia productiva. | Pruebas de contrato Frontend–API y persistencia tras reinicio; definir versión y compatibilidad del esquema antes de integrar. |

## 5. Reglas de negocio y seguridad

### Estados

Valores permitidos en el prototipo y el contrato inicial: `Abierto`, `Asignado`, `En proceso`, `Esperando usuario`, `Resuelto`, `Cerrado`.

Significado propuesto para validar: **Abierto** = recibido; **Asignado** = responsable definido; **En proceso** = atención activa; **Esperando usuario** = falta respuesta/dato del solicitante; **Resuelto** = solución informada; **Cerrado** = caso concluido. El prototipo permite seleccionar estados del catálogo, pero no impone una matriz de transición. Acordar transiciones, reapertura y permisos antes de implementar reglas en Backend.

### Prioridades

Valores permitidos: `P1`, `P2`, `P3`, `P4`. Evaluar conjuntamente impacto (servicio o proceso afectado), urgencia (tiempo disponible) y alcance (personas/áreas afectadas).

| Prioridad | Criterio inicial propuesto |
|---|---|
| P1 | Crítica: servicio esencial interrumpido o afectación amplia; atención inmediata. |
| P2 | Alta: afectación significativa que requiere atención prioritaria; validar si existe alternativa temporal. |
| P3 | Media: afectación acotada con alternativa temporal; atención normal. |
| P4 | Baja: consulta/solicitud planificada sin interrupción relevante. |

La descripción coincide con `priorityDescriptions` de `frontend/src/types/models.js`; los umbrales numéricos, SLA y autoridad para cambiar prioridad siguen pendientes de entrevista.

### Límites obligatorios para el asistente

- La IA solo propone clasificación, prioridad con justificación y resumen de historial.
- El técnico puede corregir y debe validar la propuesta; registrar validador y fecha cuando se valide.
- La IA nunca ejecuta comandos, accede por SSH/root, usa credenciales ni cambia configuración o infraestructura productiva.
- El prototipo usa sugerencias simuladas y datos en el navegador; no afirmar que haya Ollama o un backend de tickets integrado.
- Confirmar qué contenido puede procesar el modelo local y cuánto tiempo se conserva antes de usar información real.

## 6. Pendientes para cerrar la Semana 1

1. Validar con soporte el flujo actual, campos obligatorios, roles, transiciones y criterios P1–P4.
2. Completar la definición de RF-04 y RF-07 a RF-10 desde el documento base o las entrevistas; retirar IDs que no pertenezcan a la primera fase.
3. Acordar privacidad, identidad del validador, retención del historial y estrategia de inferencia local.
4. Asignar ID y contrato al posible resumen asistivo del historial, si soporte lo confirma.
5. Revisar y aprobar el contrato inicial de `02-contrato-datos-v1.md` con Backend antes de cambiar los mocks por llamadas API.
