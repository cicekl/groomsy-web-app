import OwnerSalonCard from "./OwnerSalonCard";

export default function OwnerSalonList({
    salons,
    selectedSalon,
    onSelect,
    onManage,
    onAddSalon,
    isOwner
}) {
    return (
        <section className="owner-salons-section">

            <h2>{isOwner ? "Moji saloni" : "Moj salon"}</h2>

            <div className="owner-salons-list">

                {salons.length === 0 ? (

                    <div className="salon-dashboard-empty">
                        <h3>Nema dostupnih salona</h3>

                        <p>
                            {isOwner
                                ? "Dodajte svoj prvi salon."
                                : "Nemate dodijeljen salon."}
                        </p>
                    </div>

                ) : (

                    salons.map((salon) => (

                        <OwnerSalonCard
                            key={salon.id}
                            salon={salon}
                            selected={selectedSalon === salon.id}
                            onSelect={onSelect}
                            onManage={onManage}
                            isOwner={isOwner}
                        />

                    ))

                )}

                {isOwner && (
                    <button
                        type="button"
                        className="salon-add-button"
                        onClick={onAddSalon}
                    >
                        + Dodaj salon
                    </button>
                )}

            </div>

        </section>
    );
}