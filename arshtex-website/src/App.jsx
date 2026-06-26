import { lazy, Suspense } from "react";

import NavBar from "./components/NavBar.jsx";
import Hero from "./sections/Hero.jsx";

// Lazy load heavy sections
const ShowcaseSection = lazy(() => import("./sections/ShowcaseSection.jsx"));
const LogoSection = lazy(() => import("./sections/LogoSection.jsx"));
const FeatureCards = lazy(() => import("./sections/FeatureCards.jsx"));
const ExperienceSection = lazy(() => import("./sections/ExperienceSection.jsx"));
const TechStack = lazy(() => import("./sections/TechStack.jsx"));
const Testimonials = lazy(() => import("./sections/Testimonials.jsx"));
const Contact = lazy(() => import("./sections/Contact.jsx"));
const Footer = lazy(() => import("./sections/Footer.jsx"));

const App = () => {
    return (
        <>
            <NavBar />
            <Hero />

            <Suspense fallback={<div>Loading...</div>}>
                <ShowcaseSection />
                <LogoSection />
                <FeatureCards />
                <ExperienceSection />
                <TechStack />
                <Testimonials />
                <Contact />
                <Footer />
            </Suspense>
        </>
    );
};

export default App;