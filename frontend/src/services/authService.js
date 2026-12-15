import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function registerUser(userData) {
    const response = await axios.post(`${API_URL}/auth/register`, userData);

    return response.data;
}

export async function loginUser(userData) {
    const response = await axios.post(
        `${API_URL}/auth/login`,
        userData
    );

    return response.data;
}
