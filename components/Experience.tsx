
import React from 'react';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-4xl font-bold text-white mb-12 text-center">{children}</h2>
);

interface TimelineItemProps {
  date: string;
  title: string;
  company: string;
  description: string;
}

const TimelineItem: React.FC<TimelineItemProps> = ({ date, title, company, description }) => (
  <div className="relative pl-8 sm:pl-32 py-6 group">
    <div className="flex flex-col sm:flex-row items-start mb-1 sm:mb-0">
      <div className="flex flex-col sm:items-end pr-8 sm:w-32">
        <div className="text-cyan-400 font-bold mb-1 sm:mb-0">{date}</div>
      </div>
      <div className="flex-1 ml-8 sm:ml-0">
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <p className="text-md text-slate-400 mb-2">{company}</p>
        <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
    <div className="absolute top-5 left-0 h-full w-px bg-slate-700 sm:left-32"></div>
    <div className="absolute top-5 left-[-4px] h-3 w-3 rounded-full bg-cyan-400 sm:left-[124px]"></div>
  </div>
);

const Experience: React.FC = () => {
  const experiences = [
    {
      date: '2018 - Sekarang',
      title: 'Guru Senior & Koordinator Kurikulum',
      company: 'SMA Negeri 1 Harapan Bangsa',
      description: 'Memimpin pengembangan dan implementasi Kurikulum Merdeka, merancang modul ajar inovatif, serta membimbing guru-guru junior dalam penerapan metode pembelajaran berbasis proyek.',
    },
    {
      date: '2014 - 2018',
      title: 'Guru Bahasa Indonesia',
      company: 'SMP Tunas Cendekia',
      description: 'Mengajar Bahasa Indonesia dengan fokus pada peningkatan literasi dan kemampuan berpikir kritis siswa. Berhasil meningkatkan nilai rata-rata ujian nasional siswa sebesar 15%.',
    },
    {
      date: '2012 - 2014',
      title: 'Guru Kelas',
      company: 'SD Pelita Kasih',
      description: 'Mengelola kelas 5 dengan pendekatan tematik-integratif. Mengembangkan program ekstrakurikuler jurnalistik cilik yang memenangkan penghargaan tingkat kota.',
    },
  ];

  return (
    <section id="experience" className="py-20">
      <SectionTitle>Pengalaman Mengajar</SectionTitle>
      <div className="relative">
        {experiences.map((exp, index) => (
          <TimelineItem key={index} {...exp} />
        ))}
      </div>
    </section>
  );
};

export default Experience;
