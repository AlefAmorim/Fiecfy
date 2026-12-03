import api from './api';

export async function login(dados) {
    // try {
        const response = await api.post("/auth/login", dados);
        const { data } = response;

        return data;
    // } catch (error) {
    //     throw error;
    // }
}

export async function register(dados) {
    try {
        const response = await api.post("/auth/register", dados);
        const { data } = response;

        return data;
    } catch (error) {
        const { data } = error.response;
        // throw error;
        console.log(data)
        return data;
    }
} 

export async function me() {
    try {
        const response = await api.get("/auth/me");
        const { data } = response;
        console.log(data)
        return data;
    } catch (error) {
        const { data } = error.response;
        // throw error;
        console.log(data)
        return data;
    }
} 

export async function logout() {
    localStorage.removeItem("token");
    return true;
} 