import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import BusinessHighlights from "./components/BusinessHighlights";
import TechnologyPreview from "./components/TechnologyPreview";
import WhyClanUrban from "./components/WhyClanUrban";
import PartnershipCTA from "./components/PartnershipCTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <BusinessHighlights />
        <TechnologyPreview />
        <WhyClanUrban />
        <PartnershipCTA />
      </main>

      <Footer />
    </>
  );
}