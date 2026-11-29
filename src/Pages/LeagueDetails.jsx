import { useParams, Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { deleteLeague } from "../Redux/Actions/leagueActions";
import StatCard from "../Component/StatCard";
import MatchCard from "../Component/MatchCard";

function LeagueDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const leagues = useSelector((state) => state.leagues);
  const clubs = useSelector((state) => state.clubs);
  const matchs = useSelector((state) => state.matchs);

  const league = Array.isArray(leagues)
    ? leagues.find((l) => String(l.id) === String(id))
    : null;

  if (!league) {
    return (
      <div>
        <h2>Championnat introuvable</h2>
        <Link to="/leagues" className="btn-detail">
          Retour aux championnats
        </Link>
      </div>
    );
  }

  const getSeasonLabel = (s) => {
    if (typeof s === "object" && s !== null) {
      return s.display_name || s.year || "";
    }
    return s || "";
  };

  const leagueClubs = Array.isArray(clubs)
    ? clubs.filter((c) => String(c.leagueId) === String(league.id))
    : [];

  const leagueMatchs = Array.isArray(matchs)
    ? matchs.filter((m) => String(m.leagueId) === String(league.id))
    : [];

  const handleDelete = () => {
    dispatch(deleteLeague(league.id));
    navigate("/leagues");
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>{league.name}</h2>
          <p>
            Pays :{" "}
            {typeof league.country === "object" && league.country !== null
              ? league.country.name
              : league.country}{" "}
            • Saison : {getSeasonLabel(league.season)} • Année : {league.year}
          </p>
        </div>

        <div className="card-actions">
          <Link to="/leagues" className="btn-detail">
            Retour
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

      <div className="stats-grid">
        <StatCard
          title="Clubs participants"
          value={`${leagueClubs.length} clubs`}
          linkTo="/clubs"
        />
        <StatCard
          title="Matchs du championnat"
          value={`${leagueMatchs.length} matchs`}
          linkTo="/matchs"
        />
      </div>

      <div style={{ marginTop: "24px" }}>
        <h3 className="section-title">
          Clubs de {league.name} ({leagueClubs.length})
        </h3>
        {leagueClubs.length === 0 ? (
          <p className="empty">Aucun club dans ce championnat.</p>
        ) : (
          <div className="cards-grid">
            {leagueClubs.map((club) => (
              <div
                key={club.id}
                className="club-card"
                style={{ "--club-color": club.color }}
              >
                {club.logo && (
                  <div
                    className="club-card-bg"
                    style={{ backgroundImage: `url(${club.logo})` }}
                  />
                )}
                <div className="club-header">
                  {club.logo && (
                    <img
                      src={club.logo}
                      alt={club.name}
                      className="club-logo-small"
                    />
                  )}
                  <h3>{club.name}</h3>
                </div>
                <p>Ville : {club.city}</p>
                <div className="card-actions">
                  <Link to={`/clubs/${club.id}`} className="btn-detail">
                    Détails
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ marginTop: "24px" }}>
        <h3 className="section-title">
          Matchs de {league.name} ({leagueMatchs.length})
        </h3>
        {leagueMatchs.length === 0 ? (
          <p className="empty">Aucun match dans ce championnat.</p>
        ) : (
          <div className="matches-grid">
            {leagueMatchs.map((match) => (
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
    </div>
  );
}

export default LeagueDetails;
