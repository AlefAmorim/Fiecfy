import api from './api.js';

const defaultObjError = { error: "Internal server error" };

export async function listGenres() {
  try {
    const response = await api.get("/genres/list-genres");
    const { data } = response;
    return data;
  } catch (error) {
    console.log(error);
    let { data } = error.response;
    if(!data) data = defaultObjError;

    return data;
  }
}