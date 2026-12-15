import { useState, useEffect, useRef } from "react";
import { Clock, X } from "lucide-react";
import PrimaryButton from "../buttons/PrimaryButton";
import { getSalonServices } from "../../services/salonService";
import "./SalonPriceModal.css";

export default function SalonPriceModal({ salon, onClose }) {

    const dialogRef = useRef(null);

    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const dialog = dialogRef.current;

        dialog.showModal();

        return () => {
            dialog.close();
        };

    }, []);

    useEffect(() => {

        let cancelled = false;

        const fetchServices = async () => {

            setLoading(true);
            setError("");

            try {

                const data = await getSalonServices(salon.id);

                if (!cancelled) {
                    setServices(data);
                }

            } catch {

                if (!cancelled) {
                    setError("Dohvaćanje usluga nije uspjelo.");
                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        fetchServices();

        return () => {
            cancelled = true;
        };

    }, [salon.id]);

    return (
        <dialog
            ref={dialogRef}
            className="salon-price-modal"
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
        >

            <div className="salon-price-modal-header">

                <h2>Cjenik usluga</h2>

                <button
                    type="button"
                    className="salon-price-close"
                    onClick={onClose}
                    aria-label="Zatvori cjenik"
                >
                    <X size={24} />
                </button>

            </div>

            <p className="salon-price-subtitle">
                Pregled dostupnih usluga salona {salon.name}.
            </p>

            <div className="salon-price-list">

                {loading ? (

                    <p>Učitavanje usluga...</p>

                ) : error ? (

                    <p className="salon-price-error">
                        {error}
                    </p>

                ) : services.length === 0 ? (

                    <div className="salon-price-empty">
                        <h3>Nema dostupnih usluga</h3>
                        <p>Salon još nije dodao usluge u cjenik.</p>
                    </div>

                ) : (

                    services.map((service) => (

                        <div
                            className="salon-price-service"
                            key={service.id}
                        >

                            <div className="salon-price-service-header">

                                <h3>{service.name}</h3>

                                <strong>
                                    {Number(service.price).toLocaleString(
                                        "hr-HR",
                                        {
                                            style: "currency",
                                            currency: "EUR"
                                        }
                                    )}
                                </strong>

                            </div>

                            <p>{service.shortDescription}</p>

                            <div className="salon-price-duration">
                                <Clock size={16} />
                                <span>{service.duration} min</span>
                            </div>

                        </div>

                    ))

                )}

            </div>

            <div className="salon-price-actions">

                <PrimaryButton onClick={onClose}>
                    Zatvori
                </PrimaryButton>

            </div>

        </dialog>
    );
}