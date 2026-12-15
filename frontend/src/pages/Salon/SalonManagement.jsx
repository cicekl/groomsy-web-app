import { useState, useEffect } from "react";
import { useSearchParams, Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import SalonNavbar from "../../components/Salon/SalonNavbar";
import DashboardHeader from "../../components/Client/DashboardHeader";
import SalonSelector from "../../components/Salon/SalonSelector";
import SalonInfoForm from "../../components/Salon/SalonInfoForm";
import ServiceList from "../../components/Salon/ServiceList";
import OpeningHoursForm from "../../components/Salon/OpeningHoursForm";
import AddServiceModal from "../../components/Salon/AddServiceModal";

import {
    getOwnerSalons,
    getSalonServices,
    getOpeningHours,
    updateSalon,
    addService,
    updateService,
    deleteService,
    updateOpeningHours
} from "../../services/salonService";

import "./SalonDashboard.css";
import "./SalonManagement.css";

export default function SalonManagement() {

    const { user } = useAuth();

    const [searchParams, setSearchParams] = useSearchParams();

    const [salons, setSalons] = useState([]);
    const [services, setServices] = useState([]);
    const [openingHours, setOpeningHours] = useState([]);

    const [showServiceModal, setShowServiceModal] = useState(false);

    const [loading, setLoading] = useState(true);
    const [detailsLoading, setDetailsLoading] = useState(true);
    const [loadedSalonId, setLoadedSalonId] = useState(null);

    const [error, setError] = useState("");
    const [detailsError, setDetailsError] = useState("");
    const [serviceError, setServiceError] = useState("");

    const isOwner = user?.userRole === "SERVICE_PROVIDER";

    const selectedSalonId = Number(searchParams.get("salonId"));

    const selectedSalon = salons.find(
        (salon) => salon.id === selectedSalonId
    ) || salons[0] || null;

    const activeSalonId = selectedSalon?.id;

    useEffect(() => {

        if (!user || !isOwner) return;

        let cancelled = false;

        const fetchSalons = async () => {

            setLoading(true);
            setError("");

            try {

                const data = await getOwnerSalons(user.id);

                if (!cancelled) {
                    setSalons(data);
                }

            } catch (error) {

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

    }, [user?.id, isOwner]);

    useEffect(() => {

        if (!activeSalonId || !isOwner) return;

        let cancelled = false;

        const fetchDetails = async () => {

            setDetailsLoading(true);
            setDetailsError("");
            setServiceError("");
            setLoadedSalonId(null);

            try {

                const [servicesData, hoursData] = await Promise.all([
                    getSalonServices(activeSalonId),
                    getOpeningHours(activeSalonId)
                ]);

                if (!cancelled) {

                    setServices(servicesData);
                    setOpeningHours(hoursData);
                    setLoadedSalonId(activeSalonId);
                }

            } catch (error) {

                if (!cancelled) {

                    setDetailsError(
                        "Dohvaćanje podataka salona nije uspjelo."
                    );

                    setLoadedSalonId(activeSalonId);
                }

            } finally {

                if (!cancelled) {
                    setDetailsLoading(false);
                }
            }
        };

        fetchDetails();

        return () => {
            cancelled = true;
        };

    }, [activeSalonId, isOwner]);

    const handleSelectSalon = (salonId) => {

        setShowServiceModal(false);
        setSearchParams({ salonId: String(salonId) });
    };

    const handleSaveSalon = async (salonData) => {

        const updatedSalon = await updateSalon(
            user.id,
            activeSalonId,
            salonData
        );

        setSalons((previous) =>
            previous.map((salon) =>
                salon.id === updatedSalon.id
                    ? updatedSalon
                    : salon
            )
        );
    };

    const handleAddService = () => {

        setShowServiceModal(true);
    };

    const handleSaveNewService = async (serviceData) => {

        const savedService = await addService(
            user.id,
            activeSalonId,
            serviceData
        );

        setServices((previous) => [
            ...previous,
            savedService
        ]);
    };

    const handleSaveService = async (
        serviceId,
        serviceData
    ) => {

        const updatedService = await updateService(
            user.id,
            activeSalonId,
            serviceId,
            serviceData
        );

        setServices((previous) =>
            previous.map((service) =>
                service.id === updatedService.id
                    ? updatedService
                    : service
            )
        );
    };

    const handleRemoveService = async (serviceId) => {

        const confirmed = window.confirm(
            "Jeste li sigurni da želite ukloniti ovu uslugu?"
        );

        if (!confirmed) return;

        setServiceError("");

        try {

            await deleteService(
                user.id,
                activeSalonId,
                serviceId
            );

            setServices((previous) =>
                previous.filter(
                    (service) => service.id !== serviceId
                )
            );

        } catch (error) {

            setServiceError(
                error.response?.status === 409
                    ? "Uslugu nije moguće ukloniti jer ima rezervacije."
                    : "Uklanjanje usluge nije uspjelo."
            );
        }
    };

    const handleSaveOpeningHours = async (hours) => {

        const updatedHours = await updateOpeningHours(
            user.id,
            activeSalonId,
            hours
        );

        setOpeningHours(updatedHours);
    };

    if (!user) {
        return <Navigate to="/" replace />;
    }

    if (!isOwner) {
        return <Navigate to="/dashboard" replace />;
    }

    return (
        <div className="salon-dashboard">

            <SalonNavbar />

            <main className="salon-dashboard-content">

                <DashboardHeader
                    label="UPRAVLJANJE POSLOVANJEM"
                    title="Upravljanje salonom"
                    description="Uredite podatke, usluge i radno vrijeme svojeg salona."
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

                ) : !selectedSalon ? (

                    <div className="salon-management-empty">

                        <h3>Nema dostupnih salona</h3>

                        <p>
                            Najprije dodajte salon na stranici Moji saloni.
                        </p>

                    </div>

                ) : (

                    <>

                        <SalonSelector
                            salons={salons}
                            selectedSalonId={activeSalonId}
                            onSelect={handleSelectSalon}
                        />

                        {detailsLoading ||
                        loadedSalonId !== activeSalonId ? (

                            <p className="salon-dashboard-loading">
                                Učitavanje podataka salona...
                            </p>

                        ) : detailsError ? (

                            <p className="salon-management-error">
                                {detailsError}
                            </p>

                        ) : (

                            <div className="salon-management-grid">

                                <div className="salon-management-column">

                                    {serviceError && (
                                        <p className="salon-management-error">
                                            {serviceError}
                                        </p>
                                    )}

                                    <ServiceList
                                        key={activeSalonId}
                                        services={services}
                                        onAddService={handleAddService}
                                        onSaveService={handleSaveService}
                                        onRemoveService={handleRemoveService}
                                        isOwner={isOwner}
                                    />

                                </div>

                                <div className="salon-management-column">

                                    <SalonInfoForm
                                        key={activeSalonId}
                                        salon={selectedSalon}
                                        onSave={handleSaveSalon}
                                        isOwner={isOwner}
                                    />

                                    <OpeningHoursForm
                                        key={activeSalonId}
                                        openingHours={openingHours}
                                        onSave={handleSaveOpeningHours}
                                        isOwner={isOwner}
                                    />

                                </div>

                            </div>

                        )}

                    </>

                )}

            </main>

            {showServiceModal && selectedSalon && (
                <AddServiceModal
                    onClose={() => setShowServiceModal(false)}
                    onSave={handleSaveNewService}
                />
            )}

        </div>
    );
}