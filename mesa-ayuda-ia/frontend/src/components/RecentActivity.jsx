const statusNames = {
  open: "Abierto",
  in_progress: "En proceso",
  resolved: "Resuelto",
  pending: "Pendiente",
};
const priorityNames = { urgent: "P1", high: "P2", medium: "P3", low: "P4" };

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
              <tr><th>ID</th><th>Asunto y solicitante</th><th>Categoría</th><th>Prioridad</th><th>Estado</th><th>Última actualización</th></tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.ticket_number}>
                  <td><span className="ticket-number">{item.ticket_number}</span></td>
                  <td><span className="ticket-subject">{item.subject}</span><small className="table-requester">Solicitante no disponible</small></td>
                  <td>{item.category || "—"}</td>
                  <td><span className={`priority-label priority-${item.priority}`}>{priorityNames[item.priority] || item.priority}</span></td>
                  <td><span className={`status-pill status-${item.status}`}><i />{statusNames[item.status] || item.status}</span></td>
                  <td className="date-cell">{item.updated_at ? formatDate(item.updated_at) : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
