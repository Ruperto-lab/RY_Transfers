import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import RouteMap from "@/components/RouteMap";
import Team from "@/components/Team";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <RouteMap />
      <Testimonials />
      <Contact />
      <Team />
    </>
  );
}
