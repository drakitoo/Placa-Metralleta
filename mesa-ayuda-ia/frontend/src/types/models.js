/**
 * Contrato de datos del frontend. Mantener estos modelos alineados con los
 * esquemas JSON acordados con la API FastAPI.
 *
 * @typedef {"Abierto" | "Asignado" | "En proceso" | "Esperando usuario" | "Resuelto" | "Cerrado"} TicketStatus
 * @typedef {"P1" | "P2" | "P3" | "P4"} TicketPriority
 * @typedef {{ id: string, date: string, author: string, message: string, kind: "system" | "comment" }} TicketHistory
 * @typedef {{ category: string, type: string, affectedSystem: string, priority: TicketPriority, justification: string, validated: boolean, validatedBy: string | null, validatedAt: string | null }} AISuggestion
 * @typedef {{ id: string, subject: string, description: string, requester: string, email: string, category: string, type: string, affectedSystem: string, priority: TicketPriority, status: TicketStatus, assignee: string, createdAt: string, updatedAt: string, history: TicketHistory[], aiSuggestion: AISuggestion }} Ticket
 * @typedef {{ categories: string[], types: string[], affectedSystems: string[], priorities: TicketPriority[], statuses: TicketStatus[] }} Catalogs
 */

/** @type {Catalogs} */
export const catalogs = {
  categories: ["Hardware", "Software", "Accesos", "Redes", "Correo"],
  types: ["Incidente", "Solicitud de servicio", "Consulta"],
  affectedSystems: ["Equipo de usuario", "ERP", "Correo corporativo", "Red interna", "Portal web"],
  priorities: ["P1", "P2", "P3", "P4"],
  statuses: ["Abierto", "Asignado", "En proceso", "Esperando usuario", "Resuelto", "Cerrado"],
};

/** @type {Record<TicketPriority, string>} */
export const priorityDescriptions = {
  P1: "Crítica · impacto amplio y servicio esencial interrumpido",
  P2: "Alta · impacto significativo que requiere atención prioritaria",
  P3: "Media · impacto acotado con alternativa temporal",
  P4: "Baja · consulta o solicitud sin interrupción relevante",
};
