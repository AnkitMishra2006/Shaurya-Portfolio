import { Mail, MapPin, Phone, Scale, Users, FileText, BookOpen } from "lucide-react"

// Color Palette
export const COLORS = {
  navy: "#1A2633",
  white: "#F7F7F8",
  gray: "#5C6770",
  gold: "#C1A15C",
  taupe: "#E4DED7",
  burgundy: "#7C2636",
} as const

// Resume Configuration
export const RESUME_CONFIG = {
  driveLink: "https://drive.google.com/file/d/1pPD2jW4DdLCgFev8Id4vw0YXMUTL9ZmK/view?usp=sharing",
  fileName: "Shaurya_Shandilya_Resume.pdf",
}

// Personal Information
export const PERSONAL_INFO = {
  name: "Shaurya Shandilya",
  title: "Student of Law, Learner, Enthusiast",
  location: "Asian Law College, Delhi",
  fullAddress: "Plot A2, Block C, Tower 2, Sector 125, Noida, Uttar Pradesh 201303, India",
  email: "shauryashandilya45@gmail.com",
  phone: "+91 96673 39444",
  city: "Delhi, India",
  linkedin: "www.linkedin.com/in/shaurya-shandilya-928a64292",
}

// About Section Content
export const ABOUT_CONTENT = {
  description1:
    "I am a dedicated BA LLB student at Asian Law College, where I am honing my skills in legal studies. With a passion for justice and a commitment to academic excellence, I am focused on gaining a deep understanding of the law and its applications.",
  description2:
    "My drive and enthusiasm for the field position me well for a successful career in the legal profession. Through various internships and research opportunities, I have gained practical experience in legal research, case analysis, and legal documentation.",
  heroDescription:
    "Dedicated BA LLB student with a passion for justice and commitment to academic excellence. Focused on gaining deep understanding of law and its applications through practical experience and research.",
  badges: ["Legal Service", "Legal Administration", "Legal Information", "Legal Research"],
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
}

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
}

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
}

// Projects Data
export const PROJECTS = [
  {
    title: "M/S Kumar Chandiwal and Associates",
    subtitle: "Legal Intern (June 2025)",
    icon: Scale,
    iconColor: "text-gold",
    description:
      "Completed internship focusing on child rights law. Drafted bail replies, written arguments, and translated legal judgments in POCSO-related matters. Conducted research on POCSO Act, JJ Act, and Child Labour Act.",
    badges: ["POCSO Law", "Legal Drafting", "Court Proceedings", "Case Research"],
  },
  {
    title: "The Amikus Qriae",
    subtitle: "Legal Intern (March 2025)",
    icon: FileText,
    iconColor: "text-burgundy",
    description:
      "Gained hands-on experience in legal research and drafting. Analyzed case laws, interpreted statutes, and prepared legal documents including research articles, case briefs, and legal opinions using proper citation formats.",
    badges: ["Legal Research", "Case Analysis", "Legal Writing", "Citation Formats"],
  },
  {
    title: "Legal Vidhiya & KANOONWISE.COM",
    subtitle: "Research Intern (Jan-Feb 2025)",
    icon: BookOpen,
    iconColor: "text-navy",
    description:
      "Conducted comprehensive legal research on various topics. Developed strong research skills, attention to detail, and knowledge of legal subjects. Learned practical applications of law and research methodologies.",
    badges: ["Legal Research", "Article Writing", "Case Law Analysis", "Legal Documentation"],
  },
  {
    title: "V Devi Foundation",
    subtitle: "Campaign Volunteer (May-Aug 2023)",
    icon: Users,
    iconColor: "text-gray-custom",
    description:
      "Actively involved in advocating for the organization's mission. Organized community outreach efforts, coordinated events, and mobilized support through various channels to raise awareness and drive action.",
    badges: ["Community Outreach", "Campaign Strategy", "Public Engagement", "Social Impact"],
  },
]

// Navigation Links
export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
]

// Contact Information
export const CONTACT_INFO = [
  {
    icon: Mail,
    title: "Email",
    value: PERSONAL_INFO.email,
    color: "text-blue-600",
  },
  {
    icon: Phone,
    title: "Phone",
    value: PERSONAL_INFO.phone,
    color: "text-green-600",
  },
  {
    icon: MapPin,
    title: "Location",
    value: PERSONAL_INFO.city,
    color: "text-purple-600",
  },
]

// Footer Content
export const FOOTER_TEXT = "© 2024 Law Student Portfolio. Built with passion for justice and legal excellence."

// Section Headings
export const SECTION_HEADINGS = {
  about: "About Me",
  education: "Education",
  skills: "Skills & Competencies",
  projects: "Academic Projects & Experience",
  contact: "Get In Touch",
}

// Contact Section Content
export const CONTACT_CONTENT = {
  description:
    "I'm always open to discussing legal opportunities, academic collaborations, or professional networking.",
}
