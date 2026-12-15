import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import SalonNavbar from "../../components/Salon/SalonNavbar";
import DashboardHeader from "../../components/Client/DashboardHeader";
import PersonalInfoForm from "../../components/Client/PersonalInfoForm";
import ChangePasswordForm from "../../components/Client/ChangePasswordForm";

import {
    updateProfile,
    changePassword
} from "../../services/userService";

import "./SalonDashboard.css";
import "../../components/Client/Profile.css";

export default function SalonProfile() {

    const { user, login } = useAuth();

    if (!user) {
        return <Navigate to="/" replace />;
    }

    if (
        user.userRole !== "SERVICE_PROVIDER" &&
        user.userRole !== "EMPLOYEE"
    ) {
        return <Navigate to="/dashboard" replace />;
    }

    const handleUpdateProfile = async (userData) => {

        const updatedUser = await updateProfile(
            user.id,
            userData
        );

        login(updatedUser);
    };

    const handleChangePassword = async (passwordData) => {

        await changePassword(
            user.id,
            passwordData
        );
    };

    return (
        <div className="salon-dashboard">

            <SalonNavbar />

            <main className="salon-dashboard-content">

                <DashboardHeader
                    label="POSTAVKE RAČUNA"
                    title="Moj profil"
                    description=""
                />

                <div className="profile-scroll-content">

                    <div className="profile-forms">

                        <PersonalInfoForm
                            user={user}
                            onSave={handleUpdateProfile}
                        />

                        <ChangePasswordForm
                            onSave={handleChangePassword}
                        />

                    </div>

                </div>

            </main>

        </div>
    );
}