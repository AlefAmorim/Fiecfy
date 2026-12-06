import { useContext, useState } from "react";
import UserContext from "../contexts/UserContext";
import PlaylistContext from "../contexts/PlaylistContext";

export function useCardClick() {
  const { user } = useContext(UserContext);
    const [showBanner, setShowBanner] = useState(false);
  const { playlist, setPlaylist } = useContext(PlaylistContext);

  const closeBanner = () => {
   setShowBanner(false);
   setPlaylist(null);
  }

  const cardClickFn = (clickedPlaylist) => {
     if (!user) setShowBanner(true);
     setPlaylist(clickedPlaylist);
  }
      

   return {
      cardClickFn,
      closeBanner,
      playlist,
      showBanner
   };
}