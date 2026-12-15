import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function updateProfile(id, userData) {
    const response = await axios.put(
        `${API_URL}/users/${id}/profile`,
        userData
    );
    return response.data;
}

export async function changePassword(id, passwordData) {
    await axios.put(
        `${API_URL}/users/${id}/password`,
        passwordData
    );
}