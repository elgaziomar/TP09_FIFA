import { Link } from "react-router-dom";

function MatchCard({
  match,
  clubs = [],
  leagues = [],
  onDelete,
  showActions = false,
}) {
  const homeClub = clubs.find((c) => String(c.id) === String(match.homeClubId));
  const awayClub = clubs.find((c) => String(c.id) === String(match.awayClubId));
  const league = leagues.find((l) => String(l.id) === String(match.leagueId));

  return (
    <div className="match-card">
      <span
        className={
          match.status === "Terminé" ? "badge badge-green" : "badge badge-gold"
        }
      >
        {match.status}
      </span>
      <div className="match-teams">
        <div className="match-team">
          {homeClub && homeClub.logo && (
            <img
              src={homeClub.logo}
              alt={homeClub.name}
              className="club-logo-small"
            />
          )}
          <span>{homeClub ? homeClub.name : match.homeClubId}</span>
        </div>
        <div className="match-score">
          {match.status === "Terminé"
            ? `${match.homeScore} - ${match.awayScore}`
            : "VS"}
        </div>
        <div className="match-team">
          {awayClub && awayClub.logo && (
            <img
              src={awayClub.logo}
              alt={awayClub.name}
              className="club-logo-small"
            />
          )}
          <span>{awayClub ? awayClub.name : match.awayClubId}</span>
        </div>
      </div>
      {league && <p>Championnat : {league.name}</p>}
      <p>Date : {match.date}</p>
      <div className="card-actions">
        <Link to={`/matchs/${match.id}`} className="btn-detail">
          Détails
        </Link>
        {showActions && (
          <>
            <Link to={`/matchs/${match.id}/edit`} className="btn-edit">
              Modifier
            </Link>
            <button className="btn-logout" onClick={() => onDelete(match.id)}>
              Supprimer
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default MatchCard;
