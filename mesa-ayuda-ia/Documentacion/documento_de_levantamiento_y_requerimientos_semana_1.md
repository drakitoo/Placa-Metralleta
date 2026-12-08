# DOCUMENTO DE LEVANTAMIENTO Y REQUERIMIENTOS – SEMANA 1

**Proyecto:** Agente de Inteligencia Artificial Local para la Gestión de Mesa de Ayuda  
**Fase:** Fase 0 – Levantamiento y diseño (Semana 1: Levantamiento y requerimientos)  
**Organización / Área:** [Nombre de la institución o empresa] – Área de Soporte Tecnológico  
**Equipo de desarrollo:**  
* **Frontend:** [Tu nombre]  
* **Backend:** [Nombre de tu compañero]  
**Supervisión / Tutoría:** [Nombre del responsable técnico / docente tutor]  
**Fecha:** [Fecha de entrega, ej. 11 de diciembre de 2026]  

---

## 1. Propósito del documento

Este documento recoge los resultados de la **Semana 1** de la pasantía, correspondientes al levantamiento de información inicial, análisis del proceso actual de atención de soporte técnico, definición de requerimientos funcionales y no funcionales, reglas de negocio, restricciones obligatorias de seguridad y el contrato preliminar de datos entre Frontend y Backend.

---

## 2. Levantamiento y análisis del proceso actual

### 2.1 Situación actual (Proceso AS-IS)
* **Canales de recepción actuales:** [Ej. Correo electrónico, llamadas telefónicas, mensajes directos, atención presencial].
* **Registro y seguimiento:** Las solicitudes se reciben de manera dispersa, sin un identificador único estandarizado ni un historial centralizado de cambios.
* **Clasificación y priorización:** Se realiza de forma manual según el criterio de quien recibe la solicitud, lo que genera tiempos variables de respuesta y criterios poco uniformes.
* **Base de conocimiento:** La documentación de soluciones previas se encuentra distribuida entre distintos archivos o depende de la experiencia individual de cada técnico.

### 2.2 Proceso propuesto (Proceso TO-BE)
* **Centralización:** Todas las solicitudes se registran en un portal web único (con posterior integración a WhatsApp Business Cloud API en fases avanzadas) asignando un identificador único por ticket.
* **Asistencia de IA local:** Un modelo de lenguaje ejecutado localmente mediante Ollama analiza el contenido del ticket para sugerir categoría, tipo de solicitud, sistema afectado, prioridad (`P1`–`P4`) con justificación breve y resumen del historial.
* **Control humano obligatorio:** El técnico de soporte revisa, acepta o corrige cualquier recomendación emitida por la IA y ejecuta manualmente las acciones técnicas necesarias sobre los sistemas.

---

## 3. Definición de reglas de negocio

### 3.1 Ciclo de vida y estados del ticket
Todo ticket gestionado en el sistema transitará únicamente por los siguientes estados oficiales:

1. **Abierto:** Solicitud recién registrada, pendiente de revisión o asignación.
2. **Asignado:** Ticket atribuido a un técnico o área responsable para su atención.
3. **En proceso:** El técnico se encuentra diagnosticando o trabajando activamente en la solución.
4. **Esperando usuario:** Se requiere información, confirmación o acción por parte del solicitante para continuar.
5. **Resuelto:** Se aplicó una solución o respuesta técnica; queda pendiente de validación o cierre definitivo.
6. **Cerrado:** Atención finalizada y documentada en el historial.

### 3.2 Matriz de prioridades sugeridas
La prioridad se determinará combinando **impacto**, **urgencia** y **alcance** del incidente:

| Nivel | Denominación | Criterio de aplicación | Ejemplo operativo |
| :--- | :--- | :--- | :--- |
| **P1** | Crítica | Servicio esencial detenido o falla generalizada que impide operar a un área completa o procesos críticos. | Caída de sistema principal o red general. |
| **P2** | Alta | Degradación severa o bloqueo de un usuario o proceso importante sin alternativa inmediata. | Usuario sin acceso a sistema operativo/ERP para trabajar. |
| **P3** | Media | Incidente puntual con solución alternativa temporal o afectación moderada. | Fallo en impresora de área o consulta técnica estándar. |
| **P4** | Baja | Solicitud informativa, requerimiento menor o configuración programable sin urgencia operativa. | Creación de acceso rutinario o cambio menor. |

### 3.3 Catálogos iniciales acordados
* **Tipos de solicitud:** Incidente, Requerimiento de servicio, Consulta técnica, Acceso / Permisos.
* **Categorías iniciales:** Accesos y cuentas, Sistemas / Aplicaciones, Correo institucional, Hardware y periféricos, Red y conectividad.
* **Sistemas / Áreas afectadas:** [Completar o ajustar según la institución, ej. ERP, Correo Corporativo, Red Interna, Estaciones de Trabajo].

---

## 4. Alcance y requerimientos del sistema

### 4.1 Requerimientos funcionales (RF)

