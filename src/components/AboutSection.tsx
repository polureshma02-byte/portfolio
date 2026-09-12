import React from 'react';
import { MapPin, Mail, Github, Linkedin, Sparkles, UserCheck, GraduationCap } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { ThemeMode, ResumeData } from '../types';

interface AboutSectionProps {
  theme: ThemeMode;
  data?: ResumeData;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ theme, data }) => {
  const isDark = theme === 'dark';
  const resume = data || RESUME_DATA;

  return (
    <section id="about" className="py-20 lg:py-28 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Text & Intro */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-amber-600/30 text-amber-700 dark:text-amber-300 bg-amber-500/10">
                <Sparkles className="w-3.5 h-3.5" />
                <span>About Me</span>
              </div>
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-black tracking-tight text-[#121316] dark:text-[#FAF7F2]">
                Hello, <br />
                <span className="italic font-serif font-normal">I'm Reshma !</span>
              </h2>
            </div>

            <div className="space-y-4 text-base sm:text-lg leading-relaxed font-serif font-medium">
              <p className="text-[#1f1313] font-serif">
                I am a passionate <strong className="text-black dark:text-amber-300 font-bold">Bachelor of Technology in Computer Science & Engineering (Artificial Intelligence & Machine Learning)</strong> student at <strong className="text-[#5f4d14] font-bold">Talla Padmavathi College of Engineering</strong> with a stellar <strong className="text-black dark:text-amber-300 font-bold">8.9 Cumulative Grade Point Average (CGPA)</strong>, based in Kazipet, Warangal, Telangana.
              </p>
              <p className="text-[#220e0e] font-serif">
                I combine strong core Computer Science fundamentals—Data Structures & Algorithms, Operating Systems, and Software Engineering—with practical hands-on experience in full-stack web development (React.js, Node.js, Express.js, SQL, and Artificial Intelligence APIs).
              </p>
            </div>

            {/* Tags / Pills matching photo layout */}
            <div className="flex flex-wrap gap-2 sm:gap-3 pt-2">
              <span
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border ${
                  isDark
                    ? 'bg-[#1D1F24] border-[#31353E] text-amber-300'
                    : 'bg-[#EFECE4] border-[#D8D2C5] text-[#121316]'
                }`}
              >
                ★ Indian
              </span>
              <span
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border ${
                  isDark
                    ? 'bg-[#181A1D] border-[#2A2D33] text-[#FAF7F2]'
                    : 'bg-[#EFECE4] border-[#D8D2C5] text-[#121316]'
                }`}
              >
                Computer Science & Engineering (AI & ML)
              </span>
              <span
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border ${
                  isDark
                    ? 'bg-[#1D1F24] border-[#31353E] text-[#D5CFB8]'
                    : 'bg-[#EFECE4] border-[#D8D2C5] text-[#121316]'
                }`}
              >
                Aspiring Software Development Engineer (SDE)
              </span>
            </div>

            {/* Quick Contact Card inside About Section matching Han Nguyen layout */}
            <div
              className={`p-6 rounded-2xl border relative overflow-hidden transition-all shadow-sm ${
                isDark
                  ? 'bg-[#16171B] border-[#282B31] text-[#FAF7F2]'
                  : 'bg-[#EFECE4] border-[#D8D2C5] text-[#121316]'
              }`}
            >
              {/* Watermark text */}
              <div className="absolute right-2 -bottom-4 text-6xl sm:text-7xl font-serif font-black text-black/5 dark:text-white/5 pointer-events-none uppercase tracking-widest select-none">
                CONTACT
              </div>

              <h3 className="text-xl font-serif font-bold mb-4 flex items-center gap-2">
                <span>Contact Details</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm font-serif relative z-10">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-1 shrink-0" />
                  <div>
                    <span className="block text-[#4e1a1a] text-xs font-bold">Location</span>
                    <span className="font-semibold">{resume.location}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-1 shrink-0" />
                  <div>
                    <span className="block text-[#6b2828] text-xs font-bold">Email Address</span>
                    <a href={`mailto:${resume.email}`} className="font-semibold hover:underline">
                      {resume.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Github className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-1 shrink-0" />
                  <div>
                    <span className="block text-[#3b1010] text-xs font-bold">GitHub</span>
                    <a
                      href={RESUME_DATA.githubFullUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold hover:underline truncate block"
                    >
                      polureshma02-byte
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Linkedin className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-1 shrink-0" />
                  <div>
                    <span className="block text-[#2f1010] text-xs font-bold">LinkedIn</span>
                    <a
                      href={RESUME_DATA.linkedinFullUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold hover:underline truncate block"
                    >
                      /in/reshma-polu-1033a3366
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Layered Editorial Framing Card */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            {/* Background Decorative Frame */}
            <div
              className={`w-full max-w-md aspect-3/4 rounded-3xl border-2 p-6 sm:p-8 flex flex-col justify-between relative shadow-xl ${
                isDark
                  ? 'bg-[#191B1F] border-[#2E323A] text-[#FAF7F2]'
                  : 'bg-[#EFECE4] border-[#121316] text-[#121316]'
              }`}
            >
              {/* Outer Card Top Accent Header */}
              <div className="flex justify-between items-center border-b border-current/10 pb-4">
                <span className="text-xs uppercase tracking-widest font-mono font-bold opacity-70">
                  REF / RESUME
                </span>
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-amber-500/20 text-amber-700 dark:text-amber-300">
                  B.Tech CSE (AI & ML)
                </span>
              </div>

              {/* Center Portrait Box Art */}
              <div className={`my-6 py-8 px-6 rounded-2xl relative overflow-hidden text-center space-y-4 border ${
                isDark ? 'bg-[#121316] text-[#FAF7F2] border-[#2A2E38]' : 'bg-[#FAF7F2] text-[#121316] border-[#D8D2C5]'
              }`}>
                <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-tr from-amber-600 to-amber-300 flex items-center justify-center text-3xl font-serif font-black text-[#121316] shadow-md border-4 border-current">
                  RP
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold tracking-tight text-[#121316] dark:text-white">Reshma Polu</h3>
                  <p className="text-xs font-mono text-amber-600 dark:text-amber-400 font-bold mt-1">Aspiring Software Engineer</p>
                </div>
              </div>

              {/* Bottom Badges */}
              <div className="space-y-3">
                <div
                  className={`p-3 rounded-xl border text-xs font-serif flex items-center justify-between ${
                    isDark ? 'bg-[#121316] border-[#2A2D33]' : 'bg-[#FAF7F2] border-[#D8D2C5]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-amber-600" />
                    <span>Graduation Target</span>
                  </div>
                  <span className="font-bold">2028</span>
                </div>

                <div
                  className={`p-3 rounded-xl border text-xs font-serif flex items-center justify-between ${
                    isDark ? 'bg-[#121316] border-[#2A2D33]' : 'bg-[#FAF7F2] border-[#D8D2C5]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-amber-600" />
                    <span>Academic CGPA</span>
                  </div>
                  <span className="font-bold text-amber-600 dark:text-amber-400">8.9 / 10.0</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
