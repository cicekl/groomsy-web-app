import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import "./AuthModal.css";

export default function AuthModal({ mode, onClose, onSwitch }) {

    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog.open) {
            dialog.showModal();
        }

        return () => dialog.close();
    }, []);

    return (
        <dialog
            ref={dialogRef}
            className="auth-modal"
            aria-label={mode === "login" ? "Prijava" : "Registracija"}
            onCancel={(e) => {
                e.preventDefault();
                onClose();
            }}
            onClick={(e) => {
                if (e.target === e.currentTarget) {
                    onClose();
                }
            }}
        >
            <div className="auth-modal-content">

                <button
                    type="button"
                    className="auth-modal-close"
                    onClick={onClose}
                    aria-label="Zatvori"
                >
                    <X size={24} />
                </button>

                {mode === "login" ? (
                    <LoginForm onSwitch={onSwitch} />
                ) : (
                    <RegisterForm onSwitch={onSwitch} />
                )}

            </div>
        </dialog>
    );
}