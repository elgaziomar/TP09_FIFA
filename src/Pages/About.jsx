function About() {
  return (
    <div className="about">
      <div className="page-header">
        <h2>À propos</h2>
      </div>

      <div className="about-grid">
        <div className="about-card accent">
          <h3>Objectif du projet</h3>
          <p>
            Cette application web permet de gérer les données du football :
            consultation des championnats via une API, et gestion complète
            (CRUD) des clubs, joueurs et matchs.
          </p>
        </div>

        <div className="about-card warm">
          <h3>Technologies utilisées</h3>
          <p>React, React Router, Redux, Redux Thunk et Axios.</p>
        </div>
      </div>
    </div>
  );
}

export default About;
