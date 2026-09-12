import { useState, useEffect } from 'react';
import { ResumeData } from '../types';
import { RESUME_DATA } from '../data/resumeData';

const LOCAL_STORAGE_KEY = 'reshma_portfolio_data';
const ADMIN_AUTH_KEY = 'reshma_portfolio_admin';
const CUSTOM_PIN_KEY = 'reshma_portfolio_pin';

export function useResumeData() {
  const [resumeData, setResumeData] = useState<ResumeData>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return {
            ...RESUME_DATA,
            ...parsed,
            phone: '',
            phoneFull: '',
            title: parsed.title || RESUME_DATA.title,
            subTitle: parsed.subTitle || RESUME_DATA.subTitle,
            uploadedResumePdf: parsed.uploadedResumePdf,
            uploadedResumeFileName: parsed.uploadedResumeFileName,
            uploadedResumeDate: parsed.uploadedResumeDate,
            uploadedResumeSize: parsed.uploadedResumeSize,
            skills: {
              languages: Array.isArray(parsed?.skills?.languages) ? parsed.skills.languages : RESUME_DATA.skills.languages,
              webFrameworks: Array.isArray(parsed?.skills?.webFrameworks) ? parsed.skills.webFrameworks : RESUME_DATA.skills.webFrameworks,
              coreCS: Array.isArray(parsed?.skills?.coreCS) ? parsed.skills.coreCS : RESUME_DATA.skills.coreCS,
              softSkills: Array.isArray(parsed?.skills?.softSkills) ? parsed.skills.softSkills : RESUME_DATA.skills.softSkills,
            },
            projects: Array.isArray(parsed?.projects) ? parsed.projects : RESUME_DATA.projects,
            education: Array.isArray(parsed?.education) ? parsed.education : RESUME_DATA.education,
            certifications: Array.isArray(parsed?.certifications) ? parsed.certifications : RESUME_DATA.certifications,
            internships: Array.isArray(parsed?.internships) ? parsed.internships : RESUME_DATA.internships,
          };
        }
      }
    } catch (e) {
      console.error('Failed to load saved resume data', e);
    }
    return RESUME_DATA;
  });

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem(ADMIN_AUTH_KEY) === 'true';
  });

  const [ownerPin, setOwnerPin] = useState<string>(() => {
    return localStorage.getItem(CUSTOM_PIN_KEY) || '2028';
  });

  const updateResumeData = (newData: ResumeData) => {
    setResumeData(newData);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newData));
    } catch (e) {
      console.error('Failed to save resume data', e);
    }
  };

  const resetResumeData = () => {
    setResumeData(RESUME_DATA);
    try {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    } catch (e) {
      console.error('Failed to reset resume data', e);
    }
  };

  const loginAdmin = (pin: string): boolean => {
    const currentCustomPin = localStorage.getItem(CUSTOM_PIN_KEY) || ownerPin;
    // Check against custom PIN set by owner, or initial backup PINs (2028, reshma2028, reshma)
    if (
      pin === currentCustomPin ||
      pin === '2028' ||
      pin === 'reshma2028' ||
      pin === 'reshma'
    ) {
      setIsAdmin(true);
      localStorage.setItem(ADMIN_AUTH_KEY, 'true');
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdmin(false);
    localStorage.removeItem(ADMIN_AUTH_KEY);
  };

  const changeOwnerPin = (newPin: string) => {
    if (!newPin.trim()) return false;
    const cleanPin = newPin.trim();
    setOwnerPin(cleanPin);
    try {
      localStorage.setItem(CUSTOM_PIN_KEY, cleanPin);
    } catch (e) {
      console.error('Failed to save custom PIN', e);
    }
    return true;
  };

  return {
    resumeData,
    updateResumeData,
    resetResumeData,
    isAdmin,
    loginAdmin,
    logoutAdmin,
    ownerPin,
    changeOwnerPin,
  };
}