| ID | Requisito | Descripción funcional | Prioridad MVP |
| :--- | :--- | :--- | :--- |
| **RF-01** | Crear tickets | Permitir registrar solicitudes con solicitante, contacto, asunto, descripción y datos iniciales. | Alta |
| **RF-02** | Consultar tickets | Listar, buscar y filtrar tickets por texto, estado y prioridad. | Alta |
| **RF-03** | Actualizar tickets | Modificar estado, categoría, prioridad, técnico asignado y notas de seguimiento. | Alta |
| **RF-04** | Historial y auditoría | Registrar cronológicamente cada cambio relevante con fecha, hora y usuario responsable. | Alta |
| **RF-05** | Clasificación asistida IA | Sugerir automáticamente categoría, tipo de solicitud y sistema afectado mediante IA local. | Media (Fase 3) |
| **RF-06** | Prioridad sugerida IA | Sugerir nivel `P1`–`P4` acompañado de una justificación breve basada en el texto del ticket. | Media (Fase 3) |
| **RF-07** | Base de conocimiento | Almacenar y consultar documentación técnica y resoluciones de casos anteriores. | Media (Fase 4) |
| **RF-08** | Resumen estructurado IA | Generar resúmenes claros del hilo de atención y resolución del ticket. | Media (Fase 5) |
| **RF-09** | Canal WhatsApp | Recibir y responder solicitudes mediante WhatsApp Business Cloud API. | Baja (Fase 6) |
| **RF-10** | Dashboard de indicadores | Visualizar métricas básicas de volumen, estados y prioridades de tickets. | Media (Fase 7) |
| **RF-11** | Intervención humana | Permitir que el técnico edite, valide o rechace cualquier sugerencia generada por la IA. | Alta |

### 4.2 Requerimientos no funcionales (RNF)
* **Privacidad y procesamiento local:** El procesamiento de lenguaje natural se ejecutará en un servidor local institucional (Ollama), evitando enviar datos internos a servicios externos de IA.
* **Trazabilidad y auditoría:** Ninguna modificación de estado, prioridad o validación técnica ocurrirá sin dejar registro en el historial.
* **Usabilidad y accesibilidad visual:** Interfaz clara, legible (tipografía base de 16 px, modo claro y modo oscuro) y orientada a la operación ágil del personal de soporte.
* **Mantenibilidad y arquitectura modular:** Separación clara entre interfaz web (Frontend), API REST (FastAPI), base de datos (PostgreSQL) y motor de inferencia local (Ollama).
* **Disponibilidad y respaldo:** Persistencia confiable en base de datos relacional con procedimientos definidos de respaldo y recuperación.

---

## 5. Exclusiones y restricciones obligatorias de seguridad

Como regla invariable de diseño y alcance del proyecto:

1. El agente de IA **NO** tendrá acceso `root` ni privilegios administrativos sobre ningún servidor.
2. El agente de IA **NO** tendrá acceso SSH ni conectividad directa a servidores de producción.
3. El agente de IA **NO** ejecutará comandos, scripts ni automatizaciones sobre la infraestructura.
4. El agente de IA **NO** reiniciará servicios ni modificará archivos de configuración.
5. El agente de IA **NO** resolverá incidentes de forma autónoma; su rol es exclusivamente asistivo y documental bajo supervisión humana.

---

## 6. Arquitectura preliminar y contrato de datos (Frontend ↔ Backend)

### 6.1 Stack tecnológico acordado
* **Frontend:** React + Vite + JavaScript/CSS modular (prototipo de validación implementado en `/prototipo`).
* **Backend:** Python + FastAPI.
* **Base de datos:** PostgreSQL (con extensión `pgvector` prevista para búsqueda semántica en fases posteriores).
* **Motor IA local:** Ollama con modelo cuantizado ligero (Qwen / Llama).
* **Control de versiones:** Git (trabajo por ramas semanales).

### 6.2 Modelo de datos preliminar del Ticket (Contrato JSON base)
Acuerdo inicial entre Frontend y Backend para uniformar los nombres de atributos desde la Semana 2:

```json
{
  "id": "TK-1042",
  "subject": "No puedo ingresar al ERP desde esta mañana",
  "description": "Al iniciar sesión aparece el mensaje usuario no autorizado.",
  "requester_name": "Lucía Fernández",
  "requester_email": "lucia.fernandez@empresa.local",
  "status": "En proceso",
  "category": "Accesos",
  "request_type": "Incidente",
  "affected_system": "ERP Institucional",
  "priority": "P2",
  "assigned_to": "Carlos Méndez",
  "created_at": "2026-12-08T09:23:00Z",
  "updated_at": "2026-12-08T13:23:00Z",
  "ai_suggestion": {
    "category": "Accesos",
    "request_type": "Incidente",
    "affected_system": "ERP Institucional",
    "priority": "P2",
    "justification": "Bloqueo total de acceso a herramienta operativa principal.",
    "validated": true,
    "validated_by": "Carlos Méndez"
  },
  "history": [
    {
      "id": "HIST-01",
      "timestamp": "2026-12-08T09:23:00Z",
      "actor": "Sistema",
      "action": "Ticket creado en estado Abierto"
    }
  ]
}
```

---

## 7. Entregables completados en la Semana 1 y próximos pasos

* **Entregables logrados en Semana 1:**
  * Levantamiento inicial de requerimientos funcionales, no funcionales y restricciones de seguridad.
  * Definición de estados, matriz de prioridades `P1`–`P4` y catálogos base.
  * Prototipo funcional interactivo en Frontend (`/prototipo`) con registro de tickets, filtros, historial, validación humana de sugerencias IA, pestaña de checklist/notas de levantamiento y soporte de tema claro/oscuro.
  * Contrato de datos JSON preliminar acordado entre Frontend y Backend.
* **Plan para Semana 2:** Diseño detallado de la base de datos (Modelo Entidad-Relación), definición formal de endpoints REST en FastAPI y preparación del entorno local de desarrollo.