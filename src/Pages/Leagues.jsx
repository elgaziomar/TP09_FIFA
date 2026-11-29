import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { fetchLeagues, deleteLeague } from "../Redux/Actions/leagueActions";
import FilterBar from "../Component/FilterBar";

function Leagues() {
  const leagues = useSelector((state) => state.leagues);
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [order, setOrder] = useState("asc");

  useEffect(() => {
    if (Array.isArray(leagues) && leagues.length === 0) {
      dispatch(fetchLeagues());
    }
  }, [dispatch, leagues]);

  const getSeasonLabel = (s) => {
    if (typeof s === "object" && s !== null) {
      return s.display_name || s.year || "";
    }
    return s || "";
  };

  const filteredLeagues = Array.isArray(leagues)
    ? leagues
        .filter(
          (l) =>
            (l.name && l.name.toLowerCase().includes(search.toLowerCase())) ||
            (l.country && l.country.toLowerCase().includes(search.toLowerCase()))
        )
        .sort((a, b) =>
          order === "asc"
            ? a.name.localeCompare(b.name)
            : b.name.localeCompare(a.name)
        )
    : [];

  return (
    <div>
      <div className="page-header">
        <h2>Liste des Championnats ({filteredLeagues.length})</h2>
        <Link to="/leagues/new" className="btn-add">
          + Ajouter
        </Link>
      </div>

      <FilterBar
        search={search}
        setSearch={setSearch}
        order={order}
        setOrder={setOrder}
        placeholder="Rechercher par nom ou pays..."
      />

      <div className="cards-grid">
        {filteredLeagues.map((league) => (
          <div key={league.id} className="league-card">
            <h3>{league.name}</h3>
            <p>Pays : {league.country}</p>
            <p>Saison : {getSeasonLabel(league.season)}</p>

            <div className="card-actions">
              <Link to={`/leagues/${league.id}`} className="btn-detail">
                Détails
              </Link>

              <Link to={`/leagues/edit/${league.id}`} className="btn-edit">
                Modifier
              </Link>

              <button
                className="btn-logout"
                style={{ cursor: "pointer" }}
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

export default Leagues;