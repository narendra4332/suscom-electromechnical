import Hero from "../components/Hero";
import FeaturedProducts from "../components/FeaturedProducts";
import About from "../components/Aboutsection"
import Industries from "../components/Industries"
import ContactSection from "../components/ContactSection"
import RFQCTA from "../components/RFQCTA"
import EhyChooseUs from "../components/WhyChooseUs"
import WhyChooseUs from "../components/WhyChooseUs";

export default function Home() {
  return (
    <div className="bg-white text-gray-900">

      <Hero />
      <About/>
      <WhyChooseUs/>
      <FeaturedProducts />
      <Industries/>
      <RFQCTA/>
      <ContactSection/>

    </div>
  );
}