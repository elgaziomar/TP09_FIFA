import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Component/Navbar";
import About from "./Pages/About";
import Clubs from "./Pages/Clubs";
import Home from "./Pages/Home";
import Leagues from "./Pages/Leagues";
import Login from "./Pages/Login";
import Matchs from "./Pages/Matchs";
import Players from "./Pages/Players";
import Register from "./Pages/Register";
import LeagueDetails from "./Pages/LeagueDetails";
import ClubDetails from "./Pages/ClubDetails";
import PlayerDetails from "./Pages/PlayerDetails";
import MatchDetails from "./Pages/MatchDetails";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/leagues" element={<Leagues />} />
        <Route path="/clubs" element={<Clubs />} />
        <Route path="/matchs" element={<Matchs />} />
        <Route path="/players" element={<Players />} />
        <Route path="/leagues/:id" element={<LeagueDetails />} />
        <Route path="/clubs/:id" element={<ClubDetails />} />
        <Route path="/players/:id" element={<PlayerDetails />} />
        <Route path="/matchs/:id" element={<MatchDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;