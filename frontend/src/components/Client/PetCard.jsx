import SecondaryButton from "../buttons/SecondaryButton";
import "./Profile.css";

export default function PetCard({ pet, onRemove }) {

    const sizeLabels = {
        SMALL: "S",
        MEDIUM: "M",
        LARGE: "L"
    };

    return (
        <div className="pet-card">

            <div>
                <h3>{pet.petName}</h3>

                <p>
                    {pet.petBreed} • {sizeLabels[pet.petSize] || pet.petSize}
                </p>
            </div>

            {onRemove && (
                <SecondaryButton
                    onClick={() => onRemove(pet.id)}
                >
                    Ukloni
                </SecondaryButton>
            )}

        </div>
    );
}