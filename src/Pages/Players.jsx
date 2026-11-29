import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { deletePlayer } from "../Redux/Actions/playerActions";
import FilterBar from "../Component/FilterBar";
import PlayerCard from "../Component/PlayerCard";

function Players() {
  const players = useSelector((state) => state.players);
  const clubs = useSelector((state) => state.clubs);
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [order, setOrder] = useState("asc");
  const [selectedClub, setSelectedClub] = useState("");
  const [selectedPosition, setSelectedPosition] = useState("");

  const filteredPlayers = Array.isArray(players)
    ? players
        .filter((p) => {
          const byName =
            p.name && p.name.toLowerCase().includes(search.toLowerCase());
          const byClub = selectedClub
            ? String(p.clubId) === String(selectedClub)
            : true;
          const byPos = selectedPosition
            ? p.position === selectedPosition
            : true;
          return byName && byClub && byPos;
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
          Joueurs <span className="count">{players.length}</span>
        </h2>
        <Link to="/addplayer" className="btn-add">
          + Ajouter
        </Link>
      </div>

      <FilterBar
        search={search}
        setSearch={setSearch}
        order={order}
        setOrder={setOrder}
        placeholder="Rechercher un joueur..."
      >
        <select
          value={selectedClub}
          onChange={(e) => setSelectedClub(e.target.value)}
        >
          <option value="">Tous les clubs</option>
          {Array.isArray(clubs) &&
            clubs.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
        </select>

        <select
          value={selectedPosition}
          onChange={(e) => setSelectedPosition(e.target.value)}
        >
          <option value="">Tous les postes</option>
          <option value="Gardien">Gardien</option>
          <option value="Défenseur">Défenseur</option>
          <option value="Milieu">Milieu</option>
          <option value="Attaquant">Attaquant</option>
        </select>
      </FilterBar>

      <div className="cards-grid">
        {filteredPlayers.map((player) => {
          const club = Array.isArray(clubs)
            ? clubs.find((c) => String(c.id) === String(player.clubId))
            : null;

          return (
            <PlayerCard
              key={player.id}
              player={player}
              clubName={club ? club.name : "Sans club"}
              onDelete={(playerId) => dispatch(deletePlayer(playerId))}
            />
          );
        })}
      </div>
    </div>
  );
}

export default Players;
