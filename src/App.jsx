import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import ExperienceSection from "./components/ExperienceSection";
import ProjectsSection from "./components/ProjectsSection";
import SkillsEducationSection from "./components/SkillsEducationSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import { useDarkMode } from "./hooks/useDarkMode";
import { useActiveSection } from "./hooks/useActiveSection";
import { navStages } from "./data/resumeData";

export default function App() {
  const [isDark, toggleDark] = useDarkMode();
  const activeId = useActiveSection(navStages.map((s) => s.id));

  return (
    <>
      <Navbar activeId={activeId} isDark={isDark} onToggleTheme={toggleDark} />
      <main id="main">
        <Hero />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsEducationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
