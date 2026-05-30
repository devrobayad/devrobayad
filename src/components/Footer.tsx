import React from 'react';
import { Github, Linkedin, Facebook, Mail } from 'lucide-react';
import { SocialLinks, FooterData } from '../types';

interface FooterProps {
  social: SocialLinks | null;
  footer: FooterData | null;
  setActiveTab: (tab: string) => void;
}

export default function Footer({ social, footer, setActiveTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const logoText = footer?.logoText || "devrobayad";
  const copyrightText = footer?.copyrightText || "Robayad Hasan Jam. All rights reserved.";
  const developerText = footer?.developerText || "Web Developer & AI Agent Developer";
  const developerUrlLabel = footer?.developerUrlLabel || "devrobayad.com";
  const developerUrl = footer?.developerUrl || "https://devrobayad.com";

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
  };

  return (
    <footer className="relative mt-24">
      {/* Dynamic gradient top line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#7C3AED] via-[#06B6D4] to-[#EC4899] opacity-75" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo brand */}
          <div 
            onClick={() => handleNavClick('home')}
            className="cursor-pointer hover:brightness-110 transition-all duration-300 flex items-center"
          >
            {footer?.footerLogoImg ? (
              <img 
                src={footer.footerLogoImg} 
                alt="Footer Logo" 
                className="h-10 w-auto object-contain max-w-[180px]" 
                referrerPolicy="no-referrer"
              />
            ) : (
              <span className="font-bold text-2xl tracking-tight bg-gradient-to-r from-[#7C3AED] via-[#06B6D4] to-[#EC4899] bg-clip-text text-transparent">
                {logoText}
              </span>
            )}
          </div>

          {/* Nav links row */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="text-sm font-medium text-[#94A3B8] hover:text-[#06B6D4] transition-colors duration-200"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Social icons */}
          <div className="flex items-center space-x-4">
            {social?.github && (
              <a
                href={social.github}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:border-[#06B6D4] text-[#94A3B8] hover:text-[#06B6D4] hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all duration-350"
              >
                <Github size={18} />
              </a>
            )}
            {social?.linkedin && (
              <a
                href={social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:border-[#7C3AED] text-[#94A3B8] hover:text-[#7C3AED] hover:shadow-[0_0_15px_rgba(124,58,237,0.3)] transition-all duration-350"
              >
                <Linkedin size={18} />
              </a>
            )}
            {social?.facebook && (
              <a
                href={social.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:border-[#EC4899] text-[#94A3B8] hover:text-[#EC4899] hover:shadow-[0_0_15px_rgba(236,72,153,0.3)] transition-all duration-350"
              >
                <Facebook size={18} />
              </a>
            )}
            {social?.email && (
              <a
                href={`mailto:${social.email}`}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:border-white text-[#94A3B8] hover:text-white hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-all duration-350"
              >
                <Mail size={18} />
              </a>
            )}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center text-xs text-[#94A3B8]">
          <p>© {currentYear} {copyrightText}</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 items-center">
            <span>{developerText}</span>
            <a href={developerUrl} target="_blank" rel="noreferrer" className="hover:text-[#06B6D4] transition-colors">{developerUrlLabel}</a>
            <button 
              id="footer-admin-btn"
              onClick={() => handleNavClick('admin')} 
              className="px-2 py-1 rounded bg-white/5 hover:bg-white/10 text-white/50 hover:text-[#06B6D4] border border-white/10 transition-all font-mono"
            >
              🔐 Admin Panel
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
