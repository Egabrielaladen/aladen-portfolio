import React from 'react';
import { Code } from 'lucide-react';

// Mock data for programming skills with background images
const programmingLanguages = [
  { 
    name: 'Android Studio', 
    backgroundImage: '/src/assets/androidStudio.png'
  },
  { 
    name: 'C++', 
    backgroundImage: '/src/assets/c++.png'
  },
  { 
    name: 'CSS', 
    backgroundImage: '/src/assets/css.svg'
  },
  { 
    name: 'HTML', 
    backgroundImage: '/src/assets/html.png'
  },
  { 
    name: 'Java', 
    backgroundImage: '/src/assets/java.png'
  },
  { 
    name: 'JavaScript', 
    backgroundImage: '/src/assets/javaScript.webp'
  },
  { 
    name: 'Kotlin', 
    backgroundImage: '/src/assets/kotlin.png'
  },
  { 
    name: 'MySQL', 
    backgroundImage: '/src/assets/mysql.png'
  },
  { 
    name: 'PHP', 
    backgroundImage: '/src/assets/php.png'
  },
  { 
    name: 'PHPMyAdmin', 
    backgroundImage: '/src/assets/phpmyadmin.png'
  },
  { 
    name: 'ReactJS', 
    backgroundImage: '/src/assets/reactJS.png'
  },
  { 
    name: 'Tailwind CSS', 
    backgroundImage: '/src/assets/tailwind.png'
  },
  { 
    name: 'Figma', 
    backgroundImage: '/src/assets/figma.png'
  },
];

