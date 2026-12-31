import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./sections/Hero/Hero";
import About from "./sections/About/About";
import Skills from "./sections/Skills/Skills";
import Projects from "./sections/Projects/Projects";
import Contact from "./sections/Contact/Contact";
import BackToTop from "./components/BackToTop/BackToTop";
import "./assets/styles/global.scss";
import MyJourney from "./sections/MyJourney/MyJourney";
import LiquidLoader from "./components/LiquidLoader/LiquidLoader";
import { useTheme } from "./hooks/useTheme";

function App() {
  const { theme, toggleTheme } = useTheme();
  const [showNavbar, setShowNavbar] = useState(false);
  const [loading, setLoading] = useState(true);
  const finishLoading = useCallback(() => setLoading(false), []);

  useEffect(() => {
    if (loading) return;

    const heroSection = document.getElementById("hero");
    if (!heroSection) return;

    const handleScroll = () => {
      const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
      const currentScroll = window.scrollY + 80;

      setShowNavbar(currentScroll >= heroBottom);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading]);

  return (
    <MotionConfig reducedMotion="user">
      {!loading && (
        <>
          <AnimatePresence>
            {showNavbar && <Navbar key="navbar" theme={theme} onToggleTheme={toggleTheme} />}
          </AnimatePresence>

          <main>
            <Hero theme={theme} onToggleTheme={toggleTheme} />
            <About />
            <Skills />
            <Projects />
            <MyJourney />
            <Contact />
          </main>

          <BackToTop />
        </>
      )}

      <AnimatePresence>
        {loading && <LiquidLoader key="loader" onFinish={finishLoading} />}
      </AnimatePresence>
    </MotionConfig>
  );
}

export default App;
