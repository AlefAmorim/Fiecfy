import { api } from "./api";

export async function upload(foto) {
    try {
        console.log(foto)
        const response = await api.post("/users/upload", {profile_pic:foto}, {
            headers:{
                Authorization: `Bearer ${localStorage.getItem("tkn")}`
            }
        })
        const { data } =  response;
        return data;
    } catch (error) {
        throw error;
    }
}