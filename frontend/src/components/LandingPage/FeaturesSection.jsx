import "./FeaturesSection.css";
import { CalendarCheck, Search, Store, PawPrint, Scissors, HandHeart, Icon } from "lucide-react";

const features = [
    {
        title: "Pametni kalendar",
        icon: CalendarCheck
    },
    {
        title: "Pronađite idealan salon",
        icon: Search
    },
    {
        title: "Profil salona",
        icon: Store
    },
    {
        title: "Profil ljubimaca",
        icon: PawPrint
    },
    {
        title: "Upravljanje uslugama",
        icon: Scissors
    },
    {
        title: "Povijest njege",
        icon: HandHeart
    }
];

export default function FeaturesSection() {
    return (
        <section className="features-section" id="znacajke">
            <h2>Što sve ovdje mogu?</h2>

            {features.map((feature) => {
                const Icon = feature.icon;

                return (
                    <div className="feature-item" key={feature.title}>
                        <div className="feature-icon">
                            <Icon size={36} strokeWidth={2} />
                        </div>

                        <h3>{feature.title}</h3>
                    </div>
                );
            })}
        </section>
    );
}