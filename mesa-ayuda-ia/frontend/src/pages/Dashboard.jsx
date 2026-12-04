import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  Headphones,
  RefreshCw,
  TicketCheck,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import RecentActivity from "../components/RecentActivity";
import StatCard from "../components/StatCard";
import { fetchDashboardStats } from "../services/api";

const statusLabels = { open: "Abiertos", in_progress: "En proceso", resolved: "Resueltos", pending: "Pendientes" };
const priorityLabels = { urgent: "Urgente", high: "Alta", medium: "Media", low: "Baja" };
const statusColors = ["#4c7cf3", "#f0a43a", "#35ad7b", "#94a3b8"];
const priorityColors = ["#ec6b69", "#f0a43a", "#4c7cf3", "#35ad7b"];
const formatTooltip = (value) => [`${value} tickets`, "Cantidad"];

function LoadingDashboard() {
  return <div className="state-card"><span className="spinner" /><strong>Cargando dashboard</strong><span>Estamos obteniendo las estadísticas más recientes.</span></div>;
}

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadStats = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setStats(await fetchDashboardStats());
    } catch (requestError) {
      setError(
        requestError.response?.data?.detail ||
          "No se pudieron cargar las estadísticas. Comprueba que el backend esté disponible.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadStats(); }, [loadStats]);

  if (loading && !stats) return <LoadingDashboard />;

  return (
    <div className="dashboard-content">
      <div className="welcome-row">
        <div>
          <p className="welcome-kicker">VISTA GENERAL</p>
          <h2>Hola, Administrador <span>✦</span></h2>
          <p className="welcome-copy">Aquí tienes el resumen de actividad de tu mesa de ayuda.</p>
        </div>
        <button type="button" className="refresh-button" onClick={loadStats} disabled={loading}>
          <RefreshCw size={16} className={loading ? "spin" : ""} />
          {loading ? "Actualizando..." : "Actualizar datos"}
        </button>
      </div>

      {error && (
        <div className="error-banner" role="alert">
          <AlertCircle size={18} /><span>{error}</span>
          <button type="button" onClick={loadStats}>Reintentar</button>
        </div>
      )}

      {stats && (
        <>
          {stats.total_tickets === 0 ? (
            <div className="empty-dashboard"><TicketCheck size={25} /><div><strong>Aún no hay tickets</strong><span>Cuando haya datos disponibles, las estadísticas aparecerán aquí.</span></div></div>
          ) : (
            <>
              <section className="stats-grid" aria-label="Estadísticas principales">
                <StatCard title="Total de tickets" value={stats.total_tickets} icon={Headphones} tone="blue" caption="Registrados en el sistema" />
                <StatCard title="Tickets abiertos" value={stats.open_tickets} icon={AlertCircle} tone="amber" caption="Requieren atención" />
                <StatCard title="En proceso" value={stats.in_progress_tickets} icon={Clock3} tone="violet" caption="En seguimiento" />
                <StatCard title="Tickets resueltos" value={stats.resolved_tickets} icon={CheckCircle2} tone="green" caption="Completados" />
              </section>

              <section className="charts-grid" aria-label="Gráficos de tickets">
                <article className="panel chart-panel status-chart-panel">
                  <div className="panel-heading"><div><h2>Tickets por estado</h2><p>Distribución actual de solicitudes</p></div><span className="chart-total">{stats.total_tickets} <small>total</small></span></div>
                  <div className="status-chart-body">
                    <div className="donut-wrap">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={stats.tickets_by_status} dataKey="value" nameKey="name" innerRadius="68%" outerRadius="88%" paddingAngle={3} stroke="none">
                            {stats.tickets_by_status.map((entry, index) => <Cell key={entry.name} fill={statusColors[index % statusColors.length]} />)}
                          </Pie>
                          <Tooltip formatter={formatTooltip} />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="donut-center"><strong>{stats.total_tickets}</strong><span>tickets</span></div>
                    </div>
                    <div className="legend-list">
                      {stats.tickets_by_status.map((item, index) => (
                        <div className="legend-item" key={item.name}><span className="legend-dot" style={{ backgroundColor: statusColors[index % statusColors.length] }} /><span>{statusLabels[item.name] || item.name}</span><strong>{item.value}</strong></div>
                      ))}
                    </div>
                  </div>
                </article>

                <article className="panel chart-panel priority-chart-panel">
                  <div className="panel-heading"><div><h2>Tickets por prioridad</h2><p>Nivel de atención requerido</p></div></div>
                  <div className="priority-chart">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={stats.tickets_by_priority.map((item) => ({ ...item, label: priorityLabels[item.name] || item.name }))} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                        <CartesianGrid stroke="#edf0f5" vertical={false} />
                        <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: "#8290a5", fontSize: 12 }} dy={10} />
                        <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: "#8290a5", fontSize: 11 }} />
                        <Tooltip formatter={formatTooltip} cursor={{ fill: "#f6f8fc" }} />
                        <Bar dataKey="value" name="Tickets" radius={[5, 5, 0, 0]} maxBarSize={38}>
                          {stats.tickets_by_priority.map((item, index) => <Cell key={item.name} fill={priorityColors[index % priorityColors.length]} />)}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </article>

                <article className="panel chart-panel weekly-chart-panel">
                  <div className="panel-heading"><div><h2>Tickets creados</h2><p>Actividad de los últimos siete días</p></div><span className="weekly-badge">Últimos 7 días</span></div>
                  <div className="weekly-chart">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={stats.tickets_created_last_seven_days} margin={{ top: 12, right: 8, left: -20, bottom: 0 }}>
                        <CartesianGrid stroke="#edf0f5" vertical={false} />
                        <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: "#8290a5", fontSize: 11 }} dy={10} />
                        <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: "#8290a5", fontSize: 11 }} />
                        <Tooltip formatter={formatTooltip} cursor={{ fill: "#f6f8fc" }} />
                        <Bar dataKey="total" name="Tickets" fill="#4c7cf3" radius={[5, 5, 0, 0]} maxBarSize={42} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </article>
              </section>
            </>
          )}
          <RecentActivity items={stats.recent_activity} />
        </>
      )}
    </div>
  );
}
