import React, { useState } from 'react';
import { ExternalLink, Github, FolderGit2, Sparkles, Eye, X, Check } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { Project, ThemeMode, ResumeData } from '../types';

interface ProjectsSectionProps {
  theme: ThemeMode;
  data?: ResumeData;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ theme, data }) => {
  const isDark = theme === 'dark';
  const resume = data || RESUME_DATA;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = ['All', 'AI & ML', 'Full-Stack', 'Web Apps', 'Database'];

  const filteredProjects =
    selectedCategory === 'All'
      ? resume.projects
      : resume.projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="work" className="py-20 lg:py-28 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-amber-600/30 text-amber-700 dark:text-amber-300 bg-amber-500/10 mb-3">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Selected Portfolio Work</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight text-[#121316] dark:text-[#FAF7F2]">
              Projects
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-serif font-bold transition-all ${
                  selectedCategory === cat
                    ? isDark
                      ? 'bg-[#FAF7F2] text-[#121316]'
                      : 'bg-[#121316] text-[#FAF7F2]'
                    : isDark
                    ? 'bg-[#181A1D] border border-[#2E323A] text-[#FAF7F2]/70 hover:text-white'
                    : 'bg-[#EFECE4] border border-[#D8D2C5] text-[#121316]/70 hover:text-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`p-6 sm:p-8 rounded-2xl border flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-xs group ${
                isDark
                  ? 'bg-[#181A1D] border-[#2A2D35] text-[#FAF7F2] hover:border-amber-400/60'
                  : 'bg-[#EFECE4] border-[#D8D2C5] text-[#121316] hover:border-[#121316]'
              }`}
            >
              <div>
                {/* Top Banner Row */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                      isDark
                        ? 'bg-[#22252C] border-[#383D47] text-amber-300'
                        : 'bg-[#FAF7F2] border-[#D8D2C5] text-[#121316]'
                    }`}
                  >
                    {project.category}
                  </span>

                  <div className="flex items-center gap-2">
                    {project.liveUrl && (
                      <span className="inline-flex items-center gap-1 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        Live Demo
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#121316] dark:text-white mb-1 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">
                  {project.title}
                </h3>

                <p className="text-xs sm:text-sm font-serif font-semibold text-amber-700 dark:text-amber-400 mb-4">
                  {project.subtitle}
                </p>

                <p className="text-sm font-serif leading-relaxed text-black dark:text-[#C5BEB0] mb-6 font-medium">
                  {project.description}
                </p>

                {/* Highlights list */}
                <div className="space-y-2 mb-6 text-xs sm:text-sm font-serif font-medium">
                  {project.highlights.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-amber-600 dark:text-amber-400 text-sm mt-0.5">✦</span>
                      <span className="text-black dark:text-[#D5CFB8]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Actions & Tech Badges */}
              <div className="space-y-4 pt-4 border-t border-current/10">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className={`px-2.5 py-1 rounded text-xs font-mono font-semibold ${
                        isDark
                          ? 'bg-[#121316] border border-[#2A2E36] text-[#FAF7F2]'
                          : 'bg-[#FAF7F2] border border-[#D8D2C5] text-[#121316]'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    onClick={() => setActiveModalProject(project)}
                    className={`inline-flex items-center gap-1.5 text-xs font-serif font-bold underline underline-offset-4 hover:opacity-80`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Project Details</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-2 rounded-full border text-xs font-serif hover:opacity-80 transition-opacity ${
                          isDark ? 'bg-[#121316] border-[#31353E]' : 'bg-[#FAF7F2] border-[#D8D2C5]'
                        }`}
                        title="GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold font-serif transition-transform active:scale-95 shadow-2xs ${
                          isDark
                            ? 'bg-[#FAF7F2] text-[#121316] hover:bg-white'
                            : 'bg-[#121316] text-[#FAF7F2] hover:bg-[#2A2D33]'
                        }`}
                      >
                        <span>Launch App</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Project Detail Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
          <div
            className={`w-full max-w-2xl rounded-2xl border p-6 sm:p-8 max-h-[90vh] overflow-y-auto relative shadow-2xl ${
              isDark
                ? 'bg-[#181A1E] border-[#2A2E38] text-[#FAF7F2]'
                : 'bg-[#FAF7F2] border-[#121316] text-[#121316]'
            }`}
          >
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-4 right-4 p-2 rounded-full border border-current/20 hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500 text-[#121316] mb-3">
                  {activeModalProject.category}
                </span>
                <h3 className="text-3xl font-serif font-bold text-[#121316] dark:text-white">
                  {activeModalProject.title}
                </h3>
                <p className="text-base font-serif text-amber-700 dark:text-amber-400 mt-1">
                  {activeModalProject.subtitle}
                </p>
              </div>

              <div className="space-y-3 font-serif leading-relaxed text-sm sm:text-base">
                <h4 className="font-bold text-lg border-b border-current/10 pb-2">Overview</h4>
                <p>{activeModalProject.description}</p>
              </div>

              <div className="space-y-3 font-serif text-sm">
                <h4 className="font-bold text-lg border-b border-current/10 pb-2">Key Features</h4>
                <div className="space-y-2">
                  {activeModalProject.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3 font-serif">
                <h4 className="font-bold text-lg border-b border-current/10 pb-2">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalProject.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-black/10 dark:bg-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-current/10 flex flex-wrap gap-3 justify-end">
                {activeModalProject.githubUrl && (
                  <a
                    href={activeModalProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold border transition-colors ${
                      isDark ? 'border-[#333742] hover:bg-[#252830]' : 'border-[#121316] hover:bg-[#121316]/5'
                    }`}
                  >
                    <Github className="w-4 h-4" />
                    <span>View GitHub Code</span>
                  </a>
                )}

                {activeModalProject.liveUrl && (
                  <a
                    href={activeModalProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-amber-600 text-white hover:bg-amber-700 transition-colors shadow-sm"
                  >
                    <span>Launch Live Website</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
