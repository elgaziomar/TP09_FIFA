import { Link, NavLink, useLocation } from "react-router-dom";
import Icon from "./Icons";

const tabs = [
  { to: "/", label: "Accueil", icon: "home", end: true },
  { to: "/matchs", label: "Matchs", icon: "calendar" },
  { to: "/leagues", label: "Championnats", short: "Ligues", icon: "trophy" },
  { to: "/clubs", label: "Clubs", icon: "shield" },
  { to: "/players", label: "Joueurs", icon: "user" },
];

const tabClass =
  (base) =>
  ({ isActive }) =>
    isActive ? `${base} active` : base;

function Navbar() {
  const location = useLocation();
  if (location.pathname === "/login" || location.pathname === "/register") {
    return null;
  }
  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/" className="brand" aria-label="FIFA 26, accueil">
            <span className="brand-mark">
              <Icon name="ball" />
            </span>
            <span>
              FIFA <b>26</b>
            </span>
          </Link>

          <nav className="nav-tabs" aria-label="Navigation principale">
            {tabs.map((t) => (
              <NavLink
                key={t.to}
                to={t.to}
                end={t.end}
                className={tabClass("nav-tab")}
              >
                {t.label}
              </NavLink>
            ))}
          </nav>

          <div className="topbar-actions">
            <Link to="/about" className="icon-link" aria-label="À propos">
              <Icon name="info" />
            </Link>
            <Link to="/logout" className="btn-logout">
              Déconnexion
            </Link>
          </div>
        </div>
      </header>

      <nav className="tabbar" aria-label="Navigation mobile">
        {tabs.map((t) => (
          <NavLink
            key={t.to}
            to={t.to}
            end={t.end}
            className={tabClass("tabbar-item")}
          >
            <Icon name={t.icon} />
            {t.short || t.label}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
export default Navbar;
