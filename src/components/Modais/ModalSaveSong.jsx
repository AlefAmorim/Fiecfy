import { useContext, useEffect, useState } from "react";
import { IoClose } from "react-icons/io5";
import { FaCheck, FaPlus } from "react-icons/fa6";
import Button from "../Button";
import ModalBase from "./ModalBase";
import ModalCreatePlaylist from "./ModalCreatePlaylist";
import { UseUserPlaylistContext } from "../../contexts/UserPlaylistsContext";
import { addSongToPlaylist } from "../../services/apiPlaylists";
import { notify } from "../../utils/alert";
import getImageUrl from "../../utils/getImgUrl";
import defaultCover from "../../assets/images/defaults/imagem-card-default.png";


function ModalSaveSong({ open, song, closeHandler, onSaved }) {
  const { playlistsUser } = UseUserPlaylistContext();
  const [selectedId, setSelectedId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);

  useEffect(() => {
    if (open) {
      setSelectedId(null);
    }
  }, [open]);

  const alreadyHasSong = (playlist) =>
    song?.id !== undefined &&
    Boolean(playlist.songs?.some((item) => item.id === song.id));

  const handleSave = async () => {
    const target = playlistsUser.find((playlist) => playlist.id === selectedId);
    if (!target || !song) return;

    setSaving(true);
      const response = await addSongToPlaylist(song.id, target.id);
      if(response.error) notify("error", response.error || "Could not save the song.");
      else {
        notify("success", response?.message || `Saved to ${target.name}!`);
        onSaved();
      }
      closeHandler();
      setSaving(false);
  };

  const handleClose = () => {
    if (!createOpen) closeHandler();
  };

  return (
    <>
      <ModalBase open={open} closeHandler={handleClose} bgOverlay={true}>
        <div className="w-[calc(100vw-2rem)] max-w-md max-h-[calc(100dvh-2rem)] flex flex-col gap-4 p-5 shadow-[0_0_20px_#242424] rounded-4xl bg-primary text-zinc-100"
        onClick={(e) => e.stopPropagation()}
        
        >
          <header className="w-full flex items-center justify-between gap-3">
            <h4 className="text-2xl font-semibold">Save to playlist</h4>
            <Button
              title="Close modal save song"
              className="w-10! h-10! flex hover:scale-100! text-zinc-400 hover:text-zinc-100"
              id="close-save-song"
              name="close"
              type="button"
              icon={<IoClose size={20} />}
              clickHandler={closeHandler}
            />
          </header>

          {song && (
            <div className="flex items-center gap-3 p-2 rounded-lg bg-zinc-400/10">
              <img
                className="w-12 h-12 rounded-md object-cover flex-none"
                src={getImageUrl(song.cover_image || "")}
                alt={`Cover image song ${song.title}`}
              />
              <div className="min-w-0">
                <p className="font-semibold truncate">{song.title}</p>
                <p className="text-xs text-zinc-400 truncate">
                  {song.artist?.name}
                </p>
              </div>
            </div>
          )}

          <div
            role="radiogroup"
            aria-label="Your playlists"
            className="min-h-24 flex-1 overflow-y-auto flex flex-col gap-1 pr-1"
          >
            {playlistsUser.length === 0 ? (
              Array.from({ length: 3 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-16 rounded-lg bg-zinc-600/40 animate-pulse"
                />
              ))
            ) : playlistsUser.length === 0 ? (
              <p className="py-6 text-center text-sm text-zinc-400">
                You don't have any playlist yet. Create one to save this song.
              </p>
            ) : (
              playlistsUser.map((playlist, idx) => {
                const selected = selectedId === playlist.id;
                const already = alreadyHasSong(playlist);
                return (
                  <button
                    key={playlist.id ?? idx}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    disabled={already}
                    onClick={() => setSelectedId(playlist.id)}
                    className={`w-full flex items-center gap-3 p-2 rounded-lg border-2 text-left transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${selected ? "border-green-500 bg-green-500/10" : "border-transparent hover:bg-zinc-400/10"}`}
                  >
                    <img
                      className="w-12 h-12 rounded-md object-cover flex-none"
                      src={getImageUrl(playlist.picture_url, defaultCover)}
                      alt={`Image playlist ${playlist.name}`}
                    />
                    <span className="flex-1 min-w-0">
                      <span className="block font-semibold truncate">
                        {playlist.name}
                      </span>
                      <span className="block text-xs text-zinc-400">
                        {already
                          ? "Already in this playlist"
                          : `${playlist.songs?.length ?? 0} songs`}
                      </span>
                    </span>
                    {selected && (
                      <FaCheck className="text-green-500 flex-none" size={16} />
                    )}
                  </button>
                );
              })
            )}
          </div>

          <div className="flex flex-wrap gap-3 justify-between">
            <Button
              type="button"
              label="New playlist"
              icon={<FaPlus size={12} />}
              className="w-max! gap-2 px-4 border-2 border-zinc-400 text-zinc-300 hover:bg-zinc-400/10"
              clickHandler={() => setCreateOpen(true)}
            />
            <div className="flex gap-3">
              <Button
                type="button"
                label="Cancel"
                className="border-red-600 border-2 text-red-600 hover:bg-red-600 hover:text-zinc-100 transition-colors"
                clickHandler={closeHandler}
              />
              <Button
                type="button"
                label="Save"
                disabled={!selectedId || saving}
                loading={saving}
                className="border-green-600 text-green-600 hover:bg-green-600 hover:text-zinc-100 border-2"
                clickHandler={handleSave}
              />
            </div>
          </div>
        </div>
      </ModalBase>

      <ModalCreatePlaylist
        open={createOpen}
        closeHandler={() => setCreateOpen(false)}
      />
    </>
  );
}

export default ModalSaveSong;
