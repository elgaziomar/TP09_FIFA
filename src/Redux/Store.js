import { createStore,combineReducers,applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import loggerMiddleware from "./Middlewares/loggerMiddleware"

import authReducer from "./Reducers/authReducer";
import clubReducer from "./Reducers/clubReducer";
import leagueReducer from "./Reducers/leagueReducer";
import playerReducer from "./Reducers/playerReducer";
import matchReducer from "./Reducers/matchReducer";

const rootReducer=combineReducers({
    auth:authReducer,
    leagues:leagueReducer,
    clubs:clubReducer,
    players:playerReducer,
    matchs:matchReducer
})

const store=createStore(
    rootReducer,
    applyMiddleware(thunk,loggerMiddleware)
)
export default store