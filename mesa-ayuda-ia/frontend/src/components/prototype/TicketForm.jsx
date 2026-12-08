import { useState } from "react";
import { Plus, X } from "lucide-react";
import { catalogs } from "../../types/models";

const emptyForm = {
  subject: "", description: "", requester: "", email: "",
  category: catalogs.categories[0], type: catalogs.types[0],
  affectedSystem: catalogs.affectedSystems[0], priority: "P3",
};

export default function TicketForm({ onCreate, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  async function submit(event) {
    event.preventDefault();
    setError("");
    try {
      await onCreate(form);
      setForm(emptyForm);
    } catch (requestError) {
      setError(requestError.message || "No se pudo registrar el ticket.");
    }
  }

  return (
    <section className="panel ticket-form-panel">
      <div className="panel-heading"><div><h2>Registrar ticket · RF-01</h2><p>Los campos con * son obligatorios.</p></div><button type="button" className="icon-close" onClick={onCancel} aria-label="Cerrar formulario"><X size={18} /></button></div>
      <form className="ticket-form" onSubmit={submit}>
        <div className="form-grid">
          <label className="form-wide">Asunto *<input name="subject" value={form.subject} onChange={update} required maxLength={120} placeholder="Describe brevemente la necesidad" /></label>
          <label>Solicitante *<input name="requester" value={form.requester} onChange={update} required placeholder="Nombre y apellido" /></label>
          <label>Correo de contacto *<input type="email" name="email" value={form.email} onChange={update} required placeholder="persona@empresa.local" /></label>
          <label>Categoría<select name="category" value={form.category} onChange={update}>{catalogs.categories.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Tipo<select name="type" value={form.type} onChange={update}>{catalogs.types.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Sistema afectado<select name="affectedSystem" value={form.affectedSystem} onChange={update}>{catalogs.affectedSystems.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Prioridad inicial<select name="priority" value={form.priority} onChange={update}>{catalogs.priorities.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="form-wide">Descripción *<textarea name="description" value={form.description} onChange={update} required rows="3" maxLength={1000} placeholder="¿Qué ocurre, desde cuándo y a quién afecta?" /></label>
        </div>
        {error && <p className="inline-error" role="alert">{error}</p>}
        <div className="form-actions"><button type="button" className="button-secondary" onClick={onCancel}>Cancelar</button><button type="submit" className="button-primary"><Plus size={15} /> Crear ticket mock</button></div>
      </form>
    </section>
  );
}
