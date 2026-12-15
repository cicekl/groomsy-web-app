import { Plus, PawPrint } from "lucide-react";
import AppointmentSection from "./AppointmentSection";

export default function PetSelection({
    pets,
    selectedPet,
    onSelect,
    onAddPet
}) {

    const sizeLabels = {
        SMALL: "S",
        MEDIUM: "M",
        LARGE: "L"
    };

    return (
        <AppointmentSection
            title="Odaberite ljubimca"
        >

            <div className="appointment-pets-grid">

                {pets.map((pet) => (

                    <button
                        type="button"
                        key={pet.id}
                        className={`appointment-pet ${
                            selectedPet === pet.id
                                ? "selected"
                                : ""
                        }`}
                        onClick={() => onSelect(pet.id)}
                    >

                        <PawPrint size={26} />

                        <div>
                            <h3>{pet.petName}</h3>

                            <p>
                                {pet.petBreed} • {
                                    sizeLabels[pet.petSize]
                                    || pet.petSize
                                }
                            </p>
                        </div>

                    </button>

                ))}

                <button
                    type="button"
                    className="appointment-add-pet"
                    onClick={onAddPet}
                >
                    <Plus size={22} />
                    Dodaj ljubimca
                </button>

            </div>

        </AppointmentSection>
    );
}