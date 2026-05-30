import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';

const DATA_DIR = path.join(process.cwd(), 'backend', 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

const DEFAULT_PASSWORD_HASH = bcrypt.hashSync('secure_password_132', 10);

const SEED_DATA = {
  hero: {
    heading: "Hi, I'm Robayad Hasan Jam 👋",
    typewriterTexts: ["Web Developer", "AI Agent Developer", "Problem Solver"]
  },
  about: {
    bio: "I am a high-performing Web Developer and AI Agent Developer with a passion for designing scalable cloud-native architectures, interactive user interfaces, and custom agentic workflows. Armed with expertise in modern full-stack web technologies and large language models (LLMs), I build applications that bridge the gap between elegant UI and intelligent automation.",
    highlightCards: [
      { title: "Web Dev", desc: "Crafting beautiful, responsive, and performance-optimized React & Node.js web applications.", icon: "Code2" },
      { title: "AI Agents", desc: "Designing multi-agent systems, workflows, and tools powered by models like Gemini.", icon: "Sparkles" },
      { title: "Problem Solving", desc: "Structuring clean algorithms, robust APIs, and scalable full-stack engines.", icon: "Brain" },
      { title: "Learning", desc: "Constantly researching the cutting edge of web frameworks, AI APIs, and developer tools.", icon: "BookOpen" }
    ]
  },
  skills: [
    { id: "s1", name: "React / Vite / JSX", category: "Frontend", icon: "Flame" },
    { id: "s2", name: "Tailwind CSS v4 & CSS3", category: "Frontend", icon: "Palette" },
    { id: "s3", name: "TypeScript & EsNext", category: "Frontend", icon: "FileCode" },
    { id: "s4", name: "Framer Motion Animations", category: "Frontend", icon: "Activity" },
    { id: "s5", name: "Node.js & Express.js", category: "Backend", icon: "Server" },
    { id: "s6", name: "RESTful APIs & Routing", category: "Backend", icon: "Cpu" },
    { id: "s7", name: "Database & JSON Engs", category: "Backend", icon: "Database" },
    { id: "s8", name: "JWT Auths & Cryptography", category: "Backend", icon: "ShieldCheck" },
    { id: "s9", name: "Gemini Pro & Flash", category: "AI & Agents", icon: "Sparkles" },
    { id: "s10", name: "LangChain & AI Workflows", category: "AI & Agents", icon: "Boxes" },
    { id: "s11", name: "Multi-Agent System Design", category: "AI & Agents", icon: "Workflow" },
    { id: "s12", name: "Git & GitHub Integrations", category: "Tools", icon: "Github" },
    { id: "s13", name: "Docker & Cloud Containers", category: "Tools", icon: "Container" },
    { id: "s14", name: "Vercel & Cloud Run", category: "Tools", icon: "Cloud" }
  ],
  projects: [
    {
      id: "p1",
      title: "SmartAgent CRM Platform",
      desc: "An AI-powered client relationship manager that parses incoming user inquiries, auto-categorizes subjects, and drafts precise smart replies.",
      techTags: ["React", "Express", "Gemini API", "Tailwind CSS"],
      thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
      liveUrl: "https://smartagent.devrobayad.com",
      githubUrl: "https://github.com/robayad/smartagent-crm",
      status: "Active"
    },
    {
      id: "p2",
      title: "AgileSprint Calendar Pro",
      desc: "Responsive workspace scheduling app with real-time slot bookings, availability buffers, and Google Calendar ics synchronizations.",
      techTags: ["TypeScript", "Vite", "Node.js", "Express"],
      thumbnail: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80",
      liveUrl: "https://agilecal.devrobayad.com",
      githubUrl: "",
      status: "Coming Soon"
    },
    {
      id: "p3",
      title: "Glassy Dashboard UI kit",
      desc: "A sleek, highly custom interactive dashboards styled with Tailwind CSS glassmorphic cards and dynamic charts.",
      techTags: ["React", "Tailwind CSS", "Recharts", "Framer Motion"],
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      liveUrl: "https://glassy.devrobayad.com",
      githubUrl: "https://github.com/robayad/glassy-dashboard",
      status: "Active"
    }
  ],
  social: {
    github: "https://github.com/robayad",
    linkedin: "https://linkedin.com/in/robayad",
    facebook: "https://facebook.com/robayad",
    email: "robayed.info@gmail.com"
  },
  messages: [],
  pricing: {
    plans: [
      {
        id: "plan1",
        name: "Basic Plan",
        monthlyPrice: 29,
        annualPrice: 250,
        badgeLabel: "Web Presence",
        colorTheme: "cyan",
        features: ["1 Custom Landing Page", "Responsive Layouts", "3 Months Muted Support", "Self-Hosted Deployment Assistance"],
        ctaLabel: "Get Started",
        ctaLink: "booking",
        active: true
      },
      {
        id: "plan2",
        name: "Pro Plan",
        monthlyPrice: 89,
        annualPrice: 790,
        badgeLabel: "Most Popular",
        colorTheme: "purple",
        features: ["Full-Stack App Development", "Multi-Agent System Integrations", "Interactive Admin Dashboards", "12 Months Dedicated Support", "Free Docker + Cloud Run Deployment"],
        ctaLabel: "Get Started",
        ctaLink: "booking",
        active: true
      },
      {
        id: "plan3",
        name: "Enterprise Plan",
        monthlyPrice: "Custom",
        annualPrice: "Custom",
        badgeLabel: "Enterprise Scaling",
        colorTheme: "pink",
        features: ["Custom LLM Workflows", "Secure Microservice Architectures", "Unlimited Scale Workflows", "SLA & 24/7 Priority Support Desk"],
        ctaLabel: "Contact Me",
        ctaLink: "contact",
        active: true
      }
    ],
    annualEnabled: true,
    faq: [
      { id: "f1", question: "Do you offer post-deployment maintenance?", answer: "Yes, all Pro and Enterprise projects include complimentary technical support and feature scaling services, up to 12 months." },
      { id: "f2", question: "Can we integrate custom AI agents into our existing systems?", answer: "Absolutely. I design standalone API modules that easily hook into your legacy systems to execute smart tasks like lead scoring, email drafting, or report summarizations." },
      { id: "f3", question: "What is your typical turnaround time?", answer: "Small projects are delivered in 1-2 weeks. Complex full-stack suites and custom automated agent flows take 3-6 weeks, with incremental milestones." }
    ]
  },
  bookings: [],
  availability: {
    weeklySchedule: {
      monday: { active: true, start: "09:00", end: "17:00" },
      tuesday: { active: true, start: "09:00", end: "17:00" },
      wednesday: { active: true, start: "09:00", end: "17:00" },
      thursday: { active: true, start: "09:00", end: "17:00" },
      friday: { active: true, start: "09:00", end: "17:00" },
      saturday: { active: false, start: "10:00", end: "14:00" },
      sunday: { active: false, start: "10:00", end: "14:00" }
    },
    slotDuration: 30,
    bufferTime: 15,
    blockedDates: ["2026-06-25"],
    services: [
      "Full-Stack Web Dev Consultation",
      "AI Agent & LLM Workflow Integration",
      "Codebase Review & Optimization",
      "General Tech Assessment Consultation"
    ],
    maxBookingsPerDay: 5
  },
  admin: {
    username: "robayad",
    passwordHash: DEFAULT_PASSWORD_HASH
  }
};

function seed() {
  console.log('Seeding portfolio Database...');
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_FILE, JSON.stringify(SEED_DATA, null, 2), 'utf-8');
  console.log('✅ Portfolios populated with default seed user robayad / secure_password_132');
}

seed();
