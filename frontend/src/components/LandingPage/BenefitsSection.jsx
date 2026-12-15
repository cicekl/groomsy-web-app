import "./BenefitsSection.css";

export default function BenefitsSection() {
    return (
        <section className="benefits-section">
            <div className="benefits-container">
                <div className="benefit-item">
                    <h3>24/7</h3>
                    <p>online rezervacije</p>
                </div>
                
                <div className="benefit-item">
                    <h3>5 min</h3>
                    <p>do rezervacije</p>
                </div>

                <div className="benefit-item">
                    <h3>Za Vas</h3>
                    <p>usluge za potrebe Vašeg psa</p>
                </div>

                <div className="benefit-item">
                    <h3>Na jednom mjestu</h3>
                    <p>pogledajte salone i ponudu</p>
                </div>
            </div>
        </section>
    );
}