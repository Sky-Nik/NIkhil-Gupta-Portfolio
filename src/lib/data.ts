// ⚠️  STUB FILE — Replace this with your actual data.ts from your local copy.
// The build will succeed with this stub but content will be missing.
// All TypeScript types are inferred from the components that import from this file.

// ─── Types ───────────────────────────────────────────────────────────────────

export type Project = {
  id: string;
  name: string;
  tagline: string;
  logo: string;
  ui: "booking" | "tax" | "dashboard" | "chart" | "other";
  stack: string[];
  tags: string[];
  summary: string;
  highlights: string[];
  images?: string[];
  links?: { label: string; href: string }[];
  downloads?: { label: string; file: string }[];
};

export type Skill = {
  n: string;
  family: string;
  desc?: string;
};

export type SkillFamily = string;

export type PathStop = {
  date: string;
  title: string;
  place: string;
  desc: string;
};

export type Social = {
  name: string;
  href: string;
  label: string;
};

export type Achievement = {
  n: string;
  label: string;
  value: string;
  unit?: string;
  desc?: string;
};

// ─── Profile ─────────────────────────────────────────────────────────────────

export const PROFILE = {
  name: "Nikhil Gupta",
  role: "Business Intelligence Analyst",
  website: "https://nikhilgupta.org.in",
  email: "nikhilgupta.au@gmail.com",
  resumeSummary:
    "Business Intelligence & Data Analytics professional with expertise in turning complex datasets into clear, actionable insights. Skilled in Python, SQL, Tableau, Power BI, and Excel.",
  resumeFile: "/Nikhil_Gupta_Resume.docx",
  photo: "/portrait-bust.webp",
  logo: "/logos/nikhil-logo.png",
};

// ─── Socials ─────────────────────────────────────────────────────────────────

export const SOCIALS: Social[] = [
  { name: "linkedin", href: "https://linkedin.com/in/nikhil-gupta", label: "LinkedIn" },
  { name: "github", href: "https://github.com/Sky-Nik", label: "GitHub" },
  { name: "medium", href: "https://medium.com/@nikhilgupta", label: "Medium" },
];

// ─── Career path ─────────────────────────────────────────────────────────────

export const PATH: PathStop[] = [
  {
    date: "Present",
    title: "Business Intelligence Analyst",
    place: "Current Role",
    desc: "Replace this with your actual career history from your local data.ts.",
  },
];

// ─── Skills ──────────────────────────────────────────────────────────────────

export const SKILL_FAMILIES: SkillFamily[] = [
  "Analytics & BI",
  "Data Engineering",
  "Programming",
  "Visualisation",
];

export const SKILLS: Skill[] = [
  { n: "Python", family: "Programming" },
  { n: "SQL", family: "Data Engineering" },
  { n: "Tableau", family: "Visualisation" },
  { n: "Power BI", family: "Analytics & BI" },
  { n: "Excel", family: "Analytics & BI" },
  { n: "MySQL", family: "Data Engineering" },
];

// ─── Projects ────────────────────────────────────────────────────────────────

export const PROJECTS: Project[] = [
  {
    id: "kerbside",
    name: "Kerbside Analytics Dashboard",
    tagline: "Real-time operational BI for parking management",
    logo: "/logos/kerbside.svg",
    ui: "dashboard",
    stack: ["tableau", "python", "sql"],
    tags: ["BI", "Dashboard", "Analytics"],
    summary: "Replace with your actual project data from your local data.ts.",
    highlights: [],
  },
  {
    id: "crackerjack",
    name: "Crackerjack Booking Platform",
    tagline: "Data model and analytics for event bookings",
    logo: "/logos/crackerjack.png",
    ui: "booking",
    stack: ["python", "mysql", "excel"],
    tags: ["Data Modelling", "Analytics"],
    summary: "Replace with your actual project data from your local data.ts.",
    highlights: [],
  },
  {
    id: "ecomove",
    name: "EcoMoveUS Machine Learning",
    tagline: "ML models for sustainable transport patterns",
    logo: "chart",
    ui: "chart",
    stack: ["python", "sql"],
    tags: ["Machine Learning", "Analytics"],
    summary: "Replace with your actual project data from your local data.ts.",
    highlights: [],
    downloads: [{ label: "ML Report", file: "/downloads/EcoMoveUS_Machine_Learning_Report.pdf" }],
  },
  {
    id: "ice",
    name: "ICE Entertainment Data Warehouse",
    tagline: "Star schema design for entertainment analytics",
    logo: "sql",
    ui: "other",
    stack: ["sql", "etl", "powerbi"],
    tags: ["Data Warehouse", "ETL"],
    summary: "Replace with your actual project data from your local data.ts.",
    highlights: [],
    downloads: [
      { label: "Star Schema", file: "/downloads/ICE_Entertainment_Star_Schema.pdf" },
      { label: "Technical Report", file: "/downloads/ICE_Entertainment_Technical_Report.pdf" },
    ],
  },
  {
    id: "alpine",
    name: "Alpine Peak Snow Resort Simulation",
    tagline: "Monte Carlo simulation for resort capacity planning",
    logo: "chart",
    ui: "other",
    stack: ["excel", "python"],
    tags: ["Simulation", "Optimisation"],
    summary: "Replace with your actual project data from your local data.ts.",
    highlights: [],
    downloads: [
      { label: "Model", file: "/downloads/Alpine_Peak_Snow_Resort_Simulation_Model.xlsx" },
      { label: "Report", file: "/downloads/Alpine_Peak_Snow_Resort_Simulation_Report.pdf" },
    ],
  },
  {
    id: "portfolio-optimisation",
    name: "Investment Portfolio Optimisation",
    tagline: "Linear programming for portfolio allocation",
    logo: "chart",
    ui: "other",
    stack: ["excel", "python"],
    tags: ["Optimisation", "Finance"],
    summary: "Replace with your actual project data from your local data.ts.",
    highlights: [],
    downloads: [
      { label: "Model", file: "/downloads/Investment_Portfolio_Optimisation_Model.xlsx" },
      { label: "Report", file: "/downloads/Investment_Portfolio_Optimisation_Report.pdf" },
    ],
  },
  {
    id: "vicgoods",
    name: "VicGoods Logistics Network",
    tagline: "Network flow optimisation for logistics",
    logo: "etl",
    ui: "other",
    stack: ["excel", "python"],
    tags: ["Optimisation", "Logistics"],
    summary: "Replace with your actual project data from your local data.ts.",
    highlights: [],
    downloads: [
      { label: "Model", file: "/downloads/VicGoods_Logistics_Network_Model.xlsx" },
      { label: "Report", file: "/downloads/VicGoods_Logistics_Network_Report.pptx" },
    ],
  },
];

// ─── Achievements ─────────────────────────────────────────────────────────────

export const ACHIEVEMENTS: Achievement[] = [
  {
    n: "01",
    label: "Replace with actual achievements",
    value: "—",
    desc: "Update this from your local data.ts file.",
  },
];
