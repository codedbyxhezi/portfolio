import Header from "@/components/Header/Header";
import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";
import Services from "@/components/Services/Services";
import Projects from "@/components/Projects/Projects";
import Process from "@/components/Process/Process";
import Technologies from "@/components/Technologies/Technologies";
import Contact from "@/components/Contact/Contact";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Projects />
        <Process />
        <Technologies />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
