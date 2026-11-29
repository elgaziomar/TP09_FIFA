import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import StatCard from "../Component/StatCard";
import MatchCard from "../Component/MatchCard";
function Home() {
  const matchs = useSelector((state) => state.matchs);
  const clubs = useSelector((state) => state.clubs);
  const leagues = useSelector((state) => state.leagues);
  const players = useSelector((state) => state.players);
  const upcomingMatch = matchs
    .filter((m) => m.status === "À venir")
    .sort((a, b) => a.date.localeCompare(b.date));
  return (
    <div>
      <div className="page-header">
        <h2>
          Bienvenue sur <span style={{ color: "#00e676" }}>FIFA Manager</span>
        </h2>
        <p>
          Application de gestion des championnats, clubs, joueurs et matchs.
        </p>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Championnats"
          value={leagues.length}
          linkTo="/leagues"
        />
        <StatCard title="Clubs" value={clubs.length} linkTo="/clubs" />
        <StatCard
          title="Matchs à venir"
          value={upcomingMatch.length}
          linkTo="/matchs"
        />
        <StatCard title="Joueurs" value={players.length} linkTo="/players" />
      </div>

      <h3 className="section-title">Les 5 prochains matchs</h3>
      <div className="matches-grid">
        {upcomingMatch.slice(0, 5).map((match) => (
          <MatchCard
            key={match.id}
            match={match}
            clubs={clubs}
            leagues={leagues}
          />
        ))}
      </div>
    </div>
  );
}
export default Home;
