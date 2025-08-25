
import React from 'react';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-4xl font-bold text-white mb-12 text-center">{children}</h2>
);

interface PortfolioCardProps {
  imgSrc: string;
  title: string;
  description: string;
  tags: string[];
}

const PortfolioCard: React.FC<PortfolioCardProps> = ({ imgSrc, title, description, tags }) => (
  <div className="bg-slate-800 rounded-lg overflow-hidden group transform transition-transform duration-300 hover:-translate-y-2">
    <img src={imgSrc} alt={title} className="w-full h-48 object-cover group-hover:opacity-80 transition-opacity" />
    <div className="p-6">
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-slate-400 text-sm mb-4">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map(tag => (
          <span key={tag} className="bg-slate-700 text-cyan-400 text-xs font-semibold px-2.5 py-1 rounded-full">{tag}</span>
        ))}
      </div>
    </div>
  </div>
);


const Portfolio: React.FC = () => {
  const projects = [
    {
      imgSrc: 'https://picsum.photos/seed/project1/500/300',
      title: 'Modul Ajar Interaktif Berbasis Web',
      description: 'Pengembangan modul ajar digital menggunakan platform interaktif untuk meningkatkan engagement siswa dalam pembelajaran jarak jauh.',
      tags: ['EdTech', 'Kurikulum', 'Digital'],
    },
    {
      imgSrc: 'https://picsum.photos/seed/project2/500/300',
      title: 'Penelitian Tindakan Kelas (PTK)',
      description: 'Penelitian mengenai efektivitas metode "Gamifikasi" dalam meningkatkan motivasi belajar matematika siswa kelas 8.',
      tags: ['Riset', 'Metodologi', 'Gamifikasi'],
    },
    {
      imgSrc: 'https://picsum.photos/seed/project3/500/300',
      title: 'Program Literasi Digital Sekolah',
      description: 'Menginisiasi dan memimpin program literasi digital untuk siswa dan guru, mencakup materi keamanan siber dan etika digital.',
      tags: ['Literasi', 'Workshop', 'Manajemen'],
    },
     {
      imgSrc: 'https://picsum.photos/seed/project4/500/300',
      title: 'Workshop Pembelajaran Berdiferensiasi',
      description: 'Menjadi narasumber dalam workshop untuk guru-guru mengenai cara menerapkan pembelajaran yang mengakomodasi keragaman siswa.',
      tags: ['Public Speaking', 'Training', 'Diferensiasi'],
    },
  ];
  return (
    <section id="portfolio" className="py-20">
      <SectionTitle>Portfolio & Proyek</SectionTitle>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <PortfolioCard key={index} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
