import Footer from "../components/Footer";
import { IoLogoInstagram, IoLogoFacebook } from "react-icons/io5";
import { RiTwitterXLine } from "react-icons/ri";
import Card from "../components/Card";
import ContainerScroll from "../components/ContainerScroll";
import SkeletonMusic from "../components/Skeletons/SkeletonMusic";
import { useEffect, useState } from "react";
import SkeletonArtist from "../components/Skeletons/SkeletonArtist";
import { listPublicPlaylists } from "../services/apiPlaylists";
import { notify } from "../utils/alert";
import getFileUrl from "../utils/getFileUrl";
import { listArtists } from "../services/apiArtists";
import { useNavigate, useOutletContext } from "react-router";
import { listSongs } from "../services/apiSongs";
import { useCardClick } from "../hooks/useCardClick";
import BannerPlaylist from "../components/Banners/BannerPlaylist";
import imagem_random from '../assets/images/defaults/imagem-card-default.png';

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
      { to: "https://ncs.io/royalty", label:"ncs.io", target_blank: true},
      { to: "/Support", label: "Support" },
      { to: "/App", label: "Free Mobile App" },
      { to: "/PopularCountry", label: "Popular by country" },
      { to: "/TopSongLyrics", label: "Top Song Lyrics" },
      { to: "/Import", label: "Import your music" }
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

const randomPlaylist = {
  name: "Random",
  picture_url:import.meta.env.VITE_URL_RANDOM_PLAYLIST,
  id: 0
};

function Home() {
  const navigate = useNavigate();
  const { notWidthLg } = useOutletContext();
  const [loading, setLoading] = useState(true);
  const [playlists, setPlaylists] = useState([]);
  const [songs, setSongs] = useState([]);
  const [artists, setArtists] = useState([]);
  const { cardClickFn, closeBanner, playlist, showBanner } = useCardClick();
  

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

  const cardSongClick = (song) => {
    cardClickFn({...randomPlaylist, songs:[song]});
  }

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
                img={getFileUrl(song.cover_image)}
                title={song.title}
                key={song.id}
                onBtnClick={song.audio_path ?()=> cardSongClick(song) : null}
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
            playlists.map((currPlaylist) => (
              <Card
                alt={`Cover playlist ${currPlaylist.name}`}
                img={getFileUrl(currPlaylist.picture_url)}
                title={currPlaylist.name}
                key={currPlaylist.id}
                onBtnClick={() => cardClickFn(currPlaylist)}
                titleClick={() => redirect(currPlaylist)}
                onCardClick={()=> notWidthLg ? cardClickFn(currPlaylist) : null}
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
                img={getFileUrl(artist.profile_pic_url)}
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
      <BannerPlaylist closeBanner={closeBanner} playlist={playlist} showBanner={showBanner} />
    </section>
  );
}

export default Home;
