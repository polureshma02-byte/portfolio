import React, { useState } from 'react';
import { Mail, MapPin, Send, Linkedin, Github, Check, Copy } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { ThemeMode, ResumeData } from '../types';

interface ContactSectionProps {
  theme: ThemeMode;
  data?: ResumeData;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ theme, data }) => {
  const isDark = theme === 'dark';
  const resume = data || RESUME_DATA;
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Construct mailto link so the message is dispatched directly to polureshma02@gmail.com
    const mailSubject = encodeURIComponent(
      formData.subject || `[Portfolio Contact] New message from ${formData.name}`
    );
    const mailBody = encodeURIComponent(
      `Hello Reshma,\n\nYou received a new message from your portfolio website:\n\nName: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject || 'Portfolio Inquiry'}\n\nMessage:\n${formData.message}\n\nBest regards,\n${formData.name}`
    );

    const mailtoUrl = `mailto:${resume.email}?subject=${mailSubject}&body=${mailBody}`;
    
    // Launch default email client
    window.location.href = mailtoUrl;

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 5000);
  };

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(RESUME_DATA.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Direct Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-amber-600/30 text-amber-700 dark:text-amber-300 bg-amber-500/10 mb-3">
                <Send className="w-3.5 h-3.5" />
                <span>Get In Touch</span>
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight text-[#121316] dark:text-[#FAF7F2]">
                Let's Connect !
              </h2>
              <p className="mt-4 text-base sm:text-lg font-serif text-black dark:text-[#D5CFB8] font-medium">
                I am actively seeking SDE internship opportunities and full-stack software development roles. Feel free to reach out for projects, collaborations, or inquiries!
              </p>
            </div>

            <div className="space-y-4 font-serif">
              <div
                className={`p-4 sm:p-5 rounded-2xl border flex items-center justify-between gap-4 transition-all ${
                  isDark ? 'bg-[#181A1D] border-[#2A2D35]' : 'bg-[#EFECE4] border-[#D8D2C5]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase opacity-60 font-mono">Email Address</span>
                    <a
                      href={`mailto:${resume.email}`}
                      className="font-bold text-sm sm:text-base hover:underline text-[#121316] dark:text-white"
                    >
                      {resume.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={copyEmailToClipboard}
                  className="p-2 rounded-lg border border-current/20 hover:bg-black/10 dark:hover:bg-white/10 transition-colors text-xs flex items-center gap-1"
                  title="Copy email address"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div
                className={`p-4 sm:p-5 rounded-2xl border flex items-center gap-3 transition-all ${
                  isDark ? 'bg-[#181A1D] border-[#2A2D35]' : 'bg-[#EFECE4] border-[#D8D2C5]'
                }`}
              >
                <div className="p-3 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs uppercase opacity-60 font-mono">Location</span>
                  <span className="font-bold text-sm sm:text-base text-[#121316] dark:text-white">
                    {resume.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Social Links Row */}
            <div className="pt-2 flex flex-wrap gap-3 font-serif">
              <a
                href={RESUME_DATA.linkedinFullUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex-1 min-w-[140px] p-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold transition-all hover:scale-102 ${
                  isDark
                    ? 'bg-[#121316] border-[#31353E] text-[#FAF7F2]'
                    : 'bg-[#EFECE4] border-[#D8D2C5] text-[#121316]'
                }`}
              >
                <Linkedin className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>LinkedIn Profile</span>
              </a>

              <a
                href={RESUME_DATA.githubFullUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex-1 min-w-[140px] p-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold transition-all hover:scale-102 ${
                  isDark
                    ? 'bg-[#121316] border-[#31353E] text-[#FAF7F2]'
                    : 'bg-[#EFECE4] border-[#D8D2C5] text-[#121316]'
                }`}
              >
                <Github className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>GitHub Repos</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div
              className={`p-6 sm:p-10 rounded-3xl border shadow-lg relative ${
                isDark
                  ? 'bg-[#16181B] border-[#2A2E38] text-[#FAF7F2]'
                  : 'bg-[#EFECE4] border-[#D8D2C5] text-[#121316]'
              }`}
            >
              <h3 className="text-2xl font-serif font-bold mb-2">Send a Direct Message</h3>
              <p className="text-xs sm:text-sm font-serif opacity-75 mb-6">
                Fill out the form below to drop Reshma a quick note.
              </p>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-center space-y-3 font-serif animate-in zoom-in duration-300">
                  <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500 text-white flex items-center justify-center text-xl font-bold">
                    ✓
                  </div>
                  <h4 className="text-xl font-bold">Message Sent Successfully!</h4>
                  <p className="text-sm opacity-90">
                    Thank you for contacting Reshma Polu. She will review your message and reply promptly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-serif">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase mb-1.5 opacity-80">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Jane Smith"
                        className={`w-full px-4 py-3 rounded-xl border text-sm font-serif outline-hidden transition-all ${
                          isDark
                            ? 'bg-[#121316] border-[#2E323A] focus:border-amber-400 text-white'
                            : 'bg-[#FAF7F2] border-[#D8D2C5] focus:border-[#121316] text-[#121316]'
                        }`}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase mb-1.5 opacity-80">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. jane@company.com"
                        className={`w-full px-4 py-3 rounded-xl border text-sm font-serif outline-hidden transition-all ${
                          isDark
                            ? 'bg-[#121316] border-[#2E323A] focus:border-amber-400 text-white'
                            : 'bg-[#FAF7F2] border-[#D8D2C5] focus:border-[#121316] text-[#121316]'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase mb-1.5 opacity-80">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. SDE Internship Opportunity"
                      className={`w-full px-4 py-3 rounded-xl border text-sm font-serif outline-hidden transition-all ${
                        isDark
                          ? 'bg-[#121316] border-[#2E323A] focus:border-amber-400 text-white'
                          : 'bg-[#FAF7F2] border-[#D8D2C5] focus:border-[#121316] text-[#121316]'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase mb-1.5 opacity-80">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your message here..."
                      className={`w-full px-4 py-3 rounded-xl border text-sm font-serif outline-hidden transition-all resize-none ${
                        isDark
                          ? 'bg-[#121316] border-[#2E323A] focus:border-amber-400 text-white'
                          : 'bg-[#FAF7F2] border-[#D8D2C5] focus:border-[#121316] text-[#121316]'
                      }`}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-full text-sm font-serif font-bold uppercase tracking-wider bg-amber-600 hover:bg-amber-700 text-white transition-all duration-200 shadow-sm flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
