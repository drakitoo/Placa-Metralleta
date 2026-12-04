import { Bell, ChevronDown, Search } from "lucide-react";

export default function Navbar() {
  return (
    <header className="topbar">
      <div className="topbar-title">
        <span className="eyebrow">ESPACIO DE TRABAJO</span>
        <h1>Dashboard</h1>
      </div>
      <div className="topbar-actions">
        <div className="search-box">
          <Search size={17} />
          <input aria-label="Buscar" placeholder="Buscar..." disabled />
          <kbd>⌘ K</kbd>
        </div>
        <div className="icon-button notification-button" aria-hidden="true">
          <Bell size={19} />
          <span className="notification-dot" />
        </div>
        <div className="user-profile">
          <div className="avatar">AD</div>
          <div className="user-details"><strong>Administrador</strong><span>Administrador</span></div>
          <ChevronDown size={16} className="profile-chevron" />
        </div>
      </div>
    </header>
  );
}
