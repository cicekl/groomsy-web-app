import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import YellowButton from "../buttons/YellowButton";
import "../Client/ClientNavbar.css";
import logo from "../../assets/logo_groomsy.png";

export default function SalonNavbar() {

    const { logout, user } = useAuth();
    const navigate = useNavigate();
    const isOwner = user?.userRole === "SERVICE_PROVIDER";

    const handleLogout = () => {
        logout();
        navigate("/", { replace: true });
    };

    return (
        <nav className="navbar">

            <div className="navbar-container">

                <Link to="/dashboard" className="navbar-logo">
                    <img src={logo} alt="Groomsy" />
                </Link>

                <div className="navbar-links">

                    <NavLink to="/dashboard" end>
                        {isOwner ? "Moji saloni" : "Moj salon"}
                    </NavLink>

                    <NavLink to="/salon/reservations">
                        Rezervacije
                    </NavLink>

                    {isOwner && (
                        <NavLink to="/salon/management">
                            Upravljanje salonom
                        </NavLink>
                    )}

                    <NavLink to="/salon/profile">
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