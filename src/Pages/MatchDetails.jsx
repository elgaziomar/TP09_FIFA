import { useParams, Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { deleteMatch } from "../Redux/Actions/matchActions";
import Scoreboard from "../Component/Scoreboard";

function MatchDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const matchs = useSelector((state) => state.matchs);
  const clubs = useSelector((state) => state.clubs);
  const leagues = useSelector((state) => state.leagues);
  const players = useSelector((state) => state.players);

  const match = Array.isArray(matchs)
    ? matchs.find((m) => String(m.id) === String(id))
    : null;

  if (!match) {
    return (
      <div className="empty-state">
        <h2>Match introuvable</h2>
        <Link to="/matchs" className="btn-detail">
          Retour aux matchs
        </Link>
      </div>
    );
  }

  const homeClub = Array.isArray(clubs)
    ? clubs.find((c) => String(c.id) === String(match.homeClubId))
    : null;

  const awayClub = Array.isArray(clubs)
    ? clubs.find((c) => String(c.id) === String(match.awayClubId))
    : null;

  const league = Array.isArray(leagues)
    ? leagues.find((l) => String(l.id) === String(match.leagueId))
    : null;

  const handleDelete = () => {
    dispatch(deleteMatch(match.id));
    navigate("/matchs");
  };

  const finished = match.status === "Terminé";

  let winner = "Pas encore joué";
  if (finished) {
    if (match.homeScore > match.awayScore)
      winner = homeClub?.name || "Club inconnu";
    else if (match.awayScore > match.homeScore)
      winner = awayClub?.name || "Club inconnu";
    else winner = "Match nul";
  }

  const getScorers = (scorers) => {
    if (!finished || !scorers || scorers.length === 0) return "0";
    return scorers
      .map(
        (s) =>
          players.find((p) => String(p.id) === String(s))?.name || "Inconnu",
      )
      .join(", ");
  };

  return (
    <div>
      <div className="page-header">
        <h2>Détails du match</h2>
        <div className="card-actions">
          <Link to="/matchs" className="btn-detail">
            Retour
          </Link>
          <Link to={`/matchs/${match.id}/edit`} className="btn-edit">
            Modifier
          </Link>
          <button type="button" className="btn-logout" onClick={handleDelete}>
            Supprimer
          </button>
        </div>
      </div>

      <Scoreboard
        match={match}
        homeClub={homeClub}
        awayClub={awayClub}
        league={league}
      />

      <div className="panel">
        <dl className="facts">
          <div>
            <dt>Championnat</dt>
            <dd>
              {league ? (
                <Link to={`/leagues/${league.id}`} className="btn-detail">
                  {league.name}
                </Link>
              ) : (
                match.leagueId
              )}
            </dd>
          </div>
          <div>
            <dt>Pays</dt>
            <dd>{league ? league.country : "-"}</dd>
          </div>
          <div>
            <dt>Date</dt>
            <dd>
              {match.date} {match.time}
            </dd>
          </div>
          <div>
            <dt>Stade</dt>
            <dd>{match.stadium || "-"}</dd>
          </div>
          <div>
            <dt>Gagnant</dt>
            <dd>{winner}</dd>
          </div>
          <div>
            <dt>Durée</dt>
            <dd>{finished ? match.duration : 0} min</dd>
          </div>
          <div>
            <dt>Buteurs domicile</dt>
            <dd>{getScorers(match.homeScorers)}</dd>
          </div>
          <div>
            <dt>Buteurs extérieur</dt>
            <dd>{getScorers(match.awayScorers)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

export default MatchDetails;
