import { Link, useLocation} from "react-router-dom";
function Navbar(){
    const location=useLocation();
    if (location.pathname ==="/login" || location.pathname ==="/register" ){
        return null;
    }
    return(
    <nav>
        <Link to="/">Accueil</Link>
        <Link to="/about">À propos</Link>
        <Link to="/leagues">Championnats</Link>
        <Link to="/clubs">Clubs</Link>
        <Link to="/matchs">Matchs</Link>
        <Link to="/players">Joueurs</Link>
        <Link to="/logout">Déconnexion</Link>
    </nav>
    )
    
}
export default Navbar