import "./YellowButton.css";

export default function YellowButton({
    children,
    onClick,
    type = "button",
    disabled = false
}) {
    return (
        <button
            className="yellow-button"
            type={type}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
}