import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import StatCard from "../Component/StatCard";
import MatchList from "../Component/MatchList";
import Scoreboard from "../Component/Scoreboard";

function Home() {
  const matchs = useSelector((state) => state.matchs);
  const clubs = useSelector((state) => state.clubs);
  const leagues = useSelector((state) => state.leagues);
  const players = useSelector((state) => state.players);

  const upcomingMatch = matchs
    .filter((m) => m.status === "À venir")
    .sort((a, b) => a.date.localeCompare(b.date));

  const results = matchs
    .filter((m) => m.status === "Terminé")
    .sort((a, b) => b.date.localeCompare(a.date));

  const featured = upcomingMatch[0] || results[0];
  const find = (list, id) => list.find((x) => String(x.id) === String(id));

  return (
    <div>
      <div className="home-lead">
        <div>
          <h2>
            Bienvenue sur <b>FIFA Manager</b>
          </h2>
          <p>
            Gérez les championnats, clubs, joueurs et matchs au même endroit.
          </p>
        </div>
      </div>

      {featured && (
        <Scoreboard
          match={featured}
          homeClub={find(clubs, featured.homeClubId)}
          awayClub={find(clubs, featured.awayClubId)}
          league={find(leagues, featured.leagueId)}
          linkTo={`/matchs/${featured.id}`}
        />
      )}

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

      <section className="section">
        <div className="section-head">
          <h3 className="section-title">Prochains matchs</h3>
          <Link to="/matchs" className="section-link">
            Tous les matchs
          </Link>
        </div>
        <MatchList
          matchs={upcomingMatch.slice(0, 5)}
          clubs={clubs}
          leagues={leagues}
          emptyText="Aucun match à venir pour le moment."
        />
      </section>

      {results.length > 0 && (
        <section className="section">
          <div className="section-head">
            <h3 className="section-title">Derniers résultats</h3>
          </div>
          <MatchList
            matchs={results.slice(0, 5)}
            clubs={clubs}
            leagues={leagues}
          />
        </section>
      )}
    </div>
  );
}
export default Home;
