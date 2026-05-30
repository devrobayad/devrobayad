import React from 'react';
import { ExternalLink, Github, Sparkles, FolderCode } from 'lucide-react';
import { Project } from '../types';

interface ProjectsTabProps {
  projects: Project[] | null;
}

export default function ProjectsTab({ projects }: ProjectsTabProps) {
  const fallbackProjects: Project[] = [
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
  ];

  const activeProjects = projects && projects.length > 0 ? projects : fallbackProjects;

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      
      {/* Page Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
          Featured <span className="bg-gradient-to-r from-[#EC4899] to-[#7C3AED] bg-clip-text text-transparent">Projects</span>
        </h2>
        <div className="h-1 w-20 bg-gradient-to-r from-[#EC4899] to-[#7C3AED] mx-auto rounded-full" />
        <p className="text-[#94A3B8] max-w-xl mx-auto mt-4 text-sm sm:text-base font-normal">
          A showcase of engineered applications, specialized system integrations, and open-source packages.
        </p>
      </div>

      {/* Grid of project cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {activeProjects.map((project) => {
          const isComingSoon = project.status === 'Coming Soon' || !project.liveUrl;

          return (
            <div
              key={project.id}
              className="glass-card rounded-2xl overflow-hidden border border-white/5 flex flex-col group transition-all duration-300 hover:-translate-y-2 hover:border-[#7C3AED]/35 hover:shadow-[0_10px_30px_rgba(124,58,237,0.15)] h-full"
            >
              {/* Thumbnail header */}
              <div className="relative aspect-video w-full overflow-hidden bg-slate-900 select-none">
                {isComingSoon && (
                  <div className="absolute top-3 right-3 z-10 font-bold font-mono text-[10px] tracking-wider uppercase px-2.5 py-1 rounded bg-[#EC4899] text-white shadow-md animate-pulse">
                    Coming Soon
                  </div>
                )}
                <img
                  src={project.thumbnail || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80"}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-106 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F1A] via-transparent to-transparent opacity-60" />
              </div>

              {/* Card body */}
              <div className="p-6 flex flex-col flex-grow space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#06B6D4] transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed line-clamp-3">
                    {project.desc}
                  </p>
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.techTags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-semibold font-mono bg-white/5 border border-white/10 px-2 py-0.5 rounded text-white group-hover:text-[#06B6D4] transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Card footer CTAs */}
                <div className="flex items-center gap-4 pt-4 mt-auto border-t border-white/5">
                  {!isComingSoon ? (
                    <>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] hover:brightness-115 flex items-center gap-1.5 transition shadow"
                      >
                        <ExternalLink size={13} />
                        Live Demo
                      </a>
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-4 py-2 rounded-lg text-xs font-semibold text-[#94A3B8] hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 flex items-center gap-1.5 transition"
                        >
                          <Github size={13} />
                          Source Code
                        </a>
                      ) : (
                        <span className="text-[11px] font-semibold font-mono text-[#555] select-none flex items-center gap-1">
                          <FolderCode size={12} />
                          Internal Repo
                        </span>
                      )}
                    </>
                  ) : (
                    <div className="flex items-center gap-1 text-xs text-[#94A3B8]/60 font-medium select-none italic">
                      <Sparkles size={12} className="text-[#EC4899] animate-pulse" />
                      In development pipeline
                    </div>
                  )}
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
