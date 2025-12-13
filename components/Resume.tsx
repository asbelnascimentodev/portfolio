import React from 'react';
import { Download } from 'lucide-react';
import { CV_IMAGE } from '../constants';

export const Resume: React.FC = () => {
  return (
    <section id="curriculo" className="py-20 px-4 bg-surface border-t border-gray-900 text-center">
        <div className="max-w-2xl mx-auto space-y-8">
            <h2 className="text-2xl font-bold text-white">Pronto para colaborar?</h2>
            <p className="text-gray-400 font-light">
                Baixe meu currículo completo e detalhado para conhecer mais sobre minhas qualificações e como posso contribuir para sua equipe.
            </p>
            
            <a 
                href={CV_IMAGE} 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-bold text-lg rounded-full hover:bg-gray-200 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300"
            >
                <Download className="w-6 h-6" />
                <span>Baixar Currículo</span>
            </a>
        </div>
    </section>
  );
};