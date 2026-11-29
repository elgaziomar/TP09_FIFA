import { Link, useLocation} from "react-router-dom";
import { useDispatch } from "react-redux";
import {logoutUser} from "../Redux/Actions/authActions"
function Navbar(){
    const location=useLocation();
    const dispatch=useDispatch();
    if (location.pathname ==="/login" || location.pathname ==="/register" ){
        return null;
    }
    return(
    <nav className="navbar">
        <Link to="/" className="nav-link" style={{fontSize:"1.2rem",fontWeight:"800",color:"#00e676"}}>⚽ FIFA 26</Link>
        <div className="nav-links">
            <Link to="/" className="nav-link">Acceuil</Link>
            <Link to="/about" className="nav-link">À propos</Link>
            <Link to="/leagues" className="nav-link">Championnats</Link>
            <Link to="/clubs" className="nav-link">Clubs</Link>
            <Link to="/matchs" className="nav-link">Matchs</Link>
            <Link to="/players" className="nav-link">Joueurs</Link>
            <Link to="/login" className="btn-logout" onClick={()=>dispatch(logoutUser())}>Déconnexion</Link>
        </div>
    </nav>
    )
    
}
export default Navbar