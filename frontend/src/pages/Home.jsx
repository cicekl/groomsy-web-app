import Footer from "../components/Footer";
import BenefitsSection from "../components/LandingPage/BenefitsSection";
import CallToActionSection from "../components/LandingPage/CallToActionSection";
import FeaturesSection from "../components/LandingPage/FeaturesSection";
import HeroSection from "../components/LandingPage/HeroSection";
import HowItWorksSection from "../components/LandingPage/HowItWorksSection";
import IntroSection from "../components/LandingPage/IntroSection";
import Navbar from "../components/Navbar";
import { useState } from "react";
import AuthModal from "../components/auth/AuthModal";

export default function Home () {

    const [authModal, setAuthModal] = useState(null);

    return (
        <>
        <Navbar onOpenAuth={setAuthModal} />
        <HeroSection onOpenAuth={setAuthModal} />
        <BenefitsSection />
        <IntroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <CallToActionSection onOpenAuth={setAuthModal} />
        <Footer />
        {authModal && (
            <AuthModal
                mode={authModal}
                onClose={() => setAuthModal(null)}
                onSwitch={setAuthModal}
            />
        )}
        </>
    );
}