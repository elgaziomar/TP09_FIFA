import { Link, useLocation } from "react-router-dom";
function Navbar() {
  const location = useLocation();
  if (location.pathname === "/login" || location.pathname === "/register") {
    return null;
  }
  return (
    <nav className="navbar">
      <div className="nav-links">
        <Link
          to="/"
          className="nav-link"
          style={{ fontSize: "1.2rem", fontWeight: "800", color: "#00e676" }}
        >
          ⚽ FIFA 26
        </Link>
        <Link to="/about" className="nav-link">
          À propos
        </Link>
        <Link to="/leagues" className="nav-link">
          Championnats
        </Link>
        <Link to="/clubs" className="nav-link">
          Clubs
        </Link>
        <Link to="/matchs" className="nav-link">
          Matchs
        </Link>
        <Link to="/players" className="nav-link">
          Joueurs
        </Link>
      </div>
      <Link to="/logout" className="btn-logout">
        Déconnexion
      </Link>
    </nav>
  );
}
export default Navbar;
