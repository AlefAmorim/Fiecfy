import Footer from "../components/Footer";
import { IoLogoInstagram, IoLogoFacebook } from "react-icons/io5";
import { RiTwitterXLine } from "react-icons/ri";
import Card from "../components/Card";
import ContainerScroll from "../components/ContainerScroll";
import SkeletonMusic from "../components/Skeletons/SkeletonMusic";
import { useContext, useEffect, useState } from "react";
import SkeletonArtist from "../components/Skeletons/SkeletonArtist";
import { listPublicPlaylists } from "../services/apiPlaylists";
import { notify } from "../utils/alert";
import getImageUrl from "../utils/getImgUrl";
import { listArtists } from "../services/apiArtists";
import PlaylistContext from "../contexts/PlaylistContext";
import UserContext from "../contexts/UserContext";
import Banner from "../components/Banner";
import { createPortal } from "react-dom";
import { NavLink, useNavigate } from "react-router";
import Button from "../components/Button";
import { listSongs } from "../services/apiSongs";

const itemsFooter = [
  {
    title: "Company",
    links: [
      { to: "/About", label: "About" },
      { to: "/Jobs", label: "Jobs" },
      { to: "/ForTheRecord", label: "For the Record" },
    ],
  },
  {
    title: "Communities",
    links: [
      { to: "/Artists", label: "For Artists" },
      { to: "/Creators", label: "For Creators" },
      { to: "/Authors", label: "For Authors" },
      { to: "/Developers", label: "Developers" },
      { to: "/Advertising", label: "Advertising" },
      { to: "/Investors", label: "Investors" },
      { to: "/Vendors", label: "Vendors" },
    ],
  },
  {
    title: "Communities",
    links: [
      { to: "/Artists", label: "For Artists" },
      { to: "/Creators", label: "For Creators" },
      { to: "/Authors", label: "For Authors" },
      { to: "/Developers", label: "Developers" },
      { to: "/Advertising", label: "Advertising" },
      { to: "/Investors", label: "Investors" },
      { to: "/Vendors", label: "Vendors" },
    ],
  },
  {
    title: "Useful links",
    links: [
      { to: "/Support", label: "Support" },
      { to: "/App", label: "Free Mobile App" },
      { to: "/PopularCountry", label: "Popular by country" },
      { to: "/TopSongLyrics", label: "Top Song Lyrics" },
      { to: "/Import", label: "Import your music" },
    ],
  },
  {
    title: "Spotify Plans",
    links: [
      { to: "/Individual", label: "Premium Individual" },
      { to: "/Duo", label: "Premium Duo" },
      { to: "/Family", label: "Premium Family" },
      { to: "/Student", label: "Premium Student" },
      { to: "/Free", label: "Spotify Free" },
    ],
  },
  {
    direction: "row",
    links: [
      {
        to: "/Individual",
        label: (
          <span className="w-10 h-10 flex items-center justify-center hover:bg-zinc-400/40  rounded-full">
            <IoLogoInstagram />
          </span>
        ),
      },
      {
        to: "/Duo",
        label: (
          <span className="w-10 h-10 flex items-center justify-center hover:bg-zinc-400/40  rounded-full">
            <RiTwitterXLine />
          </span>
        ),
      },
      {
        to: "/Family",
        label: (
          <span className="w-10 h-10 flex items-center justify-center hover:bg-zinc-400/40  rounded-full">
            <IoLogoFacebook />
          </span>
        ),
      },
    ],
  },
];

