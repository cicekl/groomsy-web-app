import { useState } from "react";
import PrimaryButton from "../buttons/PrimaryButton";

export default function SalonInfoForm({
    salon,
    onSave,
    isOwner
}) {

    const [formData, setFormData] = useState({
        name: salon.name ?? "",
        description: salon.description ?? "",
        address: salon.address ?? "",
        city: salon.city ?? "",
        postalCode: salon.postalCode ?? ""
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

            await onSave({
                ...formData,
                postalCode: Number(formData.postalCode)
            });

            setSuccess("Podaci su uspješno spremljeni.");

        } catch (error) {

            setError(
                error.response?.data?.message ||
                error.message ||
                "Spremanje podataka nije uspjelo."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="salon-management-card">

            <h2>O salonu</h2>

            <form
                className="salon-management-form"
                onSubmit={handleSubmit}
            >

                <div className="salon-management-input">
                    <label>Naziv salona</label>

                    <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        maxLength={255}
                        disabled={!isOwner || loading}
                        required
                    />
                </div>

                <div className="salon-management-input">
                    <label>Opis salona</label>

                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows={4}
                        maxLength={255}
                        disabled={!isOwner || loading}
                        required
                    />
                </div>

                <div className="salon-management-input">
                    <label>Ulica i kućni broj</label>

                    <input
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        maxLength={255}
                        disabled={!isOwner || loading}
                        required
                    />
                </div>

                <div className="salon-management-address-row">

                    <div className="salon-management-input">
                        <label>Grad</label>

                        <input
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            maxLength={255}
                            disabled={!isOwner || loading}
                            required
                        />
                    </div>

                    <div className="salon-management-input">
                        <label>Poštanski broj</label>

                        <input
                            name="postalCode"
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]{5}"
                            maxLength={5}
                            value={formData.postalCode}
                            onChange={(e) => {
                                setFormData((previous) => ({
                                    ...previous,
                                    postalCode: e.target.value.replace(/\D/g, "")
                                }));

                                setSuccess("");
                            }}
                            disabled={!isOwner || loading}
                            required
                        />
                    </div>

                </div>

                {error && (
                    <p className="salon-management-error">
                        {error}
                    </p>
                )}

                {success && (
                    <p className="salon-management-success">
                        {success}
                    </p>
                )}

                {isOwner && (
                    <PrimaryButton
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Spremanje..." : "Spremi podatke"}
                    </PrimaryButton>
                )}

            </form>

        </section>
    );
}