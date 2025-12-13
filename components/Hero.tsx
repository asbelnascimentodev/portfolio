import React, { useState, useEffect } from 'react';
import { PROFILE_IMAGE } from '../constants';
import { ChevronDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const messages = ["Hello World! I'm Asbel", "Olá Mundo! Sou o Asbel"];

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % messages.length;
      const fullText = messages[i];

      setText(isDeleting 
        ? fullText.substring(0, text.length - 1) 
        : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 30 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden px-4 pt-20 pb-10">
      
      {/* Abstract Background Elements */}
      <div className="absolute top-20 left-4 md:left-10 opacity-20 font-mono text-4xl md:text-6xl select-none animate-pulse-slow">{"<"}</div>
      <div className="absolute bottom-20 right-4 md:right-10 opacity-20 font-mono text-4xl md:text-6xl select-none animate-pulse-slow">{"/>"}</div>
      <div className="absolute w-64 h-64 bg-white opacity-[0.03] blur-[100px] rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

      <div className="z-10 flex flex-col items-center gap-6 md:gap-8 w-full max-w-4xl">
        <div className="relative group perspective-container">
          <div className="absolute -inset-1 bg-gradient-to-r from-gray-600 to-white rounded-full opacity-25 group-hover:opacity-75 blur transition duration-1000 group-hover:duration-200"></div>
          <div className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-2 border-gray-800 shadow-2xl transition-transform duration-500 transform group-hover:scale-105">
            <img 
              src={PROFILE_IMAGE} 
              alt="Asbel" 
              className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>

        <div className="text-center space-y-4 w-full px-2">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight min-h-[4rem] md:min-h-[5rem] flex items-center justify-center">
            <span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.15)] break-words text-center">
              {text}
            </span>
            <span className="animate-blink border-r-2 border-white ml-1 h-8 md:h-12">&nbsp;</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-400 font-light tracking-widest uppercase border-t border-gray-800 pt-4 inline-block">
            Estudante de TI
          </p>
        </div>
      </div>

      <a href="#certificacoes" className="absolute bottom-6 md:bottom-10 animate-bounce p-2 hover:bg-gray-900 rounded-full transition-colors cursor-pointer text-gray-500 hover:text-white">
        <ChevronDown className="w-6 h-6 md:w-8 md:h-8" />
      </a>
    </section>
  );
};