import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import AboutSection from "./sections/AboutSection";
import ContactSection from "./sections/ContactSection";
import HeroSection from "./sections/HeroSection";
import ProjectsSection from "./sections/ProjectsSection";

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "forest";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div
      data-theme={theme}
      className="min-h-screen bg-base-100 text-base-content"
    >
      <Navbar theme={theme} setTheme={setTheme} />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <footer className="footer footer-center p-6 bg-base-100 border-t border-base-300 text-base-content/70 text-sm">
        <p>© {new Date().getFullYear()} Bantas Syarif Hidayah Imantara.</p>
      </footer>
      <ScrollToTop />
    </div>
  );
}

export default App;
