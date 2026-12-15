import "./AuthModal.css";

export default function RoleSelector ({ role, onChange }) {
    return (
        <div className="role-selector">
            <button
                type="button"
                className={role === "CLIENT" ? "active" : ""}
                onClick={() => onChange("CLIENT")}
            >
                Vlasnik ljubimca
            </button>

            <button
                type="button"
                className={role === "SERVICE_PROVIDER" ? "active" : ""}
                onClick={() => onChange("SERVICE_PROVIDER")}
            >
                Vlasnik salona
            </button>
        </div>
    );
}