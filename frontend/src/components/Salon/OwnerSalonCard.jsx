import PrimaryButton from "../buttons/PrimaryButton";

export default function OwnerSalonCard({
    salon,
    selected,
    onSelect,
    onManage,
    isOwner
}) {
    return (
        <article className={`owner-salon-card ${
            selected ? "selected" : ""
        }`}>

            <button
                type="button"
                className="owner-salon-select"
                onClick={() => onSelect(salon.id)}
                aria-pressed={selected}
            >
                <div className="owner-salon-info">

                    <h3>{salon.name}</h3>

                    <span>
                        {[salon.address, salon.city]
                            .filter(Boolean)
                            .join(", ")}
                    </span>

                </div>
            </button>

            <p>{salon.description}</p>

            {isOwner && (
                <PrimaryButton
                    onClick={() => onManage(salon.id)}
                >
                    Upravljaj salonom
                </PrimaryButton>
            )}

        </article>
    );
}