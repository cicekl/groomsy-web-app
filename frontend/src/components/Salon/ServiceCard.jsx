import { useState } from "react";
import PrimaryButton from "../buttons/PrimaryButton";
import SecondaryButton from "../buttons/SecondaryButton";

export default function ServiceCard({
    service,
    onSave,
    onRemove,
    isOwner
}) {

    const [formData, setFormData] = useState({
        name: service.name,
        shortDescription: service.shortDescription ?? "",
        price: service.price,
        duration: service.duration
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setFormData((previous) => ({
            ...previous,
            [e.target.name]: e.target.value
        }));

        setSuccess("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isOwner) return;

        setLoading(true);
        setError("");
        setSuccess("");

        try {

            await onSave(service.id, {
                ...formData,
                price: Number(formData.price),
                duration: Number(formData.duration)
            });

            setSuccess("Usluga je spremljena.");

        } catch (error) {

            setError(
                error.response?.data?.message ||
                error.message ||
                "Spremanje usluge nije uspjelo."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            className="management-service-card"
            onSubmit={handleSubmit}
        >

            <div className="salon-management-input">
                <label>Naziv usluge</label>

                <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={!isOwner || loading}
                    required
                />
            </div>

            <div className="salon-management-input">
                <label>Kratki opis</label>

                <textarea
                    name="shortDescription"
                    value={formData.shortDescription}
                    onChange={handleChange}
                    rows={2}
                    disabled={!isOwner || loading}
                    required
                />
            </div>

            <div className="service-details-row">

                <div className="salon-management-input">
                    <label>Cijena (€)</label>

                    <input
                        name="price"
                        type="number"
                        min="0"
                        step="0.01"
                        value={formData.price}
                        onChange={handleChange}
                        disabled={!isOwner || loading}
                        required
                    />
                </div>

                <div className="salon-management-input">
                    <label>Trajanje (min)</label>

                    <input
                        name="duration"
                        type="number"
                        min="1"
                        step="1"
                        value={formData.duration}
                        onChange={handleChange}
                        disabled={!isOwner || loading}
                        required
                    />
                </div>

            </div>

            {error && (
                <p className="salon-management-error">{error}</p>
            )}

            {success && (
                <p className="salon-management-success">{success}</p>
            )}

            {isOwner && (
                <div className="management-service-actions">

                    <SecondaryButton
                        onClick={() => onRemove(service.id)}
                        disabled={loading}
                    >
                        Ukloni
                    </SecondaryButton>

                    <PrimaryButton
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Spremanje..." : "Spremi"}
                    </PrimaryButton>

                </div>
            )}

        </form>
    );
}