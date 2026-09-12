import React, { useState, useEffect } from 'react';
import { ThemeMode } from './types';
import { useResumeData } from './hooks/useResumeData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { AdminModal } from './components/AdminModal';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [isResumeModalOpen, setIsResumeModalOpen] = useState<boolean>(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('about');

  const {
    resumeData,
    updateResumeData,
    resetResumeData,
    isAdmin,
    loginAdmin,
    logoutAdmin,
    changeOwnerPin,
  } = useResumeData();

  // Toggle Theme between Light (Cream & Ash) and Dark (Obsidian & Cream)
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Sync dark class with document element
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = '#0D0E10';
      document.body.style.color = '#FAF7F2';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#F7F4EE';
      document.body.style.color = '#121316';
    }
  }, [theme]);

  // Scroll section spy
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'education', 'experience', 'skills', 'work', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        theme === 'dark' ? 'bg-[#0D0E10] text-[#FAF7F2]' : 'bg-[#F7F4EE] text-[#121316]'
      }`}
    >
      {/* Navigation Header */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenResumeModal={() => setIsResumeModalOpen(true)}
        onOpenAdminModal={() => setIsAdminModalOpen(true)}
        isAdmin={isAdmin}
        activeSection={activeSection}
      />

      {/* Hero Overlapping Typography Banner */}
      <HeroSection theme={theme} onOpenResumeModal={() => setIsResumeModalOpen(true)} data={resumeData} />

      {/* About & Contact Highlights */}
      <AboutSection theme={theme} data={resumeData} />

      {/* Academic Background */}
      <EducationSection theme={theme} data={resumeData} />

      {/* Practical Internships */}
      <ExperienceSection theme={theme} />

      {/* Technical & Coding Skills */}
      <SkillsSection theme={theme} data={resumeData} />

      {/* Selected Portfolio Work */}
      <ProjectsSection theme={theme} data={resumeData} />

      {/* Certifications & Bootcamps */}
      <CertificationsSection theme={theme} />

      {/* Direct Contact Form */}
      <ContactSection theme={theme} data={resumeData} />

      {/* Editorial Signature Footer */}
      <Footer theme={theme} />

      {/* Formal PDF Resume Inspection Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
        theme={theme}
        data={resumeData}
        onUploadResume={(fileData, fileName, fileSize) => {
          const dateStr = new Date().toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          });
          updateResumeData({
            ...resumeData,
            uploadedResumePdf: fileData,
            uploadedResumeFileName: fileName,
            uploadedResumeSize: fileSize,
            uploadedResumeDate: dateStr,
          });
        }}
        onRemoveResume={() => {
          updateResumeData({
            ...resumeData,
            uploadedResumePdf: undefined,
            uploadedResumeFileName: undefined,
            uploadedResumeSize: undefined,
            uploadedResumeDate: undefined,
          });
        }}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
      />

      {/* Owner Admin Mode Modal */}
      <AdminModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        theme={theme}
        isAdmin={isAdmin}
        onLogin={loginAdmin}
        onLogout={logoutAdmin}
        resumeData={resumeData}
        onSaveData={updateResumeData}
        onResetData={resetResumeData}
        onChangePin={changeOwnerPin}
      />
    </div>
  );
}

