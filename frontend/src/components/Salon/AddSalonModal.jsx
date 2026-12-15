import { useState, useRef, useEffect } from "react";
import PrimaryButton from "../buttons/PrimaryButton";
import SecondaryButton from "../buttons/SecondaryButton";
import "./AddSalonModal.css";

export default function AddSalonModal({ onClose, onSave }) {

    const dialogRef = useRef(null);

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        address: "",
        city: "",
        postalCode: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const dialog = dialogRef.current;

        dialog.showModal();

        return () => dialog.close();
    }, []);

    const handleChange = (e) => {
        setFormData((previous) => ({
            ...previous,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            await onSave({
                ...formData,
                postalCode: Number(formData.postalCode)
            });
            onClose();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Dodavanje salona nije uspjelo."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <dialog
            ref={dialogRef}
            className="add-salon-modal"
            onCancel={(e) => {
                e.preventDefault();

                if (!loading) onClose();
            }}
        >

            <h2>Dodaj salon</h2>

            <p className="add-salon-description">
                Unesite osnovne podatke o svojem salonu.
            </p>

            <form
                className="add-salon-form"
                onSubmit={handleSubmit}
            >

                <div className="add-salon-input-group">
                    <label>Naziv salona</label>

                    <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="add-salon-input-group">
                    <label>Opis salona</label>

                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows={4}
                        required
                    />
                </div>

                <div className="add-salon-input-group">
                    <label>Ulica i kućni broj</label>

                    <input
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        maxLength={255}
                        required
                    />
                </div>

                <div className="add-salon-address-row">

                    <div className="add-salon-input-group">
                        <label>Grad</label>

                        <input
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            maxLength={255}
                            required
                        />
                    </div>

                    <div className="add-salon-input-group">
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
                            }}
                            required
                        />
                    </div>

                </div>

                {error && (
                    <p className="add-salon-error">{error}</p>
                )}

                <div className="add-salon-actions">

                    <SecondaryButton
                        onClick={onClose}
                        disabled={loading}
                    >
                        Odustani
                    </SecondaryButton>

                    <PrimaryButton
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Spremanje..." : "Dodaj salon"}
                    </PrimaryButton>

                </div>

            </form>

        </dialog>
    );
}