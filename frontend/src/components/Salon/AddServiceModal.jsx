import { useState, useRef, useEffect } from "react";
import PrimaryButton from "../buttons/PrimaryButton";
import SecondaryButton from "../buttons/SecondaryButton";
import "./AddSalonModal.css";

export default function AddServiceModal({ onClose, onSave }) {

    const dialogRef = useRef(null);

    const [formData, setFormData] = useState({
        name: "",
        shortDescription: "",
        price: "",
        duration: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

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

        setLoading(true);
        setError("");

        try {

            await onSave({
                ...formData,
                price: Number(formData.price),
                duration: Number(formData.duration)
            });

            onClose();

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Dodavanje usluge nije uspjelo."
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

            <h2>Dodaj uslugu</h2>

            <p className="add-salon-description">
                Dodajte novu uslugu u cjenik svojeg salona.
            </p>

            <form
                className="add-salon-form"
                onSubmit={handleSubmit}
            >

                <div className="add-salon-input-group">
                    <label>Naziv usluge</label>

                    <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        maxLength={255}
                        required
                    />
                </div>

                <div className="add-salon-input-group">
                    <label>Kratki opis</label>

                    <textarea
                        name="shortDescription"
                        value={formData.shortDescription}
                        onChange={handleChange}
                        rows={3}
                        maxLength={255}
                        required
                    />
                </div>

                <div className="add-employee-name-row">

                    <div className="add-salon-input-group">
                        <label>Cijena (€)</label>

                        <input
                            name="price"
                            type="number"
                            min="0"
                            step="0.01"
                            value={formData.price}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="add-salon-input-group">
                        <label>Trajanje (min)</label>

                        <input
                            name="duration"
                            type="number"
                            min="1"
                            max="1440"
                            value={formData.duration}
                            onChange={handleChange}
                            required
                        />
                    </div>

                </div>

                {error && (
                    <p className="add-salon-error">
                        {error}
                    </p>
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
                        {loading ? "Spremanje..." : "Dodaj uslugu"}
                    </PrimaryButton>

                </div>

            </form>

        </dialog>
    );
}