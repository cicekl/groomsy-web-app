import "./SecondaryButton.css";

export default function SecondaryButton({ children, onClick, type="button" }) {
        return (
        <button type={type} className="secondary-button" onClick={onClick}>
            {children}
        </button>
        )
}