import SecondaryButton from "../buttons/SecondaryButton";
import PetCard from "./PetCard";
import "./Profile.css";

export default function MyPets({
    pets = [],
    onAddPet,
    onRemovePet
}) {
    return (
        <section className="profile-card">

            <div className="my-pets-header">

                <h2>Moji ljubimci</h2>

                <SecondaryButton
                    onClick={onAddPet}
                    disabled={!onAddPet}
                >
                    + Dodaj ljubimca
                </SecondaryButton>

            </div>

            {pets.length === 0 ? (

                <div className="pets-empty-state">

                    <h3>Još nemate dodanih ljubimaca</h3>

                    <p>
                        Dodajte ljubimca kako biste mogli rezervirati termin.
                    </p>

                </div>

            ) : (

                <div className="pets-grid">

                    {pets.map((pet) => (
                        <PetCard
                            key={pet.id}
                            pet={pet}
                            onRemove={onRemovePet}
                        />
                    ))}

                </div>

            )}

        </section>
    );
}