import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export async function getAppointments(clientId) {
    const response = await axios.get(
        `${API_URL}/appointments/client/${clientId}`
    );

    return response.data;
}

export async function getAvailableTimes(
    salonId, serviceId, petId, date
) {
    const response = await axios.get(
        `${API_URL}/appointments/available-times`,
        {
            params: {
                salonId,
                serviceId,
                petId,
                date
            }
        }
    );

    return response.data;
}

export async function addAppointment(clientId, appointmentData) {
    const response = await axios.post(
        `${API_URL}/appointments/client/${clientId}`,
        appointmentData
    );

    return response.data;
}

export async function cancelAppointment(clientId, appointmentId) {
    await axios.delete(
        `${API_URL}/appointments/client/${clientId}/${appointmentId}`
    );
}

export const getSalonAppointments = async (
    ownerId,
    salonId
) => {

    const response = await axios.get(
        `${API_URL}/appointments/owner/${ownerId}/salon/${salonId}`
    );

    return response.data;
};

export const updateAppointmentStatus = async (
    ownerId,
    salonId,
    appointmentId,
    status
) => {

    const response = await axios.put(
        `${API_URL}/appointments/owner/${ownerId}/salon/${salonId}/${appointmentId}/status`,
        null,
        {
            params: { status }
        }
    );

    return response.data;
};

export const getEmployeeAppointments = async (employeeId) => {

    const response = await axios.get(
        `${API_URL}/appointments/employee/${employeeId}`
    );

    return response.data;
};

export const updateEmployeeAppointmentStatus = async (
    employeeId,
    appointmentId,
    status
) => {

    const response = await axios.put(
        `${API_URL}/appointments/employee/${employeeId}/${appointmentId}/status`,
        null,
        {
            params: { status }
        }
    );

    return response.data;
};