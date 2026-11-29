import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams, useNavigate, Link } from "react-router-dom";
import { addPlayer, updatePlayer } from "../Redux/Actions/playerActions";

function PlayerForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const players = useSelector((state) => state.players);
  const clubs = useSelector((state) => state.clubs);

  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [age, setAge] = useState("");
  const [number, setNumber] = useState("");
  const [clubId, setClubId] = useState("");
  const [photo, setPhoto] = useState("");
  const [country, setCountry] = useState("");

  const existingPlayer =
    id && Array.isArray(players)
      ? players.find((p) => String(p.id) === String(id))
      : null;

  useEffect(() => {
    if (existingPlayer) {
      setName(existingPlayer.name || "");
      setPosition(existingPlayer.position || "");
      setAge(existingPlayer.age || "");
      setNumber(existingPlayer.number || "");
      setClubId(existingPlayer.clubId || "");
      setPhoto(existingPlayer.photo || "");
      setCountry(existingPlayer.country || "");
    }
  }, [existingPlayer]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const playerData = {
      name,
      position,
      age: Number(age),
      number: Number(number),
      clubId,
      photo,
      country,
    };

    if (existingPlayer) {
      dispatch(updatePlayer({ ...existingPlayer, ...playerData }));
    } else {
      dispatch(addPlayer({ id: Date.now(), ...playerData }));
    }

    navigate("/players");
  };

  return (
    <div>
      <div className="page-header">
        <h2>{existingPlayer ? "Modifier un Joueur" : "Ajouter un Joueur"}</h2>
        <Link to="/players" className="btn-detail">
          Retour
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="form-card">
        <input
          type="text"
          placeholder="Nom du joueur"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Pays d'origine"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          required
        />

        <select
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          required
        >
          <option value="">Choisir un poste</option>
          <option value="Gardien">Gardien</option>
          <option value="Défenseur">Défenseur</option>
          <option value="Milieu">Milieu</option>
          <option value="Attaquant">Attaquant</option>
        </select>

        <input
          type="number"
          min="15"
          max="50"
          placeholder="Âge"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />

        <input
          type="number"
          min="1"
          max="99"
          placeholder="Numéro de maillot"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          required
        />

        <select
          value={clubId}
          onChange={(e) => setClubId(e.target.value)}
          required
        >
          <option value="">Choisir un club</option>
          {Array.isArray(clubs) &&
            clubs.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
        </select>

        <input
          type="text"
          placeholder="URL de la photo (ex: /images/players/haaland.jpeg)"
          value={photo}
          onChange={(e) => setPhoto(e.target.value)}
        />

        <button type="submit" className="btn-add" style={{ width: "100%" }}>
          {existingPlayer ? "Modifier" : "Ajouter"}
        </button>
      </form>
    </div>
  );
}

export default PlayerForm;
