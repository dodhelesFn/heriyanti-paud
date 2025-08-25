
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-800/50">
      <div className="container mx-auto py-6 px-6 md:px-12 text-center text-slate-400">
        <p>&copy; {new Date().getFullYear()} Heriyanti. Dibuat dengan semangat untuk pendidikan.</p>
      </div>
    </footer>
  );
};

export default Footer;
