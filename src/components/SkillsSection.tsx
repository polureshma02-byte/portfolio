import React, { useState } from 'react';
import { Code2, Terminal, Cpu, Users, Search, Sparkles } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { ThemeMode, ResumeData } from '../types';

interface SkillsSectionProps {
  theme: ThemeMode;
  data?: ResumeData;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ theme, data }) => {
  const isDark = theme === 'dark';
  const resume = data || RESUME_DATA;
  const [searchQuery, setSearchQuery] = useState('');

  const skillGroups = [
    {
      title: 'Programming Languages',
      icon: <Terminal className="w-4 h-4 text-amber-500" />,
      skills: resume.skills.languages,
      description: 'Core languages for algorithm design and systems programming.',
    },
    {
      title: 'Web & Frameworks',
      icon: <Code2 className="w-4 h-4 text-amber-500" />,
      skills: resume.skills.webFrameworks,
      description: 'Full-stack development stack for dynamic user interfaces and servers.',
    },
    {
      title: 'Core Computer Science',
      icon: <Cpu className="w-4 h-4 text-amber-500" />,
      skills: resume.skills.coreCS,
      description: 'Foundational CS principles, software architectural design, DSA & OS.',
    },
    {
      title: 'Soft Skills & Leadership',
      icon: <Users className="w-4 h-4 text-amber-500" />,
      skills: resume.skills.softSkills,
      description: 'Collaborative problem solving, presentation, and team execution.',
    },
  ];

  return (
    <section id="skills" className="py-20 lg:py-24 relative transition-colors duration-300 border-t border-b border-[#D8D2C5]/50 dark:border-[#282A2E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header and Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-amber-600/30 text-amber-700 dark:text-amber-300 bg-amber-500/10 mb-3">
              <Code2 className="w-3.5 h-3.5" />
              <span>Technical & Soft Skills</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight text-[#121316] dark:text-[#FAF7F2]">
              Key Skills
            </h2>
          </div>

          {/* Search filter input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-50" />
            <input
              type="text"
              placeholder="Search skill (e.g. Python, React)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-full text-xs font-serif border transition-all outline-hidden ${
                isDark
                  ? 'bg-[#181A1D] border-[#2E323B] text-[#FAF7F2] focus:border-amber-400'
                  : 'bg-[#FAF7F2] border-[#D8D2C5] text-[#121316] focus:border-[#121316]'
              }`}
            />
          </div>
        </div>

        {/* Han Nguyen Style Dual Category Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillGroups.map((group, idx) => {
            const filteredSkills = group.skills.filter((skill) =>
              skill.toLowerCase().includes(searchQuery.toLowerCase())
            );

            if (searchQuery && filteredSkills.length === 0) {
              return null;
            }

            return (
              <div
                key={idx}
                className={`p-6 rounded-2xl border flex flex-col justify-between transition-all duration-300 hover:shadow-md ${
                  isDark
                    ? 'bg-[#181A1D] border-[#2A2D35] text-[#FAF7F2]'
                    : 'bg-[#EFECE4] border-[#D8D2C5] text-[#121316]'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 mb-3 border-b border-current/10 pb-3">
                    {group.icon}
                    <h3 className="text-lg font-serif font-bold text-[#121316] dark:text-white">
                      {group.title}
                    </h3>
                  </div>

                  <p className="text-xs font-serif opacity-75 mb-6 leading-relaxed">
                    {group.description}
                  </p>

                  {/* Skills Pills */}
                  <div className="flex flex-wrap gap-2">
                    {filteredSkills.map((skill, i) => (
                      <span
                        key={i}
                        className={`px-3 py-1.5 rounded-full text-xs font-serif font-bold transition-transform hover:scale-105 shadow-2xs ${
                          isDark
                            ? 'bg-[#121316] border border-[#2B2F38] text-[#FAF7F2]'
                            : 'bg-[#FAF7F2] border border-[#D8D2C5] text-[#121316]'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-current/10 text-right">
                  <span className="text-xs font-mono text-amber-600 dark:text-amber-400 font-bold">
                    {filteredSkills.length} Skills
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Coding Stack Summary Strip */}
        <div
          className={`mt-12 p-6 rounded-2xl border flex flex-wrap items-center justify-between gap-4 font-serif text-sm ${
            isDark
              ? 'bg-[#121316] border-[#282B32] text-[#FAF7F2]'
              : 'bg-[#EFECE4] border-[#D8D2C5] text-[#121316]'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="text-amber-400 text-xl">✦</span>
            <div>
              <span className="font-bold text-base block">Primary Web Stack</span>
              <span className="text-xs opacity-75">
                HTML5 • CSS3 • JavaScript • React.js • Node.js • Express.js • SQL • REST APIs
              </span>
            </div>
          </div>

          <a
            href="#work"
            className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500 text-[#121316] hover:bg-amber-400 transition-colors"
          >
            See Projects
          </a>
        </div>

      </div>
    </section>
  );
};
