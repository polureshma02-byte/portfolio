import React, { useState, useRef } from 'react';
import {
  X,
  Lock,
  Unlock,
  Key,
  Save,
  RotateCcw,
  Download,
  Check,
  Edit3,
  Plus,
  Trash2,
  Upload,
  FileText,
  FileCheck,
  AlertCircle,
  Eye,
} from 'lucide-react';
import { ResumeData, ThemeMode, Project } from '../types';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: ThemeMode;
  isAdmin: boolean;
  onLogin: (pin: string) => boolean;
  onLogout: () => void;
  resumeData: ResumeData;
  onSaveData: (data: ResumeData) => void;
  onResetData: () => void;
  onChangePin: (newPin: string) => boolean;
}

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  theme,
  isAdmin,
  onLogin,
  onLogout,
  resumeData,
  onSaveData,
  onResetData,
  onChangePin,
}) => {
  if (!isOpen) return null;

  const isDark = theme === 'dark';
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [isChangingPasswordDirectly, setIsChangingPasswordDirectly] = useState(false);
  const [directNewPin, setDirectNewPin] = useState('');
  const [directSuccessMsg, setDirectSuccessMsg] = useState('');
  
  const [activeTab, setActiveTab] = useState<
    'profile' | 'projects' | 'skills' | 'resumeFile' | 'security' | 'export'
  >('profile');
  const [formData, setFormData] = useState<ResumeData>(resumeData);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Resume upload state
  const [resumeUploadMsg, setResumeUploadMsg] = useState('');
  const [resumeUploadError, setResumeUploadError] = useState('');
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Custom PIN state inside dashboard
  const [newPinInput, setNewPinInput] = useState('');
  const [pinUpdateMsg, setPinUpdateMsg] = useState('');

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = onLogin(pinInput);
    if (success) {
      setPinError(false);
      setPinInput('');
    } else {
      setPinError(true);
    }
  };

  const handleDirectPasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!directNewPin.trim()) return;
    const ok = onChangePin(directNewPin.trim());
    if (ok) {
      setDirectSuccessMsg(`✓ Password successfully updated to "${directNewPin.trim()}"! Logging you in...`);
      setTimeout(() => {
        onLogin(directNewPin.trim());
        setIsChangingPasswordDirectly(false);
        setDirectNewPin('');
        setDirectSuccessMsg('');
      }, 1000);
    }
  };

  const handleSaveChanges = () => {
    onSaveData(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleProcessResumeFile = (file: File) => {
    setResumeUploadError('');
    if (file.size > 10 * 1024 * 1024) {
      setResumeUploadError('File size is over 10MB! Please upload a PDF under 10MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      if (base64) {
        const sizeFormatted = (file.size / (1024 * 1024)).toFixed(2) + ' MB';
        const dateStr = new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        });
        const updated = {
          ...formData,
          uploadedResumePdf: base64,
          uploadedResumeFileName: file.name,
          uploadedResumeSize: sizeFormatted,
          uploadedResumeDate: dateStr,
        };
        setFormData(updated);
        onSaveData(updated);
        setResumeUploadMsg(`✓ "${file.name}" uploaded & saved as your official resume!`);
        setTimeout(() => setResumeUploadMsg(''), 4000);
      }
    };
    reader.onerror = () => {
      setResumeUploadError('Could not process file. Please try another PDF or Word file.');
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleProcessResumeFile(file);
    }
  };

  const handleRemoveUploadedResume = () => {
    const updated = {
      ...formData,
      uploadedResumePdf: undefined,
      uploadedResumeFileName: undefined,
      uploadedResumeDate: undefined,
      uploadedResumeSize: undefined,
    };
    setFormData(updated);
    onSaveData(updated);
    setResumeUploadMsg('Reverted to system generated resume document.');
    setTimeout(() => setResumeUploadMsg(''), 3000);
  };

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(formData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "reshma_portfolio_data.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Add new empty project
  const handleAddProject = () => {
    const newProj: Project = {
      id: `proj-${Date.now()}`,
      title: 'New Project Title',
      subtitle: 'Short Subtitle',
      description: 'Project description goes here...',
      tech: ['React.js', 'Node.js'],
      category: 'Full-Stack',
      featured: true,
      highlights: ['Key feature breakdown.'],
      imageBg: 'from-zinc-900 to-neutral-900',
    };
    setFormData({ ...formData, projects: [newProj, ...formData.projects] });
  };

  const handleDeleteProject = (id: string) => {
    setFormData({
      ...formData,
      projects: formData.projects.filter((p) => p.id !== id),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className={`w-full max-w-3xl rounded-3xl border flex flex-col max-h-[90vh] shadow-2xl relative overflow-hidden ${
          isDark
            ? 'bg-[#16181B] border-[#2A2E38] text-[#FAF7F2]'
            : 'bg-[#FAF7F2] border-[#121316] text-[#121316]'
        }`}
      >
        {/* Modal Header */}
        <div className="p-4 sm:p-6 border-b border-current/10 flex items-center justify-between gap-4 bg-black/5 dark:bg-white/5">
          <div className="flex items-center gap-2 font-serif font-bold text-lg sm:text-xl">
            {isAdmin ? <Unlock className="w-5 h-5 text-emerald-500" /> : <Lock className="w-5 h-5 text-amber-500" />}
            <span>{isAdmin ? 'Owner Admin Suite (Reshma Polu)' : 'Owner Security Verification'}</span>
          </div>

          <div className="flex items-center gap-2">
            {isAdmin && (
              <button
                onClick={onLogout}
                className="px-3 py-1 rounded-full text-xs font-serif border border-current/20 hover:bg-red-500/10 text-red-600 dark:text-red-400"
              >
                Exit Admin
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-full border border-current/20 hover:bg-black/10 dark:hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content */}
        {!isAdmin ? (
          /* Login PIN Prompt */
          <div className="p-6 sm:p-10 text-center space-y-6 font-serif my-auto">
            <div className="w-14 h-14 mx-auto rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center text-2xl font-bold">
              <Key className="w-7 h-7" />
            </div>

            {!isChangingPasswordDirectly ? (
              <>
                <div className="max-w-md mx-auto space-y-2">
                  <h3 className="text-2xl font-bold text-[#121316] dark:text-white">Owner Access</h3>
                  <p className="text-xs sm:text-sm text-[#121316]/80 dark:text-white/80 font-bold">
                    Restricted exclusively to Reshma Polu. Enter your password or PIN code to unlock full edit capabilities.
                  </p>
                  <p className="text-[11px] font-mono text-amber-600 dark:text-amber-400 pt-1 font-bold">
                    (Default Password / PIN: <strong className="underline">2028</strong>)
                  </p>
                </div>

                <form onSubmit={handlePinSubmit} className="max-w-xs mx-auto space-y-3">
                  <input
                    type="password"
                    placeholder="Enter Password / PIN (Default: 2028)"
                    value={pinInput}
                    onChange={(e) => {
                      setPinInput(e.target.value);
                      setPinError(false);
                    }}
                    className={`w-full px-4 py-3 rounded-xl border text-center font-mono text-base outline-hidden ${
                      isDark ? 'bg-[#121316] border-[#2F333C] text-white' : 'bg-white border-[#121316] text-[#121316] font-bold'
                    }`}
                  />

                  {pinError && (
                    <p className="text-xs font-serif text-red-500 font-bold">
                      Incorrect PIN / Password! Try '2028' or click 'Change / Reset Password' below.
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3 rounded-full text-xs font-serif font-bold uppercase tracking-wider bg-amber-600 hover:bg-amber-700 text-white transition-all shadow-sm"
                  >
                    Unlock Portfolio Controls
                  </button>
                </form>

                <div className="pt-2 border-t border-black/10 dark:border-white/10 max-w-xs mx-auto flex justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      setIsChangingPasswordDirectly(true);
                      setPinError(false);
                    }}
                    className="text-xs font-serif text-amber-600 dark:text-amber-400 hover:underline font-bold"
                  >
                    ⚙ Need to Change or Set a New Password?
                  </button>
                </div>
              </>
            ) : (
              /* Direct Change Password View */
              <div className="max-w-md mx-auto space-y-4">
                <div className="space-y-1">
                  <h3 className="text-2xl font-bold text-[#121316] dark:text-white">Change Password / PIN</h3>
                  <p className="text-xs sm:text-sm text-[#121316]/80 dark:text-white/80 font-bold">
                    You can set any custom password or PIN anytime. It will be saved securely for your future logins.
                  </p>
                </div>

                <form onSubmit={handleDirectPasswordChange} className="space-y-3 text-left">
                  <div>
                    <label className="block text-xs font-bold uppercase mb-1 text-black dark:text-white">
                      New Password or PIN Code:
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. reshma2028, mysecret, 8899"
                      value={directNewPin}
                      onChange={(e) => setDirectNewPin(e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border font-mono text-sm sm:text-base ${
                        isDark ? 'bg-[#121316] border-[#2F333C] text-white' : 'bg-white border-[#121316] text-[#121316] font-bold'
                      }`}
                    />
                  </div>

                  {directSuccessMsg && (
                    <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                      {directSuccessMsg}
                    </div>
                  )}

                  <div className="flex gap-2 pt-1">
                    <button
                      type="submit"
                      className="flex-1 py-3 rounded-full text-xs font-serif font-bold uppercase tracking-wider bg-amber-600 hover:bg-amber-700 text-white transition-all shadow-sm"
                    >
                      Save & Log In Now
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsChangingPasswordDirectly(false)}
                      className="px-4 py-3 rounded-full text-xs font-serif font-bold uppercase tracking-wider border border-current opacity-70 hover:opacity-100"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        ) : (
          /* Owner Editor Dashboard */
          <div className="flex-1 flex flex-col overflow-hidden font-serif">
            {/* Hidden File Input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,image/*"
              className="hidden"
            />

            {/* Nav Tabs */}
            <div className="flex border-b border-current/10 px-4 pt-2 gap-2 overflow-x-auto text-xs font-bold">
              <button
                onClick={() => setActiveTab('profile')}
                className={`px-4 py-2.5 rounded-t-xl transition-all border-b-2 whitespace-nowrap ${
                  activeTab === 'profile'
                    ? 'border-amber-500 bg-black/5 dark:bg-white/5 opacity-100'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                Profile & Bio
              </button>
              <button
                onClick={() => setActiveTab('resumeFile')}
                className={`px-4 py-2.5 rounded-t-xl transition-all border-b-2 whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'resumeFile'
                    ? 'border-amber-500 bg-black/5 dark:bg-white/5 opacity-100 font-bold text-amber-600 dark:text-amber-400'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Resume File</span>
                {formData.uploadedResumePdf && (
                  <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                )}
              </button>
              <button
                onClick={() => setActiveTab('projects')}
                className={`px-4 py-2.5 rounded-t-xl transition-all border-b-2 whitespace-nowrap ${
                  activeTab === 'projects'
                    ? 'border-amber-500 bg-black/5 dark:bg-white/5 opacity-100'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                Projects ({formData.projects.length})
              </button>
              <button
                onClick={() => setActiveTab('skills')}
                className={`px-4 py-2.5 rounded-t-xl transition-all border-b-2 whitespace-nowrap ${
                  activeTab === 'skills'
                    ? 'border-amber-500 bg-black/5 dark:bg-white/5 opacity-100 font-bold'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                Skills & Tech
              </button>
              <button
                onClick={() => setActiveTab('security')}
                className={`px-4 py-2.5 rounded-t-xl transition-all border-b-2 whitespace-nowrap ${
                  activeTab === 'security'
                    ? 'border-amber-500 bg-black/5 dark:bg-white/5 opacity-100 font-bold'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                Password / PIN
              </button>
              <button
                onClick={() => setActiveTab('export')}
                className={`px-4 py-2.5 rounded-t-xl transition-all border-b-2 whitespace-nowrap ${
                  activeTab === 'export'
                    ? 'border-amber-500 bg-black/5 dark:bg-white/5 opacity-100 font-bold'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                Export & Reset
              </button>
            </div>

            {/* Tab Editor Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-6 text-xs sm:text-sm">
              {activeTab === 'profile' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold mb-1">Full Name</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full p-2.5 rounded-lg border bg-transparent"
                      />
                    </div>
                    <div>
                      <label className="block font-bold mb-1">Title / Role</label>
                      <input
                        type="text"
                        value={formData.subTitle}
                        onChange={(e) => setFormData({ ...formData, subTitle: e.target.value })}
                        className="w-full p-2.5 rounded-lg border bg-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold mb-1">Career Objective / Bio</label>
                    <textarea
                      rows={3}
                      value={formData.careerObjective}
                      onChange={(e) => setFormData({ ...formData, careerObjective: e.target.value })}
                      className="w-full p-2.5 rounded-lg border bg-transparent resize-none"
                    ></textarea>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold mb-1">Email Address</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full p-2.5 rounded-lg border bg-transparent"
                      />
                    </div>
                    <div>
                      <label className="block font-bold mb-1">Location</label>
                      <input
                        type="text"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full p-2.5 rounded-lg border bg-transparent font-serif"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold mb-1">LinkedIn URL</label>
                      <input
                        type="text"
                        value={formData.linkedinFullUrl}
                        onChange={(e) => setFormData({ ...formData, linkedinFullUrl: e.target.value })}
                        className="w-full p-2.5 rounded-lg border bg-transparent font-mono text-xs"
                      />
                    </div>
                    <div>
                      <label className="block font-bold mb-1">GitHub URL</label>
                      <input
                        type="text"
                        value={formData.githubFullUrl}
                        onChange={(e) => setFormData({ ...formData, githubFullUrl: e.target.value })}
                        className="w-full p-2.5 rounded-lg border bg-transparent font-mono text-xs"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Upload Resume File Tab */}
              {activeTab === 'resumeFile' && (
                <div className="space-y-6 max-w-xl mx-auto py-2">
                  <div className="p-6 rounded-2xl border bg-black/5 dark:bg-white/5 border-amber-500/30 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400">
                        <Upload className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-base text-[#121316] dark:text-white">
                          Upload Updated Resume File
                        </h4>
                        <p className="text-xs text-black/80 dark:text-white/80 font-serif">
                          Upload your latest official PDF, Word document, or image resume. Visitors can inspect or download it instantly.
                        </p>
                      </div>
                    </div>

                    {/* Active Upload Status */}
                    {formData.uploadedResumePdf ? (
                      <div className="p-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <FileCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            <div>
                              <span className="block font-bold text-sm text-emerald-800 dark:text-emerald-200">
                                {formData.uploadedResumeFileName || 'Custom_Resume.pdf'}
                              </span>
                              <span className="text-[11px] text-emerald-700 dark:text-emerald-300 font-mono">
                                Size: {formData.uploadedResumeSize || 'Under 10MB'} • Uploaded: {formData.uploadedResumeDate || 'Recently'}
                              </span>
                            </div>
                          </div>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-bold uppercase tracking-wider">
                            Active
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-2 border-t border-emerald-500/20">
                          <a
                            href={formData.uploadedResumePdf}
                            download={formData.uploadedResumeFileName || 'Reshma_Polu_Resume.pdf'}
                            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download Current PDF</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="px-3 py-1.5 rounded-lg border border-emerald-600 text-emerald-700 dark:text-emerald-300 font-bold text-xs hover:bg-emerald-500/20 transition-colors flex items-center gap-1"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            <span>Upload New Version</span>
                          </button>
                          <button
                            type="button"
                            onClick={handleRemoveUploadedResume}
                            className="px-3 py-1.5 rounded-lg border border-red-500/30 text-red-600 dark:text-red-400 font-bold text-xs hover:bg-red-500/10 transition-colors flex items-center gap-1 ml-auto"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove Upload</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      /* Drag and Drop Zone */
                      <div
                        onDragOver={(e) => {
                          e.preventDefault();
                          setIsDraggingFile(true);
                        }}
                        onDragLeave={() => setIsDraggingFile(false)}
                        onDrop={(e) => {
                          e.preventDefault();
                          setIsDraggingFile(false);
                          const file = e.dataTransfer.files?.[0];
                          if (file) handleProcessResumeFile(file);
                        }}
                        onClick={() => fileInputRef.current?.click()}
                        className={`p-8 rounded-2xl border-2 border-dashed text-center cursor-pointer transition-all ${
                          isDraggingFile
                            ? 'border-amber-500 bg-amber-500/20'
                            : 'border-current/20 hover:border-amber-500/60 hover:bg-black/5 dark:hover:bg-white/5'
                        }`}
                      >
                        <Upload className="w-8 h-8 mx-auto mb-2 text-amber-600 dark:text-amber-400" />
                        <h5 className="font-bold text-sm">Drag & drop your updated resume file here</h5>
                        <p className="text-xs opacity-75 mt-1">
                          Supports PDF, Word (.docx, .doc), or images (Max 10MB)
                        </p>
                        <button
                          type="button"
                          className="mt-3 px-4 py-1.5 rounded-full bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs"
                        >
                          Browse Device Files
                        </button>
                      </div>
                    )}

                    {resumeUploadMsg && (
                      <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-2">
                        <Check className="w-4 h-4 shrink-0" />
                        <span>{resumeUploadMsg}</span>
                      </div>
                    )}

                    {resumeUploadError && (
                      <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-700 dark:text-red-300 text-xs font-bold flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{resumeUploadError}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Projects Tab */}
              {activeTab === 'projects' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-sm">Portfolio Projects</span>
                    <button
                      onClick={handleAddProject}
                      className="px-3 py-1.5 rounded-lg bg-amber-600 text-white font-bold text-xs flex items-center gap-1 hover:bg-amber-700"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Project</span>
                    </button>
                  </div>

                  {formData.projects.map((proj, idx) => (
                    <div
                      key={proj.id}
                      className="p-4 rounded-xl border border-current/10 space-y-3 bg-black/5 dark:bg-white/5"
                    >
                      <div className="flex justify-between items-center gap-2">
                        <input
                          type="text"
                          value={proj.title}
                          onChange={(e) => {
                            const newProjects = [...formData.projects];
                            newProjects[idx].title = e.target.value;
                            setFormData({ ...formData, projects: newProjects });
                          }}
                          className="font-bold text-base bg-transparent border-b border-current/20 pb-0.5 outline-hidden flex-1"
                        />
                        <button
                          onClick={() => handleDeleteProject(proj.id)}
                          className="p-1 rounded text-red-500 hover:bg-red-500/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[11px] opacity-75">Subtitle</label>
                          <input
                            type="text"
                            value={proj.subtitle}
                            onChange={(e) => {
                              const newProjects = [...formData.projects];
                              newProjects[idx].subtitle = e.target.value;
                              setFormData({ ...formData, projects: newProjects });
                            }}
                            className="w-full p-1.5 rounded border bg-transparent text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] opacity-75">Tech Stack (comma separated)</label>
                          <input
                            type="text"
                            value={proj.tech.join(', ')}
                            onChange={(e) => {
                              const newProjects = [...formData.projects];
                              newProjects[idx].tech = e.target.value.split(',').map((t) => t.trim());
                              setFormData({ ...formData, projects: newProjects });
                            }}
                            className="w-full p-1.5 rounded border bg-transparent text-xs"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] opacity-75">Description</label>
                        <textarea
                          rows={2}
                          value={proj.description}
                          onChange={(e) => {
                            const newProjects = [...formData.projects];
                            newProjects[idx].description = e.target.value;
                            setFormData({ ...formData, projects: newProjects });
                          }}
                          className="w-full p-2 rounded border bg-transparent text-xs resize-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div>
                          <label className="block font-bold mb-1">Live Demo URL</label>
                          <input
                            type="text"
                            value={proj.liveUrl || ''}
                            onChange={(e) => {
                              const newProjects = [...formData.projects];
                              newProjects[idx].liveUrl = e.target.value;
                              setFormData({ ...formData, projects: newProjects });
                            }}
                            className="w-full p-2 rounded border bg-transparent font-mono text-xs"
                          />
                        </div>
                        <div>
                          <label className="block font-bold mb-1">GitHub URL</label>
                          <input
                            type="text"
                            value={proj.githubUrl || ''}
                            onChange={(e) => {
                              const newProjects = [...formData.projects];
                              newProjects[idx].githubUrl = e.target.value;
                              setFormData({ ...formData, projects: newProjects });
                            }}
                            className="w-full p-2 rounded border bg-transparent font-mono text-xs"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Skills Tab */}
              {activeTab === 'skills' && (
                <div className="space-y-4">
                  <div>
                    <label className="block font-bold mb-1">Programming Languages (Comma Separated)</label>
                    <input
                      type="text"
                      value={formData.skills.languages.join(', ')}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          skills: {
                            ...formData.skills,
                            languages: e.target.value.split(',').map((s) => s.trim()),
                          },
                        })
                      }
                      className="w-full p-2.5 rounded border bg-transparent"
                    />
                  </div>

                  <div>
                    <label className="block font-bold mb-1">Web & Frameworks (Comma Separated)</label>
                    <input
                      type="text"
                      value={formData.skills.webFrameworks.join(', ')}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          skills: {
                            ...formData.skills,
                            webFrameworks: e.target.value.split(',').map((s) => s.trim()),
                          },
                        })
                      }
                      className="w-full p-2.5 rounded border bg-transparent"
                    />
                  </div>

                  <div>
                    <label className="block font-bold mb-1">Core CS Concepts (Comma Separated)</label>
                    <input
                      type="text"
                      value={formData.skills.coreCS.join(', ')}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          skills: {
                            ...formData.skills,
                            coreCS: e.target.value.split(',').map((s) => s.trim()),
                          },
                        })
                      }
                      className="w-full p-2.5 rounded border bg-transparent"
                    />
                  </div>
                </div>
              )}

              {/* Security Tab */}
              {activeTab === 'security' && (
                <div className="space-y-6 max-w-lg mx-auto py-4">
                  <div className="p-6 rounded-2xl border space-y-4 bg-black/5 dark:bg-white/5 border-amber-500/30">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400">
                        <Key className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-base text-[#121316] dark:text-white">Change Owner Password / PIN</h4>
                        <p className="text-xs text-black/80 dark:text-white/80 font-serif">
                          Set a private password or PIN code known only to you. This key unlocks owner editing controls.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 pt-2">
                      <label className="block font-bold text-xs uppercase tracking-wider text-[#121316] dark:text-white">
                        New Owner Password / PIN Code
                      </label>
                      <input
                        type="text"
                        placeholder="Enter your new secret password or PIN (e.g. 7788, mypass2026)"
                        value={newPinInput}
                        onChange={(e) => {
                          setNewPinInput(e.target.value);
                          setPinUpdateMsg('');
                        }}
                        className={`w-full p-3 rounded-xl border font-mono text-sm sm:text-base ${
                          isDark
                            ? 'bg-[#121316] border-[#2A2E38] text-white'
                            : 'bg-white border-[#121316] text-[#121316] font-bold'
                        }`}
                      />
                    </div>

                    {pinUpdateMsg && (
                      <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold font-serif flex items-center gap-2">
                        <Check className="w-4 h-4 shrink-0" />
                        <span>{pinUpdateMsg}</span>
                      </div>
                    )}

                    <button
                      onClick={() => {
                        if (!newPinInput.trim()) {
                          setPinUpdateMsg('Please enter a valid password/PIN before saving.');
                          return;
                        }
                        const ok = onChangePin(newPinInput);
                        if (ok) {
                          setPinUpdateMsg(`✓ Owner Password/PIN successfully updated to: "${newPinInput.trim()}"`);
                          setNewPinInput('');
                        }
                      }}
                      className="w-full py-3 rounded-full bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-sm"
                    >
                      Save New Password / PIN
                    </button>
                  </div>
                </div>
              )}

              {/* Export Tab */}
              {activeTab === 'export' && (
                <div className="space-y-6 text-center my-auto">
                  <div className="p-6 rounded-2xl border space-y-3 bg-black/5 dark:bg-white/5">
                    <h4 className="font-bold text-base">Export / Backup Data</h4>
                    <p className="text-xs opacity-75">
                      Download a complete JSON file of your current custom portfolio data.
                    </p>
                    <button
                      onClick={handleExportJSON}
                      className="px-5 py-2.5 rounded-full bg-amber-600 text-white font-bold text-xs inline-flex items-center gap-2 hover:bg-amber-700 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download JSON Data</span>
                    </button>
                  </div>

                  <div className="p-6 rounded-2xl border space-y-3 border-red-500/30">
                    <h4 className="font-bold text-base text-red-500">Reset to Default Resume</h4>
                    <p className="text-xs opacity-75">
                      Restore the original resume data imported from your official document.
                    </p>
                    <button
                      onClick={onResetData}
                      className="px-5 py-2.5 rounded-full border border-red-500 text-red-500 font-bold text-xs inline-flex items-center gap-2 hover:bg-red-500/10 transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Reset to Original Defaults</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer Controls */}
            <div className="p-4 border-t border-current/10 flex items-center justify-between bg-black/5 dark:bg-white/5">
              <span className="text-xs opacity-75">
                {savedSuccess ? '✓ Changes Saved!' : 'Edits persist across sessions'}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleSaveChanges}
                  className="px-6 py-2.5 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center gap-2 hover:bg-emerald-700 transition-colors shadow-sm"
                >
                  <Save className="w-4 h-4" />
                  <span>Save All Changes</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
