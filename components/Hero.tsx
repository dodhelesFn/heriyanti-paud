
import React from 'react';

const Hero: React.FC = () => {
  const scrollToContact = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center text-center">
      <div className="animate-fade-in-up">
        <img 
          src="https://picsum.photos/seed/teacher/300/300" 
          alt="Heriyanti" 
          className="w-48 h-48 rounded-full mx-auto mb-6 border-4 border-cyan-400 shadow-xl"
        />
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-2">
          Heriyanti
        </h1>
        <p className="text-2xl md:text-3xl text-cyan-400 font-semibold mb-6">
          Guru Profesional
        </p>
        <p className="max-w-2xl mx-auto text-lg text-slate-400 mb-8">
          Mendedikasikan diri untuk mencetak generasi penerus yang cerdas, kreatif, dan berkarakter melalui metode pengajaran yang inovatif dan relevan.
        </p>
        <button
          onClick={scrollToContact}
          className="bg-cyan-500 text-white font-bold py-3 px-8 rounded-full hover:bg-cyan-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          Hubungi Saya
        </button>
      </div>
    </section>
  );
};

export default Hero;
