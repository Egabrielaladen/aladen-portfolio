import React from 'react';
import { Award, ExternalLink } from 'lucide-react';
import { certificates } from './data/certificatesData';

const CertificatesSection = () => {
  return (
    <section id="certificates" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <Award className="w-12 h-12 mx-auto mb-4 text-cyan-400" />
          <h2 className="text-4xl font-bold mb-4 text-white">Certifications</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Throughout my college journey, I only got one certificate :D
          </p>
        </div>

        {/* Single Certificate - Card Design */}
        <div className="flex justify-center">
          {certificates.map((cert, certIndex) => (
            <div 
              key={certIndex} 
              className="relative max-w-sm w-full bg-gray-900/90 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-gray-700 hover:border-cyan-500 transition-all duration-500 hover:shadow-cyan-500/20 hover:shadow-xl"
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 bg-cyan-500/5 rounded-2xl"></div>
              
              {/* Certificate Logo */}
              <div className="relative flex justify-center mb-8">
                {cert.logo ? (
                  <div className="relative">
                    <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-xl"></div>
                    <img 
                      src={cert.logo} 
                      alt={`${cert.issuer} logo`} 
                      className="relative w-24 h-24 object-contain transition-transform duration-700 hover:scale-110 hover:rotate-12 filter drop-shadow-lg" 
                    />
                  </div>
                ) : (
                  <div className="relative">
                    <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-xl"></div>
                    <Award className="relative w-24 h-24 text-cyan-400 transition-transform duration-700 hover:scale-110 hover:rotate-12 filter drop-shadow-lg" />
                  </div>
                )}
              </div>

              {/* Certificate Information */}
              <div className="relative text-center space-y-6">
                <h3 className="text-2xl font-bold text-white leading-tight">
                  {cert.title}
                </h3>
                
                <p className="text-gray-300 text-lg font-medium">
                  {cert.issuer}
                </p>

                {/* Date Badge */}
                <div className="flex justify-center">
                  <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-full">
                    <span className="text-cyan-400 text-sm font-semibold">
                      {cert.date}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="relative flex justify-center mt-8">
                <button
                  onClick={() => cert.url && window.open(cert.url, '_blank')}
                  disabled={!cert.url}
                  className="group flex items-center justify-center gap-3 px-6 py-3 bg-gradient-to-r from-slate-700 to-slate-600 hover:from-cyan-600 hover:to-blue-600 text-white font-medium rounded-lg border border-slate-600 hover:border-cyan-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25"
                >
                  <ExternalLink className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                  <span>View Certificate</span>
                </button>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-cyan-400 rounded-full opacity-60"></div>
              <div className="absolute top-6 right-6 w-1 h-1 bg-cyan-400 rounded-full opacity-40"></div>
              <div className="absolute bottom-4 left-4 w-2 h-2 bg-blue-400 rounded-full opacity-60"></div>
              <div className="absolute bottom-6 left-6 w-1 h-1 bg-blue-400 rounded-full opacity-40"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificatesSection;