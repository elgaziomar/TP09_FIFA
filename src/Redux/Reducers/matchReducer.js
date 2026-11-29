const initialState = [
  {
    id: 1,
    leagueId: 700,
    homeClubId: 1,
    awayClubId: 2,
    date: "2026-01-10",
    time: "16:00",
    stadium: "Etihad Stadium",
    homeScore: 2,
    awayScore: 1,
    duration: 90,
    homeScorers: [1, 1],
    awayScorers: [3],
    status: "Terminé",
  },
  {
    id: 2,
    leagueId: 740,
    homeClubId: 3,
    awayClubId: 4,
    date: "2026-01-15",
    time: "20:00",
    stadium: "Santiago Bernabéu",
    homeScore: 2,
    awayScore: 2,
    duration: 90,
    homeScorers: [4, 4],
    awayScorers: [5, 5],
    status: "Terminé",
  },
  {
    id: 3,
    leagueId: 3,
    homeClubId: 5,
    awayClubId: 6,
    date: "2026-11-22",
    time: "18:00",
    stadium: "Stade Mohammed V",
    homeScore: null,
    awayScore: null,
    duration: 0,
    homeScorers: [],
    awayScorers: [],
    status: "À venir",
  },
  {
    id: 4,
    leagueId: 730,
    homeClubId: 7,
    awayClubId: 3,
    date: "2026-11-25",
    time: "20:45",
    stadium: "San Siro",
    homeScore: null,
    awayScore: null,
    duration: 0,
    homeScorers: [],
    awayScorers: [],
    status: "À venir",
  },
  {
    id: 5,
    leagueId: 700,
    homeClubId: 2,
    awayClubId: 1,
    date: "2026-11-28",
    time: "17:30",
    stadium: "Emirates Stadium",
    homeScore: null,
    awayScore: null,
    duration: 0,
    homeScorers: [],
    awayScorers: [],
    status: "À venir",
  },
];
function matchReducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_MATCH":
      return [...state, action.payload];
    case "UPDATE_MATCH":
      return state.map((match) =>
        String(match.id) === String(action.payload.id)
          ? { ...match, ...action.payload }
          : match,
      );
    case "DELETE_MATCH":
      return state.filter((match) => match.id !== action.payload.id);

    default:
      return state;
  }
}
export default matchReducer;
