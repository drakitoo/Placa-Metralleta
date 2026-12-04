import { ArrowUpRight } from "lucide-react";

const statusNames = {
  open: "Abierto",
  in_progress: "En proceso",
  resolved: "Resuelto",
  pending: "Pendiente",
};
const priorityNames = { urgent: "Urgente", high: "Alta", medium: "Media", low: "Baja" };

function formatDate(value) {
  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export default function RecentActivity({ items }) {
  return (
    <section className="panel activity-panel">
      <div className="panel-heading">
        <div>
          <h2>Actividad reciente</h2>
          <p>Últimos tickets registrados en el sistema</p>
        </div>
        <span className="activity-count">{items.length} tickets</span>
      </div>
      {items.length === 0 ? (
        <div className="empty-inline">No hay actividad reciente para mostrar.</div>
      ) : (
        <div className="table-scroll">
          <table>
            <thead>
              <tr><th>Ticket</th><th>Asunto</th><th>Estado</th><th>Prioridad</th><th>Creado</th><th /></tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.ticket_number}>
                  <td><span className="ticket-number">{item.ticket_number}</span></td>
                  <td><span className="ticket-subject">{item.subject}</span></td>
                  <td><span className={`status-pill status-${item.status}`}><i />{statusNames[item.status] || item.status}</span></td>
                  <td><span className={`priority-label priority-${item.priority}`}>{priorityNames[item.priority] || item.priority}</span></td>
                  <td className="date-cell">{formatDate(item.created_at)}</td>
                  <td><ArrowUpRight size={15} className="row-arrow" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
