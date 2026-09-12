import React from 'react';
import { ArrowDown, Github, Linkedin, Mail, Sparkles, ExternalLink } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { ThemeMode, ResumeData } from '../types';

interface HeroSectionProps {
  theme: ThemeMode;
  onOpenResumeModal: () => void;
  data?: ResumeData;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ theme, onOpenResumeModal, data }) => {
  const isDark = theme === 'dark';
  const resume = data || RESUME_DATA;

  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden border-b transition-colors duration-300 border-[#D8D2C5]/50 dark:border-[#282A2E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Header Signature Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Intro Box */}
          <div className="lg:col-span-4 space-y-6 order-2 lg:order-1">
            <div
              className={`p-6 sm:p-8 rounded-2xl border shadow-sm backdrop-blur-xs relative overflow-hidden transition-all ${
                isDark
                  ? 'bg-[#181A1D] border-[#2A2D33] text-[#FAF7F2]'
                  : 'bg-[#EFECE4] border-[#DDD8CC] text-[#121316]'
              }`}
            >
              <div className="flex items-center gap-2 mb-3 text-amber-600 dark:text-amber-400 text-xs font-bold tracking-widest uppercase">
                <span>Computer Science (Artificial Intelligence & Machine Learning) Student</span>
              </div>
              <p className="text-base sm:text-lg leading-relaxed font-serif italic">
                "{resume.careerObjective}"
              </p>
              
              <div className="mt-6 pt-4 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center gap-3">
                <button
                  onClick={onOpenResumeModal}
                  className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide uppercase transition-all ${
                    isDark
                      ? 'bg-[#FAF7F2] text-[#121316] hover:bg-white'
                      : 'bg-[#121316] text-[#FAF7F2] hover:bg-[#2A2D33]'
                  }`}
                >
                  Inspect Resume PDF
                </button>
                <a
                  href="#contact"
                  className="px-4 py-2 rounded-full text-xs font-bold tracking-wide uppercase border border-current opacity-80 hover:opacity-100"
                >
                  Contact Me
                </a>
              </div>
            </div>

            {/* Quick Profile Links Badge List */}
            <div
              className={`p-4 rounded-xl border text-xs sm:text-sm font-mono space-y-2.5 ${
                isDark
                  ? 'bg-[#131417] border-[#25282E] text-[#D0C9BD]'
                  : 'bg-[#FAF7F2] border-[#E2DDD0] text-[#121316]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[#405003]">Degree / Education:</span>
                <span className="font-bold font-serif text-right bg-[#f6f2f2] text-[#180909] px-2 py-0.5 rounded">Bachelor of Technology in CSE (AI & ML)</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[#2f4f0b]">LinkedIn Profile:</span>
                <a
                  href={RESUME_DATA.linkedinFullUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline flex items-center gap-1 font-serif text-amber-600 dark:text-amber-400 font-semibold"
                >
                  /in/reshma-polu <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[#264410]">GitHub Profile:</span>
                <a
                  href={RESUME_DATA.githubFullUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline flex items-center gap-1 font-serif text-amber-600 dark:text-amber-400 font-semibold"
                >
                  /polureshma02-byte <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Giant Overlapping Editorial Typography Layout */}
          <div className="lg:col-span-8 order-1 lg:order-2 flex flex-col justify-center select-none py-4">
            <div className="relative leading-none tracking-tight font-serif font-black uppercase text-left">
              
              {/* Layer 1: Massive Solid Title */}
              <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter text-[#c0b786]">
                PORTFOLIO
              </h1>

              {/* Layer 2: Solid Accent Secondary Text */}
              <div className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter mt-1 opacity-90 text-[#180921]">
                RESHMA POLU
              </div>

              {/* Sub-badge over title */}
              <div className="mt-4 flex flex-wrap gap-2 items-center">
                <span
                  className={`px-3 py-1 text-xs sm:text-sm font-bold uppercase rounded-full border ${
                    isDark
                      ? 'bg-[#21242A] border-[#383C44] text-amber-300'
                      : 'bg-[#EFECE4] border-[#D8D2C5] text-[#121316]'
                  }`}
                >
                  ★ Grad 2028 | Warangal, India
                </span>
                <span
                  className={`px-3 py-1 text-xs sm:text-sm font-bold uppercase rounded-full border ${
                    isDark
                      ? 'bg-[#181A1D] border-[#2D3038] text-[#E5E0D5]'
                      : 'bg-[#EFECE4] border-[#D8D2C5] text-[#121316]'
                  }`}
                >
                  CGPA: 8.9 / 10
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Down Indicator Badge */}
        <div className="mt-12 flex justify-center">
          <a
            href="#about"
            className={`group inline-flex items-center gap-3 px-6 py-3 rounded-full border shadow-sm font-serif font-bold text-sm tracking-wide transition-all duration-300 hover:scale-105 ${
              isDark
                ? 'bg-[#1B1D21] border-[#333740] text-[#FAF7F2] hover:bg-[#25282F]'
                : 'bg-[#C58B27] border-[#C58B27] text-white hover:bg-[#B37B1B]'
            }`}
          >
            <span>Scroll down to explore</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};
