import { useParams, Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { deleteMatch } from "../Redux/Actions/matchActions";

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
      <div>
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

  const hasScore =
    match.homeScore !== null &&
    match.homeScore !== "" &&
    match.awayScore !== null &&
    match.awayScore !== "";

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
        <h2>Détails du Match</h2>
        <div className="card-actions">
          <Link to="/matchs" className="btn-detail">
            Retour
          </Link>
          <Link to={`/matchs/${match.id}/edit`} className="btn-edit">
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
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "20px",
            padding: "20px 0",
          }}
        >
          <div style={{ textAlign: "center" }}>
            {homeClub && homeClub.logo && (
              <img
                src={homeClub.logo}
                alt={homeClub.name}
                className="club-logo-small detail-logo"
              />
            )}
            <h3>
              {homeClub ? (
                <Link
                  to={`/clubs/${homeClub.id}`}
                  style={{ color: "inherit", textDecoration: "none" }}
                >
                  {homeClub.name}
                </Link>
              ) : (
                match.homeClubId
              )}
            </h3>
            <span style={{ color: "#94a3b8", fontSize: "0.85rem" }}>
              Domicile
            </span>
          </div>

          <div
            className="match-score"
            style={{ fontSize: "1.8rem", fontWeight: "800" }}
          >
            {finished && hasScore
              ? `${match.homeScore} - ${match.awayScore}`
              : "0 - 0"}
          </div>

          <div style={{ textAlign: "center" }}>
            {awayClub && awayClub.logo && (
              <img
                src={awayClub.logo}
                alt={awayClub.name}
                className="club-logo-small detail-logo"
              />
            )}
            <h3>
              {awayClub ? (
                <Link
                  to={`/clubs/${awayClub.id}`}
                  style={{ color: "inherit", textDecoration: "none" }}
                >
                  {awayClub.name}
                </Link>
              ) : (
                match.awayClubId
              )}
            </h3>
            <span style={{ color: "#94a3b8", fontSize: "0.85rem" }}>
              Extérieur
            </span>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "16px",
          }}
        >
          <p>
            <strong>Championnat :</strong>{" "}
            {league ? (
              <Link to={`/leagues/${league.id}`} className="btn-detail">
                {league.name}
              </Link>
            ) : (
              match.leagueId
            )}
          </p>
          <p>
            <strong>Gagnant :</strong> {winner}
          </p>
          <p>
            <strong>Pays :</strong> {league ? league.country : "-"}
          </p>
          <p>
            <strong>Date :</strong> {match.date} {match.time}
          </p>
          <p>
            <strong>Durée :</strong> {finished ? match.duration : 0} min
          </p>
          <p>
            <strong>Buteurs domicile :</strong> {getScorers(match.homeScorers)}
          </p>
          <p>
            <strong>Buteurs extérieur :</strong> {getScorers(match.awayScorers)}
          </p>
          <p>
            <strong>Statut :</strong>{" "}
            <span
              className={
                match.status === "Terminé"
                  ? "badge badge-green"
                  : "badge badge-gold"
              }
            >
              {match.status}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default MatchDetails;
