import { useContext, useEffect, useState } from "react";
import PlaylistContext from "../contexts/PlaylistContext";
import getImageUrl from "../utils/getImgUrl";
import Card from "../components/Card";
import { TbExplicit, TbExplicitOff } from "react-icons/tb";
import { FiClock } from "react-icons/fi";
import { useParams } from "react-router";
import { getPlaylistById } from "../services/apiPlaylists";
import Button from "../components/Button"; 
import { PiPlayFill } from "react-icons/pi";
import { NavLink } from "react-router";
import { GoHome } from "react-icons/go";
import SkeletonPlaylistDetails from "../components/Skeletons/SkeletonPlaylistDetails";

const titles = [
  { field: "cover_image", label: "Image"},
  { field: "track_number", label: "#", className:"hidden md:flex"},
  { field: "title", label: "Title" },
  // { field: "is_explicit", label: "Explicit" },
  { field: "duration_formatted", label: <FiClock size={20} />, className:"" },
];

function PlaylistDetails() {
  const params = useParams();
  const { setPlaylist } = useContext(PlaylistContext);
  const [playlistDetails, setPlaylistDetails] = useState(null);
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getPlaylist = async () => {
      const response = await getPlaylistById(params.id);
      setSongs(response?.songs);
      setPlaylistDetails(response);
      setLoading(false);
    };
    getPlaylist();
  }, []);

  return (
    
      loading 
      ? <SkeletonPlaylistDetails />
      :
    <section className="w-full  h-full bg-gradient-black default-round-lg p-4 overflow-y-auto">
      {playlistDetails ? (
        <section className="flex flex-col gap-10 ">
          <section className="flex gap-3 items-end">
            <div className="lg:w-1/4 h-full rounded-md">
              <img
                className="rounded-md"
                src={getImageUrl(playlistDetails.picture_url)}
                alt={`Image playlist ${playlistDetails.name}`}
              />
            </div>
            <section className="flex flex-col gap-3">
              <h2 className="text-5xl font-bold text-zinc-100 flex flex-col">
                <span className="text-lg text-zinc-100">Playlist</span>
                {playlistDetails.name}
              </h2>
              <p className="font-semibold text-lg text-zinc-400">
                <span key="songs-count" className="text-green-500">
                  {songs.length}
                </span>{" "}
                songs
              </p>
            </section>
            <section>
              <Button className="bg-green-500 w-15! h-15! shadow-[0_0_6px_#242424] hover:shadow-[0_0_2px_#242424]   hover:scale-104 ml-10 transition-transform rounded-full text-zinc-950" title="play playlist" icon={<PiPlayFill size={25}/>} clickHandler={() => setPlaylist(playlistDetails)} id="btn-play-card" type="button"/>
            </section>
          </section>
          <section className="w-full">
            <section className={`w-full grid grid-cols-3 md:grid-cols-4 items-center`}>
              {titles.map((title) => (
                <h3 className={`font-semibold text-lg text-zinc-200 ${title.className}`}>
                  {title.label}
                </h3>
              ))}
            </section>
            <section className="w-full">
              {songs.map((song, idx) => (
                <Card
                  className="w-full! grid items-center grid-cols-3 md:grid-cols-4"
                  key={idx}
                >
                  <div className="h-20 rounded-md">
                    <img
                      className="h-full rounded-md"
                      src={song.cover_image}
                      alt={`Image song ${song.title}`}
                    />
                  </div>
                  <span key={`track-${idx}`} className="hidden md:flex">{idx + 1}</span>
                  <h4 className="text-balance">
                    {song.title}
                    <span
                      className="text-center text-green-500 w-full "
                      key={`explicit-${idx}`}
                    >
                      {song.is_explicit ? (
                        <TbExplicit size={20} />
                      ) : (
                        <TbExplicitOff size={20} />
                      )}
                    </span>
                    </h4>
                  <span key={`duration-${idx}`} >{song.duration_formatted}</span>
                </Card>
              ))}
            </section>
          </section>
        </section>
      ) : (
        <section className="w-full h-full flex flex-col gap-3 justify-center items-center">
          <span className="font-bold text-5xl text-green-500">404</span>
          <h2 className="font-bold text-zinc-100 text-3xl">Sorry, We don't found the especified playlist</h2>
          <p className="font-bold text-zinc-300 text-lg">Explore our available playlists</p>
          <NavLink to="/" className="flex border-2 border-zinc-100 w-max text-zinc-100 p-2 font-semibold rounded-full hover:bg-zinc-100 hover:text-primary">
            <GoHome size={25} />
            Go Home
          </NavLink>
        </section>
      )}
    </section>
    
  );
}

export default PlaylistDetails;
