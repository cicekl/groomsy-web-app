import { useState, useEffect } from "react";
import groomsyLogo from "../../assets/logo_groomsy.png";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import "./ClientNavbar.css";
import { useAuth } from "../../context/AuthContext.jsx";
import YellowButton from "../buttons/YellowButton.jsx";
import { getAppointments } from "../../services/appointmentService";

export default function ClientNavbar() {

    const navigate = useNavigate();
    const location = useLocation();

    const { user, logout } = useAuth();

    const [appointmentCount, setAppointmentCount] = useState(0);

    useEffect(() => {

        if (!user?.id) return;

        let cancelled = false;

        const fetchAppointmentCount = async () => {

            try {

                const data = await getAppointments(user.id);

                const count = data.filter((appointment) =>
                    appointment.status !== "CANCELLED" &&
                    appointment.status !== "COMPLETED" &&
                    new Date(`${appointment.date}T${appointment.time}`) > new Date()
                ).length;

                if (!cancelled) {
                    setAppointmentCount(count);
                }

            } catch (error) {

                console.error(
                    "Dohvaćanje broja termina nije uspjelo.",
                    error
                );
            }
        };

        fetchAppointmentCount();

        window.addEventListener(
            "appointmentsUpdated",
            fetchAppointmentCount
        );

        return () => {

            cancelled = true;

            window.removeEventListener(
                "appointmentsUpdated",
                fetchAppointmentCount
            );
        };

    }, [user?.id, location.pathname]);

    const handleLogout = () => {
        logout();
        navigate("/", { replace: true });
    };

    return (
        <nav className="navbar">

            <div className="navbar-container">

                <Link to="/dashboard">
                    <img src={groomsyLogo} alt="Groomsy" />
                </Link>

                <div className="navbar-links">

                    <NavLink to="/dashboard" end>
                        Saloni
                    </NavLink>

                    <NavLink to="/appointments/new" end>
                        Novi termin
                    </NavLink>

                    <NavLink to="/appointments" end>
                        Moji termini ({appointmentCount})
                    </NavLink>

                    <NavLink to="/profile" end>
                        Moj profil
                    </NavLink>

                </div>

                <YellowButton onClick={handleLogout}>
                    Odjava
                </YellowButton>

            </div>

        </nav>
    );
}