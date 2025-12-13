import React from 'react';
import { JOBS } from '../constants';
import { Briefcase } from 'lucide-react';

export const Timeline: React.FC = () => {
  return (
    <section id="trajetoria" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-10 md:mb-16">
            <span className="text-gray-600 font-mono text-lg md:text-xl">03.</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white relative inline-block drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
            Minha Trajetória
            <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-white"></span>
            </h2>
        </div>

        <div className="relative border-l border-gray-800 ml-2 md:ml-6 space-y-12">
          {JOBS.map((job, index) => (
            <div key={index} className="relative pl-6 md:pl-12 group">
              {/* Dot on timeline */}
              <div className={`absolute -left-[5px] md:-left-[5px] top-2 w-3 h-3 rounded-full border border-black transition-all duration-500 ${job.current ? 'bg-white shadow-[0_0_10px_#fff]' : 'bg-gray-600 group-hover:bg-white'}`}></div>
              
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-2">
                <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-gray-200 transition-colors flex items-center gap-2 flex-wrap">
                  {job.company}
                  {job.current && <span className="text-xs bg-white text-black px-2 py-0.5 rounded font-bold animate-pulse">Atual</span>}
                </h3>
                <span className="text-sm font-mono text-gray-500 mt-1 sm:mt-0">{job.period}</span>
              </div>
              
              <p className="text-base md:text-lg text-gray-300 font-light mb-4">{job.role}</p>
            </div>
          ))}

            {/* Seeking Box */}
            <div className="relative pl-6 md:pl-12 mt-12 md:mt-16 group cursor-default">
                <div className="absolute -left-[9px] top-2 w-5 h-5 bg-black border-2 border-white rounded-full flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></div>
                </div>
                <div className="p-4 md:p-6 border border-dashed border-gray-700 rounded-lg bg-gray-900/30 hover:bg-gray-900/50 hover:border-white/50 transition-all duration-300">
                    <div className="flex items-center gap-2 mb-2">
                        <Briefcase className="w-5 h-5 text-white" />
                        <h3 className="text-lg font-bold text-white">Aberto a Novas Oportunidades</h3>
                    </div>
                    <p className="text-sm text-gray-400">
                        Estágio em TI, Assistente de TI, Auxiliar de TI, Help-Desk, Técnico em Suporte.
                    </p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};