import React from 'react';
import { Award, CheckCircle, Sparkles } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { ThemeMode } from '../types';

interface CertificationsSectionProps {
  theme: ThemeMode;
}

export const CertificationsSection: React.FC<CertificationsSectionProps> = ({ theme }) => {
  const isDark = theme === 'dark';

  return (
    <section className="py-20 lg:py-24 relative transition-colors duration-300 border-t border-b border-[#D8D2C5]/50 dark:border-[#282A2E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-amber-600/30 text-amber-700 dark:text-amber-300 bg-amber-500/10 mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Verified Training & Credentials</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight text-[#121316] dark:text-[#FAF7F2]">
            Certifications & Bootcamps
          </h2>
        </div>

        {/* Grid of Certifications */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {RESUME_DATA.certifications.map((cert) => (
            <div
              key={cert.id}
              className={`p-6 rounded-2xl border relative flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-xs ${
                isDark
                  ? 'bg-[#181A1D] border-[#2A2D35] text-[#FAF7F2]'
                  : 'bg-[#EFECE4] border-[#D8D2C5] text-[#121316]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold text-lg">
                    ✦
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      isDark ? 'bg-[#121316] text-amber-300' : 'bg-[#FAF7F2] border border-[#D8D2C5] text-[#121316]'
                    }`}
                  >
                    {cert.badge}
                  </span>
                </div>

                <h3 className="text-xl font-serif font-bold text-[#121316] dark:text-white mb-2 leading-snug">
                  {cert.title}
                </h3>

                <p className="text-sm font-serif font-semibold text-amber-700 dark:text-amber-400 mb-1">
                  {cert.issuer}
                </p>

                <p className="text-xs font-serif opacity-75">{cert.type}</p>
              </div>

              <div className="mt-6 pt-3 border-t border-current/10 flex items-center gap-1.5 text-xs font-serif text-emerald-600 dark:text-emerald-400">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Verified Completion</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
