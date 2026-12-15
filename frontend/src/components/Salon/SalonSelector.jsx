export default function SalonSelector({
    salons,
    selectedSalonId,
    onSelect
}) {
    return (
        <div className="salon-selector">

            <label htmlFor="selectedSalon">
                Odabrani salon
            </label>

            <select
                id="selectedSalon"
                value={selectedSalonId ?? ""}
                onChange={(e) => onSelect(Number(e.target.value))}
                disabled={salons.length === 0}
            >
                {salons.length === 0 && (
                    <option value="">
                        Nema dostupnih salona
                    </option>
                )}

                {salons.map((salon) => (
                    <option key={salon.id} value={salon.id}>
                        {salon.name}
                    </option>
                ))}
            </select>

        </div>
    );
}