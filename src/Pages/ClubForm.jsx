import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams, useNavigate, Link } from "react-router-dom";
import { addClub, updateClub } from "../Redux/Actions/clubActions";

function ClubForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const clubs = useSelector((state) => state.clubs);
  const leagues = useSelector((state) => state.leagues);

  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [abbreviation, setAbbreviation] = useState("");
  const [leagueId, setLeagueId] = useState("");
  const [logo, setLogo] = useState("");

  const existingClub =
    id && Array.isArray(clubs)
      ? clubs.find((c) => String(c.id) === String(id))
      : null;

  useEffect(() => {
    if (existingClub) {
      setName(existingClub.name || "");
      setCity(existingClub.city || "");
      setCountry(existingClub.country || "");
      setAbbreviation(existingClub.abbreviation || "");
      setLeagueId(existingClub.leagueId || "");
      setLogo(existingClub.logo || "");
    }
  }, [existingClub]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const clubData = { name, abbreviation, country, city, leagueId, logo };

    if (existingClub) {
      dispatch(updateClub({ ...existingClub, ...clubData }));
    } else {
      dispatch(addClub({ id: Date.now(), ...clubData }));
    }

    navigate("/clubs");
  };

  return (
    <div>
      <div className="page-header">
        <h2>{existingClub ? "Modifier un Club" : "Ajouter un Club"}</h2>
        <Link to="/clubs" className="btn-detail">
          Retour
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="form-card">
        <input
          type="text"
          placeholder="Nom du club"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Ville"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Abréviation"
          value={abbreviation}
          onChange={(e) => setAbbreviation(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Pays"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          required
        />

        <select
          value={leagueId}
          onChange={(e) => setLeagueId(e.target.value)}
          required
        >
          <option value="">Choisir un championnat</option>
          {Array.isArray(leagues) &&
            leagues.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
        </select>

        <input
          type="text"
          placeholder="URL du logo (ex: /images/clubs/milan.svg)"
          value={logo}
          onChange={(e) => setLogo(e.target.value)}
        />

        <button type="submit" className="btn-add" style={{ width: "100%" }}>
          {existingClub ? "Modifier" : "Ajouter"}
        </button>
      </form>
    </div>
  );
}

export default ClubForm;
