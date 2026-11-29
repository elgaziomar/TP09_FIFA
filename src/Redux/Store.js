import { createStore, combineReducers, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import loggerMiddleware from "./Middlewares/loggerMiddleware";

import authReducer from "./Reducers/authReducer";
import clubReducer from "./Reducers/clubReducer";
import leagueReducer from "./Reducers/leagueReducer";
import playerReducer from "./Reducers/playerReducer";
import matchReducer from "./Reducers/matchReducer";

const rootReducer = combineReducers({
  auth: authReducer,
  leagues: leagueReducer,
  clubs: clubReducer,
  players: playerReducer,
  matchs: matchReducer,
});

const loadAuth = () => {
  try {
    const auth = JSON.parse(localStorage.getItem("auth"));
    return auth ? { auth } : undefined;
  } catch (error) {
    return undefined;
  }
};

const store = createStore(
  rootReducer,
  loadAuth(),
  applyMiddleware(thunk, loggerMiddleware),
);

store.subscribe(() => {
  try {
    localStorage.setItem("auth", JSON.stringify(store.getState().auth));
  } catch (error) {
    console.log(error);
  }
});
export default store;
