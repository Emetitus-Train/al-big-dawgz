import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Header from "./components/Header";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Reviews from "./components/Reviews";
import ServiceArea from "./components/ServiceArea";
import Services from "./components/Services";
import StickyBar from "./components/StickyBar";
import { showGallery, showReviews } from "./lib/content";

export default function App() {
  return (
    <>
      <a href="#services" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:bg-white focus:p-3 focus:text-asphalt">
        Skip to services
      </a>
      <Header />
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <ServiceArea />
        {showGallery && <Gallery />}
        {showReviews && <Reviews />}
        <Contact />
      </main>
      <Footer />
      <StickyBar />
    </>
  );
}
