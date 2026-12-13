export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  achievements: string[];
}

export interface ProjectLink {
  label: string;
  href: string;
  variant: "primary" | "secondary" | "file";
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  techStack: string[];
  links: ProjectLink[];
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
}

export interface EducationItem {
  category: "Education" | "Certification" | "Leadership";
  title: string;
  organization: string;
  period?: string;
  description?: string;
}

export const PROFILE = {
  name: "Konuganti Srikar Reddy",
  role: "Python Full Stack Developer & Machine Learning Engineer",
  location: "Hyderabad, India",
  summary:
    "Experienced in building scalable full-stack web applications and end-to-end machine learning pipelines—from multi-vendor marketplaces to real-time computer vision diagnostics.",
  email: "konugantisrikarreddy1@gmail.com",
  phone: "+91 9182925788",
  phoneHref: "tel:+919182925788",
  githubUrl: "https://github.com/konugantisrikarreddy1-art",
  githubHandle: "konugantisrikarreddy1-art",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#hero", id: "hero" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Python Full Stack Development Intern",
    company: "Codtech IT Solutions",
    duration: "Jan 2026 – Mar 2026",
    achievements: [
      "Designed and developed responsive frontend interfaces and dynamic web components using React.js, ensuring cross-browser compatibility and optimized user workflows.",
      "Engineered robust backend modules and RESTful APIs using Python, implementing secure data handling, fast routing, and maintaining sub-120ms response times.",
      "Integrated deep learning Keras-based crop disease classification models into full-stack web architectures to deliver real-time diagnostic outputs.",
      "Collaborated within agile team workflows, participating in code reviews, feature testing, and cloud deployments.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "instatube-virals",
    title: "InstaTube Virals",
    subtitle: "Multi-Vendor Marketplace",
    description:
      "Responsive multi-vendor e-commerce platform connecting farmers, artisans, and independent sellers with customers through a centralized platform featuring a unified cart, automated seller onboarding, and Cash on Delivery checkout.",
    highlights: [
      "Role-based architecture supporting 3 user roles (Customer, Seller, Admin)",
      "20+ Django REST Framework API endpoints",
      "React.js frontend",
    ],
    techStack: [
      "React.js",
      "Django",
      "Django REST Framework",
      "Python",
      "REST APIs",
    ],
    links: [
      {
        label: "Live Demo",
        href: "https://insta-tube-virals.vercel.app",
        variant: "primary",
      },
      {
        label: "GitHub",
        href: "https://github.com/konugantisrikarreddy1-art",
        variant: "secondary",
      },
    ],
  },
  {
    id: "crop-disease-detection",
    title: "Crop Disease Detection",
    subtitle: "CNN Image Classification Model",
    description:
      "Deep learning image classification pipeline and interactive web inference app for diagnosing crop leaf diseases in ~5 seconds per uploaded image.",
    highlights: [
      "Trained across 1,532 leaf images and 3 disease classes with 91.32% test accuracy",
      "Exported in .keras and .h5 formats",
      "Version-controlled (c65c652) with Git LFS for large model artifacts",
    ],
    techStack: [
      "Python",
      "Keras",
      "CNN / Transfer Learning",
      "HTML/CSS",
      "Git LFS",
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/konugantisrikarreddy1-art/ai-crop-disease-detection",
        variant: "primary",
      },
      {
        label: "Web App (app.py)",
        href: "https://github.com/konugantisrikarreddy1-art/ai-crop-disease-detection/blob/main/app.py",
        variant: "file",
      },
      {
        label: "Training Notebook (Model_Training.ipynb)",
        href: "https://github.com/konugantisrikarreddy1-art/ai-crop-disease-detection/blob/main/Model_Training.ipynb",
        variant: "file",
      },
      {
        label: "Git LFS Config (.gitattributes)",
        href: "https://github.com/konugantisrikarreddy1-art/ai-crop-disease-detection/blob/main/.gitattributes",
        variant: "file",
      },
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    skills: ["Python", "JavaScript", "SQLite"],
  },
  {
    id: "frameworks",
    title: "Frameworks & Web",
    skills: [
      "Django",
      "Django REST Framework (DRF)",
      "React.js",
      "HTML5",
      "CSS3",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    skills: ["MySQL", "SQLite"],
  },
  {
    id: "tools",
    title: "Tools & Core Concepts",
    skills: [
      "Git",
      "GitHub",
      "Git LFS",
      "Postman",
      "REST APIs",
      "Object-Oriented Programming (OOP)",
      "Machine Learning / Keras",
    ],
  },
];

export const EDUCATION_AND_LEADERSHIP: EducationItem[] = [
  {
    category: "Education",
    title: "B.Tech in Computer Science",
    organization: "Parul Institute of Engineering and Technology",
    period: "2026",
  },
  {
    category: "Certification",
    title: "NxtWave Python Full Stack Certification",
    organization: "NxtWave",
  },
  {
    category: "Leadership",
    title: "Marketing Team Lead for DHOOM 2025 college fest",
    organization: "Parul Institute of Engineering and Technology",
    period: "2025",
    description:
      "Spearheaded communications and marketing strategy to deliver the most successful fest in the event's history.",
  },
];
