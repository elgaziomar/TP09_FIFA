import { Link } from "react-router-dom";
import Crest from "./Crest";
import Icon from "./Icons";

export function formatShortDate(date) {
  if (!date) return "";
  const d = new Date(`${date}T00:00:00`);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
}

function MatchCard({ match, clubs = [], onDelete, showActions = false }) {
  const homeClub = clubs.find((c) => String(c.id) === String(match.homeClubId));
  const awayClub = clubs.find((c) => String(c.id) === String(match.awayClubId));
  const finished = match.status === "Terminé";
  const homeName = homeClub ? homeClub.name : match.homeClubId;
  const awayName = awayClub ? awayClub.name : match.awayClubId;
  const homeWon = finished && match.homeScore > match.awayScore;
  const awayWon = finished && match.awayScore > match.homeScore;

  return (
    <article className="match-row">
      <Link
        to={`/matchs/${match.id}`}
        className="match-row-main"
        aria-label={`${homeName} contre ${awayName}, voir les détails`}
      >
        <span className="mr-when">
          <span className="mr-date">{formatShortDate(match.date)}</span>
          <span className={finished ? "mr-status" : "mr-status is-upcoming"}>
            {finished ? "Terminé" : "À venir"}
          </span>
        </span>

        <span className={`mr-team is-home${homeWon ? " is-winner" : ""}`}>
          <span>{homeName}</span>
          <Crest club={homeClub} />
        </span>

        {finished ? (
          <span className="mr-score">
            {match.homeScore} - {match.awayScore}
          </span>
        ) : (
          <span className="mr-score is-upcoming">{match.time || "VS"}</span>
        )}

        <span className={`mr-team${awayWon ? " is-winner" : ""}`}>
          <Crest club={awayClub} />
          <span>{awayName}</span>
        </span>
      </Link>

      {showActions && (
        <div className="row-actions">
          <Link
            to={`/matchs/${match.id}/edit`}
            className="icon-btn"
            aria-label="Modifier le match"
            title="Modifier"
          >
            <Icon name="edit" />
          </Link>
          <button
            type="button"
            className="icon-btn danger"
            aria-label="Supprimer le match"
            title="Supprimer"
            onClick={() => onDelete(match.id)}
          >
            <Icon name="trash" />
          </button>
        </div>
      )}
    </article>
  );
}

export default MatchCard;
