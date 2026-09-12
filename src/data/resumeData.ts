import { ResumeData } from '../types';

export const RESUME_DATA: ResumeData = {
  name: "RESHMA POLU",
  title: "Aspiring Software Engineer",
  subTitle: "Aspiring Software Engineer",
  location: "Kazipet, Warangal, Telangana, India",
  phone: "",
  phoneFull: "",
  email: "polureshma02@gmail.com",
  linkedin: "linkedin.com/in/reshma-polu-1033a3366",
  linkedinFullUrl: "https://linkedin.com/in/reshma-polu-1033a3366",
  github: "polureshma02-byte.github.io",
  githubFullUrl: "https://github.com/polureshma02-byte",
  careerObjective:
    "CS (AI & ML) student with practical experience in full-stack web development. Seeking an SDE internship to apply technical skills and contribute to meaningful engineering work.",

  education: [
    {
      id: "edu-1",
      degree: "B. Tech in Computer Science and Engineering (AI & ML)",
      institution: "Talla Padmavathi College of Engineering",
      year: "2024 - 2028",
      grade: "CGPA: 8.9",
      details: "Specializing in Artificial Intelligence and Machine Learning with core focus on Data Structures, Algorithms, Software Engineering, and Web Systems.",
    },
    {
      id: "edu-2",
      degree: "Intermediate (MPC)",
      institution: "Meluha Junior College",
      year: "2022 - 2024",
      grade: "86%",
      details: "Mathematics, Physics, and Chemistry stream with high distinction.",
    },
    {
      id: "edu-3",
      degree: "Secondary School Certificate (SSC)",
      institution: "St. John's High School",
      year: "2020 - 2022",
      grade: "GPA: 9.2",
    },
  ],

  internships: [
    {
      id: "intern-1",
      company: "Internship Studio",
      role: "Website Design and Development Intern",
      duration: "2 Months",
      period: "2024",
      description:
        "Designed and engineered responsive, accessible web application layouts. Optimized user experience and component consistency using modern HTML, CSS, and JavaScript standards.",
      skills: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "UI/UX"],
      highlights: [
        "Constructed modular component systems for scalable layout structures.",
        "Collaborated on responsive design workflows and browser compatibility tests.",
      ],
    },
    {
      id: "intern-2",
      company: "Thiranex",
      role: "Full Stack Development Intern",
      duration: "1 Month",
      period: "2024",
      description:
        "Engineered full-stack features using React, Node.js, and Express.js with database integrations and RESTful API endpoints.",
      skills: ["React.js", "Node.js", "Express.js", "REST APIs", "SQL"],
      highlights: [
        "Implemented backend REST routes and SQL query handlers.",
        "Connected React state components with server API endpoints.",
      ],
    },
  ],

  projects: [
    {
      id: "proj-1",
      title: "AI Career Compass",
      subtitle: "AI-Powered Career Guidance Platform",
      description:
        "An AI-powered web application that offers personalized career guidance, career path analysis, and skill recommendations through an interactive conversational interface.",
      tech: ["React.js", "HTML", "CSS", "JavaScript", "Node.js", "Express.js", "AI API"],
      liveUrl: "https://polureshma02-byte.github.io/INTERVIEW/",
      githubUrl: "https://github.com/polureshma02-byte/INTERVIEW",
      category: "AI & ML",
      featured: true,
      highlights: [
        "Personalized career roadmaps based on user skill inputs.",
        "Interactive interview prep and AI skill analysis.",
        "Clean, responsive interface built with modern web technologies.",
      ],
      imageBg: "from-neutral-900 to-neutral-800",
    },
    {
      id: "proj-2",
      title: "ShopNest",
      subtitle: "Full-Stack E-Commerce Website",
      description:
        "A full-stack e-commerce web application featuring dynamic product listings, category filtering, interactive shopping cart management, and seamless RESTful backend API communication.",
      tech: ["React.js", "HTML", "CSS", "JavaScript", "Node.js", "Express.js", "REST API"],
      liveUrl: "https://polureshma02-byte.github.io/E-Commers",
      githubUrl: "https://github.com/polureshma02-byte/E-Commers",
      category: "Full-Stack",
      featured: true,
      highlights: [
        "Complete shopping cart state management and checkout workflow.",
        "REST API integration for dynamic product catalogs.",
        "Modular React frontend architecture.",
      ],
      imageBg: "from-stone-900 to-zinc-800",
    },
    {
      id: "proj-3",
      title: "SkyCast Pro",
      subtitle: "Live Weather Forecast Application",
      description:
        "Real-time weather tracking application providing instant weather forecasts, hourly temperatures, and meteorological indicators using the Open-Meteo API.",
      tech: ["HTML", "CSS", "JavaScript", "Open-Meteo API", "Node.js"],
      liveUrl: "https://ais-dev-6h2og3m4sotuqfnx7ly5o3-594695310371.asia-east1.run.app/",
      githubUrl: "https://github.com/polureshma02-byte",
      category: "Web Apps",
      featured: true,
      highlights: [
        "Asynchronous Open-Meteo API data polling with error resilience.",
        "Clean visual indicators for humidity, wind speed, and temperature.",
        "Lightweight vanilla JavaScript architecture for fast loading.",
      ],
      imageBg: "from-zinc-900 to-neutral-900",
    },
    {
      id: "proj-4",
      title: "Web-Enabled Library Platform",
      subtitle: "Library Management System",
      description:
        "A database-backed library management web system supporting catalog search, book reservation tracking, member registration, and borrowing records.",
      tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "SQL"],
      githubUrl: "https://github.com/polureshma02-byte",
      category: "Database",
      featured: false,
      highlights: [
        "Relational SQL schema for books, members, and borrowing transactions.",
        "Express server routes for inventory search and status updating.",
      ],
      imageBg: "from-stone-800 to-neutral-900",
    },
  ],

  skills: {
    languages: ["Python", "Java", "C", "SQL"],
    webFrameworks: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "React.js"],
    coreCS: ["Data Structures & Algorithms", "Operating Systems", "Software Engineering", "RESTful Architecture"],
    softSkills: ["Communication", "Teamwork", "Leadership", "Problem Solving", "Adaptability", "Presentation Skills"],
  },

  certifications: [
    {
      id: "cert-1",
      title: "Web Development Internship",
      issuer: "Internship Studio",
      type: "Professional Internship",
      badge: "2 Months Certified",
    },
    {
      id: "cert-2",
      title: "Git & GitHub Bootcamp",
      issuer: "LetsUpgrade",
      type: "Bootcamp Certification",
      badge: "Version Control Specialist",
    },
    {
      id: "cert-3",
      title: "Full Stack Development Internship",
      issuer: "Thiranex",
      type: "Professional Internship",
      badge: "Full Stack Certified",
    },
    {
      id: "cert-4",
      title: "Python Bootcamp",
      issuer: "LetsUpgrade",
      type: "Bootcamp Certification",
      badge: "Programming Mastery",
    },
  ],
};
