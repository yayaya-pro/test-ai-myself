import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import WelcomeScreen from './portfolio/WelcomeScreen';
import NavigationDots from './portfolio/NavigationDots';
import HeroSection from './portfolio/HeroSection';
import SkillsSection from './portfolio/SkillsSection';
import ProjectsSection from './portfolio/ProjectsSection';
import ContactSection from './portfolio/ContactSection';

export default function ModernPortfolio() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [currentSection, setCurrentSection] = useState(0);

  const sections = [
    { id: 'hero', title: '关于我', component: HeroSection },
    { id: 'skills', title: '技能专长', component: SkillsSection },
    { id: 'projects', title: '项目经历', component: ProjectsSection },
    { id: 'contact', title: '联系方式', component: ContactSection },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (showWelcome) return;
      
      const scrollY = window.scrollY;
      const sectionHeight = window.innerHeight;
      const newSection = Math.floor(scrollY / sectionHeight);
      setCurrentSection(Math.min(newSection, sections.length - 1));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showWelcome, sections.length]);

  const enterSite = () => {
    setShowWelcome(false);
  };

  const scrollToSection = (index: number) => {
    window.scrollTo({
      top: index * window.innerHeight,
      behavior: 'smooth'
    });
  };

  return (
    <div className="relative bg-background min-h-screen">
      <AnimatePresence>
        {showWelcome && (
          <WelcomeScreen onEnter={enterSite} />
        )}
      </AnimatePresence>

      {!showWelcome && (
        <>
          <NavigationDots 
            sections={sections}
            currentSection={currentSection}
            onSectionClick={scrollToSection}
          />
          
          {/* Main content area with left sidebar space */}
          <div className="ml-24 lg:ml-32">
            {sections.map((section, index) => {
              const SectionComponent = section.component;
              return (
                <div key={section.id} className="min-h-screen">
                  <SectionComponent />
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}