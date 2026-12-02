import Footer from "@/components/layout/Footer/Footer";
import Header from "@/components/layout/Header/Header";
import About from "@/components/sections/About/About";
import Contact from "@/components/sections/Contact/Contact";
import Featured from "@/components/sections/Featured/Featured";
import Hardware from "@/components/sections/Hardware/Hardware";
import Hero from "@/components/sections/Hero/Hero";
import Process from "@/components/sections/Process/Process";
import Services from "@/components/sections/Services/Services";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <Services />
        <Process />
        <Featured />
        <Hardware />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
