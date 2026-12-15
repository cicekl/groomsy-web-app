import { useState, useRef, useEffect } from "react";
import PrimaryButton from "../buttons/PrimaryButton";
import SecondaryButton from "../buttons/SecondaryButton";
import "./AddSalonModal.css";

export default function AddEmployeeModal({
    salon,
    onClose,
    onSave
}) {

    const dialogRef = useRef(null);

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        password: ""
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
            await onSave(formData);
            onClose();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Dodavanje zaposlenika nije uspjelo."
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

            <h2>Dodaj zaposlenika</h2>

            <p className="add-salon-description">
                Dodavanje zaposlenika u salon {salon.name}.
            </p>

            <form
                className="add-salon-form"
                onSubmit={handleSubmit}
            >

                <div className="add-employee-name-row">

                    <div className="add-salon-input-group">
                        <label>Ime</label>

                        <input
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="add-salon-input-group">
                        <label>Prezime</label>

                        <input
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                </div>

                <div className="add-salon-input-group">
                    <label>E-mail</label>

                    <input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="add-salon-input-group">
                    <label>Broj telefona</label>

                    <input
                        name="phoneNumber"
                        type="tel"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="add-salon-input-group">
                    <label>Početna lozinka</label>

                    <input
                        name="password"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        minLength={8}
                        autoComplete="new-password"
                        required
                    />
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
                        {loading
                            ? "Spremanje..."
                            : "Dodaj zaposlenika"}
                    </PrimaryButton>

                </div>

            </form>

        </dialog>
    );
}