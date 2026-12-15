import { Search, MapPin } from "lucide-react";
import "./SalonFilter.css";

export default function SalonFilter({
    cities,
    city,
    setCity,
    search,
    setSearch
}) {
    return (
        <div className="salon-filter">

            <div className="salon-city-filter">
                <MapPin size={20} />

                <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    aria-label="Odaberite grad"
                >
                    <option value="">Svi gradovi</option>

                    {cities.map((cityName) => (
                        <option key={cityName} value={cityName}>
                            {cityName}
                        </option>
                    ))}
                </select>
            </div>

            <div className="salon-search-filter">
                <Search size={20} />

                <input
                    type="search"
                    placeholder="Pretražite salone..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    aria-label="Pretražite salone"
                />
            </div>

        </div>
    );
}