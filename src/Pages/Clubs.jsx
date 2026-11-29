import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { deleteClub } from "../Redux/Actions/clubActions";
import FilterBar from "../Component/FilterBar";

function Clubs() {
  const clubs = useSelector((state) => state.clubs);
  const leagues = useSelector((state) => state.leagues);
  const players = useSelector((state) => state.players);
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [order, setOrder] = useState("asc");
  const [selectedLeague, setSelectedLeague] = useState("");
  const [minPlayers, setMinPlayers] = useState("");

  const getPlayersCount = (clubId) => {
    if (!Array.isArray(players)) return 0;
    return players.filter((p) => String(p.clubId) === String(clubId)).length;
  };

  const filteredClubs = Array.isArray(clubs)
    ? clubs
        .filter((c) => {
          const byName =
            c.name.toLowerCase().includes(search.toLowerCase()) ||
            (c.city && c.city.toLowerCase().includes(search.toLowerCase()));
          const byLeague = selectedLeague
            ? String(c.leagueId) === String(selectedLeague)
            : true;
          const byPlayers =
            minPlayers !== ""
              ? getPlayersCount(c.id) >= Number(minPlayers)
              : true;
          return byName && byLeague && byPlayers;
        })
        .sort((a, b) =>
          order === "asc"
            ? a.name.localeCompare(b.name)
            : b.name.localeCompare(a.name),
        )
    : [];

  return (
    <div>
      <div className="page-header">
        <h2>Liste des Clubs ({clubs.length})</h2>
        <Link to="/addclub" className="btn-add">
          + Ajouter
        </Link>
      </div>

      <FilterBar
        search={search}
        setSearch={setSearch}
        order={order}
        setOrder={setOrder}
        placeholder="Rechercher un club ou une ville..."
      >
        <select
          value={selectedLeague}
          onChange={(e) => setSelectedLeague(e.target.value)}
        >
          <option value="">Tous les championnats</option>
          {Array.isArray(leagues) &&
            leagues.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
        </select>

        <input
          type="number"
          min="0"
          placeholder="Min joueurs..."
          value={minPlayers}
          onChange={(e) => setMinPlayers(e.target.value)}
        />
      </FilterBar>

      <div className="cards-grid">
        {filteredClubs.map((club) => {
          const league = Array.isArray(leagues)
            ? leagues.find((l) => String(l.id) === String(club.leagueId))
            : null;
          const playersCount = getPlayersCount(club.id);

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
                {club.logo && (
                  <img
                    src={club.logo}
                    alt={club.name}
                    className="club-logo-small"
                  />
                )}
                <h3>{club.name}</h3>
              </div>
              <p>Ville : {club.city}</p>
              <p>Championnat : {league ? league.name : club.leagueId}</p>
              <p>Joueurs : {playersCount}</p>

              <div className="card-actions">
                <Link to={`/clubs/${club.id}`} className="btn-detail">
                  Détails
                </Link>

                <Link to={`/clubs/${club.id}/edit`} className="btn-edit">
                  Modifier
                </Link>

                <button
                  className="btn-logout"
                  style={{ cursor: "pointer" }}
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

export default Clubs;
