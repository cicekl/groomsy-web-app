import "./HowItWorksSection.css";

const steps = [
    {
        title: "Pronađite svoj salon",
        description: "Odaberite salon koji vam najviše odgovara."
    },
    {
        title: "Odaberite uslugu i termin",
        description: "Pronađite tretman koji odgovara vašem ljubimcu."
    },
    {
        title: "Rezervirajte",
        description: "Potvrdite rezervaciju i prepustite njegu svog ljubimca stručnim rukama."
    }
];

export default function HowItWorksSection() {
    return (
        <section className="how-it-works-section" id="kako-radi">
            <div className="how-it-works-content">
                <span>Jednostavno do novog izgleda</span>

                <h2>
                    Odaberi salon. Rezerviraj termin.
                    Usreći svog ljubimca.
                </h2>

                <p>
                    Pronađite idealan salon za svog ljubimca
                    i rezervirajte termin u nekoliko
                    jednostavnih koraka.
                </p>
            </div>

            <div className="how-it-works-steps">
                {steps.map((step, index) => {
                    return (
                    <div className="step-item" key={step.title}>
                        <div className="step-number">
                            {index+1}
                        </div>

                        <div className="step-content">
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                        </div>
                    </div>
                    );
                })}
            </div>
        </section>
    );
}