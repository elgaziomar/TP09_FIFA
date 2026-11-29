const initialState = [];
function leagueReducer(state = initialState, action) {
  switch (action.type) {
    case "SET_LEAGUE":
      return action.payload;
    case "ADD_LEAGUE":
      return [...state, action.payload];
    case "UPDATE_LEAGUE":
      return state.map((league) =>
        String(league.id) === String(action.payload.id)
          ? { ...league, ...action.payload }
          : league,
      );
    case "DELETE_LEAGUE":
      return state.filter((league) => league.id !== action.payload.id);
    default:
      return state;
  }
}
export default leagueReducer;
