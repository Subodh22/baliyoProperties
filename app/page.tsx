import CustomCursor from "@/components/CustomCursor";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Observation from "@/components/Observation";
import Exchange from "@/components/Exchange";
import WhyNow from "@/components/WhyNow";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Navigation />
      <Hero />
      <About />
      <Observation />
      <Exchange />
      <WhyNow />
      <Contact />
      <Footer />
    </>
  );
}
