import api from './api.js';

const defaultObjError = { error: "Internal server error" };

export async function listSongs(query) {
  try {
    const response = await api.get(`/songs/list-songs?limit=15${query ? `&term=${query}` : ""}`);
    const { data } = response;
    return data;
  } catch (error) {
    console.log(error);
    const { data } = error?.response || null; 
    return data || defaultObjError;
  }
}
