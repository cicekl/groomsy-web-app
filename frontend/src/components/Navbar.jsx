import './Navbar.css';
import groomsyLogo from '../assets/logo_groomsy.png';
import PrimaryButton from '../components/buttons/PrimaryButton';
import SecondaryButton from './buttons/SecondaryButton';


export default function Navbar ({ onOpenAuth }) {
    return (
        <nav className="navbar">
            <div className="navbar-container">
                <a href="/" className="navbar-logo">
                    <img src={groomsyLogo} alt="Groomsy" />
                </a>

                <div className="navbar-links">
                    <a href="/">Početna</a>
                    <a href="#znacajke">Značajke</a>
                    <a href="#kako-radi">Kako radi</a>
                </div>

                <div className="navbar-actions">                      
                    <SecondaryButton onClick={() => onOpenAuth("register")}>Pridruži se</SecondaryButton>
                    <PrimaryButton onClick={() => onOpenAuth("login")}>Rezerviraj termin</PrimaryButton>
                </div>
            </div>
        </nav>
    );
}