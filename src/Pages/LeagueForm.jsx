import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams, useNavigate, Link } from "react-router-dom";
import { addLeague, updateLeague } from "../Redux/Actions/leagueActions";

function LeagueForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const leagues = useSelector((state) => state.leagues);

  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [season, setSeason] = useState("");
  const [year, setYear] = useState(2026);

  const getSeasonLabel = (s) => {
    if (typeof s === "object" && s !== null) {
      return s.display_name || s.year || "";
    }
    return s || "";
  };

  const existingLeague =
    id && Array.isArray(leagues)
      ? leagues.find((l) => String(l.id) === String(id))
      : null;

  useEffect(() => {
    if (existingLeague) {
      setName(existingLeague.name || "");
      setCountry(existingLeague.country || "");
      setSeason(getSeasonLabel(existingLeague.season));
      setYear(existingLeague.year || 2026);
    }
  }, [existingLeague]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const leagueData = { name, country, season, year: Number(year) };

    if (existingLeague) {
      dispatch(updateLeague({ ...existingLeague, ...leagueData }));
    } else {
      dispatch(addLeague({ id: Date.now(), ...leagueData }));
    }

    navigate("/leagues");
  };

  return (
    <div>
      <div className="page-header">
        <h2>
          {existingLeague
            ? "Modifier un Championnat"
            : "Ajouter un Championnat"}
        </h2>
        <Link to="/leagues" className="btn-detail">
          Retour
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="form-card">
        <input
          type="text"
          placeholder="Nom du championnat"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Pays"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Saison (ex: 2025/2026)"
          value={season}
          onChange={(e) => setSeason(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Année"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          required
        />

        <button type="submit" className="btn-add" style={{ width: "100%" }}>
          {existingLeague ? "Modifier" : "Ajouter"}
        </button>
      </form>
    </div>
  );
}

export default LeagueForm;
