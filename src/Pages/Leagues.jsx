import { useState,useEffect } from "react"
import { useSelector,useDispatch } from "react-redux"
import { fetchLeagues,addLeague,updateLeague,deleteLeague } from "../Redux/Actions/leagueActions"
function Leagues(){
    const [name,setName]=useState("")
    const [editId,setEditId]=useState(null)
    const dispatch=useDispatch()
    const leagues=useSelector((state)=>state.leagues)
useEffect(()=>{
        if(leagues.length===0){
            dispatch(fetchLeagues())
        }
    },[dispatch,leagues.length])
        const handleSubmit=(e)=>{
        e.preventDefault()
        if (editId){
            dispatch(updateLeague({id:editId,name}))
            setEditId(null)
        }else{
            dispatch(addLeague({id:Date.now(),name}))
        }
        setName("")
    }
   return (
    <div>
      <div className="page-header">
        <h2>Liste des Championnats</h2>
      </div>

      <form onSubmit={handleSubmit} className="form-card">
        <input
          type="text"
          placeholder="Nom du championnat"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit" className="btn-add" style={{ width: "100%" }}>
          {editId ? "Modifier" : "Ajouter"}
        </button>
      </form>

      <div className="cards-grid">
        {Array.isArray(leagues) &&
          leagues.map((league) => (
            <div key={league.id} className="league-card">
              <h3 style={{ margin: "0 0 12px 0" }}>🏆 {league.name}</h3>

              <div className="card-actions">
                <button
                  className="btn-edit"
                  style={{ border: "none", cursor: "pointer" }}
                  onClick={() => {
                    setEditId(league.id);
                    setName(league.name);
                  }}
                >
                  Modifier
                </button>

                <button
                  className="btn-logout"
                  style={{ flex: 1, cursor: "pointer" }}
                  onClick={() => dispatch(deleteLeague(league.id))}
                >
                  Supprimer
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
export default Leagues