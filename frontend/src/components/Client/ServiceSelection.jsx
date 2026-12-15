import AppointmentSection from "./AppointmentSection";

export default function ServiceSelection({
    salons,
    services,
    selectedSalon,
    selectedService,
    onSalonSelect,
    onServiceSelect
}) {
    return (
        <AppointmentSection
            title="Odaberite uslugu"
        >

            <div className="appointment-salon-select">

                <label htmlFor="salon">
                    Odaberite salon
                </label>

                <select
                    id="salon"
                    value={selectedSalon || ""}
                    onChange={(e) =>
                        onSalonSelect(Number(e.target.value) || null)
                    }
                >
                    <option value="">
                        Odaberite salon
                    </option>

                    {salons.map((salon) => (
                        <option
                            key={salon.id}
                            value={salon.id}
                        >
                            {salon.name}
                        </option>
                    ))}

                </select>

            </div>

            {!selectedSalon ? (

                <p className="appointment-empty">
                    Najprije odaberite salon.
                </p>

            ) : services.length === 0 ? (

                <p className="appointment-empty">
                    Trenutno nema dostupnih usluga.
                </p>

            ) : (

                <div className="appointment-services-grid">

                    {services.map((service) => (

                        <button
                            type="button"
                            key={service.id}
                            className={`appointment-service ${
                                selectedService === service.id
                                    ? "selected"
                                    : ""
                            }`}
                            onClick={() =>
                                onServiceSelect(service.id)
                            }
                        >

                            <div>
                                <h3>{service.name}</h3>
                                <p>{service.duration} min</p>
                            </div>

                            <span className="appointment-price">
                                {Number(service.price).toFixed(2)} €
                            </span>

                        </button>

                    ))}

                </div>

            )}

        </AppointmentSection>
    );
}