import { useState } from "react"
import { useSelector,useDispatch } from "react-redux"
import { addPlayer,updatePlayer,deletePlayer } from "../Redux/Actions/playerActions"
function Player(){
    const [name,setName]=useState("")
    const [position,setPosition]=useState("")
    const [age,setAge]=useState("")
    const [clubId,setClubId]=useState("")
    const [editId,setEditId]=useState(null)
    const dispatch=useDispatch()
    const players=useSelector((state)=>state.players)
    const clubs=useSelector((state)=>state.clubs)
   
    const handleSubmit=(e)=>{
        e.preventDefault()
        if (editId){
            dispatch(updatePlayer({id:editId,name,position,age,clubId}))
            setEditId(null)
        }else{
            dispatch(addPlayer({id:Date.now(),name,position,age,clubId}))
        }
        setName("")
        setPosition("")
        setAge("")
        setClubId("")
    }
    return (
    <div>
      <div className="page-header">
        <h2>Liste des Joueurs ({players.length})</h2>
      </div>

      <form onSubmit={handleSubmit} className="form-card">
        <h3 style={{ marginTop: 0, marginBottom: "16px" }}>
          {editId ? "Modifier un Joueur" : "Ajouter un Joueur"}
        </h3>

        <input
          type="text"
          placeholder="Nom du Joueur"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Poste (Attaquant, Milieu...)"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
        />

        <input
          type="number"
          placeholder="Âge"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <select value={clubId} onChange={(e) => setClubId(e.target.value)}>
          <option value="">Choisir un club</option>
          {Array.isArray(clubs) &&
            clubs.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
        </select>

        <button type="submit" className="btn-add" style={{ width: "100%" }}>
          {editId ? "Modifier" : "Ajouter"}
        </button>
      </form>

      <div className="cards-grid">
        {players.map((player) => {
          const club = Array.isArray(clubs)
            ? clubs.find((c) => String(c.id) === String(player.clubId))
            : null;

          return (
            <div key={player.id} className="player-card">
              <div className="player-badge">
                <span className="player-number">#{player.number || "—"}</span>
                <span className="player-pos">
                  {player.position ? player.position.slice(0, 3) : "JOU"}
                </span>
              </div>

              <img
                src={player.photo || "/images/players/haaland.jpeg"}
                alt={player.name}
                className="player-avatar"
              />

              <h3 style={{ margin: "6px 0" }}>{player.name}</h3>
              <p style={{ color: "#94a3b8", margin: "4px 0 10px", fontSize: "0.9rem" }}>
                {player.position} • {player.age} ans
              </p>

              <span className="badge badge-green">
                {club ? club.name : player.clubId}
              </span>

              <div className="card-actions">
                <button
                  className="btn-edit"
                  style={{ border: "none", cursor: "pointer" }}
                  onClick={() => {
                    setEditId(player.id);
                    setName(player.name);
                    setPosition(player.position);
                    setAge(player.age);
                    setClubId(player.clubId);
                  }}
                >
                  Modifier
                </button>

                <button
                  className="btn-logout"
                  style={{ flex: 1, cursor: "pointer" }}
                  onClick={() => dispatch(deletePlayer(player.id))}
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
export default Player