import { useState} from "react";
import { useSelector, useDispatch } from "react-redux";
import {  addMatch, updateMatch, deleteMatch } from "../Redux/Actions/matchActions";
import FilterBar from "../Component/FilterBar";
import MatchCard from "../Component/MatchCard";

function Matchs() {
  const matchs = useSelector((state) => state.matchs);
  const clubs = useSelector((state) => state.clubs);
  const leagues = useSelector((state) => state.leagues);
  const dispatch = useDispatch();

  const [editId, setEditId] = useState(null);
  const [leagueId, setLeagueId] = useState("");
  const [homeClubId, setHomeClubId] = useState("");
  const [awayClubId, setAwayClubId] = useState("");
  const [date, setDate] = useState("");
  const [homeScore, setHomeScore] = useState("");
  const [awayScore, setAwayScore] = useState("");
  const [status, setStatus] = useState("À venir");

  const [search, setSearch] = useState("");
  const [order, setOrder] = useState("asc");
  const [selectedStatus, setSelectedStatus] = useState("");

  

  const handleSubmit = (e) => {
    e.preventDefault();
    const matchData = {
      leagueId,
      homeClubId,
      awayClubId,
      date,
      homeScore: homeScore === "" ? null : Number(homeScore),
      awayScore: awayScore === "" ? null : Number(awayScore),
      status,
    };

    if (editId) {
      dispatch(updateMatch({ id: editId, ...matchData }));
      setEditId(null);
    } else {
      dispatch(addMatch({ id: Date.now(), ...matchData }));
    }

    setLeagueId("");
    setHomeClubId("");
    setAwayClubId("");
    setDate("");
    setHomeScore("");
    setAwayScore("");
    setStatus("À venir");
  };

  const filteredMatchs = Array.isArray(matchs)
    ? matchs
        .filter((m) => {
          const home = Array.isArray(clubs)
            ? clubs.find((c) => String(c.id) === String(m.homeClubId))
            : null;
          const away = Array.isArray(clubs)
            ? clubs.find((c) => String(c.id) === String(m.awayClubId))
            : null;
          const matchName = `${home ? home.name : ""} ${away ? away.name : ""}`.toLowerCase();
          const byName = matchName.includes(search.toLowerCase());
          const byStatus = selectedStatus ? m.status === selectedStatus : true;
          return byName && byStatus;
        })
        .sort((a, b) =>
          order === "asc"
            ? String(a.date).localeCompare(String(b.date))
            : String(b.date).localeCompare(String(a.date))
        )
    : [];

  return (
    <div>
      <div className="page-header">
        <h2>Liste des Matchs ({filteredMatchs.length})</h2>
      </div>

      <form onSubmit={handleSubmit} className="form-card">
        <select value={leagueId} onChange={(e) => setLeagueId(e.target.value)} required>
          <option value="">Choisir un championnat</option>
          {Array.isArray(leagues) &&
            leagues.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
        </select>

        <select value={homeClubId} onChange={(e) => setHomeClubId(e.target.value)} required>
          <option value="">Club Domicile</option>
          {Array.isArray(clubs) &&
            clubs.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
        </select>

        <select value={awayClubId} onChange={(e) => setAwayClubId(e.target.value)} required>
          <option value="">Club Extérieur</option>
          {Array.isArray(clubs) &&
            clubs.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
        </select>

        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />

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

      <FilterBar
        search={search}
        setSearch={setSearch}
        order={order}
        setOrder={setOrder}
        placeholder="Rechercher un match..."
      >
        <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)}>
          <option value="">Tous les statuts</option>
          <option value="À venir">À venir</option>
          <option value="Terminé">Terminé</option>
        </select>
      </FilterBar>

      <div>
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