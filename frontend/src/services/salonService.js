import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function getSalons() {
    const response = await axios.get(
        `${API_URL}/salons`
    );

    return response.data;
}

export async function getSalonServices(salonId) {
    const response = await axios.get(
        `${API_URL}/salons/${salonId}/services`
    );

    return response.data;
}

export const getOwnerSalons = async (ownerId) => {

    const response = await axios.get(
        `${API_URL}/salons/owner/${ownerId}`
    );

    return response.data;
};

export const addSalon = async (ownerId, salonData) => {

    const response = await axios.post(
        `${API_URL}/salons/owner/${ownerId}`,
        salonData
    );

    return response.data;
};

export const updateSalon = async (
    ownerId,
    salonId,
    salonData
) => {

    const response = await axios.put(
        `${API_URL}/salons/owner/${ownerId}/${salonId}`,
        salonData
    );

    return response.data;
};

export const addService = async (
    ownerId,
    salonId,
    serviceData
) => {

    const response = await axios.post(
        `${API_URL}/salons/owner/${ownerId}/${salonId}/services`,
        serviceData
    );

    return response.data;
};

export const updateService = async (
    ownerId,
    salonId,
    serviceId,
    serviceData
) => {

    const response = await axios.put(
        `${API_URL}/salons/owner/${ownerId}/${salonId}/services/${serviceId}`,
        serviceData
    );

    return response.data;
};

export const deleteService = async (
    ownerId,
    salonId,
    serviceId
) => {

    await axios.delete(
        `${API_URL}/salons/owner/${ownerId}/${salonId}/services/${serviceId}`
    );
};

export const getOpeningHours = async (salonId) => {

    const response = await axios.get(
        `${API_URL}/salons/${salonId}/opening-hours`
    );

    return response.data;
};

export const updateOpeningHours = async (
    ownerId,
    salonId,
    openingHours
) => {

    const response = await axios.put(
        `${API_URL}/salons/owner/${ownerId}/${salonId}/opening-hours`,
        openingHours
    );

    return response.data;
};

export const getEmployeeSalon = async (employeeId) => {

    const response = await axios.get(
        `${API_URL}/salons/employee/${employeeId}`
    );

    return response.data;
};