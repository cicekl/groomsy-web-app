import { useState, useEffect } from "react";
import ClientNavbar from "../../components/Client/ClientNavbar";
import DashboardHeader from "../../components/Client/DashboardHeader";
import SalonFilter from "../../components/Client/SalonFilter";
import SalonList from "../../components/Client/SalonList";

import { getSalons } from "../../services/salonService";
import SalonPriceModal from "../../components/Client/SalonPriceModal";
import { useNavigate } from "react-router-dom";

import "./ClientDashboard.css";

export default function ClientDashboard({ user }) {
    const navigate = useNavigate();

    const [salons, setSalons] = useState([]);
    const [city, setCity] = useState("");
    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedSalon, setSelectedSalon] = useState(null);

    useEffect(() => {

        const fetchSalons = async () => {

            try {

                const data = await getSalons();

                setSalons(data);

            } catch {

                setError("Dohvaćanje salona nije uspjelo.");

            } finally {

                setLoading(false);
            }
        };

        fetchSalons();

    }, []);

    const cities = [
        ...new Set(
            salons.map((salon) => salon.city).filter(Boolean)
        )
    ].sort((a, b) => a.localeCompare(b, "hr"));

    const filteredSalons = salons.filter((salon) => {

        const matchesCity =
            city === "" || salon.city === city;

        const searchTerm = search.trim().toLowerCase();

        const matchesSearch =
            salon.name?.toLowerCase().includes(searchTerm) ||
            salon.address?.toLowerCase().includes(searchTerm) ||
            salon.city?.toLowerCase().includes(searchTerm);

        return matchesCity && matchesSearch;
    });

    const handleReserve = (salon) => {
        navigate(`/appointments/new?salonId=${salon.id}`);
    };

    return (
        <div className="client-dashboard">

            <ClientNavbar />

            <main className="client-dashboard-content">

                <DashboardHeader />

                <SalonFilter
                    cities={cities}
                    city={city}
                    setCity={setCity}
                    search={search}
                    setSearch={setSearch}
                />

                {loading ? (

                    <p className="client-dashboard-loading">
                        Učitavanje salona...
                    </p>

                ) : error ? (

                    <p className="client-dashboard-error">
                        {error}
                    </p>

                ) : (

                    <SalonList
                        salons={filteredSalons}
                        hasFilters={Boolean(city || search.trim())}
                        onViewPrices={setSelectedSalon}
                        onReserve={handleReserve}
                    />

                )}

                {selectedSalon && (
                    <SalonPriceModal
                        salon={selectedSalon}
                        onClose={() => setSelectedSalon(null)}
                    />
                )}

            </main>

        </div>
    );
}