import { Link } from "react-router-dom";

function PlayerCard({ player, clubName, onDelete, showActions = true }) {
  return (
    <div className="league-card">
      <img
        src={player.image || player.photo}
        alt={player.name}
        style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "50%" }}
      />
      <h3>{player.name}</h3>
      <p>Numéro : {player.number}</p>
      {player.position && <p>Poste : {player.position}</p>}
      {clubName && <p>Club : {clubName}</p>}
      <div>
        <Link to={`/players/${player.id}`}>Détails</Link>
        {showActions && (
          <>
            <Link to={`/players/${player.id}/edit`}>Modifier</Link>
            <button onClick={() => onDelete(player.id)}>Supprimer</button>
          </>
        )}
      </div>
    </div>
  );
}

export default PlayerCard;