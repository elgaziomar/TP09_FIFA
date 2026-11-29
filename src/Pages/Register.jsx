import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../Redux/Actions/authActions";
import Icon from "../Component/Icons";

function Register() {
  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    username: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [error, setError] = useState("");
  const users = useSelector((state) => state.auth.users);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    const { confirm, ...user } = form;
    if (user.password !== confirm) {
      setError("Les mots de passe ne correspondent pas");
    } else if (users.some((u) => u.username === user.username)) {
      setError("Ce nom utilisateur existe déjà");
    } else {
      dispatch(registerUser({ id: Date.now(), ...user }));
      navigate("/login");
    }
  };
  const fields = [
    { name: "nom", type: "text", label: "Nom" },
    { name: "prenom", type: "text", label: "Prénom" },
    { name: "username", type: "text", label: "Nom utilisateur" },
    { name: "email", type: "email", label: "Email" },
    { name: "password", type: "password", label: "Mot de passe" },
    { name: "confirm", type: "password", label: "Confirmation mot de passe" },
  ];
  return (
    <form onSubmit={handleSubmit} className="form-card">
      <div className="auth-brand">
        <span className="brand">
          <span className="brand-mark">
            <Icon name="ball" />
          </span>
          <span>
            FIFA <b>26</b>
          </span>
        </span>
      </div>
      <h2>Créer un compte</h2>

      {error && <p className="form-error">{error}</p>}

      {fields.map((field) => (
        <input
          key={field.name}
          name={field.name}
          type={field.type}
          placeholder={field.label}
          aria-label={field.label}
          value={form[field.name]}
          onChange={handleChange}
          required
        />
      ))}

      <button type="submit" className="btn-add">
        S'inscrire
      </button>

      <Link to="/login" className="form-link">
        Déjà un compte ? Se connecter
      </Link>
    </form>
  );
}
export default Register;
