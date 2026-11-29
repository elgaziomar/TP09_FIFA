import { Link } from "react-router-dom";

function StatCard({ title, value, linkTo, linkText }) {
  return (
    <div className="stat-card">
      <h3>{title}</h3>
      <p className="stat-value">{value}</p>
      {linkTo && (
        <Link to={linkTo} className="btn-detail">
          {linkText || "Voir plus"}
        </Link>
      )}
    </div>
  );
}

export default StatCard;
