import React, { useState, useRef } from 'react';
import { Github, Linkedin, Mail, User, ChevronDown, MapPin, School, Download, Paperclip, Facebook } from 'lucide-react';

// Custom styles for animations
const customStyles = `
  @keyframes spin-slow {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  .animate-spin-slow {
    animation: spin-slow 8s linear infinite;
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }
  .animate-float {
    animation: float 3s ease-in-out infinite;
  }
  .fade-edges {
    mask: radial-gradient(circle, rgba(0,0,0,1) 60%, rgba(0,0,0,0.8) 75%, rgba(0,0,0,0.4) 90%, rgba(0,0,0,0) 100%);
    -webkit-mask: radial-gradient(circle, rgba(0,0,0,1) 60%, rgba(0,0,0,0.8) 75%, rgba(0,0,0,0.4) 90%, rgba(0,0,0,0) 100%);
  }
  .animate-pulse-slow {
    animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }
  .animate-pulse-slower {
    animation: pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }
  @keyframes circle-orbit {
    0% { 
      transform: translateX(0) translateY(0) rotate(0deg);
    }
    25% { 
      transform: translateX(40px) translateY(-40px) rotate(-90deg);
    }
    50% { 
      transform: translateX(0) translateY(-80px) rotate(-180deg);
    }
    75% { 
      transform: translateX(-40px) translateY(-40px) rotate(-270deg);
    }
    100% { 
      transform: translateX(0) translateY(0) rotate(-360deg);
    }
  }
  @keyframes circle-orbit-reverse {
    0% { 
      transform: translateX(0) translateY(0) rotate(0deg);
    }
    25% { 
      transform: translateX(-35px) translateY(35px) rotate(90deg);
    }
    50% { 
      transform: translateX(0) translateY(70px) rotate(180deg);
    }
    75% { 
      transform: translateX(35px) translateY(35px) rotate(270deg);
    }
    100% { 
      transform: translateX(0) translateY(0) rotate(360deg);
    }
  }
  @keyframes circle-orbit-large {
    0% { 
      transform: translateX(0) translateY(0) rotate(0deg);
    }
    25% { 
      transform: translateX(60px) translateY(-60px) rotate(-90deg);
    }
    50% { 
      transform: translateX(0) translateY(-120px) rotate(-180deg);
    }
    75% { 
      transform: translateX(-60px) translateY(-60px) rotate(-270deg);
    }
    100% { 
      transform: translateX(0) translateY(0) rotate(-360deg);
    }
  }
  .orbit-active-1 {
    animation: circle-orbit 1.5s linear 1 forwards;
  }
  .orbit-active-2 {
    animation: circle-orbit-reverse 1.8s linear 1 forwards;
  }
  .orbit-active-3 {
    animation: circle-orbit-large 2.2s linear 1 forwards;
  }
  .orbit-active-4 {
    animation: circle-orbit 1.3s linear 1 forwards;
  }
  .orbit-active-5 {
    animation: circle-orbit-reverse 1.7s linear 1 forwards;
  }
  .orbit-active-6 {
    animation: circle-orbit-large 2s linear 1 forwards;
  }
  .circle-orbit-1, .circle-orbit-2, .circle-orbit-3, .circle-orbit-4, .circle-orbit-5, .circle-orbit-6 {
    transition: all 0.3s ease-out;
  }
  
  @keyframes tv-static {
    /* Long flicker - holds for 40% of animation */
    0% { 
      background-position: 2% 1%;
      filter: contrast(1.5) brightness(1.3);
    }
    5% { 
      background-position: 3% 2%;
      filter: contrast(1.4) brightness(1.2);
    }
    10% { 
      background-position: 1% 3%;
      filter: contrast(1.6) brightness(1.4);
    }
    15% { 
      background-position: 4% 1%;
      filter: contrast(1.3) brightness(1.1);
    }
    20% { 
      background-position: 2% 4%;
      filter: contrast(1.5) brightness(1.3);
    }
    25% { 
      background-position: 5% 2%;
      filter: contrast(1.4) brightness(1.2);
    }
    30% { 
      background-position: 1% 5%;
      filter: contrast(1.6) brightness(1.4);
    }
    35% { 
      background-position: 3% 1%;
      filter: contrast(1.3) brightness(1.1);
    }
    40% { 
      background-position: 4% 3%;
      filter: contrast(1.5) brightness(1.3);
    }
    
    /* Quick pause */
    45% { 
      background-position: 0% 0%;
      filter: contrast(1.0) brightness(0.8);
    }
    
    /* Short flicker 1 */
    50% { 
      background-position: 8% -2%;
      filter: contrast(1.8) brightness(0.6);
    }
    52% { 
      background-position: -3% 7%;
      filter: contrast(1.2) brightness(1.4);
    }
    
    /* Brief pause */
    56% { 
      background-position: 0% 0%;
      filter: contrast(1.0) brightness(0.9);
    }
    
    /* Short flicker 2 */
    60% { 
      background-position: -5% 4%;
      filter: contrast(1.7) brightness(0.7);
    }
    62% { 
      background-position: 6% -3%;
      filter: contrast(1.3) brightness(1.3);
    }
    
    /* Longer pause before next cycle */
    66% { 
      background-position: 0% 0%;
      filter: contrast(1.0) brightness(0.9);
    }
    70% { 
      background-position: 0% 0%;
      filter: contrast(1.0) brightness(0.9);
    }
    75% { 
      background-position: 0% 0%;
      filter: contrast(1.0) brightness(0.9);
    }
    80% { 
      background-position: 0% 0%;
      filter: contrast(1.0) brightness(0.9);
    }
    85% { 
      background-position: 0% 0%;
      filter: contrast(1.0) brightness(0.9);
    }
    90% { 
      background-position: 0% 0%;
      filter: contrast(1.0) brightness(0.9);
    }
    95% { 
      background-position: 0% 0%;
      filter: contrast(1.0) brightness(0.9);
    }
    100% { 
      background-position: 0% 0%;
      filter: contrast(1.0) brightness(0.9);
    }
  }
  
  .tv-static-effect {
    position: relative;
    display: inline-block;
    background-image: 
      radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0),
      radial-gradient(circle at 3px 3px, rgba(255,255,255,0.1) 1px, transparent 0),
      radial-gradient(circle at 2px 4px, rgba(255,255,255,0.08) 1px, transparent 0),
      radial-gradient(circle at 4px 1px, rgba(255,255,255,0.12) 1px, transparent 0),
      radial-gradient(circle at 1px 3px, rgba(255,255,255,0.06) 1px, transparent 0);
    background-size: 8px 8px, 12px 12px, 10px 10px, 14px 14px, 6px 6px;
    background-clip: text;
    -webkit-background-clip: text;
    color: transparent;
    animation: tv-static 2s linear infinite;
    mix-blend-mode: screen;
  }
  
  .tv-static-effect::before {
    content: 'Computer Science ';
    position: absolute;
    top: 0;
    left: 0;
    color: rgba(34, 211, 238, 0.6);
    z-index: -1;
  }

  /* Mobile-specific styles */
  @media (max-width: 768px) {
    .hero-container {
      flex-direction: column;
      text-align: center;
      gap: 2rem;
      align-items: center;
    }
    
    .left-content {
      order: 1;
      flex: none;
      text-align: center !important;
      align-items: center;
    }
    
    .center-content {
      order: 2;
      flex: none;
      transform: none !important;
      margin: 0;
    }
    
    .right-content {
      order: 3;
      flex: none;
      text-align: center;
    }
    
    .profile-container {
      margin-top: 0 !important;
    }
    
    .location-info {
      justify-content: center;
      align-items: center;
    }
    
    .location-info > div {
      justify-content: center;
    }
    
    .aspiring-section {
      text-align: center;
    }
    
    .description-text {
      text-align: center !important;
      margin: 0 auto !important;
      max-width: 300px;
    }
    
    .download-button {
      justify-content: center;
    }
    
    .connect-section {
      margin-top: 1.5rem !important;
    }
    
    /* Adjust background circles for mobile */
    .circle-orbit-1, .circle-orbit-2, .circle-orbit-3 {
      width: 120px !important;
      height: 120px !important;
    }
    
    /* Adjust profile image size for mobile */
    .profile-image-container {
      width: 100px !important;
      height: 100px !important;
    }
    
    /* Reduce animation intensity on mobile */
    @keyframes circle-orbit-mobile {
      0% { 
        transform: translateX(0) translateY(0) rotate(0deg);
      }
      25% { 
        transform: translateX(20px) translateY(-20px) rotate(-90deg);
      }
      50% { 
        transform: translateX(0) translateY(-40px) rotate(-180deg);
      }
      75% { 
        transform: translateX(-20px) translateY(-20px) rotate(-270deg);
      }
      100% { 
        transform: translateX(0) translateY(0) rotate(-360deg);
      }
    }
    
    .orbit-active-1 {
      animation: circle-orbit-mobile 1.5s linear 1 forwards;
    }
    .orbit-active-2 {
      animation: circle-orbit-mobile 1.8s linear 1 forwards;
    }
    .orbit-active-3 {
      animation: circle-orbit-mobile 2.2s linear 1 forwards;
    }
    .orbit-active-4 {
      animation: circle-orbit-mobile 1.3s linear 1 forwards;
    }
    .orbit-active-5 {
      animation: circle-orbit-mobile 1.7s linear 1 forwards;
    }
    .orbit-active-6 {
      animation: circle-orbit-mobile 2s linear 1 forwards;
    }
  }
  
  @media (max-width: 480px) {
    .hero-container {
      gap: 1.5rem;
    }
    
    .description-text {
      max-width: 280px;
      font-size: 0.875rem;
    }
    
    .circle-orbit-1, .circle-orbit-2, .circle-orbit-3 {
      width: 100px !important;
      height: 100px !important;
    }
    
    .profile-image-container {
      width: 80px !important;
      height: 80px !important;
    }
  }
`;

