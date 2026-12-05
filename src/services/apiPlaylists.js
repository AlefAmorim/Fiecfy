import api from './api.js';

export async function listPlaylistsUser() {
    try {
        const response = await api.get("/playlists/list-playlists-user");
        const { data } = response;

        return data;
    } catch (error) {
        const { data } = error.response;
        return data;
    }
}

export async function listPublicPlaylists() {
    try {
        const response = await api.get("/playlists/list-public-playlists?limit=20");
        const { data } = response;
        return data;
    } catch (error) {
        const { data } = error.response;
        return data;
    }
}

export async function createPlaylist(playlistData) {
    try {
        const response = await api.post("/playlists/create-playlist", playlistData);
        const { data } = response;
        return data;
    } catch (error) {
        const { data } = error.response;
        return data;
    }
}