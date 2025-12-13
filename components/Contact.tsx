import React from 'react';
import { Mail, Phone, Linkedin } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contato" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-black relative overflow-hidden">
       {/* Decorative */}
       <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-white/5 rounded-full blur-[100px] md:blur-[150px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10 text-center">
        <div className="inline-block mb-8">
            <span className="text-gray-500 font-mono text-xs md:text-sm tracking-[0.2em] uppercase">Vamos conversar?</span>
        </div>
        
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-12 tracking-tight drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
          Entre em <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Contato</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-20">
            {/* LinkedIn */}
            <a 
                href="https://www.linkedin.com/in/asbeldev/" 
                target="_blank" 
                rel="noreferrer"
                className="group p-6 md:p-8 border border-gray-800 bg-surface/50 rounded-2xl hover:bg-gray-900 hover:border-white transition-all duration-500 flex flex-col items-center justify-center gap-4"
            >
                <div className="p-4 bg-black rounded-full border border-gray-700 group-hover:border-white group-hover:scale-110 transition-all duration-300">
                    <Linkedin className="w-8 h-8 text-white" />
                </div>
                <div className="text-center">
                    <h3 className="text-white font-bold mb-1">LinkedIn</h3>
                    <p className="text-gray-400 text-sm group-hover:text-white transition-colors">Conecte-se comigo</p>
                </div>
            </a>

            {/* Email */}
            <a 
                href="mailto:asbel.silas@example.com" 
                className="group p-6 md:p-8 border border-gray-800 bg-surface/50 rounded-2xl hover:bg-gray-900 hover:border-white transition-all duration-500 flex flex-col items-center justify-center gap-4"
            >
                <div className="p-4 bg-black rounded-full border border-gray-700 group-hover:border-white group-hover:scale-110 transition-all duration-300">
                    <Mail className="w-8 h-8 text-white" />
                </div>
                <div className="text-center">
                    <h3 className="text-white font-bold mb-1">Email</h3>
                    <p className="text-gray-400 text-sm group-hover:text-white transition-colors">Envie uma mensagem</p>
                </div>
            </a>

            {/* Phone */}
            <a 
                href="https://wa.me/5513996319533" 
                target="_blank"
                rel="noreferrer"
                className="group p-6 md:p-8 border border-gray-800 bg-surface/50 rounded-2xl hover:bg-gray-900 hover:border-white transition-all duration-500 flex flex-col items-center justify-center gap-4"
            >
                <div className="p-4 bg-black rounded-full border border-gray-700 group-hover:border-white group-hover:scale-110 transition-all duration-300">
                    <Phone className="w-8 h-8 text-white" />
                </div>
                <div className="text-center">
                    <h3 className="text-white font-bold mb-1">WhatsApp</h3>
                    <p className="text-gray-400 text-sm group-hover:text-white transition-colors">+55 13 99631-9533</p>
                </div>
            </a>
        </div>
      </div>
    </section>
  );
};