import api from "./api";

export async function upload(form) {
    try {
        // console.log(profile_pic)
        const response = await api.post("/users/upload", form);
        const { data } =  response;
        return data;
    } catch (error) {
        const { data } = error.response;
        return data;
    }
}