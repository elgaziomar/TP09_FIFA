import { Link } from "react-router-dom";
import MatchCard from "./MatchCard";

function MatchList({
  matchs = [],
  clubs = [],
  leagues = [],
  onDelete,
  showActions = false,
  emptyText = "Aucun match à afficher.",
}) {
  if (matchs.length === 0) {
    return <p className="empty">{emptyText}</p>;
  }

  const groups = [];
  matchs.forEach((m) => {
    let group = groups.find((g) => String(g.id) === String(m.leagueId));
    if (!group) {
      const league = leagues.find((l) => String(l.id) === String(m.leagueId));
      group = { id: m.leagueId, league, items: [] };
      groups.push(group);
    }
    group.items.push(m);
  });

  return (
    <div className="match-groups">
      {groups.map((g) => {
        const country =
          g.league && typeof g.league.country === "object" && g.league.country
            ? g.league.country.name
            : g.league?.country;
        return (
          <section key={g.id} className="match-group">
            <div className="group-head">
              <h3>
                {g.league ? (
                  <Link to={`/leagues/${g.league.id}`}>{g.league.name}</Link>
                ) : (
                  `Championnat ${g.id}`
                )}
              </h3>
              {country && <span>{country}</span>}
            </div>
            {g.items.map((match) => (
              <MatchCard
                key={match.id}
                match={match}
                clubs={clubs}
                onDelete={onDelete}
                showActions={showActions}
              />
            ))}
          </section>
        );
      })}
    </div>
  );
}

export default MatchList;
