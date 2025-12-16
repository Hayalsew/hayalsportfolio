import Header from "@/components/header";
import Hero from "@/components/sections/hero";
import Companies from "@/components/sections/companies";
import About from "@/components/sections/about";
import Skills from "@/components/sections/skills";
import Services from "@/components/sections/services";
import Projects from "@/components/sections/projects";
import Testimonials from "@/components/sections/testimonials";
import Footer from "@/components/footer";
import ScrollToTop from "@/components/scroll-to-top";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <Hero />
      <Companies />
      <About />
      <Skills />
      <Services />
      <Projects />
      <Testimonials />
      <Footer />
      <ScrollToTop />
    </main>
  );
}

