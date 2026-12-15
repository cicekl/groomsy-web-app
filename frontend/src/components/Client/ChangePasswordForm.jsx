import { useState } from "react";
import PrimaryButton from "../buttons/PrimaryButton";
import "./Profile.css";

export default function ChangePasswordForm({ onSave }) {

    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        if (newPassword !== confirmPassword) {
            setError("Nove lozinke se ne podudaraju.");
            return;
        }
        if (newPassword.length < 8) {
            setError("Lozinka mora sadržavati najmanje 8 znakova.");
            return;
        }

        setLoading(true);
        try {

            await onSave({
                oldPassword,
                newPassword
            });
            setSuccess("Lozinka je uspješno promijenjena.");
            setOldPassword("");
            setNewPassword("");
            setConfirmPassword("");
        } catch {
        setError("Došlo je do pogreške.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="profile-card">

            <h2>Promjena lozinke</h2>

            <form className="profile-form" onSubmit={handleSubmit}>

                <div className="profile-input-group">
                    <label htmlFor="oldPassword">Stara lozinka</label>
                    <input
                        id="oldPassword"
                        type="password"
                        value={oldPassword}
                        onChange={(e) => setOldPassword(e.target.value)}
                        autoComplete="current-password"
                        required
                    />
                </div>

                <div className="profile-input-group">
                    <label htmlFor="newPassword">Nova lozinka</label>
                    <input
                        id="newPassword"
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        autoComplete="new-password"
                        minLength={8}
                        required
                    />
                </div>

                <div className="profile-input-group">
                    <label htmlFor="confirmPassword">
                        Ponovljena nova lozinka
                    </label>
                    <input
                        id="confirmPassword"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        autoComplete="new-password"
                        required
                    />
                </div>

                <PrimaryButton type="submit" disabled={loading || !onSave}>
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