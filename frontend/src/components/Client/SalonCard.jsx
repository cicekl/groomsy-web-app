import { useState, useEffect } from "react";
import { MapPin, Clock } from "lucide-react";
import PrimaryButton from "../buttons/PrimaryButton";
import SecondaryButton from "../buttons/SecondaryButton";
import { getOpeningHours } from "../../services/salonService";
import "./SalonCard.css";

export default function SalonCard({
    salon,
    onViewPrices,
    onReserve
}) {

    const [openingHours, setOpeningHours] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {

        let cancelled = false;

        const fetchOpeningHours = async () => {

            setLoading(true);
            setError(false);

            try {

                const data = await getOpeningHours(salon.id);

                if (!cancelled) {
                    setOpeningHours(data);
                }

            } catch {

                if (!cancelled) {
                    setError(true);
                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        fetchOpeningHours();

        return () => {
            cancelled = true;
        };

    }, [salon.id]);

    const days = [
        "SUNDAY",
        "MONDAY",
        "TUESDAY",
        "WEDNESDAY",
        "THURSDAY",
        "FRIDAY",
        "SATURDAY"
    ];

    const today = days[new Date().getDay()];

    const todayHours = openingHours.find(
        (hours) => hours.dayOfWeek === today
    );

    const getWorkingHoursText = () => {

        if (loading) {
            return "Učitavanje radnog vremena...";
        }

        if (error) {
            return "Radno vrijeme nije moguće dohvatiti";
        }

        if (!todayHours) {
            return "Radno vrijeme nije navedeno";
        }

        if (todayHours.closed) {
            return "Danas zatvoreno";
        }

        if (!todayHours.openTime || !todayHours.closeTime) {
            return "Radno vrijeme nije navedeno";
        }

        return `Danas: ${todayHours.openTime.slice(0, 5)} – ${todayHours.closeTime.slice(0, 5)}`;
    };

    return (
        <article className="salon-card">

            <h3>{salon.name}</h3>

            <div className="salon-card-location">
                <MapPin size={17} />
                <span>{salon.address}, {salon.city}</span>
            </div>

            <hr />

            <p className="salon-card-description">
                {salon.description}
            </p>

            <div className="salon-card-hours">
                <Clock size={17} />
                <span>
                    {getWorkingHoursText()}
                </span>
            </div>

            <div className="salon-card-buttons">

                <SecondaryButton
                    onClick={() => onViewPrices(salon)}
                    disabled={!onViewPrices}
                >
                    Cjenik
                </SecondaryButton>

                <PrimaryButton
                    onClick={() => onReserve(salon)}
                    disabled={!onReserve}
                >
                    Rezerviraj
                </PrimaryButton>

            </div>

        </article>
    );
}