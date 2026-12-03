import { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import CyberSecurity from './components/CyberSecurity';
import Skills from './components/Skills';
import CodingProfiles from './components/CodingProfiles';
import Projects from './components/Projects';
import ProjectDetails from './components/ProjectDetails';
import Certifications from './components/Certifications';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Admin from './components/Admin';
import Footer from './components/Footer';
import Particles from './components/Particles';
import Chatbot from './components/Chatbot';
import JavaBootLoader from './components/JavaBootLoader';
import { motion } from 'framer-motion';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    return true;
  });

  const [scrollProgress, setScrollProgress] = useState(0);
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [isSplashing, setIsSplashing] = useState(() => {
    const p = window.location.pathname;
    return p === '/' || p === '';
  });
  const [splashKey, setSplashKey] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  const isAdminRoute = pathname === '/admin';
  const projectMatch = pathname.match(/^\/projects\/([^/]+)\/?$/);
  const projectSlug = projectMatch ? decodeURIComponent(projectMatch[1]) : null;

  const navigate = useCallback((to) => {
    const [rawPath, hashPart] = to.split('#');
    const nextPath = rawPath || '/';
    window.history.pushState({}, '', to);
    setPathname(nextPath);
    setIsSplashing(false);

    if (hashPart) {
      setTimeout(() => {
        const el = document.getElementById(hashPart);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const handleLocationChange = () => {
      setPathname(window.location.pathname);
      setIsSplashing(false);
    };
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.__replayLoader = () => {
      setFadeOut(false);
      setSplashKey((k) => k + 1);
      setIsSplashing(true);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <>
      {isSplashing && (
        <JavaBootLoader
          key={splashKey}
          onComplete={() => {
            setFadeOut(true);
            setTimeout(() => setIsSplashing(false), 560);
          }}
          fadeOut={fadeOut}
        />
      )}

      {isAdminRoute ? (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', backgroundColor: '#030712' }}>
          <Admin />
        </div>
      ) : projectSlug ? (
        <ProjectDetails
          slug={projectSlug}
          onNavigate={navigate}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
      ) : (
        <motion.div
          initial={{ opacity: 0.7, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}
        >
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            height: '4px',
            width: `${scrollProgress}%`,
            background: 'var(--accent-gradient)',
            zIndex: 99999,
            transition: 'width 0.1s ease-out'
          }} />

          <Particles darkMode={darkMode} />
          <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

          <main style={{ flexGrow: 1, position: 'relative', zIndex: 1 }}>
            <div className="blob-shape blob-1"></div>
            <div className="blob-shape blob-2" style={{ top: '30%' }}></div>
            <div className="blob-shape blob-1" style={{ top: '60%' }}></div>

            <Home />
            <About />
            <Experience />
            <Achievements />
            <CyberSecurity />
            <Skills />
            <CodingProfiles />
            <Projects onNavigate={navigate} />
            <Certifications />
            <Resume />
            <Contact />
          </main>

          <Chatbot />
          <Footer />
        </motion.div>
      )}
    </>
  );
}

export default App;
