import {
  Mail,
  MapPin,
  Phone,
  Scale,
  Users,
  FileText,
  BookOpen,
  Linkedin,
} from "lucide-react";

// Color Palette
// export const COLORS = {
//   navy: "#1A2633",
//   white: "#F7F7F8",
//   gray: "#5C6770",
//   gold: "#C1A15C",
//   taupe: "#E4DED7",
//   burgundy: "#7C2636",
//   darkBg: "#2A3A4D", // New darker background color for sections
//   heroBg: "#F5F5F5", // Light gray for hero
//   aboutBg: "#EBEBEB", // Slightly darker gray for about
//   educationBg: "#F0EBE5", // Warm beige for education (keeping classy tone)
//   skillsBg: "#E0E0E0", // Medium gray for skills
//   experienceBg: "#F0EBE5", // Light taupe-gray for experience
//   projectsBg: "#E5E5E5", // Gray for projects
//   footerBg: "#2A3A4D", // Dark for footer
// } as const

export const COLORS = {
  // Core brand colors
  ink: "#121C24", // Deep ink navy (primary text, header, footer)
  ivory: "#FAF9F7", // Soft off-white (main background)
  stone: "#D8D2C9", // Warm neutral divider / subtle borders
  slate: "#5E6B75", // Secondary text
  brass: "#B08A3E", // Muted accent (links, highlights, icons)

  // Section backgrounds (ordered top → bottom)
  headerBg: "#121C24", // Strong, confident header
  heroBg: "#F6F4F1", // Light, welcoming hero
  aboutBg: "#EEEAE4", // Soft contrast from hero
  educationBg: "#F4F1EC", // Slight warmth for academic tone
  experienceBg: "#EAE6DF", // Slightly deeper for seriousness
  skillsBg: "#F1EFEA", // Clean, readable
  contactBg: "#E7E3DC", // Distinct but not heavy
  footerBg: "#0F1922", // Slightly darker than header for closure
} as const;

// Resume Configuration
export const RESUME_CONFIG = {
  driveLink:
    "https://drive.google.com/file/d/1QaTiiPLyKEzZJhqPElbDtWOzaDe4q_vJ/view?usp=drivesdk",
  fileName: "Shaurya_Shandilya_Resume.pdf",
};

// Personal Information
export const PERSONAL_INFO = {
  name: "Shaurya Shandilya",
  title: "Student of Law, Learner, Enthusiast",
  location: "Asian Law College, Delhi",
  fullAddress:
    "Plot A2, Block C, Tower 2, Sector 125, Noida, Uttar Pradesh 201303, India",
  email: "shauryashandilya45@gmail.com",
  phone: "+91 96673 39444",
  city: "Delhi, India",
  linkedin: "www.linkedin.com/in/shaurya-shandilya-928a64292",
  linkedinUrl: "https://www.linkedin.com/in/shaurya-shandilya-928a64292", // Added LinkedIn URL for clickable link
};

// About Section Content
export const ABOUT_CONTENT = {
  description1:
    "I am a dedicated BA LLB student at Asian Law College, where I am honing my skills in legal studies. With a passion for justice and a commitment to academic excellence, I am focused on gaining a deep understanding of the law and its applications.",
  description2:
    "My drive and enthusiasm for the field position me well for a successful career in the legal profession. Through various internships and research opportunities, I have gained practical experience in legal research, case analysis, and legal documentation.",
  heroDescription: "",
  badges: [
    "Legal Service",
    "Legal Administration",
    "Legal Information",
    "Legal Research",
  ],
  philosophyCards: [
    {
      icon: Scale,
      title: "Legal Philosophy",
      description: "Justice, Equality, and Rule of Law",
      color: "text-blue-600",
    },
    {
      icon: Users,
      title: "Community Service",
      description: "Legal Aid and Pro Bono Work",
      color: "text-green-600",
    },
  ],
};

// Education Information
export const EDUCATION = {
  degree: "Bachelor of Arts + Bachelor of Laws (BA LLB)",
  institution: "Asian Law College",
  duration: "July 2024 - July 2029",
  status: "Current Student",
  previousEducation: "Central Board of Secondary Education",
  subjects: [
    "Constitutional Law",
    "Criminal Law & Procedure",
    "Contract Law",
    "Tort Law",
    "Corporate Law",
    "Human Rights Law",
    "Child Rights Law",
    "Legal Research & Writing",
  ],
};

