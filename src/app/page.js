import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import FocusAreas from "@/components/FocusAreas";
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
        <Portals />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}