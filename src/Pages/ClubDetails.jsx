import { useParams, Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { deleteClub } from "../Redux/Actions/clubActions";
import StatCard from "../Component/StatCard";
import PlayerCard from "../Component/PlayerCard";
import MatchList from "../Component/MatchList";
import Crest from "../Component/Crest";

function ClubDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const clubs = useSelector((state) => state.clubs);
  const leagues = useSelector((state) => state.leagues);
  const players = useSelector((state) => state.players);
  const matchs = useSelector((state) => state.matchs);

  const club = Array.isArray(clubs)
    ? clubs.find((c) => String(c.id) === String(id))
    : null;

  if (!club) {
    return (
      <div className="empty-state">
        <h2>Club introuvable</h2>
        <Link to="/clubs" className="btn-detail">
          Retour aux clubs
        </Link>
      </div>
    );
  }

  const league = Array.isArray(leagues)
    ? leagues.find((l) => String(l.id) === String(club.leagueId))
    : null;

  const clubPlayers = Array.isArray(players)
    ? players.filter((p) => String(p.clubId) === String(club.id))
    : [];

  const clubMatchs = Array.isArray(matchs)
    ? matchs.filter(
        (m) =>
          String(m.homeClubId) === String(club.id) ||
          String(m.awayClubId) === String(club.id),
      )
    : [];

  const playedMatchs = clubMatchs.filter((m) => m.status === "Terminé");

  const wonMatchs = playedMatchs.filter((m) =>
    String(m.homeClubId) === String(club.id)
      ? m.homeScore > m.awayScore
      : m.awayScore > m.homeScore,
  );

  const handleDelete = () => {
    dispatch(deleteClub(club.id));
    navigate("/clubs");
  };

  return (
    <div>
      <div className="hero" style={{ "--hero-color": club.color }}>
        <Crest club={club} />
        <div className="hero-body">
          <h2>{club.name}</h2>
          <div className="pill-row">
            {club.abbreviation && (
              <span className="pill">{club.abbreviation}</span>
            )}
            {club.city && <span className="pill">{club.city}</span>}
            {club.country && <span className="pill">{club.country}</span>}
            <span className="pill">{league ? league.name : club.leagueId}</span>
          </div>
          <div className="hero-actions">
            <Link to="/clubs" className="btn-detail">
              Retour
            </Link>
            <Link to={`/clubs/${club.id}/edit`} className="btn-edit">
              Modifier
            </Link>
            <button type="button" className="btn-logout" onClick={handleDelete}>
              Supprimer
            </button>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Joueurs"
          value={clubPlayers.length}
          linkTo="/players"
        />
        <StatCard title="Matchs joués" value={playedMatchs.length} />
        <StatCard title="Matchs gagnés" value={wonMatchs.length} />
      </div>

      <section className="section">
        <div className="section-head">
          <h3 className="section-title">
            Effectif <span className="count">{clubPlayers.length}</span>
          </h3>
        </div>
        {clubPlayers.length === 0 ? (
          <p className="empty">Aucun joueur dans ce club.</p>
        ) : (
          <div className="cards-grid">
            {clubPlayers.map((player) => (
              <PlayerCard
                key={player.id}
                player={player}
                clubName={club.name}
                showActions={false}
              />
            ))}
          </div>
        )}
      </section>

      <section className="section">
        <div className="section-head">
          <h3 className="section-title">
            Matchs <span className="count">{clubMatchs.length}</span>
          </h3>
        </div>
        <MatchList
          matchs={clubMatchs}
          clubs={clubs}
          leagues={leagues}
          emptyText="Aucun match pour ce club."
        />
      </section>
    </div>
  );
}

export default ClubDetails;
