import Header from "../components/Header";
import Button from "../components/Button";
import { FaPlus } from "react-icons/fa6";
import Card from "../components/Card";
import Aside from "../components/Aside";
import { useContext, useEffect, useState } from "react";
import UserContext from '../contexts/UserContext';
import { listPlaylistsUser } from "../services/apiPlaylists";

const btnCardStyle = `
flex text-zinc-900 w-40! font-bold! text-sm h-max! bg-zinc-100
`;

const cardsAside = [
  {
    title: "Create your first playlist",
    text: "It's easy, we'll help you",
    textBtn: "Create playlist",
    clickHandler: () => {},
    titleBtn: "Create Playlist",
  },
  {
    title: "Let's find some podcasts to follow",
    text: "We'll keep you updated on new episodes",
    textBtn: "Browse podcasts",
    clickHandler: ()=>{},
    titleBtn: "Browse podcasts",
  },
];

function AsideLeft() {
  const { user } = useContext(UserContext);
  const [playlists, setPlaylists] = useState(null);

  
  useEffect(()=>{
    const buscarPlaylists = async () => {
      const data = await listPlaylistsUser();
  
      console.log(data)
      return data;
    }
    setPlaylists(buscarPlaylists());

  }, []);

  return (
    // <aside className="w-[30%] bg-primary rounded-md">
    <Aside>
      <Header className="bg-inherit! p-4! rounded-md ">
        <h2>Your Library</h2>
        <Button
          icon={<FaPlus />}
          className="w-10! h-10! hover:scale-none! text-zinc-400 hover:text-zinc-300 hover:bg-zinc-400/20   bg-zinc-400/10"
        />
      </Header>
      <section className="w-full overflow-scroll h-[35%] flex flex-col gap-3 p-3">
        {
          playlists ? <input/>
          :
          cardsAside.map((card, idx) => (

          <Card key={idx} className="w-full bg-zinc-600/20 hover:bg-zinc-600/20! flex flex-col gap-2 p-3 rounded-lg!">
            <h3 className="font-bold">{card.title}</h3>
            <p className="text-sm mb-3">{card.text}</p>
            <Button
              className={btnCardStyle}
              title={card.titleBtn}
              type="button"
              label={card.textBtn}
            />
          </Card>
          ))
        }
      </section>
    </Aside>
  );
}

export default AsideLeft;
