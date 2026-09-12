import React from 'react';
import { GraduationCap, Award, BookOpen, Sparkles } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { ThemeMode, ResumeData } from '../types';

interface EducationSectionProps {
  theme: ThemeMode;
  data?: ResumeData;
}

export const EducationSection: React.FC<EducationSectionProps> = ({ theme, data }) => {
  const isDark = theme === 'dark';
  const resume = data || RESUME_DATA;

  return (
    <section id="education" className="py-20 lg:py-24 relative transition-colors duration-300 border-t border-b border-[#D8D2C5]/50 dark:border-[#282A2E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-amber-600/30 text-amber-700 dark:text-amber-300 bg-amber-500/10 mb-3">
            <GraduationCap className="w-3 h-3" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight text-[#121316] dark:text-[#FAF7F2]">
            Education
          </h2>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Education Cards */}
          <div className="lg:col-span-8 space-y-6">
            {resume.education.map((edu, index) => (
              <div
                key={edu.id}
                className={`p-6 sm:p-8 rounded-2xl border relative transition-all duration-300 hover:translate-x-1 shadow-xs ${
                  isDark
                    ? 'bg-[#181A1E] border-[#2A2E36] text-[#FAF7F2] hover:border-amber-400/50'
                    : 'bg-[#EFECE4] border-[#D8D2C5] text-[#121316] hover:border-[#121316]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  {/* Year Tag with Diamond Icon */}
                  <div className="flex items-center gap-3">
                    <span className="text-amber-600 dark:text-amber-400 text-lg">✦</span>
                    <span
                      className={`px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest border ${
                        isDark
                          ? 'bg-[#22252C] border-[#383D47] text-amber-300'
                          : 'bg-[#FAF7F2] border-[#D8D2C5] text-[#121316]'
                      }`}
                    >
                      {edu.year}
                    </span>
                  </div>

                  {/* Grade Badge */}
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold font-mono border ${
                      isDark
                        ? 'bg-[#121316] border-[#2E323A] text-amber-400'
                        : 'bg-[#FAF7F2] border-[#D8D2C5] text-[#121316]'
                    }`}
                  >
                    <Award className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                    <span>{edu.grade}</span>
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#121316] dark:text-white mb-2">
                  {edu.degree}
                </h3>

                <p className="text-sm sm:text-base font-serif font-semibold text-amber-700 dark:text-amber-400 mb-3">
                  {edu.institution}
                </p>

                {edu.details && (
                  <p className="text-xs sm:text-sm font-serif leading-relaxed text-black dark:text-[#C5BEB0] font-medium">
                    {edu.details}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Side Summary Badge */}
          <div className="lg:col-span-4">
            <div
              className={`p-6 sm:p-8 rounded-2xl border space-y-6 ${
                isDark
                  ? 'bg-[#131417] border-[#26282E] text-[#FAF7F2]'
                  : 'bg-[#FAF7F2] border-[#DDD8CC] text-[#121316]'
              }`}
            >
              <h3 className="text-xl font-serif font-bold border-b pb-3 border-current/10">
                Academic Highlights
              </h3>

              <div className="space-y-4 text-sm font-serif">
                <div className="flex items-start gap-3">
                  <span className="text-amber-600 dark:text-amber-400 text-base mt-0.5">✦</span>
                  <div>
                    <strong className="block text-base">Consistent Excellence</strong>
                    <span className="opacity-80">8.9 CGPA in B.Tech Computer Science (AI & ML).</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-amber-600 dark:text-amber-400 text-base mt-0.5">✦</span>
                  <div>
                    <strong className="block text-base">Specialized AI Stream</strong>
                    <span className="opacity-80">
                      Enrolled in B.Tech CSE specialization focusing on AI & Machine Learning algorithms.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-amber-600 dark:text-amber-400 text-base mt-0.5">✦</span>
                  <div>
                    <strong className="block text-base">Solid STEM Foundation</strong>
                    <span className="opacity-80">
                      86% in Intermediate MPC & 9.2 GPA in SSC Schooling.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
