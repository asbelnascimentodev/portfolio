import React from 'react';
import { TECH_STACK } from '../constants';

export const Tech: React.FC = () => {
  return (
    <section id="tecnologias" className="py-24 px-4 sm:px-6 lg:px-8 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-16">
            <span className="text-gray-600 font-mono text-xl">04.</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white relative inline-block drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
            Tecnologias
            <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-white"></span>
            </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {TECH_STACK.map((tech, index) => (
            <div 
              key={index}
              className="group flex flex-col items-center justify-center p-6 bg-black border border-gray-800 rounded-xl hover:border-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] cursor-default relative overflow-hidden"
            >
              {/* Glow Effect Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <tech.icon className="w-10 h-10 text-gray-500 group-hover:text-white group-hover:scale-110 transition-all duration-300 mb-4 relative z-10" />
              
              <span className="text-center text-sm font-mono font-medium text-gray-400 group-hover:text-white transition-colors relative z-10 leading-tight">
                {tech.name}
              </span>
            </div>
          ))}
        </div>

        {/* Decorative Grid */}
        <div className="mt-20 grid grid-cols-4 md:grid-cols-8 gap-2 opacity-10">
            {Array.from({ length: 32 }).map((_, i) => (
                <div key={i} className="aspect-square border border-gray-700 rounded-sm"></div>
            ))}
        </div>
      </div>
    </section>
  );
};