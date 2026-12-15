import PrimaryButton from "../buttons/PrimaryButton";
import SecondaryButton from "../buttons/SecondaryButton";
import heroDog from "../../assets/hero-dog.png";
import "../LandingPage/HeroSection.css";


export default function HeroSection({ onOpenAuth }) {
    return (
        <section className="hero-section">
            <div className="hero-content">
                <h1>Vaš ljubimac. Njegov salon. Savršen termin.</h1>

                <p>
                Na jednom mjestu pronađi salone za njegu pasa, upoznaj njihove usluge i dogovori sljedeće šišanje bez nepotrebnog traženja.  
                </p>

                <div className="hero-actions">
                    <PrimaryButton onClick={() => onOpenAuth("login")}>Odaberi termin</PrimaryButton>
                    <SecondaryButton onClick={() => onOpenAuth("login")}>Ja sam salon</SecondaryButton>
                </div>
            </div>

            <div className="hero-image">
                <img src={heroDog} alt="Njega ljubimca u salonu" />
            </div>
        </section>
    );
}