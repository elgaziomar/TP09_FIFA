import { Link } from "react-router-dom";

function MatchCard({ match, clubs = [], leagues = [], onDelete, showActions = false }) {
  const homeClub = clubs.find((c) => String(c.id) === String(match.homeClubId));
  const awayClub = clubs.find((c) => String(c.id) === String(match.awayClubId));
  const league = leagues.find((l) => String(l.id) === String(match.leagueId));

  return (
    <div className="league-card">
      <h4>
        {homeClub ? homeClub.name : match.homeClubId} vs{" "}
        {awayClub ? awayClub.name : match.awayClubId}
      </h4>
      {league && <p>Championnat : {league.name}</p>}
      <p>Date : {match.date}</p>
      <p>Statut : {match.status}</p>
      {match.status === "Terminé" && (
        <p>
          Score : {match.homeScore} - {match.awayScore}
        </p>
      )}
      <div>
        <Link to={`/matchs/${match.id}`}>Détails</Link>
        {showActions && (
          <>
            <Link to={`/matchs/${match.id}/edit`}>Modifier</Link>
            <button onClick={() => onDelete(match.id)}>Supprimer</button>
          </>
        )}
      </div>
    </div>
  );
}

export default MatchCard;