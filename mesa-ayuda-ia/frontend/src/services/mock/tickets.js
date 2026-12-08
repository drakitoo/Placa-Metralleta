import { catalogs } from "../../types/models";

const STORAGE_KEY = "mesa-ayuda-prototipo-tickets-v1";

const now = new Date();
const hoursAgo = (hours) => new Date(now.getTime() - hours * 60 * 60 * 1000).toISOString();

/** @type {import("../../types/models").Ticket[]} */
const initialTickets = [
  {
    id: "TK-1042",
    subject: "No puedo ingresar al ERP desde esta mañana",
    description: "Al iniciar sesión aparece el mensaje «usuario no autorizado». Ayer funcionaba con normalidad.",
    requester: "Lucía Fernández",
    email: "lucia.fernandez@empresa.local",
    category: "Accesos",
    type: "Incidente",
    affectedSystem: "ERP",
    priority: "P2",
    status: "En proceso",
    assignee: "Carlos Méndez",
    createdAt: hoursAgo(5),
    updatedAt: hoursAgo(1),
    history: [
      { id: "h-1042-1", date: hoursAgo(5), author: "Lucía Fernández", message: "Ticket registrado desde el portal.", kind: "system" },
      { id: "h-1042-2", date: hoursAgo(3), author: "Carlos Méndez", message: "Se verificará el estado del acceso con el área responsable.", kind: "comment" },
    ],
    aiSuggestion: {
      category: "Accesos", type: "Incidente", affectedSystem: "ERP", priority: "P2",
      justification: "La persona no puede acceder a un sistema de trabajo; impacto individual con posible bloqueo de tareas.",
      validated: false, validatedBy: null, validatedAt: null,
    },
  },
  {
    id: "TK-1041",
    subject: "Impresora de recepción no imprime",
    description: "La cola de impresión queda detenida. El equipo de recepción no puede imprimir comprobantes.",
    requester: "Mateo Rojas",
    email: "mateo.rojas@empresa.local",
    category: "Hardware",
    type: "Incidente",
    affectedSystem: "Equipo de usuario",
    priority: "P3",
    status: "Esperando usuario",
    assignee: "Sofía Torres",
    createdAt: hoursAgo(28),
    updatedAt: hoursAgo(4),
    history: [
      { id: "h-1041-1", date: hoursAgo(28), author: "Mateo Rojas", message: "Ticket registrado desde el portal.", kind: "system" },
      { id: "h-1041-2", date: hoursAgo(4), author: "Sofía Torres", message: "Solicité confirmar si el problema ocurre en otros equipos.", kind: "comment" },
    ],
    aiSuggestion: {
      category: "Hardware", type: "Incidente", affectedSystem: "Equipo de usuario", priority: "P3",
      justification: "Falla localizada en un periférico; el impacto parece limitado a un área.",
      validated: true, validatedBy: "Sofía Torres", validatedAt: hoursAgo(25),
    },
  },
  {
    id: "TK-1040",
    subject: "Solicitud de acceso al correo corporativo",
    description: "Una persona recién incorporada requiere habilitar su cuenta institucional.",
    requester: "Valentina Pérez",
    email: "valentina.perez@empresa.local",
    category: "Correo",
    type: "Solicitud de servicio",
    affectedSystem: "Correo corporativo",
    priority: "P4",
    status: "Abierto",
    assignee: "Sin asignar",
    createdAt: hoursAgo(52),
    updatedAt: hoursAgo(52),
    history: [
      { id: "h-1040-1", date: hoursAgo(52), author: "Valentina Pérez", message: "Ticket registrado desde el portal.", kind: "system" },
    ],
    aiSuggestion: {
      category: "Correo", type: "Solicitud de servicio", affectedSystem: "Correo corporativo", priority: "P4",
      justification: "Solicitud planificada sin una interrupción de servicio reportada.",
      validated: false, validatedBy: null, validatedAt: null,
    },
  },
];

function readTickets() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === null) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialTickets));
    return initialTickets;
  }
  const tickets = JSON.parse(stored);
  if (!Array.isArray(tickets)) throw new Error("Los datos locales de tickets tienen un formato inválido.");
  return tickets;
}

function writeTickets(tickets) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
  return tickets;
}

function makeHistory(author, message, kind = "system") {
  return { id: `h-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, date: new Date().toISOString(), author, message, kind };
}

/** Servicio de demostración reemplazable por llamadas a la API. */
export const mockTicketsService = {
  async list() {
    return readTickets().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },

  async create(input) {
    const tickets = readTickets();
    const numericIds = tickets.map(({ id }) => Number(id.replace("TK-", ""))).filter(Number.isFinite);
    const ticketNumber = Math.max(1000, ...numericIds) + 1;
    const id = `TK-${ticketNumber}`;
    const createdAt = new Date().toISOString();
    const suggestion = {
      category: input.category,
      type: input.type,
      affectedSystem: input.affectedSystem,
      priority: input.priority,
      justification: "Propuesta inicial de demostración. Validar impacto, urgencia y alcance con la persona solicitante.",
      validated: false,
      validatedBy: null,
      validatedAt: null,
    };
    const ticket = {
      ...input, id, status: "Abierto", assignee: "Sin asignar", createdAt, updatedAt: createdAt,
      aiSuggestion: suggestion,
      history: [makeHistory(input.requester, "Ticket registrado desde el portal.", "system")],
    };
    writeTickets([ticket, ...tickets]);
    return ticket;
  },

  async update(id, updates) {
    const tickets = readTickets();
    const current = tickets.find((ticket) => ticket.id === id);
    if (!current) throw new Error(`No se encontró el ticket ${id}.`);
    const updatedAt = new Date().toISOString();
    const history = [...current.history];
    if (updates.historyMessage?.trim()) {
      history.push(makeHistory(updates.author || "Técnico de soporte", updates.historyMessage.trim(), "comment"));
    }
    if (updates.status && updates.status !== current.status) {
      history.push(makeHistory(updates.author || "Técnico de soporte", `Estado actualizado: ${current.status} → ${updates.status}.`));
    }
    if (updates.aiSuggestion?.validated) {
      const action = current.aiSuggestion.validated ? "actualizada y validada" : "revisada y validada";
      history.push(makeHistory(updates.aiSuggestion.validatedBy || "Técnico de soporte", `Sugerencia asistiva ${action} por un técnico.`));
    }
    const ticket = { ...current, ...updates, history, updatedAt };
    delete ticket.historyMessage;
    delete ticket.author;
    writeTickets(tickets.map((item) => item.id === id ? ticket : item));
    return ticket;
  },

  catalogs,
};
