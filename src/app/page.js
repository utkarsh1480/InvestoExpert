import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Developers from "@/components/Developers";
import FeaturedProjects from "@/components/FeaturedProjects";
import Cities from "@/components/Cities";
import MarketInsights from "@/components/MarketInsights";
import Awards from "@/components/Awards";
import Consultation from "@/components/Consultation";
import WhyChooseUs from "@/components/WhyChooseUs";
import Offices from "@/components/Offices";
import Testimonials from "@/components/Testimonials";
import Events from "@/components/Events";
import BuyingJourney from "@/components/BuyingJourney";
import Values from "@/components/Values";
import ContactBanner from "@/components/ContactBanner";
import FAQs from "@/components/FAQs";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div id="home">
      <Navbar />
      <main>
        <Hero />
        <Developers />
        <FeaturedProjects />
        <Cities />
        <MarketInsights />
        <Awards />
        <Consultation />
        <WhyChooseUs />
        <Offices />
        <Testimonials />
        <Events />
        <BuyingJourney />
        <Values />
        <ContactBanner />
        <FAQs />
      </main>
      <Footer />
    </div>
  );
}
