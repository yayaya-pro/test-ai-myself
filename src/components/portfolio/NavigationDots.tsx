import React from 'react';
import { motion } from 'motion/react';

interface NavigationDotsProps {
  sections: Array<{ id: string; title: string }>;
  currentSection: number;
  onSectionClick: (index: number) => void;
}

export default function NavigationDots({ sections, currentSection, onSectionClick }: NavigationDotsProps) {
  return (
    <motion.nav
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="fixed left-8 top-1/2 transform -translate-y-1/2 z-40 space-y-4"
    >
      {sections.map((section, index) => (
        <motion.button
          key={section.id}
          onClick={() => onSectionClick(index)}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          className="group flex items-center space-x-3 p-3 transition-all duration-300"
        >
          <div className="relative">
            <div 
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentSection === index 
                  ? 'bg-primary scale-125' 
                  : 'bg-muted-foreground/40 group-hover:bg-primary/60'
              }`} 
            />
            {currentSection === index && (
              <motion.div
                layoutId="activeIndicator"
                className="absolute inset-0 w-3 h-3 rounded-full border-2 border-primary"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </div>
          
          <span 
            className={`text-sm font-medium transition-all duration-300 whitespace-nowrap ${
              currentSection === index 
                ? 'text-foreground opacity-100 translate-x-0' 
                : 'text-muted-foreground opacity-0 translate-x-[-10px] group-hover:opacity-100 group-hover:translate-x-0'
            }`}
          >
            {section.title}
          </span>
        </motion.button>
      ))}
    </motion.nav>
  );
}