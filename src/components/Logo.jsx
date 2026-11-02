import { NavLink } from "react-router";
import LogoImg  from "../assets/images/logos/Spotify_Primary_Logo_RGB_White.png"; 

function Logo({withName = true}) {
  return (
    <NavLink to="/" className="flex items-center gap-2" title="Fiecfy">
      <div className="w-10">
        <img src={LogoImg} alt="Logo Fiecfy White" />
      </div>
      {withName && "Fiecfy"}
    </NavLink>
  );
}

export default Logo;
