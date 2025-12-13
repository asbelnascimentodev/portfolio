import React from 'react';
import { ABOUT_TEXT } from '../constants';
import { Music, Code, ShieldCheck } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="sobre" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-surface border-y border-white/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-[128px] pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="flex items-center gap-4 mb-10 md:mb-12">
            <span className="text-gray-600 font-mono text-lg md:text-xl">02.</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white relative inline-block drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
            Sobre Mim
            <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-white"></span>
            </h2>
        </div>

        <div className="space-y-6 text-gray-300 leading-relaxed text-base md:text-lg font-light text-left md:text-justify">
            {ABOUT_TEXT.split('\n\n').map((paragraph, idx) => (
                <p key={idx} className="first-letter:text-3xl md:first-letter:text-4xl first-letter:font-bold first-letter:text-white first-letter:mr-1 first-letter:float-left">
                    {paragraph}
                </p>
            ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 md:mt-16">
            <div className="p-6 border border-white/10 rounded-lg hover:border-white/40 transition-all duration-300 bg-black/40">
                <Music className="w-8 h-8 text-white mb-4" />
                <h3 className="font-bold text-white mb-2">Músico</h3>
                <p className="text-sm text-gray-400">Pandeiro, Tan tan, Reco-reco e Cavaquinho. Ritmo e disciplina.</p>
            </div>
            <div className="p-6 border border-white/10 rounded-lg hover:border-white/40 transition-all duration-300 bg-black/40">
                <Code className="w-8 h-8 text-white mb-4" />
                <h3 className="font-bold text-white mb-2">Dev Júnior</h3>
                <p className="text-sm text-gray-400">HTML, CSS, JS, Python e foco em melhoria contínua.</p>
            </div>
            <div className="p-6 border border-white/10 rounded-lg hover:border-white/40 transition-all duration-300 bg-black/40">
                <ShieldCheck className="w-8 h-8 text-white mb-4" />
                <h3 className="font-bold text-white mb-2">Future Sec</h3>
                <p className="text-sm text-gray-400">Objetivo: Especialista em Segurança da Informação.</p>
            </div>
        </div>
      </div>
    </section>
  );
};