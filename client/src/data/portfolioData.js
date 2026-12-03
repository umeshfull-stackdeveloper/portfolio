// Verified Portfolio Profile & Shared Data (Single Source of Truth)

export const PROFILE = {
  name: 'Umesh Dunna',
  greeting: "Hi, I'm Umesh Dunna.",
  title: 'Java Full Stack Developer',
  specialization: 'Cyber Security',
  tagline: 'Building Secure, Scalable & Modern Web Applications.',
  availability: 'Available for Internships & Entry-Level Opportunities',
  degree: 'B.Tech in Computer Science & Engineering (Cyber Security)',
  degreeShort: 'B.Tech CSE (Cyber Security)',
  college: 'Kakinada Institute of Engineering & Technology',
  location: 'Palasa, Andhra Pradesh, India',
  state: 'Andhra Pradesh, India',
  cgpa: '7.74',
  educationPeriod: '2023 – 2027',
  email: 'dunnaumesh2006@gmail.com',
  phone: '+91 8143211258',
  resumeUrl: '/resume.pdf',
  resumeFileName: 'Umesh_Dunna_Resume.pdf',
  links: {
    github: 'https://github.com/umeshfull-stackdeveloper',
    githubRepos: 'https://github.com/umeshfull-stackdeveloper?tab=repositories',
    linkedin: 'https://www.linkedin.com/in/umesh-dunna-cybersecurity',
    leetcode: 'https://leetcode.com/u/y7fu876MhX/',
    hackerrank: 'https://www.hackerrank.com/profile/dunnaumesh2006',
  },
};

export const CERTIFICATIONS = [
  {
    id: 'cert-1',
    title: '5G Introductory-Level Certification',
    issuer: 'Qualcomm Wireless Academy',
    issueDate: 'December 2024',
    category: 'Networking & Wireless',
    description:
      'Completed foundational training on 5G wireless communication architecture, spectrum principles, and modern deployment concepts.',
    credentialId: 'QWA-5G-2024-998',
    certificateImage: '/certificates/qualcomm-5g-certificate.png',
    certificateFile: '/certificates/qualcomm-5g-certificate.pdf',
    verificationUrl: null,
    verified: true,
  },
  {
    id: 'cert-2',
    title: 'Cyber Security and Privacy',
    issuer: 'NPTEL (IIT Madras)',
    issueDate: 'Jul – Oct 2026',
    category: 'Cyber Security',
    description:
      'Completed the 12-week NPTEL Elite online certification course in Cyber Security and Privacy (IIT Madras) with a 62% consolidated score.',
    credentialId: 'NPTEL26CS144S1165800028',
    certificateImage: '/certificates/nptel-cyber-security-and-privacy.png',
    certificateFile: '/certificates/nptel-cyber-security-and-privacy.pdf',
    verificationUrl: null,
    verified: true,
  },
  {
    id: 'cert-3',
    title: 'Oracle AI Database Foundations Associate',
    issuer: 'Oracle',
    issueDate: 'July 17, 2026',
    category: 'Database & Artificial Intelligence',
    description:
      'Recognized by Oracle Corporation as an Oracle AI Database Certified Foundations Associate (valid until July 17, 2028).',
    credentialId: '103489706OCI26DCFA',
    certificateImage: '/certificates/oracle-ai-database-foundations-associate.png',
    certificateFile: '/certificates/oracle-ai-database-foundations-associate.pdf',
    verificationUrl: null,
    verified: true,
  },
  {
    id: 'cert-4',
    title: 'TCS iON AI YUVA',
    issuer: 'TCS iON',
    issueDate: '12 Feb 2026',
    category: 'Artificial Intelligence',
    description:
      'Completed the YUVA AI For All course offered by IndiaAI through TCS iON.',
    credentialId: '',
    certificateImage: '/certificates/tcs-ion-yuva-ai.png',
    certificateFile: '/certificates/tcs-ion-yuva-ai.pdf',
    verificationUrl: null,
    verified: true,
  },
  {
    id: 'cert-5',
    title: 'Prompt Engineering for AI',
    issuer: 'EduSkills',
    issueDate: 'August – October 2026',
    category: 'Artificial Intelligence & Prompt Engineering',
    description:
      'Completed the 8-week AICTE–EduSkills Prompt Engineering for AI Virtual Internship with Grade O (Outstanding).',
    credentialId: '4beab4273f8d9f368d3d',
    certificateImage: '/certificates/eduskills-virtual-internship-certificate.png',
    certificateFile: '/certificates/eduskills-virtual-internship-certificate.pdf',
    verificationUrl: null,
    verified: true,
  },
  {
    id: 'cert-6',
    title: 'Cyber Job Simulation',
    issuer: 'Deloitte (Forage)',
    issueDate: 'June 27, 2026',
    category: 'Cyber Security',
    description:
      'Completed practical cyber security tasks in Deloitte Cyber Job Simulation via Forage (User Verification Code: 693fe2197230b7d0591310ce).',
    credentialId: 'Dtxs8KMsq6CSHzqQd',
    certificateImage: '/certificates/deloitte-cyber-job-simulation.png',
    certificateFile: '/certificates/deloitte-cyber-job-simulation.pdf',
    verificationUrl: null,
    verified: true,
  },
];