// Skills Data
export const SKILLS = {
  legal: {
    title: "Legal Skills",
    icon: Scale,
    color: "text-blue-600",
    skills: [
      "Legal Research & Analysis",
      "Legal Service & Administration",
      "Legal Information Management",
      "Case Law Interpretation",
      "Legal Drafting & Documentation",
      "POCSO & Child Rights Law",
    ],
  },
  soft: {
    title: "Professional Skills",
    icon: Users,
    color: "text-green-600",
    skills: [
      "Critical Thinking",
      "Public Speaking",
      "Client Communication",
      "Campaign Management",
      "Community Outreach",
      "Team Collaboration",
    ],
  },
  technical: {
    title: "Technical Skills",
    icon: FileText,
    color: "text-purple-600",
    skills: [
      "Legal Database Research",
      "e-Court Services Portal",
      "Excel Database Management",
      "Bluebook & ILI Citation",
      "Legal Document Preparation",
      "Case File Management",
    ],
  },
};

// Projects Data
export const PROJECTS = [
  {
    title: "Office of Sr. Advocate Pradeep Rai",
    subtitle: "Legal Intern (August 2025)",
    icon: Scale,
    iconColor: "text-gold",
    description:
      "Internship at the office of Sr. Advocate Pradeep Rai focusing on legal research and case analysis. Gained exposure to various areas of law and legal practice.",
    badges: ["Legal Research", "Case Analysis", "Legal Practice"],
  },
  {
    title: "Just Rights for Children",
    subtitle: "Legal Intern (June 2025)",
    icon: Scale,
    iconColor: "text-gold",
    description:
      "Completed internship at Kumar Chandiwal and Associates along with Just Rights For Children. Drafted bail replies, written arguments, and translated legal judgments in POCSO-related matters. Conducted research on child rights laws and attended court proceedings.",
    badges: [
      "POCSO Law",
      "Legal Drafting",
      "Court Proceedings",
      "Child Rights",
    ],
  },
  {
    title: "The Amikus Qriae",
    subtitle: "Legal Intern (March 2025)",
    icon: FileText,
    iconColor: "text-burgundy",
    description:
      "Gained hands-on experience in legal research and drafting. Analyzed case laws, interpreted statutes, and prepared legal documents including research articles, case briefs, and legal opinions using proper citation formats.",
    badges: [
      "Legal Research",
      "Case Analysis",
      "Legal Writing",
      "Citation Formats",
    ],
  },
  {
    title: "KANOONWISE.COM",
    subtitle: "Legal Research Intern (February 2025)",
    icon: BookOpen,
    iconColor: "text-navy",
    description:
      "Gained hands-on experience in legal research, analyzing case laws & statutes, and drafting research papers. Developed strong research skills, attention to detail, and knowledge of various legal subjects.",
    badges: [
      "Legal Research",
      "Case Law Analysis",
      "Research Papers",
      "Legal Documentation",
    ],
  },
  {
    title: "Legal Vidhiya",
    subtitle: "Research Intern (January 2025)",
    icon: BookOpen,
    iconColor: "text-navy",
    description:
      "Conducted research on a wide range of legal topics. Learned practical applications of law and how research helps lawyers be more efficient and knowledgeable. Gained experience in article writing, citations, and research formatting.",
    badges: [
      "Legal Research",
      "Article Writing",
      "Legal Citation",
      "Law Application",
    ],
  },
];

// Certificates Data
export const CERTIFICATES = [
  {
    title:
      "Advanced Certificate Course on Domestic & International Arbitration",
    institution:
      "Dharmashastra National Law University, Jabalpur (DNLU Official)",
    issuedDate: "Aug 2025",
    credentialId: "DNLU/CLERA/3598/2024-25",
    logo: "/images/DNLU_logo.png",
    certificate: "/images/DNLU_certificate.jpg",
    skills: ["Law", "Arbitration", "Legal Practice"],
  },
  {
    title: "Essentials of Research and Publication",
    institution: "Manupatra Academy",
    issuedDate: "Jan 2026",
    credentialId: "8AE5B7FE80A94B27",
    logo: "/images/manupatra_academy_logo.jpg",
    certificate: "/images/manupatra_academy_certificate.png",
    skills: [
      "Legal Research",
      "Academic Writing",
      "Research Methodology",
      "Legal Publication",
    ],
  },
  {
    title: "Certified Legal Researcher in Online Legal Research",
    institution: "Manupatra",
    issuedDate: "Jan 2026",
    credentialId: "E230E25FCCBC4F03",
    logo: "/images/manupatra_logo.jpg",
    certificate: "/images/manupatra_certificate.png",
    skills: [
      "Online Legal Research",
      "Case Law Research",
      "Statutory Research",
      "Legal Databases",
    ],
  },
];

// Navigation Links
export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

