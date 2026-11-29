import { useState } from "react"
import { useDispatch } from "react-redux"
import { useNavigate,Link } from "react-router-dom"
import { loginUser } from "../Redux/Actions/authActions"

function Login(){
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const dispatch=useDispatch()
    const navigate=useNavigate()
    const handleSubmit=(e)=>{
        e.preventDefault();
        dispatch(loginUser({email,password}))
        navigate("/")
    }
    return (
    <form onSubmit={handleSubmit} className="form-card" style={{ marginTop: "60px" }}>
      <h2 style={{ textAlign: "center", marginTop: 0, marginBottom: "20px" }}>
        ⚽ Connexion
      </h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit" className="btn-add" style={{ width: "100%" }}>
        Se connecter
      </button>

      <p style={{ textAlign: "center", marginTop: "16px", marginBottom: 0, color: "#94a3b8", fontSize: "0.9rem" }}>
        Pas encore de compte ?{" "}
        <Link to="/register" style={{ color: "#00e676", fontWeight: "600", textDecoration: "none" }}>
          Créer un compte
        </Link>
      </p>
    </form>
  );
}
export default Login