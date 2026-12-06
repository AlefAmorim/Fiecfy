import { useNavigate } from "react-router";
import Button from "../components/Button";
import { LuPanelRightClose } from "react-icons/lu";
import { useContext, useState } from "react";
import { IoIosArrowBack } from "react-icons/io";
import Aside from "../components/Aside";
import PlaylistContext from "../contexts/PlaylistContext";
import getImageUrl from "../utils/getImgUrl";
import Card from "../components/Card";

const painelHiddenBtnStyle = `
w-full h-full flex items-center p-2 justify-center text-zinc-400 group-hover:text-zinc-300 cursor-pointer
`;

const defaultBtnStyle = `
absolute -translate-x-full group-hover:translate-0 transition-transform top-2 left-2 w-max! text-zinc-500 hover:scale-100! hover:text-zinc-400 h-max!
after:h-full after:bg-zinc-950/80 after:w-20 after:flex
`;

function AsideRight() {
  const navigate = useNavigate();
  const [hidden, setHidden] = useState(true);
  const { playlist } = useContext(PlaylistContext);

  return (
    // <Aside className={`lg:animate-slideLeft justify-center relative p-3 ${hidden?"w-[5%]! hover:w-[6%]!":"w-[30%]!"}`}>
    <Aside
      className={
        `lg:animate-slideLeft justify-center relative p-3 w-full overflow-y-auto` /*${hidden?"w-[30%]! ":"w-full!"}`*/
      }
    >
      <Button
        className={hidden ? painelHiddenBtnStyle : defaultBtnStyle}
        icon={
          hidden ? (
            <IoIosArrowBack size={30} />
          ) : (
            <LuPanelRightClose size={20} />
          )
        }
        title="Hidden player view"
        clickHandler={() => setHidden(!hidden)}
      />
      {!hidden &&
        (playlist ? (
          <div className="w-full h-full flex flex-col gap-3 overflow-y-auto">
            <div className="w-full flex justify-center">
              <img
                className="rounded-xl"
                src={getImageUrl(playlist.picture_url)}
                alt={`Image playlist ${playlist.name}`}
              />
            </div>
            <h2 className="text-lg font-semibold text-white">
              {playlist.name}
            </h2>
            <div className="bg-zinc-400/5 rounded-md w-full flex flex-col gap-2 p-3 overflow-y-auto">
              <h3>Songs</h3>
              {playlist.songs.map((song) => (
                <Card
                  img={song.cover_image}
                  title={song.title}
                  className="h-20! p-2 text-xs!  max-w-full bg-transparent! hover:bg-zinc-950/40! cursor-default"
                  alt={`Cover image song ${song.title}`}
                  classImg="w-15! h-15!"
                  cardStyle="playlist"
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3 text-center items-center justify-center">
            <h2 className="animate-slideLeft  font-bold text-2xl ">
              Find something to play
            </h2>
            <Button
              clickHandler={() => navigate("/Search")}
              label="Search"
              title="search to listen"
              className="animate-slideLeft delay-75 font-bold! bg-green-500 text-zinc-900"
            />
          </div>
        ))}
      {}
    </Aside>
  );
}

export default AsideRight;
