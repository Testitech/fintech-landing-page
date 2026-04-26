import Navbar from "./components/ui/navbar";
import CTA from "./landing/CTA";
import Features from "./landing/Features";
import Hero from "./landing/Hero";
import HowItWorks from "./landing/HowItWorks";
import Marquee from "./landing/Marquee";
import WhyChooseUs from "./landing/WhyChooseUs";

function App() {
  return (
    <>
      <div className="bg-[#0B0F19] min-h-screen">
        <Navbar />
        <Hero />
        <br />
        <br />
        <Marquee />
        <Marquee isReversed />
        <Features />
        <HowItWorks />
        <WhyChooseUs />
        <CTA />
      </div>
    </>
  );
}

export default App;
