import { useParams, Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { deleteLeague } from "../Redux/Actions/leagueActions";
import StatCard from "../Component/StatCard";
import MatchList from "../Component/MatchList";
import ClubCard from "../Component/ClubCard";
import Icon from "../Component/Icons";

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
      <div className="empty-state">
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

  const countryName =
    typeof league.country === "object" && league.country !== null
      ? league.country.name
      : league.country;

  return (
    <div>
      <div className="hero">
        <span className="hero-icon">
          <Icon name="trophy" />
        </span>
        <div className="hero-body">
          <h2>{league.name}</h2>
          <div className="pill-row">
            {countryName && <span className="pill">{countryName}</span>}
            <span className="pill">Saison {getSeasonLabel(league.season)}</span>
            {league.year && <span className="pill">{league.year}</span>}
          </div>
          <div className="hero-actions">
            <Link to="/leagues" className="btn-detail">
              Retour
            </Link>
            <button type="button" className="btn-logout" onClick={handleDelete}>
              Supprimer
            </button>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Clubs participants"
          value={leagueClubs.length}
          linkTo="/clubs"
        />
        <StatCard
          title="Matchs du championnat"
          value={leagueMatchs.length}
          linkTo="/matchs"
        />
      </div>

      <section className="section">
        <div className="section-head">
          <h3 className="section-title">
            Clubs <span className="count">{leagueClubs.length}</span>
          </h3>
        </div>
        {leagueClubs.length === 0 ? (
          <p className="empty">Aucun club dans ce championnat.</p>
        ) : (
          <div className="cards-grid">
            {leagueClubs.map((club) => (
              <ClubCard key={club.id} club={club} />
            ))}
          </div>
        )}
      </section>

      <section className="section">
        <div className="section-head">
          <h3 className="section-title">
            Matchs <span className="count">{leagueMatchs.length}</span>
          </h3>
        </div>
        <MatchList
          matchs={leagueMatchs}
          clubs={clubs}
          leagues={leagues}
          emptyText="Aucun match dans ce championnat."
        />
      </section>
    </div>
  );
}

export default LeagueDetails;
