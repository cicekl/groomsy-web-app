import { useState } from "react";
import PrimaryButton from "../buttons/PrimaryButton";
import "./Profile.css";

export default function PersonalInfoForm({ user, onSave }) {

    const [firstName, setFirstName] = useState(user.firstName);
    const [lastName, setLastName] = useState(user.lastName);
    const [email, setEmail] = useState(user.email);
    const [phoneNumber, setPhoneNumber] = useState(user.phoneNumber || "");
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSuccess("");
        setError("");
        setLoading(true);
        try {

            await onSave({
                firstName,
                lastName,
                email,
                phoneNumber
            });
        setSuccess("Podaci su uspješno spremljeni.");
        } catch {
        setError("Došlo je do pogreške prilikom spremanja.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="profile-card">

            <h2>Osobni podaci</h2>

            <form className="profile-form" onSubmit={handleSubmit}>

                <div className="profile-name-row">

                    <div className="profile-input-group">
                        <label htmlFor="firstName">Ime</label>
                        <input
                            id="firstName"
                            type="text"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="profile-input-group">
                        <label htmlFor="lastName">Prezime</label>
                        <input
                            id="lastName"
                            type="text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            required
                        />
                    </div>

                </div>

                <div className="profile-input-group">
                    <label htmlFor="email">E-mail</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="profile-input-group">
                    <label htmlFor="phoneNumber">
                        Telefon/Broj mobitela
                    </label>
                    <input
                        id="phoneNumber"
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        required
                    />
                </div>

                <PrimaryButton type="submit" disabled={loading}>
                    {loading ? "Spremanje..." : "Spremi promjene"}
                </PrimaryButton>

                {success && (
                        <p className="profile-success">{success}</p>
                    )}

                    {error && (
                        <p className="profile-error">{error}</p>
                )}

            </form>

        </section>
    );
}