import { Link } from "react-router-dom";
import Crest from "./Crest";

function ClubCard({
  club,
  league,
  playersCount,
  onDelete,
  showActions = false,
}) {
  return (
    <div className="club-card" style={{ "--club-color": club.color }}>
      <div className="club-header">
        <Crest club={club} />
        <h3>
          <Link to={`/clubs/${club.id}`} className="stretched">
            {club.name}
          </Link>
        </h3>
      </div>
      <div className="card-meta">
        {club.city && <span>{club.city}</span>}
        {league && <span>{league.name}</span>}
        {playersCount !== undefined && (
          <span>
            {playersCount} joueur{playersCount > 1 ? "s" : ""}
          </span>
        )}
      </div>
      {showActions && (
        <div className="card-actions">
          <Link to={`/clubs/${club.id}/edit`} className="btn-edit">
            Modifier
          </Link>
          <button
            type="button"
            className="btn-logout"
            onClick={() => onDelete(club.id)}
          >
            Supprimer
          </button>
        </div>
      )}
    </div>
  );
}

export default ClubCard;
