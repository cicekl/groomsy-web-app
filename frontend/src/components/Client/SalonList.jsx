import { Store } from "lucide-react";
import SalonCard from "./SalonCard";
import "./SalonList.css";

export default function SalonList({
    salons,
    hasFilters,
    onViewPrices,
    onReserve
}) {
    return (
        <section className="salon-list">

            {salons.length === 0 ? (

                <div className="salon-empty-state">
                    <h3>
                        {hasFilters
                            ? "Nema rezultata pretraživanja"
                            : "Trenutno nema dostupnih salona"}
                    </h3>

                    <p>
                        {hasFilters
                            ? "Pokušajte promijeniti kriterije pretraživanja."
                            : "Novi saloni bit će prikazani ovdje čim postanu dostupni."}
                    </p>

                </div>

            ) : (

                <div className="salon-grid">

                    {salons.map((salon) => (
                        <SalonCard
                            key={salon.id}
                            salon={salon}
                            onViewPrices={onViewPrices}
                            onReserve={onReserve}
                        />
                    ))}

                </div>

            )}

        </section>
    );
}