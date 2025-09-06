import Hero from "@/components/home/Hero";
import AboutMe from "@/components/home/AboutMe";
import MySkills from "@/components/home/MySkill";
import Portfolio from "@/components/home/portfolio/Portfolio";
import ContactForm from "@/components/home/ContactForm";
import FAQ from "@/components/home/Faq";



export default function Home() {
  return (
    <div className="max-w-7xl mx-auto">
      <Hero />
      <AboutMe />
      <MySkills />
      <Portfolio />
      <ContactForm />
      <FAQ />
    </div>
  );
}