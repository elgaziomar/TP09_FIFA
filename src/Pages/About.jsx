function About() {
 return (
    <div className="detail-card">
      <h2 style={{ color: "#00e676", marginTop: 0, marginBottom: "20px", textAlign: "center" }}>
        À propos de FIFA Manager
      </h2>

      <div className="stats-grid">
        <div className="league-card">
          <h3 style={{ marginTop: 0, color: "#00e676" }}>Objectif du projet</h3>
          <p style={{ color: "#94a3b8", lineHeight: "1.6", marginBottom: 0 }}>
            Cette application web permet de gérer les données du football :
            consultation des championnats via une API, et gestion complète
            (CRUD) des clubs, joueurs et matchs.
          </p>
        </div>

        <div className="league-card" style={{ borderLeftColor: "#fbbf24" }}>
          <h3 style={{ marginTop: 0, color: "#fbbf24" }}>Technologies utilisées</h3>
          <p style={{ color: "#94a3b8", lineHeight: "1.6", marginBottom: 0 }}>
            React, React Router, Redux, Redux Thunk et Axios.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
