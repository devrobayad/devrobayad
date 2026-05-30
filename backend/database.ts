import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import {
  utilCleanId,
  utilGenerateId
} from './utils/idGenerator';

// Ensure data folder exists
const DATA_DIR = path.join(process.cwd(), 'backend', 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

import {
  HeroData,
  AboutData,
  Skill,
  Project,
  SocialLinks,
  FooterData,
  ContactMessage,
  PricingState,
  Booking,
  AvailabilitySettings,
  ServiceItem
} from '../src/types';

interface DatabaseSchema {
  hero: HeroData;
  about: AboutData;
  skills: Skill[];
  projects: Project[];
  social: SocialLinks;
  footer?: FooterData; // Optional so old files build/load perfectly
  messages: ContactMessage[];
  pricing: PricingState;
  bookings: Booking[];
  availability: AvailabilitySettings;
  services?: ServiceItem[];
  admin: {
    username: string;
    passwordHash: string;
  };
}

// Generate default admin password hash "secure_password_132"
const DEFAULT_PASSWORD_HASH = bcrypt.hashSync('secure_password_132', 10);

const DEFAULT_DB: DatabaseSchema = {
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
    maxBookingsPerDay: 5,
    customSlots: {}
  },
  admin: {
    username: "robayad",
    passwordHash: DEFAULT_PASSWORD_HASH
  },
  footer: {
    logoText: "devrobayad",
    copyrightText: "Robayad Hasan Jam. All rights reserved.",
    developerText: "Web Developer & AI Agent Developer",
    developerUrlLabel: "devrobayad.com",
    developerUrl: "https://devrobayad.com",
    headerLogoImg: "",
    footerLogoImg: ""
  }
};

