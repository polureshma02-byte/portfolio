import React from 'react';
import { Briefcase, Calendar, CheckCircle2, Sparkles } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { ThemeMode } from '../types';

interface ExperienceSectionProps {
  theme: ThemeMode;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ theme }) => {
  const isDark = theme === 'dark';

  return (
    <section id="experience" className="py-20 lg:py-24 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-amber-600/30 text-amber-700 dark:text-amber-300 bg-amber-500/10 mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Practical Experience</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight text-[#121316] dark:text-[#FAF7F2]">
            Experience & Internships
          </h2>
        </div>

        {/* Experience Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {RESUME_DATA.internships.map((intern) => (
            <div
              key={intern.id}
              className={`p-6 sm:p-8 rounded-2xl border relative flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-sm ${
                isDark
                  ? 'bg-[#181A1D] border-[#2B2F38] text-[#FAF7F2] hover:border-amber-400/50'
                  : 'bg-[#EFECE4] border-[#D8D2C5] text-[#121316] hover:border-[#121316]'
              }`}
            >
              <div>
                {/* Header Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-amber-600 dark:text-amber-400 text-lg">✦</span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                        isDark
                          ? 'bg-[#C58B27] border-[#C58B27] text-white'
                          : 'bg-[#FAF7F2] border-[#D8D2C5] text-[#121316]'
                      }`}
                    >
                      {intern.duration}
                    </span>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono font-bold ${
                      isDark ? 'bg-[#121316] text-[#D5CFB8]' : 'bg-[#FAF7F2] border border-[#D8D2C5] text-[#121316]'
                    }`}
                  >
                    <Calendar className="w-3.5 h-3.5 text-amber-500" />
                    <span>{intern.period}</span>
                  </span>
                </div>

                <h3 className="text-2xl font-serif font-bold text-[#121316] dark:text-white mb-1">
                  {intern.company}
                </h3>

                <p className="text-sm font-serif font-bold text-amber-700 dark:text-amber-400 mb-4">
                  {intern.role}
                </p>

                <p className="text-sm font-serif leading-relaxed text-black dark:text-[#C5BEB0] mb-6 font-medium">
                  {intern.description}
                </p>

                {/* Highlights */}
                <div className="space-y-2 mb-6 text-xs sm:text-sm font-serif font-medium">
                  {intern.highlights.map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-black dark:text-[#D5CFB8]">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skill Tags Footer */}
              <div className="pt-4 border-t border-current/10 flex flex-wrap gap-2">
                {intern.skills.map((skill, i) => (
                  <span
                    key={i}
                    className={`px-2.5 py-1 rounded-md text-xs font-mono font-semibold ${
                      isDark
                        ? 'bg-[#121316] text-[#FAF7F2] border border-[#282B32]'
                        : 'bg-[#FAF7F2] text-[#121316] border border-[#D8D2C5]'
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
