import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import FocusAreas from "@/components/FocusAreas";
import Services from "@/components/Services";
import Portals from "@/components/Portals";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen text-[#ededed]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <FocusAreas />
        <Services />
        <Portals />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}