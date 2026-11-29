import { Link } from "react-router-dom";
import Crest from "./Crest";
import { formatShortDate } from "./MatchCard";

function Scoreboard({ match, homeClub, awayClub, league, linkTo }) {
  const finished = match.status === "Terminé";
  const hasScore =
    match.homeScore !== null &&
    match.homeScore !== "" &&
    match.awayScore !== null &&
    match.awayScore !== "";

  const team = (club, fallbackId, label) => (
    <div className="sb-team">
      <Crest club={club} />
      <h3>
        {club ? <Link to={`/clubs/${club.id}`}>{club.name}</Link> : fallbackId}
      </h3>
      <small>{label}</small>
    </div>
  );

  return (
    <div
      className="scoreboard"
      style={{ "--home": homeClub?.color, "--away": awayClub?.color }}
    >
      <div className="sb-meta">
        {league && <Link to={`/leagues/${league.id}`}>{league.name}</Link>}
        {match.stadium && <span>{match.stadium}</span>}
        <span>{formatShortDate(match.date)}</span>
      </div>

      <div className="sb-main">
        {team(homeClub, match.homeClubId, "Domicile")}

        <div className="sb-center">
          {finished && hasScore ? (
            <div className="sb-score">
              {match.homeScore} - {match.awayScore}
            </div>
          ) : (
            <div className="sb-score is-upcoming">{match.time || "VS"}</div>
          )}
          <span className={finished ? "badge badge-green" : "badge badge-gold"}>
            {match.status}
          </span>
        </div>

        {team(awayClub, match.awayClubId, "Extérieur")}
      </div>

      {linkTo && (
        <div className="sb-foot">
          <Link to={linkTo} className="btn-detail">
            Voir le match
          </Link>
        </div>
      )}
    </div>
  );
}

export default Scoreboard;