function Home() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [showBanner, setShowBanner] = useState(false);
  const [playlists, setPlaylists] = useState([]);
  const [songs, setSongs] = useState([]);
  const [artists, setArtists] = useState([]);
  const { playlist, setPlaylist } = useContext(PlaylistContext);
  const { user } = useContext(UserContext);

  const fetchArtists = async () => {
    const dataArtists = await listArtists();
    if (dataArtists?.error) notify("error", dataArtists.error);
    return dataArtists[0];
  };
  const fetchPlaylists = async () => {
    const dataPlaylists = await listPublicPlaylists();
    if (dataPlaylists?.error) notify("error", dataPlaylists.error);
    return dataPlaylists[0];
  };
  const fetchSongs = async () => {
    const dataSongs = await listSongs();
    if (dataSongs?.error) notify("error", dataSongs.error);
    return dataSongs[0];
  };

  const redirect = (playlist) => {
    navigate(`/Playlist/Details/${playlist.id}`,);
  }

  const closeBanner = () => setShowBanner(false);

  const cardClick = (playlist) => {
    setPlaylist(playlist);
    if (!user) setShowBanner(true);
  };

  useEffect(() => {
    const fetchDatas = async () => {
      setPlaylists(await fetchPlaylists());
      setArtists(await fetchArtists());
      setSongs(await fetchSongs());
      setLoading(false);
    };
    fetchDatas();
  }, []);

  return (
    // <section className="animate-fadeIn lg:rounded-md bg-linear-to-t from-primary from-70% to-[#242424] bg-local overflow-y-scroll pl-4 pt-4 pb-4 max-h-[90dvh] lg:max-h-[70dvh]">
    <section className="animate-fadeIn default-round-lg bg-gradient-black bg-local overflow-y-scroll pl-4 pt-4 pb-4 h-full">
      <section className="pt-3">
        <h2 className=" w-full h-full pl-2 font-bold text-xl text-zinc-100">
          Popular Songs
        </h2>
        <ContainerScroll hasScrollButtons={true}>
          {loading ? (
            <SkeletonMusic />
          ) : (
            songs.map((song) => (
              <Card
                alt={`Image song ${song.title}`}
                img={getImageUrl(song.cover_image)}
                title={song.title}
                key={song.id}
                // onBtnClick={()=> cardClick(artist)}
              />
            ))
          )}
        </ContainerScroll>
      </section>
      <section className="pt-3">
        <h2 className="w-full h-full pl-2 text-xl font-bold text-zinc-100">
          Popular Playlists
        </h2>
        <ContainerScroll hasScrollButtons={true}>
          {loading ? (
            <SkeletonMusic />
          ) : (
            playlists.map((playlist) => (
              <Card
                alt={`Cover playlist ${playlist.name}`}
                img={getImageUrl(playlist.picture_url)}
                title={playlist.name}
                key={playlist.id}
                onBtnClick={() => cardClick(playlist)}
                titleClick={() => redirect(playlist)}
                // onBtnClick={()=> verify(()=>alert("ok"))}
              />
            ))
          )}
        </ContainerScroll>
      </section>
      <section>
        <h2 className=" w-full h-full pl-2 font-bold text-xl text-zinc-100">
          Popular Artists
        </h2>
        <ContainerScroll hasScrollButtons={true}>
          {loading ? (
            <SkeletonArtist />
          ) : (
            artists.map((artist) => (
              <Card
                alt={`Image artist ${artist.name}`}
                img={getImageUrl(artist.profile_pic_url)}
                title={artist.name}
                key={artist.id}
                classImg="lg:rounded-full!"
                // onBtnClick={()=> cardClick(artist)}
              />
            ))
          )}
        </ContainerScroll>
      </section>
      <Footer items={itemsFooter} />
      {showBanner &&
        createPortal(
          <Banner
            className="animate-fadeIn absolute top-0 bg-zinc-900/50 w-dvw h-dvh z-50 flex justify-center items-center flex-col"
            clickHandler={closeBanner}
          >
            <div className="w-max">
              <Button
                clickHandler={closeBanner}
                label="Close"
                className="underline text-zinc-400"
              />
              <div
                className="w-150 h-max p-3 flex gap-3 items-center rounded-md bg-gradient-black"
                /*bg-linear-to-t from-green-600 to-green-800"*/ onClick={(e) =>
                  e.stopPropagation()
                }
              >
                <img
                  src={getImageUrl(playlist?.picture_url)}
                  alt={`Image playlist ${playlist?.name || ""}`}
                  className="rounded-sm"
                />
                <div className="text-center">
                  <h3 className="font-bold text-xl text-zinc-100">
                    Do do you wan't to hear the {playlist?.name} playlist?
                  </h3>
                  <p className="font-medium mt-5 text-sm text-zinc-300 ">
                    Do the{" "}
                    {
                      <NavLink
                        to="/Login"
                        className="font-semibold underline hover:text-zinc-100"
                      >
                        Login
                      </NavLink>
                    }{" "}
                    or{" "}
                    {
                      <NavLink
                        to="/SingUp"
                        className="font-semibold underline hover:text-zinc-100"
                      >
                        SingUp
                      </NavLink>
                    }{" "}
                    to enjoy this and much more...
                  </p>
                </div>
              </div>
            </div>
          </Banner>,
          document.body,
        )}
    </section>
  );
}

export default Home;
