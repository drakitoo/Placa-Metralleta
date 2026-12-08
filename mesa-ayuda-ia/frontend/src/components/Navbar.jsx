import { useEffect, useState } from "react";
import { Bell, ChevronDown, Moon, Search, Sun } from "lucide-react";
import { useLocation } from "react-router-dom";
import { applyTheme, getTheme } from "../services/theme";

export default function Navbar() {
  const { pathname } = useLocation();
  const isPrototype = pathname.startsWith("/prototipo");
  const [theme, setTheme] = useState(getTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const themeLabel = theme === "dark" ? "Modo claro" : "Modo oscuro";

  return (
    <header className="topbar">
      <div className="topbar-title">
        <span className="eyebrow">ESPACIO DE TRABAJO</span>
        <h1>{isPrototype ? "Prototipo de validación" : "Dashboard"}</h1>
      </div>
      <div className="topbar-actions">
        <div className="search-box">
          <Search size={17} />
          <input aria-label="Buscar" placeholder="Buscar..." disabled />
          <kbd>⌘ K</kbd>
        </div>
        <button
          type="button"
          className="theme-toggle"
          title={themeLabel}
          aria-label={themeLabel}
          aria-pressed={theme === "dark"}
          onClick={() => setTheme((currentTheme) => currentTheme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          <span>{themeLabel}</span>
        </button>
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
