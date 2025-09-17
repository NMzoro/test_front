import { useState, useEffect } from 'react';
import './assets/css/style.css'
import './assets/js/script.js'
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustIndicators from './components/TrustIndicators';
import SolutionsSection from './components/SolutionsSection';
import FeaturesSection from './components/FeaturesSection';
import PricingSection from './components/PricingSection';
import TestimonialsSection from './components/TestimonialsSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import Contact from './components/Contact.jsx';
import Support from './components/Support.jsx';
import ChatBot from './components/ChatBot.jsx'; // Import correct

function AppContent() {
  const [darkMode, setDarkMode] = useState(false);
  const [showTopButton, setShowTopButton] = useState(false);

    useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setShowTopButton(true);
      } else {
        setShowTopButton(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };


  useEffect(() => {
    // Check for saved theme preference or respect OS preference
    if (localStorage.getItem('color-theme') === 'dark' || 
        (!localStorage.getItem('color-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('color-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('color-theme', 'light');
    }
  };

  return (
    <div className="font-sans antialiased bg-white dark:bg-slate-900 transition-colors duration-300">
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <HeroSection />
      <TrustIndicators />
      <SolutionsSection />
      <FeaturesSection />
      <CTASection />
      <PricingSection />
      <TestimonialsSection />
      <Support/>
      <br/>
      {/* <Contact/> */}

{showTopButton && (
  <button
    onClick={scrollToTop}
    className="fixed bottom-6 right-20 p-4 bg-gradient-to-r from-sky-500 to-blue-600 text-white rounded-full shadow-lg hover:bg-primary/80 transition-opacity duration-300 z-50"
    aria-label="Back to Top"
  >
    <img
      src="https://shopyan.com/assets/images/top.svg"
      className="w-6 h-6"
      alt="Back to Top"
    />
  </button>
)}

      <ChatBot />
            <Footer />

    </div>
  );
}

function App() {
  return (
      <AppContent />
  );
}

export default App;