const SkillsSection = () => {
  // Duplicate skills for seamless loop
  const duplicatedSkills = [...programmingLanguages, ...programmingLanguages];

  const TestimonialCard = ({ skill }) => (
    <div 
      className="flex-shrink-0 w-64 h-32 mx-3 skill-card-wrapper relative group"
      style={{
        animationPlayState: 'running',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.animationPlayState = 'paused';
        e.currentTarget.parentElement.style.animationPlayState = 'paused';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.animationPlayState = 'running';
        e.currentTarget.parentElement.style.animationPlayState = 'running';
      }}
    >
      <div className="rounded-xl hover:scale-105 transition-all duration-300 skill-card relative overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 w-full h-full">
        {/* Content - Only Logo/Icon now */}
        <div className="relative z-10 p-4 h-full flex flex-col justify-center items-center">
          {/* Logo/Icon with uniform sizing */}
          {skill.backgroundImage && (
            <div className="flex items-center justify-center w-16 h-16">
              <img 
                src={skill.backgroundImage} 
                alt={skill.name || 'Technology'}
                className="max-w-full max-h-full object-contain transition-all duration-300 hover:scale-110"
                style={{
                  width: 'auto',
                  height: 'auto',
                  maxWidth: '60px',
                  maxHeight: '60px'
                }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Tooltip - appears outside the card on hover */}
      {skill.name && (
        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-300 z-50">
          {/* Speech bubble container */}
          <div className="relative text-white px-3 py-2 rounded-lg shadow-lg whitespace-nowrap backdrop-blur-sm" style={{ border: '1px solid rgba(0, 0, 0, 0.3)' }}>
            <span className="font-medium text-sm">{skill.name}</span>
            
            {/* Arrow pointing down towards the card */}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2">
              <div 
                className="border-solid border-transparent"
                style={{
                  width: 0,
                  height: 0,
                  borderLeftWidth: '6px',
                  borderRightWidth: '6px', 
                  borderTopWidth: '8px',
                  borderTopColor: 'rgba(0, 0, 0, 0.3)'
                }}
              ></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <section id="skills" className="py-20 px-6 bg-slate-900 relative overflow-hidden">
      {/* Subtle dark overlay for enhanced contrast */}
      <div className="absolute inset-0 bg-black/15 z-0"></div>
      
      {/* Realistic Swaying Street Lamp - Original Design Enhanced */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 z-20 lamp-container">
        {/* Lamp Post - enhanced with realistic materials */}
        <div 
          className="w-1 h-8 mx-auto lamp-post"
          style={{
            background: 'linear-gradient(to right, #4a5568, #718096, #4a5568)',
            boxShadow: 'inset -0.5px 0 0 rgba(255,255,255,0.2), inset 0.5px 0 0 rgba(0,0,0,0.3), 0 2px 4px rgba(0,0,0,0.3)',
            borderRadius: '0.5px'
          }}
        ></div>
        
        {/* Lamp Head */}
        <div className="relative lamp-head">
          {/* Realistic dome lamp shade */}
          <div 
            className="w-16 h-8 rounded-t-full mx-auto relative"
            style={{
              background: 'linear-gradient(to bottom, #2d3748, #4a5568, #2d3748)',
              boxShadow: '0 -2px 8px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -1px 0 rgba(0,0,0,0.3)'
            }}
          >
            {/* Metallic inner surface */}
            <div 
              className="absolute inset-0 rounded-t-full"
              style={{
                background: 'radial-gradient(ellipse at 50% 20%, rgba(255,255,255,0.1) 0%, transparent 50%), linear-gradient(to bottom, rgba(160,174,192,0.3), transparent)',
              }}
            ></div>
            
            {/* Rim detail */}
            <div 
              className="absolute bottom-0 left-0 w-full h-1 rounded-b-sm"
              style={{
                background: 'linear-gradient(to right, #1a202c, #2d3748, #1a202c)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1)'
              }}
            ></div>
          </div>
          
          {/* Enhanced Light Bulb underneath with realistic glow */}
          <div className="absolute top-6 left-1/2 transform -translate-x-1/2">
            <div 
              className="w-6 h-3 relative light-bulb bulb-and-light-sync"
              style={{
                background: 'radial-gradient(ellipse at 50% 0%, #fffbf0, #fff4d6, #f6d55c)',
                borderRadius: '0 0 30px 30px',
                boxShadow: '0 0 8px rgba(246, 213, 92, 0.6), 0 0 16px rgba(246, 213, 92, 0.3)'
              }}
            >
              {/* Bright filament center */}
              <div 
                className="absolute top-0 left-1/2 transform -translate-x-1/2 w-3 h-2"
                style={{
                  background: 'radial-gradient(ellipse at center, #ffffff, #fff9c4)',
                  borderRadius: '0 0 15px 15px',
                  filter: 'blur(0.5px)'
                }}
              ></div>
              
              {/* Inner glow */}
              <div 
                className="absolute inset-0 bg-yellow-300/40 blur-sm" 
                style={{ borderRadius: '0 0 30px 30px' }}
              ></div>
              
              {/* Outer atmospheric glow */}
              <div 
                className="absolute -inset-2 bg-yellow-200/20 rounded-full blur-lg"
              ></div>
            </div>
          </div>
          
          {/* Enhanced realistic spotlight beam */}
          <div className="absolute top-9 left-1/2 transform -translate-x-1/2 pointer-events-none bulb-and-light-sync">
            <div 
              className="spotlight-beam"
              style={{
                width: '0',
                height: '0',
                borderLeft: '400px solid transparent',
                borderRight: '400px solid transparent',
                borderBottom: '640px solid rgba(255, 248, 220, 0.12)',
                filter: 'blur(8px)'
              }}
            ></div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mb-2 relative z-10">
        <div className="text-center">
          <Code className="w-12 h-12 mx-auto text-blue-400 drop-shadow-lg" />
          <h2 className="text-4xl font-bold mb-4 text-white drop-shadow-lg">Programming Skills</h2>
          <p className="text-gray-400 max-w-2xl mx-auto drop-shadow-md">
            Throughout my college journey, I've learned a diverse set of programming skills.
          </p>
        </div>
      </div>
      
      <div className="relative z-10">
        {/* First row - Left to Right */}
        <div className="flex overflow-visible mb-2 relative" style={{ paddingTop: '60px', paddingBottom: '8px' }}>
          <div 
            className="flex animate-slide-left-to-right"
            style={{
              animationDuration: '30s',
              animationIterationCount: 'infinite',
              animationTimingFunction: 'linear',
            }}
          >
            {duplicatedSkills.map((skill, index) => (
              <TestimonialCard 
                key={`row1-${index}`} 
                skill={skill} 
              />
            ))}
          </div>
        </div>
        
        {/* Second row - Right to Left - REDUCED BOTTOM PADDING */}
        <div className="flex overflow-visible relative" style={{ paddingTop: '8px', paddingBottom: '20px' }}>
          <div 
            className="flex animate-slide-right-to-left"
            style={{
              animationDuration: '30s',
              animationIterationCount: 'infinite',
              animationTimingFunction: 'linear',
            }}
          >
            {duplicatedSkills.map((skill, index) => (
              <TestimonialCard 
                key={`row2-${index}`} 
                skill={skill} 
              />
            ))}
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes slide-left-to-right {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        @keyframes slide-right-to-left {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }
        
        @keyframes lamp-sway-continuous {
          0% {
            transform: rotate(-2deg);
          }
          25% {
            transform: rotate(0deg);
          }
          50% {
            transform: rotate(2deg);
          }
          75% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(-2deg);
          }
        }
        
        @keyframes bulb-flicker-realistic {
          0% {
            opacity: 1;
            filter: brightness(1) contrast(1);
          }
          94% {
            opacity: 1;
            filter: brightness(1) contrast(1);
          }
          95% {
            opacity: 0.95;
            filter: brightness(0.98) contrast(1.02);
          }
          96% {
            opacity: 0.9;
            filter: brightness(0.95) contrast(1.05);
          }
          97% {
            opacity: 0.95;
            filter: brightness(0.98) contrast(1.02);
          }
          98% {
            opacity: 1;
            filter: brightness(1) contrast(1);
          }
          99% {
            opacity: 0.85;
            filter: brightness(0.9) contrast(1.1);
          }
          100% {
            opacity: 1;
            filter: brightness(1) contrast(1);
          }
        }
        

        
        .animate-slide-left-to-right {
          animation-name: slide-left-to-right;
        }
        
        .animate-slide-right-to-left {
          animation-name: slide-right-to-left;
        }
        
        .animate-slide-left-to-right:hover,
        .animate-slide-right-to-left:hover {
          animation-play-state: paused;
        }

        /* Continuous lamp swaying animation */
        .lamp-container {
          animation: lamp-sway-continuous 6s ease-in-out infinite;
          transform-origin: center top;
        }
        
        /* Light bulb and spotlight realistic flickering animation */
        .bulb-and-light-sync {
          animation: bulb-flicker-realistic 4s ease-in-out infinite;
        }


        /* Ensure tooltips appear above everything */
        .skill-card-wrapper:hover .group {
          z-index: 100;
        }
      `}</style>
    </section>
  );
};

export default SkillsSection;