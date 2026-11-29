import axios from "axios";

const countries = {
  English: "Angleterre",
  Spanish: "Espagne",
  Italian: "Italie",
  German: "Allemagne",
  French: "France",
  Moroccan: "Maroc",
  Portuguese: "Portugal",
  Dutch: "Pays-Bas",
};

const botola = {
  id: 3,
  name: "Botola Pro",
  country: "Maroc",
  season: "2026-27 Botola",
  year: 2026,
  status: "active",
};

const formatLeague = (league) => {
  const season =
    league.season && typeof league.season === "object" ? league.season : {};
  const year = season.year || league.year || 2026;
  const country = typeof league.country === "string" && league.country;
  return {
    id: league.id,
    name: league.name,
    country: countries[league.name.split(" ")[0]] || country || "International",
    season:
      season.displayName ||
      season.name ||
      (typeof league.season === "string" && league.season) ||
      `${year}-${(year + 1) % 100} ${league.name}`,
    year,
    status: "active",
  };
};

export const fetchLeagues = () => {
  return (dispatch) => {
    axios
      .get("https://worldcup26.ir/get/soccer/leagues")
      .then((response) => {
        const leagues = response.data.leagues.map(formatLeague);
        const hasBotola = leagues.some((l) => l.name.includes("Botola"));
        dispatch({
          type: "SET_LEAGUE",
          payload: hasBotola ? leagues : [...leagues, botola],
        });
      })
      .catch((error) => {
        console.log(error);
      });
  };
};

export const addLeague = (League) => {
  return {
    type: "ADD_LEAGUE",
    payload: League,
  };
};
export const updateLeague = (League) => {
  return {
    type: "UPDATE_LEAGUE",
    payload: League,
  };
};
export const deleteLeague = (id) => {
  return {
    type: "DELETE_LEAGUE",
    payload: { id },
  };
};
