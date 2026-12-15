import { useState } from "react";
import RoleSelector from "./RoleSelector";
import PrimaryButton from "../buttons/PrimaryButton";
import "./AuthModal.css";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../services/authService";
import { useAuth } from "../../context/AuthContext.jsx";

export default function LoginForm({ onSwitch }) {

    const [role, setRole] = useState("CLIENT");
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setLoading(true);

        try {
            const user = await loginUser({email, password});

            login(user);

            setSuccess("Prijava je uspješna!");

            setTimeout(() => {
                navigate("/dashboard");
            }, 1000);
        } catch {
            setLoading(false);
        }
    }

    return (
        <div className="auth-form">
            <h2>Dobrodošli natrag</h2>

            <RoleSelector
                role={role}
                onChange={setRole}
            />

            <form onSubmit={handleLogin}>

                <div className="auth-input-group">
                    <label htmlFor="loginEmail">E-mail</label>
                    <input
                        id="loginEmail"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ime@primjer.hr"
                        required
                    />
                </div>

                <div className="auth-input-group">
                    <label htmlFor="loginPassword">Lozinka</label>
                    <input
                        id="loginPassword"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Unesite lozinku"
                        required
                    />
                </div>

                <PrimaryButton type="submit" disabled={loading}>
                     {loading && !success ? "Prijavljivanje..." : "Prijava"}
                </PrimaryButton>

                {success && (
                    <p className="success-message">
                        {success}
                    </p>
                )}

                {error && (
                    <p className="error-message">
                        {error}
                    </p>
                )}

            </form>

            <div className="auth-switch">
                Nemate račun?{" "}
                <button
                    type="button"
                    onClick={() => onSwitch("register")}
                >
                    Registrirajte se
                </button>
            </div>
        </div>
    );
}