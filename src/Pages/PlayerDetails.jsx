import { useParams, Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { deletePlayer } from "../Redux/Actions/playerActions";
import MatchCard from "../Component/MatchCard";
import PlayerAvatar from "../Component/PlayerAvatar";

function PlayerDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const players = useSelector((state) => state.players);
  const clubs = useSelector((state) => state.clubs);
  const leagues = useSelector((state) => state.leagues);
  const matchs = useSelector((state) => state.matchs);

  const player = Array.isArray(players)
    ? players.find((p) => String(p.id) === String(id))
    : null;

  if (!player) {
    return (
      <div>
        <h2>Joueur introuvable</h2>
        <Link to="/players" className="btn-detail">
          Retour aux joueurs
        </Link>
      </div>
    );
  }

  const club = Array.isArray(clubs)
    ? clubs.find((c) => String(c.id) === String(player.clubId))
    : null;

  const league =
    club && Array.isArray(leagues)
      ? leagues.find((l) => String(l.id) === String(club.leagueId))
      : null;

  const playerMatchs =
    club && Array.isArray(matchs)
      ? matchs.filter(
          (m) =>
            String(m.homeClubId) === String(club.id) ||
            String(m.awayClubId) === String(club.id),
        )
      : [];

  const goals = playerMatchs
    .flatMap((m) => [...(m.homeScorers || []), ...(m.awayScorers || [])])
    .filter((scorer) => String(scorer) === String(player.id)).length;

  const handleDelete = () => {
    dispatch(deletePlayer(player.id));
    navigate("/players");
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-header">
          <PlayerAvatar player={player} />
          <div>
            <h2>
              {player.name}{" "}
              <span className="badge badge-green">#{player.number || "-"}</span>
            </h2>
            <p>
              {player.position} • {player.age} ans
            </p>
          </div>
        </div>

        <div className="card-actions">
          <Link to="/players" className="btn-detail">
            Retour
          </Link>
          <Link to={`/players/${player.id}/edit`} className="btn-edit">
            Modifier
          </Link>
          <button
            className="btn-logout"
            style={{ cursor: "pointer" }}
            onClick={handleDelete}
          >
            Supprimer
          </button>
        </div>
      </div>

      <div className="detail-card">
        <h3>Informations du joueur</h3>
        <p>
          <strong>Nom complet :</strong> {player.name}
        </p>
        <p>
          <strong>Pays d'origine :</strong> {player.country}
        </p>
        <p>
          <strong>Matchs joués :</strong>{" "}
          {playerMatchs.filter((m) => m.status === "Terminé").length}
        </p>
        <p>
          <strong>Buts :</strong> {goals}
        </p>
        <p>
          <strong>Poste :</strong> {player.position}
        </p>
        <p>
          <strong>Âge :</strong> {player.age} ans
        </p>
        <p>
          <strong>Numéro de maillot :</strong> {player.number || "-"}
        </p>
        <p>
          <strong>Club :</strong>{" "}
          {club ? (
            <Link to={`/clubs/${club.id}`} className="btn-detail">
              {club.name}
            </Link>
          ) : (
            "Sans club"
          )}
        </p>
        <p>
          <strong>Championnat :</strong> {league ? league.name : "-"}
        </p>
      </div>

      {club && (
        <div>
          <h3 className="section-title">
            Matchs de {club.name} ({playerMatchs.length})
          </h3>
          {playerMatchs.length === 0 ? (
            <p className="empty">Aucun match pour ce club.</p>
          ) : (
            <div className="matches-grid">
              {playerMatchs.map((match) => (
                <MatchCard
                  key={match.id}
                  match={match}
                  clubs={clubs}
                  leagues={leagues}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default PlayerDetails;
