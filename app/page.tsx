import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import DawratHayat from "./components/DawratHayat";
import Cirkulart from "./components/Cirkulart";
import MarketingSpecialist from "./components/MarketingSpecialist";
import BrandExercises from "./components/BrandExercises";
import Freelance from "./components/Freelance";
import About from "./components/About";
import Contact from "./components/Contact";
import SectionDivider from "./components/SectionDivider";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Marquee />
      <SectionDivider />
      <DawratHayat />
      <SectionDivider />
      <Cirkulart />
      <SectionDivider />
      <MarketingSpecialist />
      <SectionDivider />
      <BrandExercises />
      <SectionDivider />
      <Freelance />
      <SectionDivider />
      <About />
      <SectionDivider />
      <Contact />
    </>
  );
}
