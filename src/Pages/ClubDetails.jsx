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
          String(m.awayClubId) === String(club.id)
      )
    : [];

  const handleDelete = () => {
    dispatch(deleteClub(club.id));
    navigate("/clubs");
  };

  return (
    <div>
      <div className="page-header">
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {club.logo && (
            <img
              src={club.logo}
              alt={club.name}
              style={{ width: "70px", height: "70px", objectFit: "contain" }}
            />
          )}
          <div>
            <h2 style={{ margin: 0 }}>{club.name}</h2>
            <p style={{ margin: "4px 0", color: "#94a3b8" }}>
              Ville : {club.city} • Championnat :{" "}
              {league ? league.name : club.leagueId}
            </p>
          </div>
        </div>

        <div className="card-actions">
          <Link to="/clubs" className="btn-detail">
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
          title="Joueurs du club"
          value={`${clubPlayers.length} joueurs`}
          linkTo="/players"
        />
        <StatCard
          title="Matchs du club"
          value={`${clubMatchs.length} matchs`}
          linkTo="/matchs"
        />
      </div>

      <div style={{ marginTop: "24px" }}>
        <h3>
          Joueurs de {club.name} ({clubPlayers.length})
        </h3>
        {clubPlayers.length === 0 ? (
          <p style={{ color: "#94a3b8" }}>Aucun joueur dans ce club.</p>
        ) : (
          <div className="cards-grid">
            {clubPlayers.map((player) => (
              <PlayerCard
                key={player.id}
                player={player}
                clubName={club.name}
              />
            ))}
          </div>
        )}
      </div>

      <div style={{ marginTop: "24px" }}>
        <h3>
          Matchs de {club.name} ({clubMatchs.length})
        </h3>
        {clubMatchs.length === 0 ? (
          <p style={{ color: "#94a3b8" }}>Aucun match pour ce club.</p>
        ) : (
          <div>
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