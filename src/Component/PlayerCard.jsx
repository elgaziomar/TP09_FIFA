import { Link } from "react-router-dom";
import PlayerAvatar from "./PlayerAvatar";

export function positionClass(position = "") {
  const p = position.toLowerCase();
  if (p.startsWith("gard")) return "pos-gk";
  if (p.startsWith("déf") || p.startsWith("def")) return "pos-def";
  if (p.startsWith("mil")) return "pos-mid";
  if (p.startsWith("att")) return "pos-att";
  return "";
}

function PlayerCard({ player, clubName, onDelete, showActions = true }) {
  return (
    <div className="player-card">
      {player.number && <span className="player-number">{player.number}</span>}
      <PlayerAvatar player={player} />
      <h3>
        <Link to={`/players/${player.id}`} className="stretched">
          {player.name}
        </Link>
      </h3>
      {player.position && (
        <span className="position-tag">
          <i className={positionClass(player.position)}>
            {player.position.slice(0, 1).toUpperCase()}
          </i>
          {player.position}
        </span>
      )}
      {clubName && <p className="card-meta">{clubName}</p>}
      {showActions && (
        <div className="card-actions">
          <Link to={`/players/${player.id}/edit`} className="btn-edit">
            Modifier
          </Link>
          <button
            type="button"
            className="btn-logout"
            onClick={() => onDelete(player.id)}
          >
            Supprimer
          </button>
        </div>
      )}
    </div>
  );
}

export default PlayerCard;
