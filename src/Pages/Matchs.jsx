import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { deleteMatch } from "../Redux/Actions/matchActions";
import FilterBar from "../Component/FilterBar";
import MatchCard from "../Component/MatchCard";

function Matchs() {
  const matchs = useSelector((state) => state.matchs);
  const clubs = useSelector((state) => state.clubs);
  const leagues = useSelector((state) => state.leagues);
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [order, setOrder] = useState("asc");
  const [selectedStatus, setSelectedStatus] = useState("");

  const filteredMatchs = Array.isArray(matchs)
    ? matchs
        .filter((m) => {
          const home = Array.isArray(clubs)
            ? clubs.find((c) => String(c.id) === String(m.homeClubId))
            : null;
          const away = Array.isArray(clubs)
            ? clubs.find((c) => String(c.id) === String(m.awayClubId))
            : null;
          const matchName =
            `${home ? home.name : ""} ${away ? away.name : ""}`.toLowerCase();
          const byName = matchName.includes(search.toLowerCase());
          const byStatus = selectedStatus ? m.status === selectedStatus : true;
          return byName && byStatus;
        })
        .sort((a, b) =>
          order === "asc"
            ? String(a.date).localeCompare(String(b.date))
            : String(b.date).localeCompare(String(a.date)),
        )
    : [];

  return (
    <div>
      <div className="page-header">
        <h2>Liste des Matchs ({matchs.length})</h2>
        <Link to="/addMatch" className="btn-add">
          + Ajouter
        </Link>
      </div>

      <FilterBar
        search={search}
        setSearch={setSearch}
        order={order}
        setOrder={setOrder}
        placeholder="Rechercher un match..."
      >
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
        >
          <option value="">Tous les statuts</option>
          <option value="À venir">À venir</option>
          <option value="Terminé">Terminé</option>
        </select>
      </FilterBar>

      <div className="matches-grid">
        {filteredMatchs.map((match) => (
          <MatchCard
            key={match.id}
            match={match}
            clubs={clubs}
            leagues={leagues}
            onDelete={(id) => dispatch(deleteMatch(id))}
            showActions={true}
          />
        ))}
      </div>
    </div>
  );
}

export default Matchs;
