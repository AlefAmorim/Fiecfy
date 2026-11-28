import api from './api.js';

export async function listGenres() {
  try {
    const response = await api.get("/genres/list-genres");
    const { data } = response;
    return data;
  } catch (error) {
    console.log(error)
    const { data } = error.response;
    if(!data) data.message = "Erro interno no servidor!";

    return data;
  }
}