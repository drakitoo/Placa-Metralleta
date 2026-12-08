import { useEffect, useState } from "react";
import { Check, ClipboardList, Save } from "lucide-react";
import { catalogs, priorityDescriptions } from "../../types/models";

const NOTES_KEY = "mesa-ayuda-levantamiento-notas-v1";
const requirements = [
  ["rf01", "RF-01 · Registro", "Solicitante, contacto, asunto, descripción y datos de clasificación inicial."],
  ["rf02", "RF-02 · Consulta y filtros", "Búsqueda por texto y filtros por estado y prioridad para tickets."],
  ["rf03", "RF-03 · Detalle y actualización", "Visualizar información e historial; actualizar estado y agregar notas."],
  ["rf05", "RF-05 · Sugerencia asistiva", "Categoría, tipo y sistema afectado sugeridos con posibilidad de edición."],
  ["rf06", "RF-06 · Prioridad", "Prioridad P1–P4 sugerida con justificación basada en impacto, urgencia y alcance."],
  ["rf11", "RF-11 · Validación humana", "El técnico revisa y valida; la IA no ejecuta acciones ni opera infraestructura."],
];

function readNotes() {
  const raw = localStorage.getItem(NOTES_KEY);
  return raw ? JSON.parse(raw) : { checks: {}, observations: "" };
}

export default function DiscoveryChecklist() {
  const [data, setData] = useState(() => readNotes());
  const [saved, setSaved] = useState(false);
  useEffect(() => { setSaved(false); }, [data]);

  function save() {
    localStorage.setItem(NOTES_KEY, JSON.stringify(data));
    setSaved(true);
  }

  function toggle(id) {
    setData((current) => ({ ...current, checks: { ...current.checks, [id]: !current.checks[id] } }));
  }

  return (
    <div className="discovery-grid">
      <section className="panel checklist-panel">
        <div className="panel-heading"><div className="ai-heading"><span className="ai-icon"><ClipboardList size={16} /></span><div><h2>Checklist de requerimientos</h2><p>Semana 1 · validar con soporte y usuarios.</p></div></div></div>
        <div className="checklist-items">{requirements.map(([id, title, description]) => (
          <label className={`checklist-item ${data.checks[id] ? "checked" : ""}`} key={id}>
            <input type="checkbox" checked={Boolean(data.checks[id])} onChange={() => toggle(id)} />
            <span className="custom-check"><Check size={13} /></span>
            <span><strong>{title}</strong><small>{description}</small></span>
          </label>
        ))}</div>
      </section>
      <div className="discovery-side">
        <section className="panel catalog-panel">
          <div className="panel-heading"><div><h2>Catálogos para validar</h2><p>Valores iniciales propuestos para el contrato.</p></div></div>
          <div className="catalog-list">
            <div><strong>Estados</strong><p>{catalogs.statuses.join(" · ")}</p></div>
            <div><strong>Categorías</strong><p>{catalogs.categories.join(" · ")}</p></div>
            <div><strong>Tipos</strong><p>{catalogs.types.join(" · ")}</p></div>
            <div><strong>Sistemas afectados</strong><p>{catalogs.affectedSystems.join(" · ")}</p></div>
            <div><strong>Prioridades</strong><ul>{catalogs.priorities.map((priority) => <li key={priority}><b>{priority}</b> — {priorityDescriptions[priority]}</li>)}</ul><small>Acordar criterios por impacto, urgencia y alcance con el equipo de soporte.</small></div>
          </div>
        </section>
        <section className="panel notes-panel">
          <div className="panel-heading"><div><h2>Notas de entrevistas</h2><p>Acuerdos, dudas abiertas y observaciones de soporte.</p></div></div>
          <label className="visually-hidden" htmlFor="interview-notes">Observaciones de entrevistas</label>
          <textarea id="interview-notes" rows="8" value={data.observations} onChange={(event) => setData((current) => ({ ...current, observations: event.target.value }))} placeholder="Ej.: ¿Qué campos son obligatorios para registrar un incidente? ¿Quién puede asignar o cerrar tickets? ¿Cómo se determina P1 vs. P2?" />
          <div className="form-actions"><span className="save-notice" role="status">{saved ? "Notas guardadas en este navegador." : "Se guardan localmente para este prototipo."}</span><button type="button" className="button-primary" onClick={save}><Save size={14} /> Guardar notas</button></div>
        </section>
      </div>
    </div>
  );
}
