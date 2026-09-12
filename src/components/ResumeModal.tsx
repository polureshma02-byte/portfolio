import React, { useState, useRef } from 'react';
import {
  X,
  Printer,
  Download,
  Copy,
  Check,
  FileText,
  Upload,
  Eye,
  Trash2,
  Sparkles,
  AlertCircle,
  FileCheck
} from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { ThemeMode, ResumeData } from '../types';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: ThemeMode;
  data?: ResumeData;
  onUploadResume?: (fileData: string, fileName: string, fileSize: string) => void;
  onRemoveResume?: () => void;
  onOpenAdmin?: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  theme,
  data,
  onUploadResume,
  onRemoveResume,
  onOpenAdmin,
}) => {
  if (!isOpen) return null;
  const isDark = theme === 'dark';
  const resume = data || RESUME_DATA;

  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<'document' | 'pdf'>(
    resume.uploadedResumePdf ? 'pdf' : 'document'
  );
  const [isDragging, setIsDragging] = useState(false);
  const [uploadSuccessMsg, setUploadSuccessMsg] = useState('');
  const [uploadErrorMsg, setUploadErrorMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleProcessFile = (file: File) => {
    setUploadErrorMsg('');
    // Check file size (e.g. max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setUploadErrorMsg('File is too large! Please upload a resume under 10MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result && onUploadResume) {
        const sizeFormatted = (file.size / (1024 * 1024)).toFixed(2) + ' MB';
        onUploadResume(result, file.name, sizeFormatted);
        setUploadSuccessMsg(`✓ Successfully uploaded "${file.name}"!`);
        setViewMode('pdf');
        setTimeout(() => setUploadSuccessMsg(''), 4000);
      }
    };
    reader.onerror = () => {
      setUploadErrorMsg('Failed to read file. Please try another PDF or document.');
    };

    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleProcessFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleProcessFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleCopyText = () => {
    const textContent = `
${resume.name}
${resume.title}
${resume.location} | ${resume.email} | ${resume.linkedin}

CAREER OBJECTIVE:
${resume.careerObjective}

KEY SKILLS:
Languages: ${resume.skills.languages.join(', ')}
Web/Frameworks: ${resume.skills.webFrameworks.join(', ')}
Core CS: ${resume.skills.coreCS.join(', ')}
Soft Skills: ${resume.skills.softSkills.join(', ')}

PROJECTS:
${resume.projects
  .map(
    (p) => `${p.title} - ${p.subtitle}\n${p.description}\nTech: ${p.tech.join(', ')}${p.liveUrl ? '\nLink: ' + p.liveUrl : ''}`
  )
  .join('\n\n')}

INTERNSHIPS:
${resume.internships.map((i) => `${i.company} | ${i.role} | ${i.duration}`).join('\n')}

EDUCATION:
${resume.education.map((e) => `${e.degree}\n${e.institution} | ${e.year} | ${e.grade}`).join('\n\n')}

CERTIFICATIONS:
${resume.certifications.map((c, i) => `${i + 1} | ${c.issuer} | ${c.title}`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(textContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-200 no-print">
      <div
        className={`w-full max-w-4xl rounded-2xl border flex flex-col max-h-[94vh] shadow-2xl relative overflow-hidden ${
          isDark
            ? 'bg-[#181A1D] border-[#2E323A] text-[#FAF7F2]'
            : 'bg-[#FAF7F2] border-[#121316] text-[#121316]'
        }`}
      >
        {/* Hidden File Input for Resume Upload */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,image/*"
          className="hidden"
        />

        {/* Modal Header Controls */}
        <div className="p-3.5 sm:p-5 border-b border-current/10 flex flex-wrap items-center justify-between gap-3 bg-black/5 dark:bg-white/5">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            <div>
              <h3 className="text-base sm:text-lg font-serif font-bold leading-tight">
                Resume Document Suite
              </h3>
              {resume.uploadedResumeFileName && (
                <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-bold block">
                  ✓ Custom uploaded: {resume.uploadedResumeFileName}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* View Mode Toggle if Uploaded PDF exists */}
            {resume.uploadedResumePdf && (
              <div className="flex rounded-lg border border-current/20 p-0.5 text-xs font-serif font-bold">
                <button
                  onClick={() => setViewMode('pdf')}
                  className={`px-2.5 py-1 rounded-md transition-all flex items-center gap-1 ${
                    viewMode === 'pdf'
                      ? 'bg-amber-600 text-white'
                      : 'hover:bg-black/10 dark:hover:bg-white/10'
                  }`}
                >
                  <Eye className="w-3 h-3" />
                  <span>Uploaded File</span>
                </button>
                <button
                  onClick={() => setViewMode('document')}
                  className={`px-2.5 py-1 rounded-md transition-all flex items-center gap-1 ${
                    viewMode === 'document'
                      ? 'bg-amber-600 text-white'
                      : 'hover:bg-black/10 dark:hover:bg-white/10'
                  }`}
                >
                  <FileText className="w-3 h-3" />
                  <span>Digital View</span>
                </button>
              </div>
            )}

            {/* Direct Upload Button */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-1.5 rounded-lg border border-amber-500/50 bg-amber-500/10 text-amber-700 dark:text-amber-300 hover:bg-amber-500/20 text-xs font-serif font-bold flex items-center gap-1.5 transition-all shadow-xs"
              title="Upload an updated resume file (PDF or DOC)"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{resume.uploadedResumePdf ? 'Update File' : 'Upload Resume'}</span>
            </button>

            {/* Download Original Uploaded File (if present) */}
            {resume.uploadedResumePdf ? (
              <a
                href={resume.uploadedResumePdf}
                download={resume.uploadedResumeFileName || 'Reshma_Polu_Resume.pdf'}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 text-xs font-serif font-bold flex items-center gap-1.5 transition-colors shadow-xs"
                title="Download your uploaded file"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
            ) : null}

            {/* Copy Plain Text */}
            <button
              onClick={handleCopyText}
              className="px-2.5 py-1.5 rounded-lg border border-current/20 hover:bg-black/10 dark:hover:bg-white/10 text-xs font-serif flex items-center gap-1.5 transition-colors"
              title="Copy plain text format"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
            </button>

            {/* Print / Save */}
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-amber-600 text-white hover:bg-amber-700 text-xs font-serif font-bold flex items-center gap-1.5 transition-colors"
              title="Print standard format"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>

            {/* Close */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-full border border-current/20 hover:bg-black/10 dark:hover:bg-white/10 transition-colors ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Upload Alert Feedback */}
        {uploadSuccessMsg && (
          <div className="px-4 py-2 bg-emerald-500/15 border-b border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold font-serif flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileCheck className="w-4 h-4" />
              <span>{uploadSuccessMsg}</span>
            </div>
            <span className="text-[10px] uppercase tracking-wider opacity-80">Saved to portfolio</span>
          </div>
        )}

        {uploadErrorMsg && (
          <div className="px-4 py-2 bg-red-500/15 border-b border-red-500/30 text-red-700 dark:text-red-300 text-xs font-bold font-serif flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            <span>{uploadErrorMsg}</span>
          </div>
        )}

        {/* Drag and Drop Zone Banner (shown when no resume or as drop area) */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`px-4 py-2.5 transition-all text-xs font-serif border-b flex flex-wrap items-center justify-between gap-2 ${
            isDragging
              ? 'bg-amber-500/20 border-amber-500 border-dashed border-2 py-4'
              : 'bg-black/5 dark:bg-white/5 border-current/10'
          }`}
        >
          <div className="flex items-center gap-2">
            <Upload className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span className="font-medium">
              {isDragging
                ? 'Drop your resume file here to upload!'
                : resume.uploadedResumeFileName
                ? `Active Resume: ${resume.uploadedResumeFileName} (${resume.uploadedResumeDate || 'Recently Updated'})`
                : 'Need to upload your updated resume? Drag & drop a PDF / Word file here or click Upload.'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="text-amber-600 dark:text-amber-400 font-bold underline hover:opacity-80 transition-opacity"
            >
              {resume.uploadedResumeFileName ? 'Upload Replacement' : 'Select File'}
            </button>
            {resume.uploadedResumeFileName && onRemoveResume && (
              <button
                onClick={onRemoveResume}
                className="text-red-600 dark:text-red-400 text-[11px] hover:underline ml-2 flex items-center gap-0.5"
                title="Remove uploaded file and revert to template"
              >
                <Trash2 className="w-3 h-3" />
                <span>Remove</span>
              </button>
            )}
          </div>
        </div>

        {/* Modal Body: Either Uploaded PDF Viewer OR Formatted Digital Resume */}
        {viewMode === 'pdf' && resume.uploadedResumePdf ? (
          <div className="flex-1 min-h-[500px] flex flex-col bg-[#2A2D33] overflow-hidden">
            <div className="p-2 bg-black/40 text-white/90 text-xs font-serif flex items-center justify-between px-4">
              <div className="flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-emerald-400" />
                <span className="font-bold truncate max-w-xs sm:max-w-md">
                  {resume.uploadedResumeFileName}
                </span>
                {resume.uploadedResumeSize && (
                  <span className="text-[10px] opacity-70 font-mono">({resume.uploadedResumeSize})</span>
                )}
              </div>
              <a
                href={resume.uploadedResumePdf}
                download={resume.uploadedResumeFileName || 'Reshma_Polu_Resume.pdf'}
                className="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded font-bold flex items-center gap-1 text-[11px]"
              >
                <Download className="w-3 h-3" />
                <span>Save to Device</span>
              </a>
            </div>

            {/* Embedded Iframe / Object preview */}
            <div className="flex-1 w-full h-full relative min-h-[500px]">
              <iframe
                src={resume.uploadedResumePdf}
                title="Uploaded Resume PDF Preview"
                className="w-full h-full min-h-[500px] border-0"
              />
            </div>
          </div>
        ) : (
          /* Formatted Formal Resume View */
          <div className="p-6 sm:p-10 overflow-y-auto space-y-6 font-serif leading-relaxed text-sm sm:text-base bg-white text-black dark:bg-[#121316] dark:text-[#FAF7F2]">
            
            {/* Header */}
            <div className="text-center space-y-1.5 border-b pb-4 border-current/20">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight uppercase font-serif">
                {resume.name}
              </h1>
              <p className="text-sm font-semibold">{resume.title}</p>
              <p className="text-xs sm:text-sm opacity-90">
                {resume.location} | {resume.email} |{' '}
                <a href={resume.linkedinFullUrl} target="_blank" rel="noopener noreferrer" className="underline">
                  {resume.linkedin}
                </a>
              </p>
            </div>

            {/* Objective */}
            <div className="space-y-1">
              <h2 className="text-xs font-bold uppercase tracking-widest border-b pb-0.5 border-current">
                CAREER OBJECTIVE:
              </h2>
              <p className="text-xs sm:text-sm pt-1">{resume.careerObjective}</p>
            </div>

            {/* Key Skills */}
            <div className="space-y-1">
              <h2 className="text-xs font-bold uppercase tracking-widest border-b pb-0.5 border-current">
                KEY SKILLS:
              </h2>
              <div className="text-xs sm:text-sm pt-1 space-y-1">
                <p>
                  <strong>Languages:</strong> {resume.skills.languages.join(', ')}
                </p>
                <p>
                  <strong>Web/Frameworks:</strong> {resume.skills.webFrameworks.join(', ')}
                </p>
                <p>
                  <strong>Core CS:</strong> {resume.skills.coreCS.join(', ')}
                </p>
                <p>
                  <strong>Soft Skills:</strong> {resume.skills.softSkills.join(', ')}
                </p>
              </div>
            </div>

            {/* Projects */}
            <div className="space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-widest border-b pb-0.5 border-current">
                PROJECTS:
              </h2>
              <div className="space-y-3 text-xs sm:text-sm">
                {resume.projects.map((proj) => (
                  <div key={proj.id} className="space-y-0.5">
                    <div className="flex flex-wrap items-center justify-between gap-1 font-bold">
                      <span>
                        {proj.title} – {proj.subtitle}
                      </span>
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs underline font-normal opacity-80"
                        >
                          {proj.liveUrl}
                        </a>
                      )}
                    </div>
                    <p className="opacity-90">{proj.description}</p>
                    <p className="text-xs font-semibold">
                      Tech: {proj.tech.join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Internships */}
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-widest border-b pb-0.5 border-current">
                INTERNSHIPS:
              </h2>
              <div className="space-y-2 text-xs sm:text-sm">
                {resume.internships.map((intern) => (
                  <div key={intern.id} className="flex justify-between items-start">
                    <div>
                      <strong>{intern.company}</strong> | {intern.role}
                    </div>
                    <span className="font-mono text-xs">{intern.duration}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-widest border-b pb-0.5 border-current">
                EDUCATION:
              </h2>
              <div className="space-y-2 text-xs sm:text-sm">
                {resume.education.map((edu) => (
                  <div key={edu.id} className="space-y-0.5">
                    <div className="font-bold">{edu.degree}</div>
                    <div className="flex justify-between text-xs opacity-90">
                      <span>{edu.institution}</span>
                      <span>
                        Graduation: {edu.year} | {edu.grade}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-widest border-b pb-0.5 border-current">
                CERTIFICATIONS:
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs">
                {resume.certifications.map((c, idx) => (
                  <div key={c.id}>
                    {idx + 1} | <strong>{c.issuer}</strong> | {c.title}
                  </div>
                ))}
              </div>
            </div>

            {/* Declaration */}
            <div className="pt-4 border-t text-center text-xs italic opacity-80 border-current/20">
              I hereby declare that the information provided above is true and correct to the best of my knowledge and belief.
            </div>

          </div>
        )}
      </div>
    </div>
  );
};
