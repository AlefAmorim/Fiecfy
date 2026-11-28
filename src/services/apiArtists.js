import api from './api.js';

export async function listArtists() {
  try {
    const response = await api.get("/artists/list-artists?limit=20");
    const { data } = response;

    return data;
  } catch (error) {
    const { data } = error.response;

    return data;
  }
}