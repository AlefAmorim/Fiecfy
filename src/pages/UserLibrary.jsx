import { FaPlus } from "react-icons/fa6";
import Button from "../components/Button";
import { UseUserPlaylistContext } from "../contexts/UserPlaylistsContext";
import Card from "../components/Card";
import getImageUrl from "../utils/getImgUrl";

function UserLibrary() {
  const { playlistsUser } = UseUserPlaylistContext();

  return (
    <section className="w-full h-full overflow-y-auto default-round-lg bg-gradient-black p-4">
      <header className="flex justify-between items-center">
        <h2 className="font-bold text-4xl text-zinc-100">Your Library</h2>
        {/* <Button id="new_playlist" name="new_playlist" icon={<FaPlus />} label="New Playlist" title="Create new Playlist" className="w-max! gap-3 text-lg border-2 p-1! text-zinc-950 bg-zinc-100 border-transparent"/> */}
      </header>
      <section className="h-full flex flex-col gap-3 mt-5 md:flex-row md:flex-wrap">
        {
          playlistsUser.map((playlist, pIdx) => (
            <Card 
              cardStyle="playlist"
              alt={`Image playlist ${playlist.name}`}
              img={getImageUrl(playlist.picture_url)}
              title={playlist.name}
              classTitle="lg:hidden"
              classImg="lg:w-full lg:h-full"
              className="md:w-50 h-2/4! bg-transparent! hover:bg-zinc-950/20!"
              key={pIdx}
            />
          ))
        }
      </section>

    </section>
  )
}

export default UserLibrary;