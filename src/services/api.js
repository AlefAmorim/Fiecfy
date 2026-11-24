import axios, { Axios } from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL
});

// Interceptors são requisições executadas sempre antes do envio das requisições
// Está sendo utilizado para inserir o header de autorização com o token
api.interceptors.request.use(config => {
    const tkn = localStorage.getItem("tkn");
    if(tkn) {
        config.headers.Authorization = `Bearer ${tkn}`;
    }
    return config;
})

export default api;