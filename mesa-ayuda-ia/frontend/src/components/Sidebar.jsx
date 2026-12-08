import {
  BookOpen,
  LayoutDashboard,
  LifeBuoy,
  Settings,
  Users,
  ChartNoAxesColumn,
  ClipboardCheck,
  Headset,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const futureItems = [
  { label: "Tickets", icon: LifeBuoy },
  { label: "Base de conocimientos", icon: BookOpen },
  { label: "Usuarios", icon: Users },
  { label: "Reportes", icon: ChartNoAxesColumn },
  { label: "Configuración", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark"><Headset size={21} strokeWidth={2} /></div>
        <div className="brand-copy">
          <strong>Mesa de Ayuda</strong>
          <span>SERVICIO Y SOPORTE TI</span>
        </div>
      </div>

      <div className="nav-section-label">ESPACIO DE TRABAJO</div>
      <nav className="side-nav" aria-label="Navegación principal">
        <NavLink to="/" end className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}>
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/prototipo" className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}>
          <ClipboardCheck size={18} />
          <span>Prototipo Semana 1</span>
        </NavLink>
        {futureItems.map(({ label, icon: Icon }) => (
          <div className="nav-item disabled" key={label} aria-disabled="true" title="Próximamente">
            <Icon size={18} />
            <span>{label}</span>
            <span className="coming-soon">Próx.</span>
          </div>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-help-icon"><LifeBuoy size={19} /></div>
        <div>
          <strong>Centro de soporte</strong>
          <span>Estamos para ayudarte</span>
        </div>
      </div>
    </aside>
  );
}
