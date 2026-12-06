import { BrowserRouter as Router, Routes, Route } from "react-router";
import Layout from "./components/Layout";
import Protected from "./components/Protected";
import Auth from "./components/Auth";
import Home from "./pages/Home";
import Search from "./pages/Search";
import LogIn from "./pages/LogIn";
import SingUp from "./pages/SingUp";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import UserLibrary from "./pages/UserLibrary";
import PlaylistDetails from "./pages/PlaylistDetails";
import UserContext from "./contexts/UserContext";
import { UserPlaylistProvider } from "./contexts/UserPlaylistsContext";
import PlaylistContext from "./contexts/PlaylistContext";
import {  useState } from "react";
import { Toaster } from "sonner";
import { EffectContextProvider } from "./contexts/EffectsContext";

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
                        <EffectContextProvider>
                           <UserPlaylistProvider>
                              <PlaylistContext
                                 value={{ playlist, setPlaylist }}
                              >
                                 <Layout />
                              </PlaylistContext>
                           </UserPlaylistProvider>
                        </EffectContextProvider>
                     </Auth>
                  }
               >
                  <Route path="/" element={<Home />} />
                  <Route path="/Search" element={<Search />} />
                  {
                     <Route element={<Protected />}>
                        <Route path="/Profile" element={<Profile />} />
                        <Route
                           path="/Playlist/Details/:id"
                           element={<PlaylistDetails />}
                        />
                        <Route path="/Library" element={<UserLibrary />} />
                     </Route>
                  }
                  <Route path="*" element={<NotFound />} />
               </Route>
            </Routes>
         </UserContext>
         <Toaster position="top-center" />
      </Router>
   );
}

export default App;
