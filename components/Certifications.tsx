import React, { useState } from 'react';
import { CERTIFICATES } from '../constants';
import { X, ExternalLink, ZoomIn } from 'lucide-react';

export const Certifications: React.FC = () => {
  const [selectedCertId, setSelectedCertId] = useState<string | null>(null);

  const selectedCert = CERTIFICATES.find(c => c.id === selectedCertId);

  return (
    <section id="certificacoes" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-black relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-10 md:mb-16">
            <span className="text-gray-600 font-mono text-lg md:text-xl">01.</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white relative inline-block drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
            Certificações
            <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-white"></span>
            </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {CERTIFICATES.map((cert) => (
            <div 
              key={cert.id}
              onClick={() => setSelectedCertId(cert.id)}
              className="group relative bg-surface border border-gray-800 rounded-lg overflow-hidden cursor-pointer transition-all duration-300 hover:border-white/50 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]"
            >
              <div className="aspect-video overflow-hidden bg-gray-900 relative">
                 {/* Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                    <div className="flex flex-col items-center text-white">
                        <ZoomIn className="w-8 h-8 mb-2" />
                        <span className="text-xs uppercase tracking-widest">Visualizar</span>
                    </div>
                </div>
                <img 
                  src={cert.imageUrl} 
                  alt={cert.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />
              </div>
              <div className="p-4 relative">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                <h3 className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors truncate">
                  {cert.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal / Lightbox */}
      {selectedCert && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-2 md:p-4 bg-black/95 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative max-w-5xl w-full max-h-[90vh] flex flex-col bg-surface border border-gray-800 rounded-xl overflow-hidden shadow-2xl">
            <div className="flex justify-between items-center p-3 md:p-4 border-b border-gray-800 bg-black">
                <h3 className="text-base md:text-lg font-semibold text-white truncate pr-4">{selectedCert.title}</h3>
                <div className="flex gap-2">
                    <a 
                        href={selectedCert.imageUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition-colors"
                        title="Abrir original"
                    >
                        <ExternalLink className="w-5 h-5" />
                    </a>
                    <button 
                        onClick={() => setSelectedCertId(null)}
                        className="p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
            </div>
            <div className="flex-1 overflow-auto bg-black flex items-center justify-center p-2">
                <img 
                    src={selectedCert.imageUrl} 
                    alt={selectedCert.title} 
                    className="max-w-full max-h-[70vh] md:max-h-[80vh] object-contain shadow-[0_0_30px_rgba(0,0,0,0.5)]"
                />
            </div>
          </div>
          {/* Close on background click */}
          <div className="absolute inset-0 -z-10" onClick={() => setSelectedCertId(null)}></div>
        </div>
      )}
    </section>
  );
};