import { Link } from "react-router-dom";
import Icon from "./Icons";

function StatCard({ title, value, linkTo, linkText }) {
  const content = (
    <>
      <h3>{title}</h3>
      <p className="stat-value">{value}</p>
      {linkTo && (
        <>
          <Icon name="arrow" className="stat-arrow" />
          <span className="sr-only">{linkText || "Voir plus"}</span>
        </>
      )}
    </>
  );
  return linkTo ? (
    <Link to={linkTo} className="stat-card">
      {content}
    </Link>
  ) : (
    <div className="stat-card">{content}</div>
  );
}

export default StatCard;
