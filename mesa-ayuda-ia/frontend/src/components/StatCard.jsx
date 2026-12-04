export default function StatCard({ title, value, icon: Icon, tone, caption }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon size={20} strokeWidth={2} /></div>
      <div className="stat-label">{title}</div>
      <div className="stat-value">{value.toLocaleString("es-ES")}</div>
      <div className="stat-foot">
        <span className="stat-caption">{caption}</span>
      </div>
    </article>
  );
}
