import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { deleteClub } from "../Redux/Actions/clubActions";
import FilterBar from "../Component/FilterBar";
import ClubCard from "../Component/ClubCard";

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
        <h2>
          Clubs <span className="count">{clubs.length}</span>
        </h2>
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
            <ClubCard
              key={club.id}
              club={club}
              league={league}
              playersCount={playersCount}
              showActions={true}
              onDelete={(id) => dispatch(deleteClub(id))}
            />
          );
        })}
      </div>
    </div>
  );
}

export default Clubs;
