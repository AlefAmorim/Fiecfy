import Header from "../components/Header";
import Button from "../components/Button";
import { FaPlus } from "react-icons/fa6";
import Card from "../components/Card";
import Aside from "../components/Aside";
import { useContext, useState } from "react";
import PlaylistContext from "../contexts/PlaylistContext";
import UserContext from "../contexts/UserContext";
import { createPlaylist } from "../services/apiPlaylists";
import getFileUrl from "../utils/getFileUrl.js";
import ModalCreatePlaylist from "../components/Modais/ModalCreatePlaylist";
import { LuPanelLeftClose, LuPanelLeftOpen } from "react-icons/lu";
import { notify } from "../utils/alert.js";
import { useNavigate } from "react-router";
import Banner from "../components/Banner.jsx";
import { NavLink } from "react-router";
import { createPortal } from "react-dom";
import { IoClose } from "react-icons/io5";
import { UseUserPlaylistContext } from "../contexts/UserPlaylistsContext.jsx";

const painelHiddenBtnStyle = `
w-full h-full flex items-center p-2 justify-center text-zinc-400 group-hover:text-zinc-300 cursor-pointer
`;

const defaultBannerLinkClass = `w-2/4 text-center font-semibold flex items-center  justify-center rounded-full p-1 border-2 border-zinc-100 hover:bg-zinc-100 hover:text-zinc-900 transition-colors`;

const triangleClass = `
before:content-[''] before:inline before:absolute before:border-10 before:top-10 before:-left-2.5 before:border-t-10 before:border-b-10 before:border-l-0 before:border-r-10 before:border-t-transparent before:border-b-transparent before:border-green-500`

const defaultBtnStyle = `
absolute -translate-x-full z-50 group-hover:translate-0 transition-transform top-2 left-2 w-max! text-zinc-500 hover:scale-100! hover:text-zinc-400 h-max!
pointer-events-auto
`;

const btnCardStyle = `
flex text-zinc-900 w-40! font-bold! text-sm h-max! bg-zinc-100
`;

const cardsAside = [
  {
    title: "Create your first playlist",
    text: "It's easy, we'll help you",
    textBtn: "Create playlist",
    // clickHandler: () => {},
    titleBtn: "Create Playlist",
  },
  {
    title: "Let's find some podcasts to follow",
    text: "We'll keep you updated on new episodes",
    textBtn: "Browse podcasts",
    // clickHandler: () => window.location.href = "/Login",
    titleBtn: "Browse podcasts",
  },
];

function AsideLeft() {
  const navigate = useNavigate();
  const { playlistsUser, refreshPlaylists } = UseUserPlaylistContext();
  const { user } = useContext(UserContext);
  const { setPlaylist } = useContext(PlaylistContext);
  const [hidden, setHidden] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const createHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

      const formData = new FormData(e.target);
      formData.append("user_id", user.id);
      const response = await createPlaylist(formData);
      if (response.error) notify("error", response.error)
      else {
      notify("success", response.message);
        refreshPlaylists();
      }
    setLoading(false);
    setModalOpen(modalOpen);
  };

  const closeModal = () => {
    setModalOpen(!modalOpen);
  };

  const changeCurrentPlaylist = (clickedPlaylist) => {
    setPlaylist(clickedPlaylist);
  };

  return (
    // <aside className="w-[30%] bg-primary rounded-md">
    <Aside className={`relative ${hidden ? "w-max" : "w-full"}`}>
      {user && Object.keys(user).length ? (
        <div className="absolute w-full h-full after:h-full after:absolute after:bg-zinc-950/20 after:w-[50%] after:flex after:z-40 after:-translate-x-full after:transition-transform group-hover:after:translate-0 after:top-0 pointer-events-none">
          <Button
            className={defaultBtnStyle}
            icon={
              hidden ? (
                <LuPanelLeftOpen size={20} />
              ) : (
                <LuPanelLeftClose size={20} />
              )
            }
            title="Hidden playlists tab"
            clickHandler={() => setHidden(!hidden)}
          />
        </div>
      ) : null}
      <Header
        className={`bg-inherit! p-4! rounded-md ${hidden && user ? "justify-center" : "justify-between"}`}
      >
        <h2 className={`${hidden && user ? "hidden" : ""}`}>Your Library</h2>
        <Button
          title="add playlist"
          icon={<FaPlus />}
          type="button"
          className="w-10! h-10! hover:scale-none! text-zinc-400 hover:text-zinc-300 hover:bg-zinc-400/20   bg-zinc-400/10"
          clickHandler={() => (user ? setModalOpen(true) : setBannerOpen(true))}
        />
      </Header>
      <section
        className={`w-full overflow-scroll ${playlistsUser?.length ? "max-h-full overflow-scroll" : "h-[35%]"} flex flex-col gap-3 p-3`}
      >
        {user
          ? playlistsUser.map((playlist, idx) => (
              <Card
                key={idx}
                img={getFileUrl(playlist.picture_url)}
                className="p-2 text-xs!  max-w-full bg-transparent! hover:bg-zinc-950/40! cursor-pointer"
                classImg="w-15! h-15!"
                alt={`Image playlist ${playlist.name}`}
                classTitle={`${hidden ? "hidden" : ""}`}
                title={playlist.name}
                cardStyle="playlist"
                onCardClick={() => changeCurrentPlaylist(playlist)}
                titleClick={() => navigate(`/Playlist/Details/${playlist.id}`)}
              />
            ))
          : cardsAside.map((card, idx) => (
              <Card
                key={idx}
                className="w-full bg-zinc-600/20 hover:bg-zinc-600/20! flex flex-col gap-2 p-3 rounded-lg!"
              >
                <h3 className="font-bold">{card.title}</h3>
                <p className="text-sm mb-3">{card.text}</p>
                <Button
                  className={btnCardStyle}
                  title={card.titleBtn}
                  type="button"
                  label={card.textBtn}
                  clickHandler={() => navigate("/Login")}
                />
              </Card>
            ))}
      </section>
      <ModalCreatePlaylist
        loading={loading}
        open={modalOpen}
        closeHandler={closeModal}
        createHandler={createHandler}
      />
      {bannerOpen &&
        createPortal(
          <Banner
            className={`z-50 absolute w-80 top-50 left-80 bg-linear-to-t from-violet-700 to-green-600 text-zinc-100 h-max flex flex-col p-4 rounded-lg gap-4
            ${triangleClass}
        animate-fadeIn`}
          >
            <header className="flex justify-between">
              <h3 className="text-lg font-bold text-balance">
                Login or Register to enjoy all of our benefits
              </h3>
              <Button
                title="close modal create playlist"
                className="w-10! h-10! flex hover:scale-100! text-zinc-100 rounded-full! hover:bg-zinc-950/20"
                id="close"
                name="close"
                icon={<IoClose size={20} />}
                clickHandler={() => setBannerOpen(!bannerOpen)}
              />
            </header>
            <section className="flex gap-3 w-full">
              <NavLink className={`${defaultBannerLinkClass}`} to="/Login">
                Login
              </NavLink>
              <NavLink className={`${defaultBannerLinkClass}`} to="/SingUp">
                Register
              </NavLink>
            </section>
          </Banner>,
          document.body,
        )}
    </Aside>
  );
}

export default AsideLeft;
