import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const getEmployees = async (ownerId, salonId) => {

    const response = await axios.get(
        `${API_URL}/employees/owner/${ownerId}/salon/${salonId}`
    );

    return response.data;
};

export const addEmployee = async (
    ownerId,
    salonId,
    employeeData
) => {

    const response = await axios.post(
        `${API_URL}/employees/owner/${ownerId}/salon/${salonId}`,
        employeeData
    );

    return response.data;
};

export const deleteEmployee = async (
    ownerId,
    salonId,
    employeeId
) => {

    await axios.delete(
        `${API_URL}/employees/owner/${ownerId}/salon/${salonId}/${employeeId}`
    );
};

export const getEmployeesByEmployeeId = async (employeeId) => {

    const response = await axios.get(
        `${API_URL}/employees/employee/${employeeId}`
    );

    return response.data;
};