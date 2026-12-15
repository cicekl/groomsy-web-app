import { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";
import PrimaryButton from "../buttons/PrimaryButton";
import "./AddPetModal.css";

export default function AddPetModal({ onClose, onSave }) {

    const dialogRef = useRef(null);

    const [petName, setPetName] = useState("");
    const [petBreed, setPetBreed] = useState("");
    const [petSize, setPetSize] = useState("SMALL");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const dialog = dialogRef.current;

        dialog.showModal();

        return () => dialog.close();
    }, []);

    const handleSubmit = async (e) => {

        e.preventDefault();
        setError("");
        setLoading(true);

        try {

            await onSave({
                petName,
                petBreed,
                petSize
            });

            onClose();

        } catch (err) {

            setError("Došlo je do pogreške prilikom dodavanja ljubimca.");

        } finally {
            setLoading(false);
        }
    };

    return (
        <dialog
            ref={dialogRef}
            className="add-pet-modal"
            onCancel={(e) => {
                e.preventDefault();
                if (!loading) onClose();
            }}
            onClick={(e) => {
                if (e.target === e.currentTarget && !loading) {
                    onClose();
                }
            }}
        >

            <div className="add-pet-modal-content">

                <button
                    type="button"
                    className="add-pet-close"
                    onClick={onClose}
                    disabled={loading}
                    aria-label="Zatvori"
                >
                    <X size={24} />
                </button>

                <h2>Dodaj ljubimca</h2>

                <p>Unesite podatke o svojem ljubimcu.</p>

                <form
                    className="profile-form"
                    onSubmit={handleSubmit}
                >

                    <div className="profile-input-group">
                        <label htmlFor="petName">
                            Ime ljubimca
                        </label>

                        <input
                            id="petName"
                            type="text"
                            placeholder="Npr. Luna"
                            value={petName}
                            onChange={(e) => setPetName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="profile-input-group">
                        <label htmlFor="petBreed">
                            Pasmina
                        </label>

                        <input
                            id="petBreed"
                            type="text"
                            placeholder="Npr. Shih Tzu"
                            value={petBreed}
                            onChange={(e) => setPetBreed(e.target.value)}
                            required
                        />
                    </div>

                    <div className="profile-input-group">
                        <label htmlFor="petSize">
                            Veličina ljubimca
                        </label>

                        <select
                            id="petSize"
                            value={petSize}
                            onChange={(e) => setPetSize(e.target.value)}
                        >
                            <option value="SMALL">Mali (S)</option>
                            <option value="MEDIUM">Srednji (M)</option>
                            <option value="LARGE">Veliki (L)</option>
                        </select>
                    </div>

                    <PrimaryButton
                        type="submit"
                        disabled={loading || !onSave}
                    >
                        {loading
                            ? "Dodavanje..."
                            : "Dodaj ljubimca"}
                    </PrimaryButton>

                    {error && (
                        <p className="profile-error">{error}</p>
                    )}

                </form>

            </div>

        </dialog>
    );
}