import { Hero } from "@/components/home/Hero";
import { Features } from "@/components/home/Features";
import { About } from "@/components/home/About";
import { Trust } from "@/components/home/Trust";
import { Services } from "@/components/home/Services";
import { Newsletter } from "@/components/home/Newsletter";
import { Portfolio } from "@/components/home/Portfolio";
import { Testimonials } from "@/components/home/Testimonials";
import { ContactSection } from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <About />
      <Trust />
      <Services />
      <Newsletter />
      <Portfolio limit={6} />
      <Testimonials />
      <ContactSection />
    </>
  );
}
