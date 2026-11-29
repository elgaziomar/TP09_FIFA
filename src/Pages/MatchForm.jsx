import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams, useNavigate, Link } from "react-router-dom";
import { addMatch, updateMatch } from "../Redux/Actions/matchActions";
function MatchFields({ match }) {
  const [form, setForm] = useState({
    leagueId: match?.leagueId ?? "",
    homeClubId: match?.homeClubId ?? "",
    awayClubId: match?.awayClubId ?? "",
    date: match?.date || "",
    time: match?.time || "",
    stadium: match?.stadium || "",
    status: match?.status || "À venir",
    homeScore: match?.homeScore ?? 0,
    awayScore: match?.awayScore ?? 0,
    duration: match?.duration || 90,
    homeScorers: match?.homeScorers || [],
    awayScorers: match?.awayScorers || [],
  });
  const leagues = useSelector((state) => state.leagues);
  const clubs = useSelector((state) => state.clubs);
  const players = useSelector((state) => state.players);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const finished = form.status === "Terminé";
  const leagueClubs = clubs.filter(
    (c) =>
      String(c.leagueId) === String(form.leagueId) ||
      (match &&
        String(match.leagueId) === String(form.leagueId) &&
        [String(match.homeClubId), String(match.awayClubId)].includes(
          String(c.id),
        )),
  );
  const handleChange = (e) => {
    const { name, value } = e.target;
    const changes = { [name]: value };
    if (name === "leagueId") {
      Object.assign(changes, {
        homeClubId: "",
        awayClubId: "",
        homeScorers: [],
        awayScorers: [],
      });
    }
    if (name === "homeClubId") {
      changes.homeScorers = [];
      if (String(form.awayClubId) === value) changes.awayClubId = "";
    }
    if (name === "awayClubId") {
      changes.awayScorers = [];
    }
    setForm({ ...form, ...changes });
  };
  const handleScorer = (key, index, value, total) => {
    const scorers = Array.from({ length: total }, (_, i) => form[key][i] ?? "");
    scorers[index] = value;
    setForm({ ...form, [key]: scorers });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const homeScore = finished ? Number(form.homeScore) : null;
    const awayScore = finished ? Number(form.awayScore) : null;
    const data = {
      ...form,
      id: match ? match.id : Date.now(),
      homeScore,
      awayScore,
      duration: finished ? Number(form.duration) : 0,
      homeScorers: finished ? form.homeScorers.slice(0, homeScore) : [],
      awayScorers: finished ? form.awayScorers.slice(0, awayScore) : [],
    };
    dispatch(match ? updateMatch(data) : addMatch(data));
    navigate("/matchs");
  };
  const sides = [
    {
      title: "domicile",
      scoreKey: "homeScore",
      scorersKey: "homeScorers",
      clubId: form.homeClubId,
    },
    {
      title: "extérieur",
      scoreKey: "awayScore",
      scorersKey: "awayScorers",
      clubId: form.awayClubId,
    },
  ];
  return (
    <form onSubmit={handleSubmit} className="form-card">
      <h2>{match ? "Modifier un match" : "Ajouter un match"}</h2>

      <label>
        Championnat
        <select
          name="leagueId"
          value={form.leagueId}
          onChange={handleChange}
          required
        >
          <option value="">Choisir un championnat</option>
          {leagues.map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Club à domicile 
        <select
          name="homeClubId"
          value={form.homeClubId}
          onChange={handleChange}
          required
        >
          <option value="">Choisir un club</option>
          {leagueClubs.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Club à l'extérieur
        <select
          name="awayClubId"
          value={form.awayClubId}
          onChange={handleChange}
          required
        >
          <option value="">Choisir un club</option>
          {leagueClubs
            .filter((c) => String(c.id) !== String(form.homeClubId))
            .map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
        </select>
      </label>
      <div className="form-row">
        <label>
          Date
          <input
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Heure
          <input
            name="time"
            type="time"
            value={form.time}
            onChange={handleChange}
            required
          />
        </label>
      </div>
      <label>
        Stade
        <input name="stadium" value={form.stadium} onChange={handleChange} />
      </label>
      <label>
        Statut
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          disabled={!match}
        >
          <option value="À venir">À venir</option>
          <option value="Terminé">Terminé</option>
        </select>
      </label>

      {finished && (
        <>
          <label>
            Durée jouée (minutes)
            <input
              name="duration"
              type="number"
              min="1"
              value={form.duration}
              onChange={handleChange}
              required
            />
          </label>
          <div className="form-row">
            {sides.map((side) => {
              const total = Math.min(Number(form[side.scoreKey]) || 0, 30);

              return (
                <div key={side.title} className="form-column">
                  <label>
                    Score {side.title}
                    <input
                      name={side.scoreKey}
                      type="number"
                      min="0"
                      max="30"
                      value={form[side.scoreKey]}
                      onChange={handleChange}
                      required
                    />
                  </label>
                  {Array.from({ length: total }, (_, index) => (
                    <label key={index}>
                      Buteur {index + 1}
                      <select
                        value={form[side.scorersKey][index] ?? ""}
                        onChange={(e) =>
                          handleScorer(
                            side.scorersKey,
                            index,
                            e.target.value,
                            total,
                          )
                        }
                      >
                        <option value="">Inconnu</option>
                        {players
                          .filter(
                            (p) => String(p.clubId) === String(side.clubId),
                          )
                          .map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.name}
                            </option>
                          ))}
                      </select>
                    </label>
                  ))}
                </div>
              );
            })}
          </div>
        </>
      )}

      <button type="submit" className="btn-add">
        {match ? "Modifier" : "Ajouter"}
      </button>
      <Link to="/matchs" className="btn-back">
        ← Retour aux matchs
      </Link>
    </form>
  );
}
function MatchForm() {
  const { id } = useParams();
  const match = useSelector((state) =>
    state.matchs.find((m) => String(m.id) === id),
  );
  if (id && !match) {
    return <p className="empty">Match introuvable</p>;
  }
  return <MatchFields key={id || "new"} match={match} />;
}
export default MatchForm;
