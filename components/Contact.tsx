
import React from 'react';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-4xl font-bold text-white mb-4 text-center">{children}</h2>
);

const ContactInfo: React.FC<{ icon: React.ReactNode; label: string; value: string; href?: string }> = ({ icon, label, value, href }) => (
  <a href={href || '#'} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-4 p-4 bg-slate-800 rounded-lg transition-colors hover:bg-slate-700">
    <div className="text-cyan-400">{icon}</div>
    <div>
      <p className="text-slate-400 text-sm">{label}</p>
      <p className="text-white font-semibold">{value}</p>
    </div>
  </a>
);

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 text-center">
      <SectionTitle>Hubungi Saya</SectionTitle>
      <p className="max-w-xl mx-auto text-slate-400 mb-12">
        Saya selalu terbuka untuk diskusi, kolaborasi, atau kesempatan berbagi ilmu. Mari terhubung!
      </p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
        <ContactInfo 
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
          label="Email"
          value="heriyanti.guru@email.com"
          href="mailto:heriyanti.guru@email.com"
        />
        <ContactInfo 
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>}
          label="LinkedIn"
          value="/in/heriyanti-profesional"
          href="#"
        />
         <ContactInfo 
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>}
          label="Telepon"
          value="(+62) 812-3456-7890"
          href="tel:+6281234567890"
        />
      </div>
    </section>
  );
};

export default Contact;
