import { useState, useEffect } from "react";
import {
    Navigate,
    useNavigate,
    useSearchParams
} from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import ClientNavbar from "../../components/Client/ClientNavbar";
import AppointmentSection from "../../components/Client/AppointmentSection";
import PetSelection from "../../components/Client/PetSelection";
import ServiceSelection from "../../components/Client/ServiceSelection";
import DateSelection from "../../components/Client/DateSelection";
import TimeSelection from "../../components/Client/TimeSelection";
import AddPetModal from "../../components/Client/AddPetModal";
import PrimaryButton from "../../components/buttons/PrimaryButton";

import { getPets, addPet } from "../../services/petService";
import { getSalons, getSalonServices } from "../../services/salonService";

import { getAvailableTimes, addAppointment } from "../../services/appointmentService";

import "./ClientDashboard.css";
import "../../components/Client/Appointment.css";

export default function NewAppointment() {

    const { user } = useAuth();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const clientId = user?.id;
    const userRole = user?.userRole;

    const [pets, setPets] = useState([]);
    const [salons, setSalons] = useState([]);
    const [services, setServices] = useState([]);
    const [times, setTimes] = useState([]);

    const [selectedPet, setSelectedPet] = useState(null);

    const [selectedSalon, setSelectedSalon] = useState(
        Number(searchParams.get("salonId")) || null
    );

    const [selectedService, setSelectedService] = useState(null);
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedTime, setSelectedTime] = useState("");

    const [additionalNote, setAdditionalNote] = useState("");

    const [showPetModal, setShowPetModal] = useState(false);
    const [loadingTimes, setLoadingTimes] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [refreshTimes, setRefreshTimes] = useState(0);


    useEffect(() => {

        if (!clientId || userRole !== "CLIENT") return;

        let active = true;

        Promise.all([
            getPets(clientId),
            getSalons()
        ])
            .then(([petsData, salonsData]) => {

                if (!active) return;

                setPets(petsData);
                setSalons(salonsData);
            })
            .catch(() => {
                if (active) {
                    setError("Greška pri dohvaćanju podataka.");
                }
            });

        return () => {
            active = false;
        };

    }, [clientId, userRole]);


    useEffect(() => {

        if (!selectedSalon || userRole !== "CLIENT") return;

        let active = true;

        getSalonServices(selectedSalon)
            .then((data) => {
                if (active) setServices(data);
            })
            .catch(() => {
                if (active) {
                    setError("Greška pri dohvaćanju usluga.");
                }
            });

        return () => {
            active = false;
        };

    }, [selectedSalon, userRole]);

    useEffect(() => {

        if (
            userRole !== "CLIENT" ||
            !selectedSalon ||
            !selectedService ||
            !selectedPet ||
            !selectedDate
        ) {
            setLoadingTimes(false);
            return;
        }

        let active = true;

        setLoadingTimes(true);

        getAvailableTimes(
            selectedSalon,
            selectedService,
            selectedPet,
            selectedDate
        )
            .then((data) => {
                if (active) setTimes(data);
            })
            .catch(() => {
                if (active) {
                    setError("Greška pri dohvaćanju termina.");
                }
            })
            .finally(() => {
                if (active) setLoadingTimes(false);
            });

        return () => {
            active = false;
        };

    }, [
        selectedSalon,
        selectedService,
        selectedPet,
        selectedDate,
        userRole,
        refreshTimes
    ]);

    if (!user || user.userRole !== "CLIENT") {
        return <Navigate to="/" replace />;
    }

    const clearTimeSelection = () => {
        setSelectedTime("");
        setTimes([]);
        setError("");
    };

    const handleSalonSelect = (salonId) => {

        setSelectedSalon(salonId);
        setSelectedService(null);
        setServices([]);

        clearTimeSelection();
    };

    const handlePetSelect = (petId) => {
        setSelectedPet(petId);
        clearTimeSelection();
    };

    const handleServiceSelect = (serviceId) => {
        setSelectedService(serviceId);
        clearTimeSelection();
    };

    const handleDateSelect = (date) => {
        setSelectedDate(date);
        clearTimeSelection();
    };

    const handleAddPet = async (petData) => {

        const savedPet = await addPet(user.id, petData);

        setPets((previousPets) => [
            ...previousPets,
            savedPet
        ]);

        handlePetSelect(savedPet.id);
    };

    const handleSubmit = async () => {

        setSaving(true);
        setError("");

        try {

            await addAppointment(user.id, {
                petId: selectedPet,
                salonId: selectedSalon,
                serviceId: selectedService,
                date: selectedDate,
                time: selectedTime,
                additionalNote
            });
            window.dispatchEvent(new Event("appointmentsUpdated"));

            navigate("/appointments");

        } catch {
                setError(
                    "Došlo je do pogreške pri rezervaciji."
                );

        } finally {
            setSaving(false);
        }
    };

    const service = services.find(
        (item) => item.id === selectedService
    );

    const canBook = Boolean(
        selectedPet &&
        selectedSalon &&
        selectedService &&
        selectedDate &&
        selectedTime &&
        times.includes(selectedTime)
    );

    return (
        <div className="client-dashboard">

            <ClientNavbar />

            <main className="client-dashboard-content">

                <div className="appointment-scroll-content">

                    <PetSelection
                        pets={pets}
                        selectedPet={selectedPet}
                        onSelect={handlePetSelect}
                        onAddPet={() => setShowPetModal(true)}
                    />

                    <ServiceSelection
                        salons={salons}
                        services={services}
                        selectedSalon={selectedSalon}
                        selectedService={selectedService}
                        onSalonSelect={handleSalonSelect}
                        onServiceSelect={handleServiceSelect}
                    />

                    <AppointmentSection
                        title="Odaberite termin"
                    >

                        <DateSelection
                            selectedDate={selectedDate}
                            onSelect={handleDateSelect}
                        />

                        <TimeSelection
                            times={times}
                            selectedTime={selectedTime}
                            onSelect={setSelectedTime}
                            loading={loadingTimes}
                            ready={Boolean(
                                selectedPet &&
                                selectedService &&
                                selectedDate
                            )}
                        />

                        <div className="appointment-note">

                            <label htmlFor="additionalNote">
                                Napomena (nije obavezno)
                            </label>

                            <textarea
                                id="additionalNote"
                                value={additionalNote}
                                onChange={(e) =>
                                    setAdditionalNote(e.target.value)
                                }
                                maxLength={255}
                                placeholder="Unesite dodatne informacije..."
                            />

                        </div>

                    </AppointmentSection>

                    {error && (
                        <p className="profile-error">{error}</p>
                    )}

                    <div className="appointment-submit">

                        <PrimaryButton
                            onClick={handleSubmit}
                            disabled={!canBook || saving || loadingTimes}
                        >

                            {saving
                                ? "Rezerviranje..."
                                : `Potvrdi termin${
                                    service
                                        ? ` • ${Number(service.price).toFixed(2)} €`
                                        : ""
                                }`
                            }

                        </PrimaryButton>

                    </div>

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