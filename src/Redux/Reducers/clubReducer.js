const initialState = [
  {
    id: 1,
    name: "Manchester City",
    country: "Angleterre",
    leagueId: 700,
    abbreviation: "MCI",
    city: "Manchester",
    logo: "/images/clubs/city.svg",
    color: "#6CABDD",
  },
  {
    id: 2,
    name: "Arsenal",
    country: "Angleterre",
    leagueId: 700,
    abbreviation: "ARS",
    city: "Londres",
    logo: "/images/clubs/arsenal.png",
    color: "#EF0107",
  },
  {
    id: 3,
    name: "Real Madrid",
    country: "Espagne",
    leagueId: 740,
    abbreviation: "RMA",
    city: "Madrid",
    logo: "/images/clubs/real.jpg",
    color: "#FEBE10",
  },
  {
    id: 4,
    name: "FC Barcelona",
    country: "Espagne",
    leagueId: 740,
    abbreviation: "FCB",
    city: "Barcelone",
    logo: "/images/clubs/fcb.png",
    color: "#A50044",
  },
  {
    id: 5,
    name: "Wydad AC",
    country: "Maroc",
    leagueId: 3,
    abbreviation: "WAC",
    city: "Casablanca",
    logo: "/images/clubs/wydad.jpg",
    color: "#E30613",
  },
  {
    id: 6,
    name: "Raja CA",
    country: "Maroc",
    leagueId: 3,
    abbreviation: "RCA",
    city: "Casablanca",
    logo: "/images/clubs/raja.jpeg",
    color: "#008D36",
  },
  {
    id: 7,
    name: "AC Milan",
    country: "Italie",
    leagueId: 730,
    abbreviation: "ACM",
    city: "Milan",
    logo: "/images/clubs/milan.jpg",
    color: "#FB090B",
  },
];
function clubReducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_CLUB":
      return [...state, action.payload];
    case "UPDATE_CLUB":
      return state.map((club) =>
        String(club.id) === String(action.payload.id)
          ? { ...club, ...action.payload }
          : club,
      );
    case "DELETE_CLUB":
      return state.filter((club) => club.id !== action.payload.id);
    default:
      return state;
  }
}
export default clubReducer;
