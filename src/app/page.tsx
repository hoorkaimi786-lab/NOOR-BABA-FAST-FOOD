import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import About from "@/components/About";
import MapSection from "@/components/MapSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Menu />
      <About />
      <MapSection />
      <Contact />
      <Footer />
    </main>
  );
}
