import { BrowserRouter, Routes, Route } from "react-router";
import { observer } from "mobx-react-lite";
import Home from "./pages/Home";
import Game from "./pages/Game";
import Leaderboard from "./pages/Leaderboard";
import AuthChoice from "./components/User/AuthChoice";
import ProtectedRoute from "./components/User/ProtectedRoute";
import UserProfile from "./components/User/UserProfile";
import SelectDifficulty from "./pages/SelectDifficulty";

const App = observer(() => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route path="/auth" element={<AuthChoice />}></Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/play" element={<SelectDifficulty />} />
          <Route path="/play/:difficulty" element={<Game />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route
            path="/leaderboard"
            element={<Leaderboard></Leaderboard>}
          ></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
});

export default App;
