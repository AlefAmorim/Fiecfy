import { BrowserRouter as Router, Routes, Route } from "react-router";
import Home from "./pages/Home";
import Search from "./pages/Search";
import Layout from "./components/Layout";
import LogIn from "./pages/LogIn";
import SingUp from "./pages/SingUp";
import { useContext, useState } from "react";
import UserContext from "./contexts/UserContext";
import Auth from "./components/Auth";
import { Toaster } from "sonner";
import PlaylistContext from "./contexts/PlaylistContext";
import Profile from "./pages/Profile";

function App() {
  const [user, setUser] = useState(0);
  const [playlist, setPlaylist] = useState(null);
  return (
    <Router>
      <UserContext value={{ user, setUser }}>
        <Routes>
          <Route path="/SingUp" element={<SingUp />} />
          <Route path="/LogIn" element={<LogIn />} />
          <Route
            element={
              <Auth>
                <PlaylistContext value={{playlist, setPlaylist}}>
                  <Layout />
                </PlaylistContext>
              </Auth>
            }
          >
            <Route path="/" element={<Home />} />
            <Route path="/Search" element={<Search />} />
            <Route path="/Profile" element={<Profile />} />
          </Route>
          {/* </Auth> */}
        </Routes>
      </UserContext>
      <Toaster position="top-center" />
    </Router>
  );
}

export default App;
