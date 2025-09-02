import React, { useEffect, useRef, useState } from 'react';
import { Briefcase, Github, ExternalLink } from 'lucide-react';
import { projects } from './data/projectsData';

const ProjectsSection = () => {
  const [visibleProjects, setVisibleProjects] = useState(new Set());

  const projectRefs = useRef([]);

  useEffect(() => {
    const observers = [];

    projectRefs.current.forEach((ref, index) => {
      if (ref) {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setVisibleProjects(prev => new Set([...prev, index]));
            }
          },
          {
            threshold: 0.1,
            rootMargin: '50px'
          }
        );
        observer.observe(ref);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach(observer => observer.disconnect());
    };
  }, []);

  return (
    <section id="projects" className="py-20 px-6 bg-black/20 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <Briefcase className="w-12 h-12 mx-auto mb-4 text-purple-400" />
          <h2 className="text-4xl font-bold mb-4 text-white">Featured Projects</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A showcase of my recent works demonstrating various technologies and creativity.
          </p>
        </div>
        
        <div className="space-y-24">
          {projects.map((project, projectIndex) => (
            <div 
              key={projectIndex}
              ref={el => projectRefs.current[projectIndex] = el}
              className={`
                max-w-sm mx-auto relative
                transform transition-all duration-700 ease-out
                ${visibleProjects.has(projectIndex) 
                  ? 'translate-y-0 opacity-100' 
                  : 'translate-y-12 opacity-0'
                }
              `}
              style={{
                transitionDelay: `${projectIndex * 200}ms`
              }}
            >
              {/* Glow effect - contained within boundaries */}
              <div className="absolute inset-2 bg-gradient-to-r from-purple-500/10 via-blue-500/10 to-purple-500/10 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative group">
                {/* Image - Background removed, with conditional sizing */}
                <div className="relative mb-8 overflow-hidden rounded-xl">
                  <div className={`p-4 flex items-center justify-center ${
                    project.imageSize === 'large' ? 'h-[320px]' : 'h-[180px]'
                  }`}>
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className={`
                        object-contain transition-transform duration-500 drop-shadow-2xl rounded-lg
                        ${project.imageSize === 'large' 
                          ? 'max-w-[360px] max-h-[280px] group-hover:scale-105' 
                          : 'max-w-full max-h-full group-hover:scale-110'
                        }
                      `}
                    />
                  </div>
                </div>
                
                {/* Description - No container */}
                <div className="text-center px-4">
                  <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-purple-100 transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-400 mb-6 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap justify-center gap-3 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex} 
                        className="text-purple-300 text-sm group-hover:text-purple-200 transition-colors duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex justify-center space-x-6">

                    <a 
                      href={project.liveUrl} 
                      className="flex items-center space-x-2 text-gray-400 hover:text-white transition-all duration-300 hover:translate-y-[-1px]"
                    >
                      <ExternalLink size={18} />
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;