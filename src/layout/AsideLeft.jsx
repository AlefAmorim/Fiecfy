import Header from "../components/Header";
import Button from "../components/Button";
import { FaPlus } from "react-icons/fa6";
import Card from "../components/Card";
import Aside from "../components/Aside";
import { useContext, useEffect, useState } from "react";
import PlaylistContext from "../contexts/PlaylistContext";
import UserContext from "../contexts/UserContext";
import { createPlaylist, listPlaylistsUser } from "../services/apiPlaylists";
import getImageUrl from "../utils/getImgUrl";
import ModalCreatePlaylist from "../components/Modais/ModalCreatePlaylist";
import { LuPanelLeftClose, LuPanelLeftOpen } from "react-icons/lu";
import { notify } from "../utils/alert.js";
import { useNavigate } from "react-router";

const painelHiddenBtnStyle = `
w-full h-full flex items-center p-2 justify-center text-zinc-400 group-hover:text-zinc-300 cursor-pointer
`;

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

const defaultPlaylistData = {
  name: "",
  public: 0,
  picture_url: "",
};

function AsideLeft() {
  const { user } = useContext(UserContext);
  const { setPlaylist } = useContext(PlaylistContext);
  const navigate = useNavigate();
  const [playlistsUser, setPlaylistsUser] = useState([]);
  const [hidden, setHidden] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [newPlaylistData, setNewPlaylistData] = useState({
    ...defaultPlaylistData,
    user_id: user.id,
  });

  const createHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData(e.target);
      formData.append("user_id", user.id);
      const response = await createPlaylist(formData);
      if (response.message) notify("success", response.message);
    } catch (error) {
      if (error.message) notify("error", error.message);
    }
    setLoading(false);
  };

  const changeFields = (e) => {
    const { name, type } = e.target;

    if (type === "checkbox") {
      setNewPlaylistData({
        ...newPlaylistData,
        [name]: e.target.checked ? 1 : 0,
      });
    }
    setNewPlaylistData({ ...newPlaylistData, [name]: e.target.value });
  };

  const closeModal = () => {
    setModalOpen(!modalOpen);
    setNewPlaylistData(defaultPlaylistData);
  };

  const changeCurrentPlaylist = (clickedPlaylist) => {
    setPlaylist(clickedPlaylist);
  };
  useEffect(() => {
    const buscarPlaylists = async () => {
      const [data] = await listPlaylistsUser();

      setPlaylistsUser(data);
    };
    buscarPlaylists();
  }, []);

  return (
    // <aside className="w-[30%] bg-primary rounded-md">
    <Aside className={`relative ${hidden ? "w-max" : "w-full"}`}>
      {user && Object.keys(user).length && (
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
      )}
      <Header
        className={`bg-inherit! p-4! rounded-md ${hidden ? "justify-center" : ""}`}
      >
        <h2 className={`${hidden ? "hidden" : ""}`}>Your Library</h2>
        <Button
          title="add playlist"
          icon={<FaPlus />}
          type="button"
          className="w-10! h-10! hover:scale-none! text-zinc-400 hover:text-zinc-300 hover:bg-zinc-400/20   bg-zinc-400/10"
          clickHandler={() => setModalOpen(true)}
        />
      </Header>
      <section
        className={`w-full overflow-scroll ${playlistsUser.length ? "max-h-full overflow-scroll" : "h-[35%]"} flex flex-col gap-3 p-3`}
      >
        {user
          ? playlistsUser.map((playlist, idx) => (
              <Card
                key={idx}
                img={getImageUrl(playlist.picture_url)}
                className="p-2 text-xs!  max-w-full bg-transparent! hover:bg-zinc-950/40! cursor-pointer"
                classImg="w-15! h-15!"
                alt={`Image playlist ${playlist.name}`}
                classTitle={`${hidden ? "hidden" : ""}`}
                title={playlist.name}
                cardStyle="playlist"
                onCardClick={() => changeCurrentPlaylist(playlist)}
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
        changeHandler={changeFields}
        open={modalOpen}
        closeHandler={closeModal}
        createHandler={createHandler}
      />
    </Aside>
  );
}

export default AsideLeft;
