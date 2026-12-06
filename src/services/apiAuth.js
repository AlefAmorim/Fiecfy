import api from "./api";

const defaultObjError = { error: "Internal server error" };

export async function login(dados) {
  try {
    const response = await api.post("/auth/login", dados);
    const { data } = response;

    return data;
  } catch (error) {
    console.log(error);
    const { data } = error.response || null;

    return data || defaultObjError;
  }
}

export async function register(dados) {
  try {
    const response = await api.post("/auth/register", dados);
    const { data } = response;

    return data;
  } catch (error) {
    console.log(error);
    const { data } = error.response || null;

    return data || defaultObjError;
  }
}

export async function me() {
  try {
    const response = await api.get("/auth/me");
    const { data } = response;
    return data;
  } catch (error) {
    console.log(error);
    const { data } = error.response || null;

    return data || defaultObjError;
  }
}

export async function logout() {
  localStorage.removeItem("tkn");
  return true;
}
