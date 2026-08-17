import About from "@/components/sections/about/About";
import Contact from "@/components/sections/contact/Contact";
import Footer from "@/components/sections/footer/Footer";
import Hero from "@/components/sections/hero/Hero";
import Projects from "@/components/sections/projects/Projects";

export default function Home() {
  return (
    <main className="w-full bg-black">
      <Hero />
      <Projects />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}