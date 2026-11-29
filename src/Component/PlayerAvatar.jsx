import { useState } from "react";
function PlayerAvatar({ player, className = "" }) {
  const [failed, setFailed] = useState(null);
  if (!player.photo || failed === player.photo) {
    return (
      <div className={`player-avatar avatar-placeholder ${className}`}>
        {player.name.slice(0, 1).toUpperCase()}
      </div>
    );
  }
  return (
    <img
      src={player.photo}
      alt={player.name}
      className={`player-avatar ${className}`}
      onError={() => setFailed(player.photo)}
    />
  );
}
export default PlayerAvatar;
