import { useState,useEffect} from "react"
import { useSelector,useDispatch } from "react-redux"
import { addMatch,updateMatch,deleteMatch } from "../Redux/Actions/matchActions"
import { fetchLeagues } from "../Redux/Actions/leagueActions"
function Matchs(){
    const [leagueId,setLeagueId]=useState("")
    const [homeClubId,setHomeClubId]=useState("")
    const [awayClubId,setAwayClubId]=useState("")
    const [date,setDate]=useState("")
    const [homeScore,setHomeScore]=useState("")
    const [awayScore,setAwayScore]=useState("")
    const [status,setStatus]=useState("À venir")
    const [editId,setEditId]=useState(null)
    const dispatch=useDispatch()
    const matchs=useSelector((state)=>state.matchs)
    const clubs=useSelector((state)=>state.clubs)
    const leagues=useSelector((state)=>state.leagues)

    useEffect(()=>{
        if(leagues.length===0){
            dispatch(fetchLeagues())
        }
    },[dispatch,leagues.length])
   
    const handleSubmit=(e)=>{
        e.preventDefault()
        const matchdata={id:editId ? editId : Date.now(),leagueId,homeClubId,awayClubId,date,
            homeScore : homeScore ===""? null : Number(homeScore),
            awayScore : awayScore ===""? null : Number(awayScore),status}

        if (editId){
            dispatch(updateMatch(matchdata))
            setEditId(null)
        }else{
            dispatch(addMatch(matchdata))
        }
        setLeagueId("")
        setHomeClubId("")
        setAwayScore("")
        setDate("")
        setHomeScore("")
        setAwayScore("")
        setStatus("À venir")
    }
    return (
    <div>
      <div className="page-header">
        <h2>Liste des Matchs</h2>
      </div>

      <form onSubmit={handleSubmit} className="form-card">
        <select value={leagueId} onChange={(e) => setLeagueId(e.target.value)}>
          <option value="">Choisir un championnat</option>
          {Array.isArray(leagues) &&
            leagues.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
        </select>

        <select value={homeClubId} onChange={(e) => setHomeClubId(e.target.value)}>
          <option value="">Club Domicile</option>
          {Array.isArray(clubs) &&
            clubs.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
        </select>

        <select value={awayClubId} onChange={(e) => setAwayClubId(e.target.value)}>
          <option value="">Club Extérieur</option>
          {Array.isArray(clubs) &&
            clubs.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="number"
          placeholder="Score Domicile"
          value={homeScore}
          onChange={(e) => setHomeScore(e.target.value)}
        />

        <input
          type="number"
          placeholder="Score Extérieur"
          value={awayScore}
          onChange={(e) => setAwayScore(e.target.value)}
        />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="À venir">À venir</option>
          <option value="Terminé">Terminé</option>
        </select>

        <button type="submit" className="btn-add" style={{ width: "100%" }}>
          {editId ? "Modifier" : "Ajouter"}
        </button>
      </form>

      <div>
        {matchs.map((match) => {
          const homeClub = clubs.find(
            (c) => String(c.id) === String(match.homeClubId)
          );
          const awayClub = clubs.find(
            (c) => String(c.id) === String(match.awayClubId)
          );
          const League = Array.isArray(leagues)
            ? leagues.find((l) => String(l.id) === String(match.leagueId))
            : null;

          return (
            <div
              key={match.id}
              className="match-card"
              style={{ flexWrap: "wrap", gap: "16px" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
                <div className="match-team">
                  {homeClub && homeClub.logo && (
                    <img src={homeClub.logo} alt={homeClub.name} />
                  )}
                  <span>{homeClub ? homeClub.name : match.homeClubId}</span>
                </div>

                <div className="match-score">
                  {match.homeScore !== null && match.awayScore !== null
                    ? `${match.homeScore}-${match.awayScore}`
                    : "Non"}
                </div>

                <div className="match-team">
                  {awayClub && awayClub.logo && (
                    <img src={awayClub.logo} alt={awayClub.name} />
                  )}
                  <span>{awayClub ? awayClub.name : match.awayClubId}</span>
                </div>
              </div>

              <div style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
                <p style={{ margin: "2px 0" }}>
                  Championnat :{" "}
                  <strong style={{ color: "#f8fafc" }}>
                    {League ? League.name : match.leagueId}
                  </strong>
                </p>
                <p style={{ margin: "2px 0" }}>Date : {match.date}</p>
                <span
                  className={
                    match.status === "Terminé"
                      ? "badge badge-green"
                      : "badge badge-gold"
                  }
                >
                  {match.status}
                </span>
              </div>

              <div className="card-actions" style={{ marginTop: 0 }}>
                <button
                  className="btn-edit"
                  style={{ border: "none", cursor: "pointer" }}
                  onClick={() => {
                    setEditId(match.id);
                    setLeagueId(match.leagueId);
                    setHomeClubId(match.homeClubId);
                    setAwayClubId(match.awayClubId);
                    setDate(match.date);
                    setHomeScore(match.homeScore);
                    setAwayScore(match.awayScore);
                    setStatus(match.status);
                  }}
                >
                  Modifier
                </button>

                <button
                  className="btn-logout"
                  style={{ cursor: "pointer" }}
                  onClick={() => dispatch(deleteMatch(match.id))}
                >
                  Supprimer
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export default Matchs