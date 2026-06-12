import { Hero } from "@/sections/Hero/Hero";
import { About } from "@/sections/About/About";
import { Services } from "@/sections/Services/Services";
import { Advantages } from "@/sections/Advantages/Advantages";
import { CTA } from "@/sections/CTA/CTA";
import { Testimonials } from "@/sections/Testimonials/Testimonials";
import { FAQ } from "@/sections/FAQ/FAQ";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Advantages />
      <CTA />
      <Testimonials />
      <FAQ />
    </main>
  );
}
