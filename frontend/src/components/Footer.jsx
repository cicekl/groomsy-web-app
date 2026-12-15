import "./Footer.css";
import logo from "../assets/logo_groomsy.png"

export default function Footer () {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-brand">
                    <img src={logo} alt="Groomsy" />

                    <p>Pametniji način za vođenje pet salona i brigu o svakom ljubimcu.</p>
                </div>

                 <div className="footer-column">
                    <h4>Proizvod</h4>

                    <a href="/#znacajke">Mogućnosti</a>
                    <a href="/#kako-radi">Kako radi</a>
                </div>

                <div className="footer-column">
                    <h4>Podrška</h4>

                    <a href="">Česta pitanja</a>
                </div>

                <div className="footer-column">
                    <h4>Pravno</h4>

                    <a href="">Privatnost</a>
                    <a href="">Uvjeti korištenja</a>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2026. GROOMSY. Sva prava pridržana.</p>
            </div>
        </footer>
    );
}