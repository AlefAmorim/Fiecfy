import api from "./api.js";

const defaultObjError = { error: "Internal server error" };

export async function listArtists(query) {
   try {
      const response = await api.get(
         `/artists/list-artists?limit=20${query ? `&term=${query}` : ""}`,
      );
      const { data } = response;

      return data;
   } catch (error) {
    console.log(error);
      const { data } = error.response || null;

      return data || defaultObjError;
   }
}
