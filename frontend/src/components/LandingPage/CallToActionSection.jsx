import "./CallToActionSection.css";
import PrimaryButton from "../buttons/PrimaryButton";
import SecondaryButton from "../buttons/SecondaryButton";

export default function CallToActionSection({ onOpenAuth }) {
    return (
        <section className="cta-section">
            <div className="cta-container">
                <span>Vaš salon zaslužuje lakši dan</span>
                <h2>Manje administracije, više sretnih njuškica!</h2>
                <p>Predstavi svoj salon, istakni svoje usluge i omogući vlasnicima da jednostavno rezerviraju termin za svoje ljubimce.</p>
            
            <div className="cta-actions">
                <PrimaryButton onClick={() => onOpenAuth("register")}>Registriraj salon</PrimaryButton>
                <SecondaryButton onClick={() => onOpenAuth("login")}>Istraži salone</SecondaryButton>
            </div>
            </div>
        </section>
    );
}