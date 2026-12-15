import { useState, useEffect, useRef } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import SalonNavbar from "../../components/Salon/SalonNavbar";
import DashboardHeader from "../../components/Client/DashboardHeader";
import SalonSelector from "../../components/Salon/SalonSelector";
import SalonAppointmentList from "../../components/Salon/SalonAppointmentList";

import {
    getOwnerSalons,
    getEmployeeSalon
} from "../../services/salonService";

import {
    getSalonAppointments,
    updateAppointmentStatus,
    getEmployeeAppointments,
    updateEmployeeAppointmentStatus
} from "../../services/appointmentService";

import "./SalonDashboard.css";
import "./SalonManagement.css";
import "./SalonReservations.css";

export default function SalonReservations() {

    const { user } = useAuth();

    const [salons, setSalons] = useState([]);
    const [selectedSalonId, setSelectedSalonId] = useState(null);
    const [appointments, setAppointments] = useState([]);

    const [loading, setLoading] = useState(true);
    const [appointmentsLoading, setAppointmentsLoading] = useState(false);
    const [loadedSalonId, setLoadedSalonId] = useState(null);

    const [error, setError] = useState("");
    const [appointmentError, setAppointmentError] = useState("");

    const activeSalonRef = useRef(null);

    const isOwner = user?.userRole === "SERVICE_PROVIDER";
    const isEmployee = user?.userRole === "EMPLOYEE";

    const canAccess = isOwner || isEmployee;

    useEffect(() => {

        if (!user || !canAccess) return;

        let cancelled = false;

        const fetchSalons = async () => {

            setLoading(true);
            setError("");

            try {

                const data = isOwner
                    ? await getOwnerSalons(user.id)
                    : [await getEmployeeSalon(user.id)];

                if (!cancelled) {

                    setSalons(data);

                    if (data.length > 0) {
                        activeSalonRef.current = data[0].id;
                        setSelectedSalonId(data[0].id);
                    }
                }

            } catch {

                if (!cancelled) {
                    setError("Dohvaćanje salona nije uspjelo.");
                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        fetchSalons();

        return () => {
            cancelled = true;
        };

    }, [user?.id, isOwner, canAccess]);

    useEffect(() => {

        if (!selectedSalonId || !canAccess) return;

        let cancelled = false;

        const fetchAppointments = async () => {

            setAppointmentsLoading(true);
            setAppointmentError("");
            setAppointments([]);

            try {

                const data = isOwner
                    ? await getSalonAppointments(
                        user.id,
                        selectedSalonId
                    )
                    : await getEmployeeAppointments(user.id);

                if (!cancelled) {
                    setAppointments(data);
                }

            } catch {

                if (!cancelled) {
                    setAppointmentError(
                        "Dohvaćanje rezervacija nije uspjelo."
                    );
                }

            } finally {

                if (!cancelled) {
                    setLoadedSalonId(selectedSalonId);
                    setAppointmentsLoading(false);
                }
            }
        };

        fetchAppointments();

        return () => {
            cancelled = true;
        };

    }, [user?.id, selectedSalonId, isOwner, canAccess]);

    const handleSelectSalon = (salonId) => {

        activeSalonRef.current = salonId;

        setSelectedSalonId(salonId);
    };

    const handleUpdateStatus = async (
        appointmentId,
        status
    ) => {

        const salonId = selectedSalonId;

        setAppointmentError("");

        try {

            const updatedAppointment = isOwner
                ? await updateAppointmentStatus(
                    user.id,
                    salonId,
                    appointmentId,
                    status
                )
                : await updateEmployeeAppointmentStatus(
                    user.id,
                    appointmentId,
                    status
                );

            if (activeSalonRef.current !== salonId) return;

            setAppointments((previous) =>
                previous.map((appointment) =>
                    appointment.id === updatedAppointment.id
                        ? updatedAppointment
                        : appointment
                )
            );

        } catch (error) {

            if (activeSalonRef.current !== salonId) return;

            setAppointmentError(
                error.response?.data?.message ||
                "Promjena statusa rezervacije nije uspjela."
            );
        }
    };

    const handleComplete = async (appointmentId) => {

        const confirmed = window.confirm(
            "Želite li označiti rezervaciju završenom?"
        );

        if (!confirmed) return;

        await handleUpdateStatus(
            appointmentId,
            "COMPLETED"
        );
    };

    const handleCancel = async (appointmentId) => {

        const confirmed = window.confirm(
            "Jeste li sigurni da želite otkazati rezervaciju?"
        );

        if (!confirmed) return;

        await handleUpdateStatus(
            appointmentId,
            "CANCELLED"
        );
    };

    if (!user) {
        return <Navigate to="/" replace />;
    }

    if (!canAccess) {
        return <Navigate to="/dashboard" replace />;
    }

    return (
        <div className="salon-dashboard">

            <SalonNavbar />

            <main className="salon-dashboard-content">

                <DashboardHeader
                    label="UPRAVLJANJE TERMINIMA"
                    title="Rezervacije"
                    description="Pregledajte i upravljajte rezervacijama svojeg salona."
                />

                {error && (
                    <p className="salon-management-error">
                        {error}
                    </p>
                )}

                {loading ? (

                    <p className="salon-dashboard-loading">
                        Učitavanje salona...
                    </p>

                ) : salons.length === 0 ? (

                    <div className="salon-reservations-empty">

                        <h3>Nema dostupnih salona</h3>

                        <p>
                            {isOwner
                                ? "Najprije dodajte svoj salon."
                                : "Nemate dodijeljen salon."}
                        </p>

                    </div>

                ) : (

                    <>

                        <SalonSelector
                            salons={salons}
                            selectedSalonId={selectedSalonId}
                            onSelect={handleSelectSalon}
                        />

                        {appointmentError && (
                            <p className="salon-management-error">
                                {appointmentError}
                            </p>
                        )}

                        <div className="salon-reservations-content">

                            {appointmentsLoading ||
                            loadedSalonId !== selectedSalonId ? (

                                <p className="salon-dashboard-loading">
                                    Učitavanje rezervacija...
                                </p>

                            ) : (

                                <SalonAppointmentList
                                    appointments={appointments}
                                    onComplete={handleComplete}
                                    onCancel={handleCancel}
                                />

                            )}

                        </div>

                    </>

                )}

            </main>

        </div>
    );
}