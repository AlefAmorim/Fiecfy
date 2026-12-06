import { useNavigate } from "react-router";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import Button from "../components/Button";
import Player from "../components/Player/Player";
import { useContext, useEffect, useState } from "react";
import UserContext from "../contexts/UserContext";
import PlaylistContext from "../contexts/PlaylistContext";

function FooterLayout({
  links, 
  notWidthLg
}) {
  const navigate = useNavigate();
  const { user } = useContext(UserContext);

    return (
      <div className="w-full relative flex justify-center bg-transparent">
        {notWidthLg &&
        <Navbar
          links={links}
          className="w-full! justify-center -translate-y-1 relative! m-auto bottom-2! gap-5! animate-slideUp"
          position="BOTTOM"
        />
        }
        {
          user 
          ?
            <Player />
          :
          !notWidthLg && (<div className="m-1 w-full">
            <Banner bannerStyle="2" clickHandle={() => navigate("/SingUp")} className="rounded-md p-2 pl-3 pr-4 flex gap-2 justify-between items-center text-white">
              <div>
                <h3 className="font-semibold">Preview Fiecfy</h3>
                <p className="text-sm">Sing up to get unlimited songs and podcasts with occasional ads. No credit card needed.</p>
              </div>  
              <Button clickHandler={()=> navigate("/Singup")} className="w-100 h-10 hover:scale-103 flex p-3 items-center font-bold bg-zinc-100 hover:bg-zinc-200 text-sm  text-zinc-800" label="Sign up free"/>
            </Banner>
          </div>)}
      </div>
    )
}

export default FooterLayout;