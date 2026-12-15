import { useState, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import ClientNavbar from "../../components/Client/ClientNavbar";
import AppointmentCard from "../../components/Client/AppointmentCard";
import YellowButton from "../../components/buttons/YellowButton";

import {
    getAppointments,
    cancelAppointment
} from "../../services/appointmentService";

import "./ClientDashboard.css";
import "../../components/Client/Appointment.css";

export default function MyAppointments() {

    const { user } = useAuth();
    const navigate = useNavigate();

    const clientId = user?.id;
    const userRole = user?.userRole;

    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        if (!clientId || userRole !== "CLIENT") return;

        let active = true;

        getAppointments(clientId)
            .then((data) => {
                if (active) {
                    setAppointments(data);
                }
            })
            .catch(() => {
                if (active) {
                    setError("Greška pri dohvaćanju termina.");
                }
            })
            .finally(() => {
                if (active) {
                    setLoading(false);
                }
            });

        return () => {
            active = false;
        };

    }, [clientId, userRole]);

    if (!user || user.userRole !== "CLIENT") {
        return <Navigate to="/" replace />;
    }

    const visibleAppointments = appointments.filter(
        (appointment) => appointment.status !== "CANCELLED"
    );

    const upcomingCount = appointments.filter((appointment) =>
        appointment.status === "SCHEDULED" &&
        new Date(`${appointment.date}T${appointment.time}`) > new Date()
    ).length;

    const handleCancel = async (appointmentId) => {

        const confirmed = window.confirm(
            "Jeste li sigurni da želite otkazati termin?"
        );

        if (!confirmed) return;

        setError("");

        try {

            await cancelAppointment(user.id, appointmentId);

            setAppointments((previous) =>
                previous.filter(
                    (appointment) => appointment.id !== appointmentId
                )
            );

            window.dispatchEvent(
                new Event("appointmentsUpdated")
            );

        } catch (error) {

            console.error("Greška pri otkazivanju:", error);

            setError(
                error.response?.data?.message ||
                "Došlo je do pogreške pri otkazivanju termina."
            );
        }
    };

    return (
        <div className="client-dashboard">

            <ClientNavbar />

            <main className="client-dashboard-content">

                <section className="my-appointments-header">

                    <div>

                        <span className="dashboard-header-label">
                            VAŠE REZERVACIJE
                        </span>

                        <h1>Moji termini</h1>

                        <p>
                            Pregledajte i upravljajte svojim rezervacijama.
                        </p>

                    </div>

                    <div className="my-appointments-actions">

                        <div className="appointment-count">
                            <strong>{upcomingCount}</strong>
                            <span>Nadolazeći termini</span>
                        </div>

                        <YellowButton
                            onClick={() =>
                                navigate("/appointments/new")
                            }
                        >
                            + Novi termin
                        </YellowButton>

                    </div>

                </section>

                <div className="appointment-list">

                    {error && (
                        <p className="profile-error">
                            {error}
                        </p>
                    )}

                    {loading ? (

                        <p className="appointment-empty">
                            Učitavanje termina...
                        </p>

                    ) : visibleAppointments.length === 0 ? (

                        <div className="appointments-empty-state">

                            <h3>
                                Još nemate rezerviranih termina
                            </h3>

                            <p>
                                Rezervirajte prvi termin za svojeg ljubimca.
                            </p>

                        </div>

                    ) : (

                        visibleAppointments.map((appointment) => (

                            <AppointmentCard
                                key={appointment.id}
                                appointment={appointment}
                                onCancel={handleCancel}
                            />

                        ))

                    )}

                </div>

            </main>

        </div>
    );
}