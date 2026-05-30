import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeTab from './components/HomeTab';
import AboutTab from './components/AboutTab';
import SkillsTab from './components/SkillsTab';
import ProjectsTab from './components/ProjectsTab';
import ServicesTab from './components/ServicesTab';
import ContactTab from './components/ContactTab';
import FaqSection from './components/FaqSection';
import BookingConfirmed from './components/BookingConfirmed';
import AdminPanel from './components/AdminPanel';
import { HeroData, AboutData, Skill, Project, SocialLinks, FooterData, PricingState, Booking, ServiceItem } from './types';
import { Terminal, Cpu, Loader2 } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [preSelectedService, setPreSelectedService] = useState<string>('');
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  // --- PUBLIC CORE DATASETS ---
  const [hero, setHero] = useState<HeroData | null>(null);
  const [about, setAbout] = useState<AboutData | null>(null);
  const [skills, setSkills] = useState<Skill[] | null>(null);
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [services, setServices] = useState<ServiceItem[] | null>(null);
  const [social, setSocial] = useState<SocialLinks | null>(null);
  const [footer, setFooter] = useState<FooterData | null>(null);
  const [pricing, setPricing] = useState<PricingState | null>(null);

  const [globalLoading, setGlobalLoading] = useState<boolean>(true);

  // Initial datasets loader
  const fetchPublicPayloads = async () => {
    try {
      const [rHero, rAbout, rSkills, rProjects, rServices, rSocial, rFooter, rPricing] = await Promise.all([
        fetch('/api/hero').then(res => res.json()),
        fetch('/api/about').then(res => res.json()),
        fetch('/api/skills').then(res => res.json()),
        fetch('/api/projects').then(res => res.json()),
        fetch('/api/services').then(res => res.json()),
        fetch('/api/social').then(res => res.json()),
        fetch('/api/footer').then(res => res.json()),
        fetch('/api/pricing').then(res => res.json())
      ]);

      setHero(rHero);
      setAbout(rAbout);
      setSkills(rSkills);
      setProjects(rProjects);
      setServices(rServices);
      setSocial(rSocial);
      setFooter(rFooter);
      setPricing(rPricing);
      setGlobalLoading(false);
    } catch (error) {
      console.warn("Retrying public endpoint collections...", error);
      // Wait and re-fetch to protect against early server connection lags
      setTimeout(fetchPublicPayloads, 2000);
    }
  };

  useEffect(() => {
    fetchPublicPayloads();
  }, []);

  // Sync tab hash routing to URL hashes to support direct URL navigations (e.g. /#projects, /#admin)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').trim();
      if (hash && ['home', 'about', 'skills', 'projects', 'services', 'contact', 'admin'].includes(hash)) {
        setActiveTab(hash);
        if (!['admin', 'booking-confirmed'].includes(hash)) {
          setTimeout(() => {
            const element = document.getElementById(hash);
            if (element) {
              element.scrollIntoView({ behavior: 'smooth' });
            }
          }, 200);
        }
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    // Initial load
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update URL hash selectively to maintain router references and smooth scroll to section
  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    if (['booking-confirmed', 'admin'].includes(tabId)) {
      window.location.hash = tabId === 'admin' ? '#admin' : '';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.location.hash = tabId === 'home' ? '' : `#${tabId}`;
      setTimeout(() => {
        const element = document.getElementById(tabId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    }
  };

  // Dynamic Scroll Spy to highlight Navbar active elements on manual scroll
  useEffect(() => {
    if (['admin', 'booking-confirmed'].includes(activeTab)) return;

    const sections = ['home', 'about', 'skills', 'projects', 'services', 'faq', 'contact'];
    let timeoutId: any = null;

    const handleScrollSpy = () => {
      // Small debounce
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        const scrollPosition = window.scrollY + 200; // offset for the fixed navbar

        for (const section of sections) {
          const el = document.getElementById(section);
          if (el) {
            const top = el.offsetTop;
            const height = el.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
              if (activeTab !== section) {
                // Update local state without programmatically scrolling again
                setActiveTab(section);
              }
              break;
            }
          }
        }
      }, 30);
    };

    window.addEventListener('scroll', handleScrollSpy);
    return () => {
      window.removeEventListener('scroll', handleScrollSpy);
      clearTimeout(timeoutId);
    };
  }, [activeTab]);

  const handleBookingSuccess = (bookingDetails: Booking) => {
    setConfirmedBooking(bookingDetails);
    handleTabChange('booking-confirmed');
  };

  // ==========================================
  // ⏳ RENDER DYNAMIC SHINY SKELETON LOADERS
  // ==========================================
  if (globalLoading) {
    return (
      <div className="min-h-screen bg-[#0F0F1A] text-slate-250 flex flex-col justify-center items-center p-6 space-y-6">
        
        {/* Animated Cyber Core loader */}
        <div className="relative flex items-center justify-center pointer-events-none">
          <div className="w-16 h-16 rounded-full border-2 border-[#06B6D4]/30 border-t-[#7C3AED] animate-spin" />
          <div className="absolute w-8 h-8 rounded-full bg-[#1A1A2E] flex items-center justify-center">
            <Cpu className="text-[#06B6D4] animate-pulse" size={14} />
          </div>
        </div>

        {/* Skeleton Box layouts */}
        <div className="w-full max-w-xl glass-card rounded-2xl p-6 sm:p-8 space-y-4 shadow-2xl">
          <div className="flex items-center space-x-3 pb-3 border-b border-white/5">
            <Terminal size={16} className="text-[#7C3AED]" />
            <span className="text-xs font-mono tracking-widest text-[#94A3B8] uppercase">devrobayad initialization boot...</span>
          </div>

          <div className="space-y-3">
            {/* Pulsing lines */}
            <div className="h-4.5 bg-white/5 rounded-md animate-pulse w-3/4" />
            <div className="h-3 bg-white/5 rounded-md animate-pulse w-full" />
            <div className="h-3 bg-white/5 rounded-md animate-pulse w-5/6" />
            <div className="h-3 bg-white/5 rounded-md animate-pulse w-2/3" />
          </div>

          <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-[#06B6D4] font-mono justify-center">
            <Loader2 size={13} className="animate-spin" />
            <span>Establishing handshake with datastore indices...</span>
          </div>
        </div>

      </div>
    );
  }

  // ==========================================
  // 💻 RENDER CORE PORTFOLIO APPLICATION
  // ==========================================
  return (
    <div className="min-h-screen bg-[#0F0F1A] text-[#F8FAFC] flex flex-col justify-between">
      
      {/* Dynamic Navigation Header */}
      <Navbar activeTab={activeTab} setActiveTab={handleTabChange} footer={footer} />

      {/* Primary Tab Viewport and shell space */}
      <main className="flex-grow">
        
        {/* Render all landing page sections sequentially if on the main portfolio view */}
        {!['admin', 'booking-confirmed'].includes(activeTab) && (
          <div className="space-y-0">
            <section id="home" className="scroll-mt-20 pt-28">
              <HomeTab hero={hero} about={about} setActiveTab={handleTabChange} />
            </section>

            <section id="about" className="scroll-mt-20 border-t border-white/5 py-12">
              <AboutTab about={about} social={social} />
            </section>

            <section id="skills" className="scroll-mt-20 border-t border-white/5 py-12">
              <SkillsTab skills={skills} />
            </section>

            <section id="projects" className="scroll-mt-20 border-t border-white/5 py-12">
              <ProjectsTab projects={projects} />
            </section>

            <section id="services" className="scroll-mt-20 border-t border-white/5 py-12">
              <ServicesTab 
                services={services || []}
                setActiveTab={handleTabChange} 
                setPreSelectedService={setPreSelectedService} 
              />
            </section>

            <section id="faq" className="scroll-mt-20 border-t border-white/5 py-12">
              <FaqSection faq={pricing?.faq} />
            </section>

            <section id="contact" className="scroll-mt-20 border-t border-white/5 py-12 pb-24">
              <ContactTab 
                social={social} 
                preSelectedService={preSelectedService}
                setPreSelectedService={setPreSelectedService}
                onBookingSuccess={handleBookingSuccess}
              />
            </section>
          </div>
        )}

        {/* Dedicated view for booking success */}
        {activeTab === 'booking-confirmed' && (
          <div className="pt-28">
            <BookingConfirmed 
              booking={confirmedBooking} 
              setActiveTab={handleTabChange} 
            />
          </div>
        )}

        {/* Dedicated view for admin backend CMS */}
        {activeTab === 'admin' && (
          <div className="pt-28">
            <AdminPanel onLogout={() => handleTabChange('home')} />
          </div>
        )}

      </main>

      {/* Dynamic Navigation Footer */}
      <Footer footer={footer} social={social} setActiveTab={handleTabChange} />

      {/* Direct Lock access float in bottom-right corner */}
      <div className="fixed bottom-4 right-4 z-50">
        <button
          id="floating-admin-key-btn"
          onClick={() => handleTabChange(activeTab === 'admin' ? 'home' : 'admin')}
          className="p-3 bg-[#1A1A2E]/80 dev-border rounded-full text-white/40 hover:text-[#06B6D4] hover:scale-115 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] backdrop-blur-md transition-all duration-300"
          title="Terminal Administrative Portal Login / Exit"
        >
          🔑
        </button>
      </div>

    </div>
  );
}
