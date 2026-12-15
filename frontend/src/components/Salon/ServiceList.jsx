import ServiceCard from "./ServiceCard";

export default function ServiceList({
    services,
    onAddService,
    onSaveService,
    onRemoveService,
    isOwner
}) {
    return (
        <section className="salon-management-card">

            <h2>Cjenik</h2>

            <div className="management-services-list">

                {services.length === 0 ? (

                    <div className="salon-dashboard-empty">

                        <h3>Nema dostupnih usluga</h3>

                        {isOwner && (
                            <p>Dodajte prvu uslugu svojeg salona.</p>
                        )}

                    </div>

                ) : (

                    services.map((service) => (
                        <ServiceCard
                            key={service.id}
                            service={service}
                            onSave={onSaveService}
                            onRemove={onRemoveService}
                            isOwner={isOwner}
                        />
                    ))

                )}

                {isOwner && (
                    <button
                        type="button"
                        className="salon-add-button"
                        onClick={onAddService}
                    >
                        + Dodaj uslugu
                    </button>
                )}

            </div>

        </section>
    );
}