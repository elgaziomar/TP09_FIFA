import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { deleteLeague } from "../Redux/Actions/leagueActions";
import FilterBar from "../Component/FilterBar";
import Icon from "../Component/Icons";

function Leagues() {
  const leagues = useSelector((state) => state.leagues);
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [order, setOrder] = useState("asc");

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
            (l.country &&
              l.country.toLowerCase().includes(search.toLowerCase())),
        )
        .sort((a, b) =>
          order === "asc"
            ? a.name.localeCompare(b.name)
            : b.name.localeCompare(a.name),
        )
    : [];

  return (
    <div>
      <div className="page-header">
        <h2>
          Championnats <span className="count">{leagues.length}</span>
        </h2>
        <Link to="/addLeague" className="btn-add">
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
            <div className="league-top">
              <span className="league-glyph">
                <Icon name="trophy" />
              </span>
              <h3>
                <Link to={`/leagues/${league.id}`} className="stretched">
                  {league.name}
                </Link>
              </h3>
            </div>
            <div className="card-meta">
              <span>{league.country}</span>
              <span>Saison {getSeasonLabel(league.season)}</span>
            </div>

            <div className="card-actions">
              <Link to={`/leagues/${league.id}/edit`} className="btn-edit">
                Modifier
              </Link>

              <button
                type="button"
                className="btn-logout"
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
