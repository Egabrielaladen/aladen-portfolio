import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Add this import
import Navigation from './Navigation';
import HeroSection from './HeroSection';
import SkillsSection from './SkillsSection';
import ProjectsSection from './ProjectsSection';
import CertificatesSection from './CertificatesSection';
import ContactSection from './ContactSection';
import Footer from './Footer';

// Computer Science Background Animation Component
const CSBackgroundAnimation = () => {
  // Code snippets for floating animation
  const codeSnippets = [
    'function()',
    'if(true)',
    '{ }',
    'const x =',
    'return',
    'class',
    'import',
    'async',
    'await',
    '=> {}',
    'while',
    'for',
    'var i',
    'null',
    'true',
    'false'
  ];

  // Binary digits
  const binaryDigits = Array.from({ length: 30 }, () => Math.random() > 0.5 ? '1' : '0');

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#0ea5e9" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Floating Code Snippets */}
      {codeSnippets.map((snippet, index) => (
        <div
          key={`code-${index}`}
          className="absolute text-cyan-400 font-mono text-sm opacity-20 animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`
          }}
        >
          <div 
            className="animate-bounce"
            style={{
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          >
            {snippet}
          </div>
        </div>
      ))}

      {/* Floating Binary Digits */}
      {binaryDigits.map((digit, index) => (
        <div
          key={`binary-${index}`}
          className="absolute text-emerald-400 font-mono text-xs opacity-15"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 6}s`
          }}
        >
          <div 
            className="animate-ping"
            style={{
              animationDuration: `${4 + Math.random() * 6}s`
            }}
          >
            {digit}
          </div>
        </div>
      ))}

      {/* Floating Geometric Shapes */}
      {Array.from({ length: 15 }, (_, index) => (
        <div
          key={`shape-${index}`}
          className="absolute opacity-10"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`
          }}
        >
          <div 
            className={`w-4 h-4 ${
              index % 3 === 0 
                ? 'bg-blue-500 rounded-full animate-spin' 
                : index % 3 === 1 
                ? 'bg-cyan-500 transform rotate-45 animate-pulse' 
                : 'bg-emerald-500 rounded-sm animate-bounce'
            }`}
            style={{
              animationDuration: `${5 + Math.random() * 5}s`
            }}
          />
        </div>
      ))}

      {/* Circuit Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="circuit-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="50%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
        {/* Animated circuit paths */}
        <path 
          d="M0,50 Q250,20 500,80 T1000,60" 
          fill="none" 
          stroke="url(#circuit-gradient)" 
          strokeWidth="1"
          className="animate-pulse"
        />
        <path 
          d="M0,150 Q200,100 400,160 T800,140" 
          fill="none" 
          stroke="url(#circuit-gradient)" 
          strokeWidth="1"
          className="animate-pulse"
          style={{ animationDelay: '1s' }}
        />
        <path 
          d="M200,0 Q300,200 600,100 T1200,300" 
          fill="none" 
          stroke="url(#circuit-gradient)" 
          strokeWidth="1"
          className="animate-pulse"
          style={{ animationDelay: '2s' }}
        />
      </svg>

      {/* Particle System */}
      {Array.from({ length: 25 }, (_, index) => (
        <div
          key={`particle-${index}`}
          className="absolute w-1 h-1 bg-cyan-300 rounded-full opacity-20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`
          }}
        >
          <div 
            className="animate-ping w-full h-full bg-cyan-300 rounded-full"
            style={{
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        </div>
      ))}

      {/* Matrix Rain Effect */}
      <div className="absolute inset-0 opacity-5">
        {Array.from({ length: 20 }, (_, index) => (
          <div
            key={`matrix-${index}`}
            className="absolute top-0 text-green-400 font-mono text-xs"
            style={{
              left: `${(index * 5)}%`,
              animationDelay: `${Math.random() * 3}s`
            }}
          >
            <div 
              className="animate-pulse"
              style={{
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            >
              {Array.from({ length: 10 }, () => Math.random() > 0.5 ? '1' : '0').join('')}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('about');
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate(); // Add this hook

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  // Add this function to handle navigation
  const handleProjectLiveUrl = (liveUrl) => {
    if (liveUrl.startsWith('/')) {
      // Internal route - navigate within the app
      navigate(liveUrl);
    } else if (liveUrl !== '#' && liveUrl !== '') {
      // External URL - open in new tab
      window.open(liveUrl, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-cyan-900 to-slate-900 text-white relative">
      {/* CS Background Animation */}
      <CSBackgroundAnimation />
      
      {/* All your existing content remains unchanged */}
      <div className="relative z-10">
        <Navigation 
          activeSection={activeSection} 
          scrollToSection={scrollToSection} 
        />
        <HeroSection 
          isVisible={isVisible} 
          scrollToSection={scrollToSection} 
        />
        <SkillsSection />
        {/* Pass the navigation handler to ProjectsSection */}
        <ProjectsSection onNavigateToDemo={handleProjectLiveUrl} />
        <CertificatesSection />
        <ContactSection />
        <Footer />
      </div>
    </div>
  );
};

export default Portfolio;