
import React from 'react';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-4xl font-bold text-white mb-8 text-center">{children}</h2>
);

const About: React.FC = () => {
  return (
    <section id="about" className="py-20">
      <SectionTitle>Tentang Saya</SectionTitle>
      <div className="grid md:grid-cols-5 gap-12 items-center">
        <div className="md:col-span-2 animate-slide-in-left">
          <img 
            src="https://picsum.photos/seed/work/600/700" 
            alt="Heriyanti mengajar"
            className="rounded-lg shadow-2xl w-full"
          />
        </div>
        <div className="md:col-span-3 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <p className="text-lg text-slate-400 leading-relaxed mb-6">
            Sebagai seorang pendidik profesional dengan pengalaman lebih dari satu dekade, saya memiliki hasrat mendalam untuk menginspirasi dan memberdayakan siswa. Saya percaya bahwa setiap anak memiliki potensi unik yang dapat digali melalui lingkungan belajar yang positif, suportif, dan menantang.
          </p>
          <p className="text-lg text-slate-400 leading-relaxed mb-6">
            Filosofi mengajar saya berpusat pada pembelajaran yang berorientasi pada siswa (student-centered learning), di mana saya berperan sebagai fasilitator untuk memandu mereka menemukan pengetahuan. Saya aktif mengintegrasikan teknologi dalam pembelajaran untuk menciptakan pengalaman belajar yang interaktif dan relevan dengan tuntutan zaman.
          </p>
          <div className="flex flex-wrap gap-6 mt-8">
            <div className="bg-slate-800 p-4 rounded-lg flex-1 min-w-[150px] text-center">
              <span className="text-3xl font-bold text-cyan-400 block">10+</span>
              <span className="text-slate-400">Tahun Pengalaman</span>
            </div>
            <div className="bg-slate-800 p-4 rounded-lg flex-1 min-w-[150px] text-center">
              <span className="text-3xl font-bold text-cyan-400 block">5+</span>
              <span className="text-slate-400">Sertifikasi Profesi</span>
            </div>
            <div className="bg-slate-800 p-4 rounded-lg flex-1 min-w-[150px] text-center">
              <span className="text-3xl font-bold text-cyan-400 block">20+</span>
              <span className="text-slate-400">Workshop Diikuti</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
