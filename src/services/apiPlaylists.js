import api from "./api.js";

const defaultObjError = { error: "Internal server error" };

export async function listPlaylistsUser() {
  try {
    const response = await api.get("/playlists/list-playlists-user");
    const { data } = response;

    return data;
  } catch (error) {
    console.log(error);
    const { data } = error.response || null;
    return data || defaultObjError;
  }
}

export async function listPublicPlaylists(query) {
  try {
    const response = await api.get(
      `/playlists/list-public-playlists?limit=20${query ? `&term=${query}` : ""}`,
    );
    const { data } = response;
    return data;
  } catch (error) {
    console.log(error);
    const { data } = error.response || null;
    return data || defaultObjError;
  }
}

export async function createPlaylist(playlistData) {
  try {
    const response = await api.post("/playlists/create-playlist", playlistData);
    const { data } = response;
    return data;
  } catch (error) {
    console.log(error);
    const { data } = error.response || null;
    return data || defaultObjError;
  }
}

export async function getPlaylistById(id) {
  try {
    const response = await api.get(`/playlists/get-playlist/${Number(id)}`);
    const { data } = response;

    return data;
  } catch (error) {
    console.log(error);
    const { data } = error.response || null;
    return data || defaultObjError;
  }
}

export async function addSongToPlaylist(song_id, playlist_id) {
  try {
    const response = await api.post(`/playlists/add-song-playlist/${Number(playlist_id)}`, {song_id});
    const { data } = response;

    return data;
  } catch (error) {
    console.log(error);
    const { data } = error.response || null;
    return data || defaultObjError;
  }
}