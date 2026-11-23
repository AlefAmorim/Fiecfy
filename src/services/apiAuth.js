import { api } from './api';

export async function login(dados) {
    try {
        const response = await api.post("/login", dados);
        const { data } = response;

        return data;
    } catch (error) {
        throw error;
    }
}