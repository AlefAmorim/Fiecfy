import api from "./api";

const defaultObjError = { error: "Internal server error" };

export async function upload(form) {
   try {
      const response = await api.post("/users/upload", form);
      const { data } = response;
      return data;
   } catch (error) {
      console.log(error);
      const { data } = error.response || null;

      return data || defaultObjError;
   }
}

export async function updateUser(form) {
   try {
      const response = await api.post("/users/update-user", form);
      const { data } = response;
      return data;
   } catch (error) {
      console.log(error);
      const { data } = error.response || null;

      return data || defaultObjError;
   }
}
