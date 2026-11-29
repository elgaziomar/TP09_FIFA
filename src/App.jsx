import "./App.css";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  BrowserRouter,
  Route,
  Routes,
  Navigate,
  Outlet,
} from "react-router-dom";
import { fetchLeagues } from "./Redux/Actions/leagueActions";
import Navbar from "./Component/Navbar";
import About from "./Pages/About";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Logout from "./Pages/Logout";
import Register from "./Pages/Register";
import Leagues from "./Pages/Leagues";
import LeagueDetails from "./Pages/LeagueDetails";
import LeagueForm from "./Pages/LeagueForm";
import Clubs from "./Pages/Clubs";
import ClubDetails from "./Pages/ClubDetails";
import ClubForm from "./Pages/ClubForm";
import Players from "./Pages/Players";
import PlayerDetails from "./Pages/PlayerDetails";
import PlayerForm from "./Pages/PlayerForm";
import Matchs from "./Pages/Matchs";
import MatchDetails from "./Pages/MatchDetails";
import MatchForm from "./Pages/MatchForm";

function PrivateRoute() {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

function App() {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const total = useSelector((state) => state.leagues.length);

  useEffect(() => {
    if (isAuthenticated && total === 0) {
      dispatch(fetchLeagues());
    }
  }, [dispatch, isAuthenticated, total]);

  return (
    <BrowserRouter>
      <Navbar />
      <div className="page-container">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/logout" element={<Logout />} />
          <Route element={<PrivateRoute />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/leagues" element={<Leagues />} />
            <Route path="/leagues/:id" element={<LeagueDetails />} />
            <Route path="/addLeague" element={<LeagueForm />} />
            <Route path="/leagues/:id/edit" element={<LeagueForm />} />
            <Route path="/clubs" element={<Clubs />} />
            <Route path="/clubs/:id" element={<ClubDetails />} />
            <Route path="/addclub" element={<ClubForm />} />
            <Route path="/clubs/:id/edit" element={<ClubForm />} />
            <Route path="/players" element={<Players />} />
            <Route path="/players/:id" element={<PlayerDetails />} />
            <Route path="/addplayer" element={<PlayerForm />} />
            <Route path="/players/:id/edit" element={<PlayerForm />} />
            <Route path="/matchs" element={<Matchs />} />
            <Route path="/matchs/:id" element={<MatchDetails />} />
            <Route path="/addMatch" element={<MatchForm />} />
            <Route path="/matchs/:id/edit" element={<MatchForm />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
