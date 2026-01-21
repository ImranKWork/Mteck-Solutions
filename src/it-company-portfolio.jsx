import { useState, useEffect } from "react";
import Header from "./components/header";
import Footer from "./components/footer";
import HeroSection from "./components/hero-section";
import Aboutus from "./components/about-us";
import Technology from "./components/technology";
import ContactUs from "./components/contact-us";
import Projects from "./components/projects";

export default function ITCompanyPortfolio() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [visibleSections, setVisibleSections] = useState({
    hero: true,
    about: false,
    technology: false,
    contact: false,
  });
  // Handle scroll events
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Check which sections are visible
      const sections = document.querySelectorAll("section");
      const newVisibleSections = { ...visibleSections };

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const isVisible =
          rect.top < window.innerHeight * 0.75 && rect.bottom >= 0;
        if (section.id) {
          newVisibleSections[section.id] = isVisible;
        }
      });

      setVisibleSections(newVisibleSections);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check visibility on initial render

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scrolling for navigation
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <div className="font-sans min-h-screen bg-gray-50">
      <Header {...{ isScrolled, scrollToSection }} />
      <HeroSection {...{ scrollToSection, visibleSections }} />
      <Aboutus {...{ visibleSections }} />
      <Technology {...{ visibleSections }} />
      <Projects {...{ visibleSections }} />
      <ContactUs {...{ visibleSections }} />

      <Footer />
    </div>
  );
}
