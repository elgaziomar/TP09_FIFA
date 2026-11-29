import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../Redux/Actions/authActions";
import Icon from "../Component/Icons";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const users = useSelector((state) => state.auth.users);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    const user = users.find(
      (u) => u.username === username && u.password === password,
    );
    if (user) {
      dispatch(loginUser(user));
      navigate("/");
    } else {
      setError("login ou mot de passe n'est pas valide");
    }
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="form-card"
      style={{ marginTop: "8vh" }}
    >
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
      <h2>Connexion</h2>

      {error && <p className="form-error">{error}</p>}

      <input
        type="text"
        placeholder="Nom utilisateur"
        aria-label="Nom utilisateur"
        autoComplete="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Mot de passe"
        aria-label="Mot de passe"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button type="submit" className="btn-add">
        Se connecter
      </button>

      <Link to="/register" className="form-link">
        Si vous n'êtes pas inscrit, inscrivez-vous maintenant !!!
      </Link>
    </form>
  );
}
export default Login;