// Contact Information
export const CONTACT_INFO = [
  {
    icon: Mail,
    title: "Email",
    value: PERSONAL_INFO.email,
    color: "text-blue-600",
    action: "mailto:" + PERSONAL_INFO.email,
  },
  {
    icon: Phone,
    title: "Phone",
    value: PERSONAL_INFO.phone,
    color: "text-green-600",
    action: "tel:" + PERSONAL_INFO.phone,
  },
  {
    icon: Linkedin, // Added LinkedIn as contact option
    title: "LinkedIn",
    value: "Connect with me on LinkedIn",
    color: "text-blue-700",
    action: PERSONAL_INFO.linkedinUrl,
  },
  {
    icon: MapPin,
    title: "Location",
    value: PERSONAL_INFO.city,
    color: "text-purple-600",
  },
];

// Footer Content
export const FOOTER_TEXT =
  "Built with passion for justice and legal excellence.";

// Section Headings
export const SECTION_HEADINGS = {
  about: "About Me",
  education: "Education",
  skills: "Skills & Competencies",
  projects: "Academic Projects & Experience",
  contact: "Get In Touch",
};

// Contact Section Content
export const CONTACT_CONTENT = {
  description:
    "I'm always open to discussing legal opportunities, academic collaborations, or professional networking.",
};

// Experiences Data
export const EXPERIENCES = [
  {
    title: "Office of Sr. Advocate Pradeep Rai",
    position: "Legal Intern",
    duration: "August 2025 (1 month)",
    location: "Noida, Uttar Pradesh, India",
    logo: "/images/pradeep_rai_office_logo.jpg",
    certificate: "/images/pradeep_rai_office_certificate.jpeg",
    description:
      "Internship at the office of Sr. Advocate Pradeep Rai focusing on legal research and case analysis.",
    highlights: [
      "Legal research and case analysis",
      "Exposure to various areas of law",
      "Legal practice experience",
    ],
    skills: ["Legal Research", "Case Analysis", "Legal Practice"],
  },
  {
    title: "Just Rights for Children",
    position: "Legal Intern | Kumar Chandiwal and Associates",
    duration: "June 2025 (1 month)",
    location: "Delhi, India",
    logo: "/images/just_rights_logo.jpg",
    certificate: "/images/just_rights_certificate.jpg",
    description:
      "Completed internship at Kumar Chandiwal and Associates along with Just Rights for Children, focusing on child rights law and legal research.",
    highlights: [
      "Drafted bail replies and written arguments in POCSO-related matters",
      "Conducted research on POCSO Act, JJ Act, and Child Labour Act",
      "Tracked case progress using e-Court Services portal",
      "Attended in-camera court proceedings at Karkardooma Court",
    ],
    skills: [
      "POCSO Law",
      "Legal Drafting",
      "Court Proceedings",
      "Child Rights",
    ],
  },
  {
    title: "The Amikus Qriae",
    position: "Legal Intern",
    duration: "March 2025 (1 month)",
    location: "Delhi, India",
    logo: "/images/amikus_logo.jpg",
    certificate: "/images/amikus_certificate.jpg",
    description:
      "Gained hands-on experience in legal research and drafting with focus on case law analysis and legal document preparation.",
    highlights: [
      "Analyzed case laws and interpreted statutes",
      "Prepared legal documents including research articles, case briefs, and legal opinions",
      "Used legal databases with proper citation formats (Bluebook and ILI)",
      "Strengthened legal writing and argumentation skills",
    ],
    skills: [
      "Legal Research",
      "Case Analysis",
      "Legal Writing",
      "Citation Formats",
    ],
  },
  {
    title: "KANOONWISE.COM",
    position: "Legal Research Intern",
    duration: "February 2025 (1 month)",
    location: "New Delhi, India",
    logo: "/images/kanoonwise_logo.jpg",
    certificate: "/images/kanoonwise_certificate.jpg",
    description:
      "Gained hands-on experience in legal research and analysis with focus on case law and statutory interpretation.",
    highlights: [
      "Conducted comprehensive legal research on various legal topics",
      "Analyzed case laws and statutes",
      "Drafted research papers",
      "Developed strong research skills and attention to detail",
    ],
    skills: [
      "Legal Research",
      "Case Law Analysis",
      "Research Papers",
      "Legal Documentation",
    ],
  },
  {
    title: "Legal Vidhiya",
    position: "Research Intern",
    duration: "January 2025 (1 month)",
    location: "Delhi, India",
    logo: "/images/legal_vidhiya_logo.jpg",
    certificate: "/images/legal_vidhya_certificate.jpg",
    description:
      "Conducted research on a wide range of legal topics with focus on practical applications of law.",
    highlights: [
      "Researched on a wide range of legal topics",
      "Learned practical applications of laws",
      "Understood how research helps lawyers be more efficient and knowledgeable",
      "Gained experience in article writing, legal citations, and research formatting",
    ],
    skills: [
      "Legal Research",
      "Article Writing",
      "Legal Citation",
      "Law Application",
    ],
  },
];
