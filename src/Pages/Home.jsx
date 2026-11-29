import { useEffect } from "react"
import { useSelector,useDispatch } from "react-redux"
import { Link } from "react-router-dom"
import { fetchLeagues } from "../Redux/Actions/leagueActions"
import StatCard from "../Component/StatCard"
import MatchCard from "../Component/MatchCard"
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
    const upcomingMatch=matchs.filter((m)=>m.status==="À venir")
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
        <StatCard title="Championnats" value={leagues.length} linkTo="/leagues" />
        <StatCard title="Clubs" value={clubs.length} linkTo="/clubs" />
        <StatCard title="Matchs à venir" value={upcomingMatch.length} linkTo="/matchs" />
        <StatCard title="Joueurs" value={players.length} linkTo="/players" />

        <div className="stat-card">
          <h3 style={{ marginTop: 0, color: "#94a3b8", fontSize: "1rem" }}>Les 5 prochains matchs</h3>
          {upcomingMatch.slice(0, 5).map((match) => (
  <MatchCard
    key={match.id}
    match={match}
    clubs={clubs}
    leagues={leagues}
  />
))}
        </div>




      </div>
    </div>
  );
}
export default Home