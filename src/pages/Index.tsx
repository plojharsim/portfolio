import { useI18n } from "@/i18n";
import { useHomeMeta } from "@/hooks/use-page-title";
import { getAge } from "@/lib/age";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import BlogSection from "@/components/BlogSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  const { lang } = useI18n();
  useHomeMeta(lang, getAge());
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <BlogSection />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;