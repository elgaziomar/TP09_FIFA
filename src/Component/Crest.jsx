import { useState } from "react";

function Crest({ club, size }) {
  const [failed, setFailed] = useState(null);
  const style = size ? { "--size": `${size}px` } : {};
  if (!club) {
    return (
      <span className="crest crest-fallback" style={style} aria-hidden="true">
        ?
      </span>
    );
  }
  if (!club.logo || failed === club.logo) {
    return (
      <span
        className="crest crest-fallback"
        style={{ ...style, "--crest-color": club.color }}
        aria-hidden="true"
      >
        {(club.abbreviation || club.name || "?").slice(0, 3)}
      </span>
    );
  }
  return (
    <span className="crest" style={style}>
      <img
        src={club.logo}
        alt={club.name}
        onError={() => setFailed(club.logo)}
      />
    </span>
  );
}

export default Crest;
