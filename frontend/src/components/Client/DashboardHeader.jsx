import "./DashboardHeader.css";

export default function DashboardHeader({
    label = "SALONI ZA LJUBIMCE",
    title = "Pronađite salon koji Vašem ljubimcu odgovara",
    description = "Istražite dostupne salone, pregledajte njihove usluge i rezervirajte termin za svog ljubimca."
}) {
    return (
        <section className="dashboard-header">

            <span className="dashboard-header-label">
                {label}
            </span>

            <h1>{title}</h1>

            {description && <p>{description}</p>}

        </section>
    );
}