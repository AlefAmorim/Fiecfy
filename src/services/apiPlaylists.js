import api from './api.js';

export async function listPlaylistsUser() {
    try {
        const response = await api.get("/playlists/list-playlists-user");
        const { data } = response;

        return data;
    } catch (error) {
        throw error;
    }
}