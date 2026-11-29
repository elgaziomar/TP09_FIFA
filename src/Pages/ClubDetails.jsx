import { useParams, Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { deleteClub } from "../Redux/Actions/clubActions";
import StatCard from "../Component/StatCard";
import PlayerCard from "../Component/PlayerCard";
import MatchCard from "../Component/MatchCard";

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
      <div>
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
      <div className="page-header">
        <div className="page-header">
          {club.logo && (
            <img
              src={club.logo}
              alt={club.name}
              className="club-logo-small detail-logo"
            />
          )}
          <div>
            <h2>
              {club.name} ({club.abbreviation})
            </h2>
            <p>
              Pays : {club.country} • Ville : {club.city} • Championnat :{" "}
              {league ? league.name : club.leagueId}
            </p>
          </div>
        </div>

        <div className="card-actions">
          <Link to="/clubs" className="btn-detail">
            Retour
          </Link>
          <Link to={`/clubs/${club.id}/edit`} className="btn-edit">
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

      <div className="stats-grid">
        <StatCard
          title="Joueurs du club"
          value={`${clubPlayers.length} joueurs`}
          linkTo="/players"
        />
        <StatCard title="Matchs joués" value={playedMatchs.length} />
        <StatCard title="Matchs gagnés" value={wonMatchs.length} />
      </div>

      <div style={{ marginTop: "24px" }}>
        <h3 className="section-title">
          Joueurs de {club.name} ({clubPlayers.length})
        </h3>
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
      </div>

      <div style={{ marginTop: "24px" }}>
        <h3 className="section-title">
          Matchs de {club.name} ({clubMatchs.length})
        </h3>
        {clubMatchs.length === 0 ? (
          <p className="empty">Aucun match pour ce club.</p>
        ) : (
          <div className="matches-grid">
            {clubMatchs.map((match) => (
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

export default ClubDetails;
