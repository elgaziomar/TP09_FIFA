import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addClub, updateClub, deleteClub } from "../Redux/Actions/clubActions";
import { fetchLeagues } from "../Redux/Actions/leagueActions";
function Clubs() {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [leagueId, setLeagueId] = useState("");
  const [editId, setEditId] = useState(null);
  const dispatch = useDispatch();
  const clubs = useSelector((state) => state.clubs);
  const leagues = useSelector((state) => state.leagues);
  useEffect(() => {
    if (leagues.length === 0) {
      dispatch(fetchLeagues());
    }
  }, [dispatch, leagues.length]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      dispatch(updateClub({ id: editId, name, country, leagueId }));
      setEditId(null);
    } else {
      dispatch(addClub({ id: Date.now(), name, country, leagueId }));
    }
    setName("");
    setCountry("");
    setLeagueId("");
  };
  return (
    <div>
      <div className="page-header">
        <h2>Liste des Clubs ({clubs.length})</h2>
      </div>

      <form onSubmit={handleSubmit} className="form-card">
        <h3 style={{ marginTop: 0, marginBottom: "16px" }}>
          {editId ? "Modifier un Club" : "Ajouter un Club"}
        </h3>

        <input
          type="text"
          placeholder="Nom du Club"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Pays"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        />

        <select value={leagueId} onChange={(e) => setLeagueId(e.target.value)}>
          <option value="">Choisir un championnat</option>
          {Array.isArray(leagues) &&
            leagues.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
        </select>

        <button type="submit" className="btn-add" style={{ width: "100%" }}>
          {editId ? "Modifier" : "Ajouter"}
        </button>
      </form>

      <div className="cards-grid">
        {clubs.map((club) => {
          const league = Array.isArray(leagues)
            ? leagues.find((l) => String(l.id) === String(club.leagueId))
            : null;

          return (
            <div
              key={club.id}
              className="club-card"
              style={{ "--club-color": club.color }}
            >
              {club.logo && (
                <div
                  className="club-card-bg"
                  style={{ backgroundImage: `url(${club.logo})` }}
                />
              )}

              <div className="club-header">
                <img
                  src={club.logo || "/images/clubs/city.svg"}
                  alt={club.name}
                  className="club-logo-small"
                />
                <div>
                  <h3 style={{ margin: 0 }}>{club.name}</h3>
                  <small style={{ color: "#94a3b8" }}>{club.country}</small>
                </div>
              </div>

              <p style={{ position: "relative", zIndex: 2, margin: "8px 0" }}>
                <span className="badge badge-green">
                  {league ? league.name : club.leagueId}
                </span>
              </p>

              <div className="card-actions">
                <button
                  className="btn-edit"
                  style={{ border: "none", cursor: "pointer" }}
                  onClick={() => {
                    setEditId(club.id);
                    setName(club.name);
                    setCountry(club.country);
                    setLeagueId(club.leagueId);
                  }}
                >
                  Modifier
                </button>

                <button
                  className="btn-logout"
                  style={{ flex: 1, cursor: "pointer" }}
                  onClick={() => dispatch(deleteClub(club.id))}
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
export default Clubs