const HeroSection = ({ isVisible = true, scrollToSection = () => {} }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const timeoutRef = useRef(null);
  
  // Reference image from public folder
  const profileImageUrl = "/grad pic.jpg"; // Image should be in public/grad pic.jpg
  
  const handleMouseEnter = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      
      // Clear any existing timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      
      // Set timeout to stop animation after the longest animation duration (2.2s)
      timeoutRef.current = setTimeout(() => {
        setIsAnimating(false);
      }, 2200);
    }
  };
  
  return (
    <>
      <style>{customStyles}</style>
      <section id="about" className="min-h-screen flex items-center px-3 sm:px-6 pt-12 bg-transparent">
        <div className="max-w-7xl mx-auto w-full">
          <div className={`flex items-stretch justify-between transition-all duration-1000 hero-container ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            
            {/* Left Side - Text Content */}
            <div className="text-left flex flex-col justify-center flex-1 min-h-0 space-y-2 sm:space-y-3 left-content">
              <div className="text-gray-400 text-sm sm:text-lg font-light">
                Hey, I am
              </div>
              
              <h1 className="text-xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                Erick Gabriel
                <br />
                <span className="text-white">Aladen</span>
              </h1>
              
              <div className="text-gray-400 text-sm sm:text-lg">
                and I'm a <span className="text-cyan-400 font-semibold tv-static-effect">Computer Science </span> graduate.
              </div>
              
              {/* Location and Education Info */}
              <div className="flex flex-col space-y-2 text-gray-400 text-sm sm:text-base location-info">
                <div className="flex items-center space-x-2">
                  <MapPin size={14} className="sm:w-4 sm:h-4 text-emerald-400" />
                  <span>Badoc, Ilocos Norte / TS Cruz, Las Pinas City</span>
                </div>
                <div className="flex items-center space-x-2">
                  <School size={14} className="sm:w-4 sm:h-4 text-cyan-400" />
                  <span>Graduated at University of Perpetual Help System Dalta</span>
                </div>
              </div>
            </div>
            
            
          {/* Center - Profile Image */}
          <div className="relative flex flex-col items-center flex-shrink-0 mx-2 sm:mx-8 center-content" style={{transform: 'translateY(20px)'}}>
            {/* Profile Image Container */}
            <div 
              className="relative mt-20 profile-container cursor-pointer"
              onMouseEnter={handleMouseEnter}
            >
              {/* Background circle - upper left */}
              <div className={`absolute -top-6 -left-6 sm:-top-10 sm:-left-10 w-28 h-28 sm:w-68 sm:h-68 lg:w-80 lg:h-80 rounded-full bg-blue-500/10 border-2 border-blue-400/20 animate-pulse circle-orbit-1 ${isAnimating ? 'orbit-active-1' : ''}`}></div>
              
              {/* Background circle - upper right */}
              <div className={`absolute -top-7 -right-7 sm:-top-12 sm:-right-12 w-28 h-28 sm:w-68 sm:h-68 lg:w-80 lg:h-80 rounded-full bg-blue-500/10 border-2 border-blue-400/20 animate-pulse-slow circle-orbit-2 ${isAnimating ? 'orbit-active-2' : ''}`}></div>
              
              {/* Background circle - lower left */}
              <div className={`absolute -bottom-7 -left-7 sm:-bottom-12 sm:-left-12 w-28 h-28 sm:w-68 sm:h-68 lg:w-80 lg:h-80 rounded-full bg-purple-500/10 border-2 border-purple-400/20 animate-pulse-slower circle-orbit-3 ${isAnimating ? 'orbit-active-3' : ''}`}></div>
              
              {/* Outer glow effect */}
              <div className={`absolute -inset-6 rounded-full bg-cyan-500/20 blur-lg animate-pulse circle-orbit-4 ${isAnimating ? 'orbit-active-4' : ''}`}></div>
              
              {/* Second ring */}
              <div className={`absolute -inset-3 rounded-full border-2 border-cyan-400/40 circle-orbit-5 ${isAnimating ? 'orbit-active-5' : ''}`}></div>
              
              {/* Main background circle with slow rotation */}
              <div className={`absolute inset-0 w-28 h-28 sm:w-68 sm:h-68 lg:w-80 lg:h-80 rounded-full bg-cyan-600/20 border-4 border-cyan-600/30 animate-spin-slow circle-orbit-6 ${isAnimating ? 'orbit-active-6' : ''}`}></div>
              
              {/* Profile Image - Slightly bigger */}
              <div className="relative z-10 w-24 h-24 sm:w-60 sm:h-60 lg:w-72 lg:h-72 rounded-full overflow-hidden bg-gray-800 shadow-lg profile-image-container">
                <img 
                  src={profileImageUrl} 
                  alt="Erick Gabriel Aladen" 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300 fade-edges"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="w-full h-full bg-gray-800 flex items-center justify-center fade-edges" style={{display: 'none'}}>
                  <User size={24} className="sm:w-14 sm:h-14 text-gray-600" />
                </div>
              </div>
              
              {/* Floating dots */}
              <div className="absolute top-6 right-6 sm:top-8 sm:right-8 w-3 h-3 bg-cyan-400 rounded-full animate-ping"></div>
              <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            </div>
              
              {/* Let's Connect Section - Moved below image */}
              <div className="flex flex-col items-center space-y-2 mt-12 sm:mt-16 connect-section">
                <div className="text-gray-500 text-xs sm:text-sm">Let's Connect</div>
                <div className="flex space-x-3">
                  <a href="https://www.facebook.com/gheiv" className="text-gray-400 hover:text-cyan-400 transition-colors">
                    <Facebook size={16} className="sm:w-5 sm:h-5" />
                  </a>
                  <a href="https://www.linkedin.com/in/erick-gabriel-aladen-4431b7347?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" className="text-gray-400 hover:text-cyan-400 transition-colors">
                    <Linkedin size={16} className="sm:w-5 sm:h-5" />
                  </a>
                  
                </div>
              </div>
            </div>
            
            {/* Right Side - Aspirations Content + CV */}
            <div className="text-right flex-1 flex flex-col justify-center min-h-0 space-y-3 sm:space-y-4 right-content">
              {/* Aspirations Section */}
              <div className="space-y-2 sm:space-y-2 aspiring-section">
                <div className="text-cyan-400 text-sm sm:text-base font-semibold tracking-widest">
                  ASPIRING
                </div>
                <div className="text-white text-xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                  Web Developer
                </div>
              </div>
              
             <div className="text-gray-400 text-sm sm:text-base leading-snug text-justify max-w-sm ml-auto description-text">
              A Computer Science fresh graduate seeking an entry-level position where I can apply my technical knowledge and continue to develop my skills in a professional environment.
            </div>
              
              {/* Download CV Button */}
              <div className="flex justify-end download-button">
                <a 
                  href="/MyResume.pdf" 
                  download="Erick_Gabriel_Aladen_Resume.pdf"
                  className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 sm:px-6 sm:py-2 rounded flex items-center space-x-2 transition-colors group text-sm sm:text-base"
                >
                  <Download size={14} className="sm:w-4 sm:h-4" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>
          </div>
          
          <button 
            onClick={() => scrollToSection('skills')}
            className="animate-bounce text-gray-400 hover:text-cyan-300 transition-colors mt-6 sm:mt-10 mx-auto block"
          >
           
          </button>
        </div>
      </section>
    </>
  );
};

export default HeroSection;