export const VERIFIED_STATS = {
  projectsCompleted: 15,
  internshipsCompleted: 3,
  certificationsEarned: CERTIFICATIONS.length,
  codingProblemsSolved: 550,
  leetcodeSolved: '350+',
  leetcodeRank: 'Top 12%',
  linkedinConnections: '500+',
};

export const INTERNSHIPS = [
  {
    company: 'ThiranX',
    role: 'Full Stack Development Intern',
    internId: 'THX-JUN0626-1065',
    workMode: 'Remote / Project-Based',
    dates: '6 June 2026 – 5 July 2026',
    duration: '1 Month',
    responsibilities: [
      'Built and refined full-stack web features across frontend and backend modules under industry mentorship.',
      'Applied clean code organization, debugging workflows, and version control to deliver assigned project tasks.',
      'Collaborated on end-to-end application requirements using modern JavaScript and MERN stack practices.',
    ],
    achievement:
      'Delivered project-based full-stack modules and strengthened end-to-end engineering practices (ID: THX-JUN0626-1065).',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Git'],
  },
  {
    company: 'EduSkills Foundation',
    role: 'Prompt Engineering for AI Intern',
    program: 'AICTE–EduSkills Virtual Internship',
    workMode: 'Virtual Internship',
    dates: 'August 2026 – October 2026',
    duration: '8 Weeks',
    responsibilities: [
      'Completed structured weekly learning modules focused on Prompt Engineering and Generative AI workflows.',
      'Authored technical project documentation and completed scheduled program assignments.',
      'Prepared and executed assessment-driven deliverables aligned with AICTE–EduSkills program milestones.',
    ],
    achievement:
      'Developed foundational proficiency in structured AI prompt design and technical documentation across an 8-week program.',
    technologies: ['Prompt Engineering', 'Generative AI', 'AI Fundamentals', 'Technical Documentation'],
  },
  {
    company: 'CodeSoft',
    role: 'Python Programming Intern',
    workMode: 'Virtual Internship',
    dates: '10 February 2026 – 10 March 2026',
    duration: '1 Month',
    responsibilities: [
      'Implemented core Python programming tasks and mini-projects following structured specifications.',
      'Practiced algorithmic logic, data structures, and clean modular scripting.',
      'Debugged and validated Python assignments to build stronger problem-solving fundamentals.',
    ],
    achievement:
      'Completed structured Python programming tasks and strengthened algorithmic problem-solving discipline.',
    technologies: ['Python', 'Programming Fundamentals', 'Problem Solving'],
  },
];

export const EDUCATION_HISTORY = [
  {
    degree: 'B.Tech in Computer Science & Engineering (Cyber Security)',
    shortDegree: 'B.Tech CSE (Cyber Security)',
    institution: 'Kakinada Institute of Engineering & Technology',
    period: '2023 – 2027',
    gradeLabel: 'Current CGPA',
    gradeValue: '7.74 / 10',
    status: 'Pursuing',
    prominent: true,
    tagsLabel: 'Relevant Coursework',
    tags: [
      'Java Full Stack Development',
      'Cyber Security',
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Computer Networks',
    ],
  },
  {
    degree: 'Intermediate (MPC)',
    shortDegree: 'Intermediate (MPC)',
    institution: 'Sri Chaitanya Junior College',
    period: '2021 – 2023',
    gradeLabel: 'CGPA',
    gradeValue: '8.66 / 10',
    status: 'Completed',
    prominent: false,
    tagsLabel: 'Subjects',
    tags: ['Mathematics', 'Physics', 'Chemistry'],
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    shortDegree: 'SSC (10th)',
    institution: 'Bhashyam Public School',
    period: '2020 – 2021',
    gradeLabel: 'CGPA',
    gradeValue: '10.0 / 10',
    status: 'Completed',
    prominent: false,
    tagsLabel: 'Achievement',
    tags: ['Perfect 10.0 CGPA'],
  },
];

export const RESUME_HIGHLIGHT_PROJECTS = [
  {
    name: 'Personal Portfolio Website',
    stack: 'React.js, Node.js, Express.js, MongoDB',
    summary: 'Full-stack responsive portfolio with dynamic project API, contact email integration, and cyber-blue UI.',
  },
  {
    name: 'Student Management System',
    stack: 'Java, MySQL, JDBC, Swing',
    summary: 'Relational database CRUD application managing student records, search filters, and structured validation.',
  },
  {
    name: 'Online Food Ordering System',
    stack: 'React.js, Node.js, Express.js, MongoDB',
    summary: 'Full-stack ordering platform supporting menu browsing, cart calculations, and order management.',
  },
  {
    name: 'Task Management Application',
    stack: 'React.js, Node.js, Express.js, MongoDB',
    summary: 'Task tracking web app enabling users to create, update, organize, and track daily tasks.',
  },
];
