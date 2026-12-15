import { useState } from "react";
import RoleSelector from "./RoleSelector";
import PrimaryButton from "../buttons/PrimaryButton";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../../services/authService";
import "./AuthModal.css";
import { useAuth } from "../../context/AuthContext";

export default function RegisterForm({ onSwitch }) {

    const [role, setRole] = useState("CLIENT");
    const navigate = useNavigate();
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useAuth();
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setLoading(true);

        try {
            const user = await registerUser({firstName, lastName, email, phoneNumber, password, userRole: role});

            login(user);

            setSuccess("Uspješna registracija!");
            setTimeout(() => {
                navigate("/dashboard");
            }, 2000);
            
        } catch {
            setError("Registracija neuspješna. Molimo pokušajte ponovno.");
            setLoading(false);
        }
    }

    return (
        <div className="auth-form">
            <h2>Napravite račun</h2>

            <RoleSelector
                role={role}
                onChange={setRole}
            />

            <form onSubmit={handleRegister}>

                <div className="auth-input-group">
                    <label htmlFor="firstName">Ime</label>
                    <input
                        id="firstName"
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Ana"
                        required
                    />
                </div>

                <div className="auth-input-group">
                    <label htmlFor="lastName">Prezime</label>
                    <input
                        id="lastName"
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Anić"
                        required
                    />
                </div>

                <div className="auth-input-group">
                    <label htmlFor="registerEmail">E-mail</label>
                    <input
                        id="registerEmail"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ime@primjer.hr"
                        required
                    />
                </div>

                <div className="auth-input-group">
                    <label htmlFor="phoneNumber">Broj telefona</label>
                    <input
                        id="phoneNumber"
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="+385"
                        required
                    />
                </div>

                <div className="auth-input-group">
                    <label htmlFor="registerPassword">Lozinka</label>
                    <input
                        id="registerPassword"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Barem 8 znakova"
                        minLength={8}
                        required
                    />
                </div>

                <PrimaryButton type="submit" disabled={loading}>
                    {loading && !success ? "Registering..." : "Registracija"}
                </PrimaryButton>

                {success && (
                    <p className="success-message">{success}</p>
                )}

                {error && (
                    <p className="error-message">{error}</p>
                )}

            </form>

            <div className="auth-switch">
                Već imate račun?{" "}
                <button
                    type="button"
                    onClick={() => onSwitch("login")}
                >
                    Prijavite se
                </button>
            </div>
        </div>
    );
}