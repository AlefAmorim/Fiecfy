import Footer from "../components/Footer";
import { IoLogoInstagram, IoLogoFacebook } from "react-icons/io5";
import { RiTwitterXLine } from "react-icons/ri";
import { artistas, trends } from "../mockData/playlists";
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
  const [loading, setLoading] = useState(true);
  const [playlists, setPlaylists] = useState([]);
  const [artists, setArtists] = useState([]);
  const { setPlaylist } = useContext(PlaylistContext);

  const fetchArtists = async () => {
    const [dataArtists] = await listArtists();
    if (dataArtists.message) notify("error", dataArtists.message);
    return dataArtists;
  };
  const fetchPlaylists = async () => {
    const [dataPlaylists] = await listPublicPlaylists();
    if (dataPlaylists.message) notify("error", dataPlaylists.message);
    return dataPlaylists;
  };

  const cardClick = (playlist) => setPlaylist(playlist);

  useEffect(() => {
    const fetchDatas = async () => {
      setPlaylists(await fetchPlaylists());
      setArtists(await fetchArtists());
      setLoading(false);
    };
    fetchDatas();
  }, []);

  return (
    // <section className="animate-fadeIn lg:rounded-md bg-linear-to-t from-primary from-70% to-[#242424] bg-local overflow-y-scroll pl-4 pt-4 pb-4 max-h-[90dvh] lg:max-h-[70dvh]">
    <section className="animate-fadeIn lg:rounded-md bg-linear-to-t from-primary from-70% to-[#242424] bg-local overflow-y-scroll pl-4 pt-4 pb-4 h-full">
      <section className="pt-3">
        <h2 className="w-full h-full pl-2 text-xl font-bold text-zinc-100">
          Trending Songs
        </h2>
        {/* Trends */}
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
                onBtnClick={()=> cardClick(playlist)}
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
    </section>
  );
}

export default Home;
