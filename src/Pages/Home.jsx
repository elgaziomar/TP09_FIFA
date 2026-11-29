import { useEffect } from "react"
import { useSelector,useDispatch } from "react-redux"
import { Link } from "react-router-dom"
import { fetchLeagues } from "../Redux/Actions/leagueActions"
function Home(){
    const dispatch=useDispatch()
    const matchs=useSelector((state)=>state.matchs)
    const clubs=useSelector((state)=>state.clubs)
    const leagues=useSelector((state)=>state.leagues)
    const players=useSelector((state)=>state.players)
    useEffect(()=>{
        if(leagues.length===0){
            dispatch(fetchLeagues())
        }
    },[dispatch,leagues.length])
   return (
    <div>
      <div style={{ textAlign: "center", marginBottom: "28px" }}>
        <h2 style={{ fontSize: "1.9rem", marginBottom: "8px" }}>
          Bienvenue sur <span style={{ color: "#00e676" }}>FIFA Manager</span>
        </h2>
        <p style={{ color: "#94a3b8", margin: 0 }}>
          Application de gestion des championnats, clubs, joueurs et matchs.
        </p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3 style={{ marginTop: 0, color: "#94a3b8", fontSize: "1rem" }}>Championnats</h3>
          <p style={{ fontSize: "1.4rem", fontWeight: "800", color: "#00e676", margin: "12px 0" }}>
            {Array.isArray(leagues) ? leagues.length : 0} Championnats
          </p>
          <Link to="./leagues" className="btn-detail" style={{ display: "inline-block" }}>
            Voir plus
          </Link>
        </div>

        <div className="stat-card">
          <h3 style={{ marginTop: 0, color: "#94a3b8", fontSize: "1rem" }}>Clubs</h3>
          <p style={{ fontSize: "1.4rem", fontWeight: "800", color: "#00e676", margin: "12px 0" }}>
            {clubs.length} clubs
          </p>
          <Link to="./clubs" className="btn-detail" style={{ display: "inline-block" }}>
            Voir plus
          </Link>
        </div>

        <div className="stat-card">
          <h3 style={{ marginTop: 0, color: "#94a3b8", fontSize: "1rem" }}>Joueurs</h3>
          <p style={{ fontSize: "1.4rem", fontWeight: "800", color: "#fbbf24", margin: "12px 0" }}>
            {players.length} joueurs
          </p>
          <Link to="./players" className="btn-detail" style={{ display: "inline-block" }}>
            Voir plus
          </Link>
        </div>

        <div className="stat-card">
          <h3 style={{ marginTop: 0, color: "#94a3b8", fontSize: "1rem" }}>Matchs</h3>
          <p style={{ fontSize: "1.4rem", fontWeight: "800", color: "#00e676", margin: "12px 0" }}>
            {matchs.length} matchs
          </p>
          <Link to="./matchs" className="btn-detail" style={{ display: "inline-block" }}>
            Voir plus
          </Link>
        </div>
      </div>
    </div>
  );
}
export default Home