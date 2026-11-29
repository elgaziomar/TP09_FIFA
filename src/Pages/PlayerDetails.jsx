import { useParams, Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { deletePlayer } from "../Redux/Actions/playerActions";
import MatchList from "../Component/MatchList";
import StatCard from "../Component/StatCard";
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
      <div className="empty-state">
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

  const played = playerMatchs.filter((m) => m.status === "Terminé").length;

  return (
    <div>
      <div className="hero" style={{ "--hero-color": club?.color }}>
        {player.number && <span className="hero-ghost">{player.number}</span>}
        <PlayerAvatar player={player} />
        <div className="hero-body">
          <h2>{player.name}</h2>
          <div className="pill-row">
            {player.position && <span className="pill">{player.position}</span>}
            {player.country && <span className="pill">{player.country}</span>}
            {club && <span className="pill">{club.name}</span>}
          </div>
          <div className="hero-actions">
            <Link to="/players" className="btn-detail">
              Retour
            </Link>
            <Link to={`/players/${player.id}/edit`} className="btn-edit">
              Modifier
            </Link>
            <button type="button" className="btn-logout" onClick={handleDelete}>
              Supprimer
            </button>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard title="Matchs joués" value={played} />
        <StatCard title="Buts" value={goals} />
        <StatCard title="Âge" value={player.age || "-"} />
        <StatCard title="Numéro" value={player.number || "-"} />
      </div>

      <div className="panel">
        <dl className="facts">
          <div>
            <dt>Nom complet</dt>
            <dd>{player.name}</dd>
          </div>
          <div>
            <dt>Pays d'origine</dt>
            <dd>{player.country}</dd>
          </div>
          <div>
            <dt>Poste</dt>
            <dd>{player.position}</dd>
          </div>
          <div>
            <dt>Club</dt>
            <dd>
              {club ? (
                <Link to={`/clubs/${club.id}`} className="btn-detail">
                  {club.name}
                </Link>
              ) : (
                "Sans club"
              )}
            </dd>
          </div>
          <div>
            <dt>Championnat</dt>
            <dd>{league ? league.name : "-"}</dd>
          </div>
        </dl>
      </div>

      {club && (
        <section className="section">
          <div className="section-head">
            <h3 className="section-title">
              Matchs de {club.name}{" "}
              <span className="count">{playerMatchs.length}</span>
            </h3>
          </div>
          <MatchList
            matchs={playerMatchs}
            clubs={clubs}
            leagues={leagues}
            emptyText="Aucun match pour ce club."
          />
        </section>
      )}
    </div>
  );
}

export default PlayerDetails;
