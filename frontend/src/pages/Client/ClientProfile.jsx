import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import ClientNavbar from "../../components/Client/ClientNavbar";
import DashboardHeader from "../../components/Client/DashboardHeader";
import PersonalInfoForm from "../../components/Client/PersonalInfoForm";
import ChangePasswordForm from "../../components/Client/ChangePasswordForm";
import MyPets from "../../components/Client/MyPets";
import AddPetModal from "../../components/Client/AddPetModal";

import {
    updateProfile,
    changePassword
} from "../../services/userService";

import {
    getPets,
    addPet,
    deletePet
} from "../../services/petService";

import "./ClientDashboard.css";
import "../../components/Client/Profile.css";

export default function ClientProfile() {

    const { user, login } = useAuth();

    const [pets, setPets] = useState([]);
    const [showPetModal, setShowPetModal] = useState(false);
    const [petError, setPetError] = useState("");
    const [petsLoading, setPetsLoading] = useState(true);

    const clientId = user?.id;
    const userRole = user?.userRole;

    useEffect(() => {

        if (!clientId || userRole !== "CLIENT") return;

        let cancelled = false;

        const fetchPets = async () => {

            setPetsLoading(true);
            setPetError("");

            try {

                const data = await getPets(clientId);

                if (!cancelled) {
                    setPets(data);
                }

            } catch (err) {

                if (!cancelled) {
                    setPetError("Greška pri dohvaćanju ljubimaca.");
                }

            } finally {

                if (!cancelled) {
                    setPetsLoading(false);
                }
            }
        };

        fetchPets();

        return () => {
            cancelled = true;
        };

    }, [clientId, userRole]);

    if (!user || user.userRole !== "CLIENT") {
        return <Navigate to="/" replace />;
    }

    const handleUpdateProfile = async (userData) => {

        const updatedUser = await updateProfile(
            user.id,
            userData
        );

        login(updatedUser);
    };

    const handleChangePassword = async (passwordData) => {

        await changePassword(user.id, passwordData);
    };

    const handleAddPet = async (petData) => {

        setPetError("");

        const savedPet = await addPet(user.id, petData);

        setPets((previousPets) => [
            ...previousPets,
            savedPet
        ]);
    };

    const handleRemovePet = async (petId) => {

        const confirmed = window.confirm(
            "Jeste li sigurni da želite ukloniti ljubimca?"
        );

        if (!confirmed) return;

        setPetError("");

        try {

            await deletePet(user.id, petId);

            setPets((previousPets) =>
                previousPets.filter((pet) => pet.id !== petId)
            );

        } catch (err) {

            if (err.response?.status === 409) {
                setPetError(
                    "Ljubimac ima povezane termine i ne može se ukloniti."
                );
            } else {
                setPetError(
                    "Došlo je do pogreške prilikom uklanjanja ljubimca."
                );
            }
        }
    };

    return (
        <div className="client-dashboard">

            <ClientNavbar />

            <main className="client-dashboard-content">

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

                    {petError && (
                        <p className="profile-error">
                            {petError}
                        </p>
                    )}

                    {petsLoading ? (
                        <p>Učitavanje ljubimaca...</p>
                    ) : (
                        <MyPets
                            pets={pets}
                            onAddPet={() => setShowPetModal(true)}
                            onRemovePet={handleRemovePet}
                        />
                    )}

                </div>

            </main>

            {showPetModal && (
                <AddPetModal
                    onClose={() => setShowPetModal(false)}
                    onSave={handleAddPet}
                />
            )}

        </div>
    );
}