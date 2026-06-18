import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import HeroSection from "../sections/HeroSection";
import EventsSection from "../sections/EventsSection";
import JourneySection from "../sections/JourneySection";
import AboutLeagueSection from "../sections/AboutLeagueSection";
import CategoriesSection from "../sections/CategoriesSection";
import SportsSection from "../sections/SportsSection";
import AdvantageSection from "../sections/AdvantageSection";
import JoinEcosystemSection from "../sections/JoinEcosystemSection";

const Home = () => {
  return (
    <>
      <Navbar />

      <HeroSection />
      <EventsSection />
      <JourneySection />
      <AboutLeagueSection />
      <CategoriesSection />
      <SportsSection />
      <AdvantageSection />
      <JoinEcosystemSection />

      <Footer />
    </>
  );
};

export default Home;