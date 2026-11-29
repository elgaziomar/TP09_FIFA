import { useState } from "react"
import { useDispatch } from "react-redux"
import { useNavigate,Link } from "react-router-dom"
import { registerUser } from "../Redux/Actions/authActions"

function Register(){
    const [nom,setNom]=useState("")
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const dispatch=useDispatch()
    const navigate=useNavigate()
    const handleSubmit=(e)=>{
        e.preventDefault();
        dispatch(registerUser({id:Date.now(),nom,email,password}))
        navigate("/login")
    }
    return (
    <form onSubmit={handleSubmit} className="form-card" style={{ marginTop: "60px" }}>
      <h2 style={{ textAlign: "center", marginTop: 0, marginBottom: "20px" }}>
        ⚽ Créer un compte
      </h2>

      <input
        type="text"
        placeholder="Nom"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
      />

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
        S'inscrire
      </button>

      <p style={{ textAlign: "center", marginTop: "16px", marginBottom: 0, color: "#94a3b8", fontSize: "0.9rem" }}>
        Déjà un compte ?{" "}
        <Link to="/login" style={{ color: "#00e676", fontWeight: "600", textDecoration: "none" }}>
          Se connecter
        </Link>
      </p>
    </form>
  );
}
export default Register