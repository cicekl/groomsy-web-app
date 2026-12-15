import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function getPets(clientId) {

    const response = await axios.get(
        `${API_URL}/pets/client/${clientId}`
    );

    return response.data;
}

export async function addPet(clientId, petData) {

    const response = await axios.post(
        `${API_URL}/pets/client/${clientId}`,
        petData
    );

    return response.data;
}

export async function deletePet(clientId, petId) {

    await axios.delete(
        `${API_URL}/pets/client/${clientId}/${petId}`
    );
}