import React from 'react';
import { ArrowUp, Heart, Sparkles } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { ThemeMode } from '../types';

interface FooterProps {
  theme: ThemeMode;
}

export const Footer: React.FC<FooterProps> = ({ theme }) => {
  const isDark = theme === 'dark';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className={`py-12 border-t transition-colors duration-300 ${
        isDark
          ? 'bg-[#0D0E10] border-[#22252C] text-[#FAF7F2]'
          : 'bg-[#FAF7F2] border-[#E2DDD0] text-[#121316]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left Brand */}
          <div className="text-center md:text-left space-y-1">
            <div className="flex items-center justify-center md:justify-start gap-2 font-serif font-bold text-xl">
              <span className="text-amber-500">✦</span>
              <span>Reshma Polu</span>
            </div>
            <p className="text-xs font-serif opacity-70">
              B.Tech Computer Science (AI & ML) • Aspiring Software Engineer
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap justify-center gap-6 text-xs font-serif font-bold opacity-80">
            <a href="#about" className="hover:opacity-100 transition-opacity">
              About
            </a>
            <a href="#education" className="hover:opacity-100 transition-opacity">
              Education
            </a>
            <a href="#experience" className="hover:opacity-100 transition-opacity">
              Experience
            </a>
            <a href="#skills" className="hover:opacity-100 transition-opacity">
              Skills
            </a>
            <a href="#work" className="hover:opacity-100 transition-opacity">
              Work
            </a>
            <a href="#contact" className="hover:opacity-100 transition-opacity">
              Contact
            </a>
          </div>

          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
            className={`p-3 rounded-full border shadow-2xs transition-all hover:scale-105 ${
              isDark
                ? 'bg-[#181A1D] border-[#2F333C] text-amber-300 hover:bg-[#252830]'
                : 'bg-[#EFECE4] border-[#D8D2C5] text-[#121316] hover:bg-[#E5E0D5]'
            }`}
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-current/10 text-center text-xs font-serif opacity-60 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} Reshma Polu. All rights reserved.</span>
          <span>Crafted in Times New Roman with Black, Ash, White & Cream Palette</span>
        </div>
      </div>
    </footer>
  );
};