export class LocalDB {
  private static initDB() {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(DEFAULT_DB, null, 2), 'utf-8');
    }
  }

  private static read(): DatabaseSchema {
    this.initDB();
    try {
      const data = fs.readFileSync(DB_FILE, 'utf-8');
      return JSON.parse(data);
    } catch {
      return DEFAULT_DB;
    }
  }

  private static write(data: DatabaseSchema) {
    this.initDB();
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  }

  // --- API Methods ---

  public static getHero(): HeroData {
    return this.read().hero;
  }

  public static updateHero(hero: HeroData) {
    const db = this.read();
    db.hero = hero;
    this.write(db);
  }

  public static getAbout(): AboutData {
    return this.read().about;
  }

  public static updateAbout(about: AboutData) {
    const db = this.read();
    db.about = about;
    this.write(db);
  }

  public static getSkills(): Skill[] {
    return this.read().skills;
  }

  public static addSkill(skill: Omit<Skill, 'id'>): Skill {
    const db = this.read();
    const newSkill: Skill = {
      ...skill,
      id: utilGenerateId()
    };
    db.skills.push(newSkill);
    this.write(db);
    return newSkill;
  }

  public static updateSkill(id: string, updated: Partial<Skill>): Skill | null {
    const db = this.read();
    const cleanId = utilCleanId(id);
    const index = db.skills.findIndex(s => utilCleanId(s.id) === cleanId);
    if (index === -1) return null;
    db.skills[index] = { ...db.skills[index], ...updated, id: db.skills[index].id };
    this.write(db);
    return db.skills[index];
  }

  public static deleteSkill(id: string): boolean {
    const db = this.read();
    const cleanId = utilCleanId(id);
    const beforeLength = db.skills.length;
    db.skills = db.skills.filter(s => utilCleanId(s.id) !== cleanId);
    this.write(db);
    return db.skills.length < beforeLength;
  }

  public static getProjects(): Project[] {
    return this.read().projects;
  }

  public static addProject(project: Omit<Project, 'id'>): Project {
    const db = this.read();
    const newProject: Project = {
      ...project,
      id: utilGenerateId()
    };
    db.projects.push(newProject);
    this.write(db);
    return newProject;
  }

  public static updateProject(id: string, updated: Partial<Project>): Project | null {
    const db = this.read();
    const cleanId = utilCleanId(id);
    const index = db.projects.findIndex(p => utilCleanId(p.id) === cleanId);
    if (index === -1) return null;
    db.projects[index] = { ...db.projects[index], ...updated, id: db.projects[index].id };
    this.write(db);
    return db.projects[index];
  }

  public static deleteProject(id: string): boolean {
    const db = this.read();
    const cleanId = utilCleanId(id);
    const beforeLength = db.projects.length;
    db.projects = db.projects.filter(p => utilCleanId(p.id) !== cleanId);
    this.write(db);
    return db.projects.length < beforeLength;
  }

  public static getSocial(): SocialLinks {
    return this.read().social;
  }

  public static updateSocial(social: SocialLinks) {
    const db = this.read();
    db.social = social;
    this.write(db);
  }

  public static getMessages(): ContactMessage[] {
    return this.read().messages;
  }

  public static addMessage(msg: Omit<ContactMessage, 'id' | 'read' | 'createdAt'>): ContactMessage {
    const db = this.read();
    const newMessage: ContactMessage = {
      ...msg,
      id: utilGenerateId(),
      read: false,
      createdAt: new Date().toISOString()
    };
    db.messages.unshift(newMessage); // newest first
    this.write(db);
    return newMessage;
  }

  public static markMessageRead(id: string, read: boolean): ContactMessage | null {
    const db = this.read();
    const cleanId = utilCleanId(id);
    const index = db.messages.findIndex(m => utilCleanId(m.id) === cleanId);
    if (index === -1) return null;
    db.messages[index].read = read;
    this.write(db);
    return db.messages[index];
  }

  public static deleteMessage(id: string): boolean {
    const db = this.read();
    const cleanId = utilCleanId(id);
    const beforeLength = db.messages.length;
    db.messages = db.messages.filter(m => utilCleanId(m.id) !== cleanId);
    this.write(db);
    return db.messages.length < beforeLength;
  }

  public static getPricing(): PricingState {
    return this.read().pricing;
  }

  public static updatePricing(pricing: PricingState) {
    const db = this.read();
    // Maintain ids
    pricing.plans = pricing.plans.map(p => ({
      ...p,
      id: p.id || utilGenerateId()
    }));
    pricing.faq = pricing.faq.map(f => ({
      ...f,
      id: f.id || utilGenerateId()
    }));
    db.pricing = pricing;
    this.write(db);
  }

  public static getBookings(): Booking[] {
    return this.read().bookings;
  }

  public static addBooking(booking: Omit<Booking, 'id' | 'status' | 'createdAt'>): Booking {
    const db = this.read();
    const newBooking: Booking = {
      ...booking,
      id: utilGenerateId(),
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    db.bookings.unshift(newBooking);
    this.write(db);
    return newBooking;
  }

  public static updateBookingStatus(id: string, status: Booking['status']): Booking | null {
    const db = this.read();
    const cleanId = utilCleanId(id);
    const index = db.bookings.findIndex(b => utilCleanId(b.id) === cleanId);
    if (index === -1) return null;
    db.bookings[index].status = status;
    this.write(db);
    return db.bookings[index];
  }

  public static deleteBooking(id: string): boolean {
    const db = this.read();
    const cleanId = utilCleanId(id);
    const beforeLength = db.bookings.length;
    db.bookings = db.bookings.filter(b => utilCleanId(b.id) !== cleanId);
    this.write(db);
    return db.bookings.length < beforeLength;
  }

  public static getAvailabilitySettings(): AvailabilitySettings {
    return this.read().availability;
  }

  public static updateAvailabilitySettings(settings: AvailabilitySettings) {
    const db = this.read();
    db.availability = settings;
    this.write(db);
  }

  public static getFooter(): FooterData {
    const db = this.read();
    if (!db.footer) {
      db.footer = {
        logoText: "devrobayad",
        copyrightText: "Robayad Hasan Jam. All rights reserved.",
        developerText: "Web Developer & AI Agent Developer",
        developerUrlLabel: "devrobayad.com",
        developerUrl: "https://devrobayad.com",
        headerLogoImg: "",
        footerLogoImg: ""
      };
      this.write(db);
    } else {
      let updated = false;
      if (db.footer.headerLogoImg === undefined) {
        db.footer.headerLogoImg = "";
        updated = true;
      }
      if (db.footer.footerLogoImg === undefined) {
        db.footer.footerLogoImg = "";
        updated = true;
      }
      if (updated) {
        this.write(db);
      }
    }
    return db.footer;
  }

  public static updateFooter(footer: FooterData) {
    const db = this.read();
    db.footer = footer;
    this.write(db);
  }

  public static getAdminUser() {
    return this.read().admin;
  }

  public static updateAdminPassword(passwordPlain: string) {
    const db = this.read();
    db.admin.passwordHash = bcrypt.hashSync(passwordPlain, 10);
    this.write(db);
  }

  public static getServices(): ServiceItem[] {
    const db = this.read();
    if (!db.services) {
      db.services = [
        {
          id: "srv-1",
          title: "Fullstack Web Applications",
          desc: "End-to-end web architectures powered by ultra-fast React, Vite bundlers, TypeScript, and elegant Tailwind CSS visual layers. Highly performant, completely responsive, and visually modern.",
          features: [
            "Advanced interactive state management",
            "Mobile-first fluid interactive layouts",
            "Secure backend REST/GraphQL API hooks",
            "Interactive Admin CMS portal controls"
          ],
          icon: "Globe",
          color: "from-[#7C3AED] to-[#06B6D4]",
          badge: "Full-Stack Dev",
          targetConsultation: "Full-Stack Web Dev Consultation"
        },
        {
          id: "srv-2",
          title: "System APIs & Database Engine Architectures",
          desc: "Robust Express / Node.js backend systems designed with deep consideration of transaction concurrency and data normalization to prevent sync conflicts across client databases.",
          features: [
            "Custom RESTful & GraphQL schema modeling",
            "Optimized Postgres, MongoDB, & Firestore index layers",
            "Real-time event streams and WebSockets",
            "Robust JWT & OAuth-based authentication controls"
          ],
          icon: "Database",
          color: "from-[#06B6D4] to-[#EC4899]",
          badge: "Database & APIs",
          targetConsultation: "Database & Backend Design"
        },
        {
          id: "srv-3",
          title: "Workflow Automation & Core Integrations",
          desc: "Intelligent background sync routines, third-party system interactions (Gmail, Sheets, Twilio, Stripe), and automation pipelines that double operational efficiency.",
          features: [
            "Advanced automated event-driven triggers",
            "Google Workspace & Calendar deep pipelines",
            "Automated PDF compiling & asset generation",
            "SaaS payment portal (Stripe) integration"
          ],
          icon: "Zap",
          color: "from-[#EC4899] to-[#7C3AED]",
          badge: "Automations",
          targetConsultation: "Workflow Automation Planning"
        },
        {
          id: "srv-4",
          title: "Interactive Admin Dashboards",
          desc: "Gorgeous analytics dashboards with clear data visualization. Ideal for internal operations, content management, scheduling, or monitoring business telemetry gracefully.",
          features: [
            "High-performance charting (Recharts/D3)",
            "Collapsible sidebar workflows & data tables",
            "Secure real-time update monitors",
            "Dynamic JSON spreadsheet importing/exporting"
          ],
          icon: "Code2",
          color: "from-[#F59E0B] to-[#7C3AED]",
          badge: "Dashboards & CMS",
          targetConsultation: "General Tech Assessment Consultation"
        },
        {
          id: "srv-5",
          title: "Docker Orchestration & Cloud Deployment",
          desc: "Reliable DevOps environments mapped with structured Docker definitions, customized container configurations, and cost-effective serverless environments.",
          features: [
            "Serverless execution (Google Cloud Run / Vercel)",
            "Custom domain mapping with automated SSL certs",
            "CI/CD workflow orchestration",
            "Robust error tracking & telemetry logging setups"
          ],
          icon: "GitBranch",
          color: "from-[#10B981] to-[#06B6D4]",
          badge: "Cloud Run & DevOps",
          targetConsultation: "Cloud Consultation & Setup"
        },
        {
          id: "srv-6",
          title: "Tech Stack Consultation & Performance Audits",
          desc: "Professional architectural review of high-complexity legacy or new applications. Analyze bottlenecks, secure environment structures, and map out scalable plans.",
          features: [
            "Lighthouse optimization & bundle size review",
            "Security validation (headers, CORS, middleware safety)",
            "Strict TypeScript transition plans",
            "Clear step-by-step product milestones maps"
          ],
          icon: "ShieldAlert",
          color: "from-[#EF4444] to-[#F59E0B]",
          badge: "Consultation",
          targetConsultation: "General Tech Assessment Consultation"
        }
      ];
      this.write(db);
    }
    return db.services;
  }

  public static updateServices(services: ServiceItem[]) {
    const db = this.read();
    db.services = services.map(s => ({
      ...s,
      id: s.id || utilGenerateId()
    }));
    this.write(db);
  }
}
