import { Link } from "react-router-dom";
import PlayerAvatar from "./PlayerAvatar";

function PlayerCard({ player, clubName, onDelete, showActions = true }) {
  return (
    <div className="player-card">
      <div className="player-badge">
        <span className="player-number">#{player.number}</span>
      </div>
      <PlayerAvatar player={player} />
      <h3>{player.name}</h3>
      {player.position && <p>Poste : {player.position}</p>}
      {clubName && <p>Club : {clubName}</p>}
      <div className="card-actions">
        <Link to={`/players/${player.id}`} className="btn-detail">
          Détails
        </Link>
        {showActions && (
          <>
            <Link to={`/players/${player.id}/edit`} className="btn-edit">
              Modifier
            </Link>
            <button className="btn-logout" onClick={() => onDelete(player.id)}>
              Supprimer
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default PlayerCard;
