import React from 'react';
import { Sun, Moon, FileText, Lock, ShieldCheck } from 'lucide-react';
import { ThemeMode } from '../types';

interface NavbarProps {
  theme: ThemeMode;
  toggleTheme: () => void;
  onOpenResumeModal: () => void;
  onOpenAdminModal: () => void;
  isAdmin: boolean;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  toggleTheme,
  onOpenResumeModal,
  onOpenAdminModal,
  isAdmin,
  activeSection,
}) => {
  const isDark = theme === 'dark';

  const navLinks = [
    { name: 'About me', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Work', href: '#work' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 backdrop-blur-md border-b ${
        isDark
          ? 'bg-[#0D0E10]/85 border-[#282A2E] text-[#F7F4EE]'
          : 'bg-[#F7F4EE]/90 border-[#E5E0D5] text-[#121316]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          className="flex items-center gap-2 group text-xl sm:text-2xl font-bold tracking-tight hover:opacity-90 transition-opacity"
        >
          <span className="font-serif">Reshma Polu</span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative py-1 transition-colors hover:opacity-100 ${
                  isActive
                    ? 'font-bold underline underline-offset-8 decoration-2'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Owner Admin Mode Button */}
          <button
            onClick={onOpenAdminModal}
            className={`p-2 sm:px-3 sm:py-2 rounded-full transition-all flex items-center gap-1.5 border text-xs font-serif ${
              isAdmin
                ? 'bg-emerald-600 text-white border-emerald-500 font-bold'
                : isDark
                ? 'bg-[#1F2125] border-[#3A3F45] text-amber-300 hover:bg-[#2A2D33]'
                : 'bg-[#EFECE4] border-[#D8D2C5] text-[#121316] hover:bg-[#E5E0D5]'
            }`}
            title={isAdmin ? "Owner Edit Mode Active" : "Owner Login (Reshma Only)"}
          >
            {isAdmin ? <ShieldCheck className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            <span className="hidden lg:inline">{isAdmin ? 'Owner Mode' : 'Owner'}</span>
          </button>

          {/* Theme Switcher Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Light and Dark Theme"
            className={`p-2.5 rounded-full transition-all flex items-center justify-center border shadow-xs ${
              isDark
                ? 'bg-[#1F2125] border-[#3A3F45] text-amber-300 hover:bg-[#2A2D33]'
                : 'bg-[#EFECE4] border-[#D8D2C5] text-[#121316] hover:bg-[#E5E0D5]'
            }`}
            title={`Switch to ${isDark ? 'Light (Cream & Ash)' : 'Dark (Black & Ash)'} theme`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* View Formal Resume Button */}
          <button
            onClick={onOpenResumeModal}
            className={`hidden sm:flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm rounded-full font-medium transition-all border ${
              isDark
                ? 'bg-[#1E2023] border-[#3A3F45] text-[#F7F4EE] hover:bg-[#282B30]'
                : 'bg-[#EFECE4] border-[#D8D2C5] text-[#121316] hover:bg-[#E5E0D5]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>

          {/* Get in Touch Button */}
          <a
            href="#contact"
            className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm rounded-full font-bold transition-transform active:scale-95 shadow-sm ${
              isDark
                ? 'bg-[#FAF7F2] text-[#121316] hover:bg-white'
                : 'bg-[#121316] text-white hover:bg-[#2B2E33]'
            }`}
          >
            <span>Get in touch!</span>
          </a>
        </div>
      </div>
    </header>
  );
};
