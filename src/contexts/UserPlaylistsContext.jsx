import { createContext, useContext, useEffect, useState } from "react";
import UserContext from "./UserContext";
import { listPlaylistsUser } from "../services/apiPlaylists";

const UserPlaylistContext = createContext([]);

export function UserPlaylistProvider({ children }) {
  const { user } = useContext(UserContext);
  const [playlistsUser, setPlaylistsUser] = useState([]);

  useEffect(() => {
    const getPlaylists = async () => {
      const [response] = await listPlaylistsUser();
      console.log(response)
      setPlaylistsUser(response);
    }
    getPlaylists();
  }, [user]);

  return (
    <UserPlaylistContext value={{ playlistsUser, setPlaylistsUser }}>
      {children}
    </UserPlaylistContext>
  );
}

export const UseUserPlaylistContext = () => useContext(UserPlaylistContext);

// export default UserPlaylistContext;
