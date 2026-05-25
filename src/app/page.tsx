import BackgroundEffects from "@/components/BackgroundEffects";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Sanctuary from "@/components/Sanctuary";
import Rooms from "@/components/Rooms";
import Amenities from "@/components/Amenities";
import StatsBanner from "@/components/StatsBanner";
import Journey from "@/components/Journey";
import Testimonials from "@/components/Testimonials";
import { Location, Contact } from "@/components/LocationContact";
import Footer from "@/components/Footer";
import SiteInteractions from "@/components/SiteInteractions";

export default function Home() {
  return (
    <>
      <Preloader />
      <BackgroundEffects />

      <Navbar />
      <main id="main-content">
        <Hero />
        <Sanctuary />
        <Rooms />
        <Amenities />
        <StatsBanner />
        <Journey />
        <Testimonials />
        <Location />
        <Contact />
      </main>
      <Footer />

      <SiteInteractions />
    </>
  );
}
