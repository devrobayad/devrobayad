import React, { useState, useEffect } from 'react';
import { 
  Lock, User, LayoutDashboard, Sparkles, UserCheck, Flame, FolderGit, 
  Camera, Globe, Mail, DollarSign, CalendarCheck, Clock, LogOut, 
  Plus, Trash2, Edit2, CheckCircle2, XCircle, Eye, EyeOff, Loader2, FileText, Upload, HelpCircle,
  Calendar
} from 'lucide-react';
import { 
  HeroData, AboutData, Skill, Project, SocialLinks, FooterData, ContactMessage, 
  PricingState, PricingPlan, FAQItem, Booking, AvailabilitySettings, ServiceItem 
} from '../types';

interface AdminPanelProps {
  onLogout?: () => void;
}

export default function AdminPanel({ onLogout }: AdminPanelProps) {
  // --- AUTH STATES ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // --- CMS WORKSPACE SELECTED SECTIONS ---
  const [activeSection, setActiveSection] = useState<'hero' | 'about' | 'skills' | 'projects' | 'services' | 'photo' | 'social' | 'messages' | 'cv' | 'pricing' | 'bookings' | 'availability' | 'footer'>('hero');

  // --- CMS DATASETS STATES ---
  const [hero, setHero] = useState<HeroData>({ heading: '', typewriterTexts: [] });
  const [about, setAbout] = useState<AboutData>({ bio: '', highlightCards: [] });
  const [skills, setSkills] = useState<Skill[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [social, setSocial] = useState<SocialLinks>({ github: '', linkedin: '', facebook: '', email: '' });
  const [footer, setFooter] = useState<FooterData>({ logoText: '', copyrightText: '', developerText: '', developerUrlLabel: '', developerUrl: '' });
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [pricing, setPricing] = useState<PricingState>({ plans: [], annualEnabled: true, faq: [] });
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [availability, setAvailability] = useState<AvailabilitySettings | null>(null);

  // --- BADGE COUNTS ---
  const [unreadMsgCount, setUnreadMsgCount] = useState(0);
  const [pendingBookingCount, setPendingBookingCount] = useState(0);

  // --- EDITORS ACTION MODALS OR TEMP INPUT STATES ---
  const [toast, setToast] = useState<{ status: 'success' | 'err'; text: string } | null>(null);
  
  // Skill creation inputs
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCat, setNewSkillCat] = useState<Skill['category']>('Frontend');
  const [newSkillIcon, setNewSkillIcon] = useState('Flame');

  // Project creation inputs
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjDesc, setNewProjDesc] = useState('');
  const [newProjTags, setNewProjTags] = useState('');
  const [newProjLink, setNewProjLink] = useState('');
  const [newProjGit, setNewProjGit] = useState('');
  const [newProjThumb, setNewProjThumb] = useState('');
  const [newProjStatus, setNewProjStatus] = useState<'Active' | 'Coming Soon'>('Active');

  // FAQ item inputs
  const [newFaqQuest, setNewFaqQuest] = useState('');
  const [newFaqAnswer, setNewFaqAnswer] = useState('');

  // Availability temporary buffers
  const [newBlockedDate, setNewBlockedDate] = useState('');
  const [newService, setNewService] = useState('');
  const [customSlotDate, setCustomSlotDate] = useState('');
  const [customSlotTime, setCustomSlotTime] = useState('');

  // File upload selectors
  const [photoProgress, setPhotoProgress] = useState(false);
  const [cvProgress, setCvProgress] = useState(false);
  const [headerLogoProgress, setHeaderLogoProgress] = useState(false);
  const [footerLogoProgress, setFooterLogoProgress] = useState(false);
  const [projectImageProgress, setProjectImageProgress] = useState(false);

  // Services form buffers
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [srvTitle, setSrvTitle] = useState('');
  const [srvDesc, setSrvDesc] = useState('');
  const [srvBadge, setSrvBadge] = useState('');
  const [srvConsultation, setSrvConsultation] = useState('');
  const [srvIcon, setSrvIcon] = useState('Globe');
  const [srvColor, setSrvColor] = useState('from-[#7C3AED] to-[#06B6D4]');
  const [srvFeaturesText, setSrvFeaturesText] = useState('');

  // Verification on mount
  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (token) {
      fetch('/api/admin/verify', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      .then(res => res.json())
      .then(data => {
        if (data.valid) {
          setIsLoggedIn(true);
          loadCMSData();
        } else {
          localStorage.removeItem('admin_token');
        }
      })
      .catch(() => {
        localStorage.removeItem('admin_token');
      });
    }
  }, []);

  const triggerToast = (text: string, status: 'success' | 'err' = 'success') => {
    setToast({ text, status });
    setTimeout(() => setToast(null), 4000);
  };

  // --- API RETRIEVAL LOADER ---
  const loadCMSData = async () => {
    const token = localStorage.getItem('admin_token');
    if (!token) return;

    const headers = { 'Authorization': `Bearer ${token}` };

    try {
      // Fetch datasets in parallel
      const [rHero, rAbout, rSkills, rProjects, rServices, rSocial, rFooter, rMessages, rPricing, rBookings, rAvail] = await Promise.all([
        fetch('/api/hero').then(r => r.json()),
        fetch('/api/about').then(r => r.json()),
        fetch('/api/skills').then(r => r.json()),
        fetch('/api/projects').then(r => r.json()),
        fetch('/api/services').then(r => r.json()),
        fetch('/api/social').then(r => r.json()),
        fetch('/api/footer').then(r => r.json()),
        fetch('/api/messages', { headers }).then(r => r.json()),
        fetch('/api/pricing').then(r => r.json()),
        fetch('/api/bookings', { headers }).then(r => r.json()),
        fetch('/api/availability/settings', { headers }).then(r => r.json())
      ]);

      setHero(rHero);
      setAbout(rAbout);
      setSkills(rSkills);
      setProjects(rProjects);
      setServices(rServices || []);
      setSocial(rSocial);
      setFooter(rFooter);
      setMessages(rMessages);
      setPricing(rPricing);
      setBookings(rBookings);
      setAvailability(rAvail);

      // Counts counters
      setUnreadMsgCount(rMessages.filter((m: any) => !m.read).length);
      setPendingBookingCount(rBookings.filter((b: any) => b.status === 'Pending').length);

    } catch (err) {
      console.error("Error loading admin portfolio datasets:", err);
    }
  };

  // --- SECURE LOGIN ACTIONS ---
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) return;

    setLoginLoading(true);
    setLoginError(null);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();
      setLoginLoading(false);

      if (res.ok && data.token) {
        localStorage.setItem('admin_token', data.token);
        setIsLoggedIn(true);
        loadCMSData();
        triggerToast("Login verified! Welcome back, Admin.");
      } else {
        setLoginError(data.error || 'Authentication rejected. Unauthorized.');
      }
    } catch {
      setLoginLoading(false);
      setLoginError('Server connection lost. Try again later.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    setIsLoggedIn(false);
    if (onLogout) onLogout();
  };

  // ==========================================
  // 💾 SECTION CMS UPDATE HANDLERS (JWT protected routes)
  // ==========================================

  const apiPUT = async (endpoint: string, payload: any) => {
    const token = localStorage.getItem('admin_token');
    try {
      const res = await fetch(endpoint, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok) {
        triggerToast("Settings saved successfully.");
        loadCMSData(); // Refresh datasets
      } else {
        triggerToast(data.error || "Save rejected.", 'err');
      }
    } catch {
      triggerToast("Connection error.", 'err');
    }
  };

  // Save Hero (1)
  const handleSaveHero = () => {
    apiPUT('/api/hero', hero);
  };

  // Save About Me Bio (2)
  const handleSaveAbout = () => {
    apiPUT('/api/about', about);
  };

  // Save Footer Customize Settings
  const handleSaveFooter = () => {
    apiPUT('/api/footer', footer);
  };

  // --- SERVICES CRUD HANDLERS ---
  const handleSaveServiceForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!srvTitle || !srvDesc) {
      triggerToast("Please provide service title and description.", "err");
      return;
    }

    const featuresArray = srvFeaturesText.split('\n').map(t => t.trim()).filter(Boolean);

    let updatedServices: ServiceItem[] = [];

    if (editingServiceId) {
      // Edit mode
      updatedServices = services.map(s => s.id === editingServiceId ? {
        ...s,
        title: srvTitle,
        desc: srvDesc,
        badge: srvBadge,
        targetConsultation: srvConsultation,
        icon: srvIcon,
        color: srvColor,
        features: featuresArray
      } : s);
      triggerToast("Service edited locally. Make sure to click save to write to DB.");
    } else {
      // Create mode
      const newServiceItem: ServiceItem = {
        id: 'srv-custom-' + Math.random().toString(36).substr(2, 9),
        title: srvTitle,
        desc: srvDesc,
        badge: srvBadge,
        targetConsultation: srvConsultation,
        icon: srvIcon,
        color: srvColor,
        features: featuresArray
      };
      updatedServices = [...services, newServiceItem];
      triggerToast("New service added locally. Make sure to click save to write to DB.");
    }

    setServices(updatedServices);
    handleResetServiceForm();
  };

  const handleEditServiceSelect = (service: ServiceItem) => {
    setEditingServiceId(service.id);
    setSrvTitle(service.title);
    setSrvDesc(service.desc);
    setSrvBadge(service.badge || '');
    setSrvConsultation(service.targetConsultation || '');
    setSrvIcon(service.icon || 'Globe');
    setSrvColor(service.color || 'from-[#7C3AED] to-[#06B6D4]');
    setSrvFeaturesText(service.features ? service.features.join('\n') : '');
  };

  const handleDeleteService = (id: string) => {
    const updated = services.filter(s => s.id !== id);
    setServices(updated);
    triggerToast("Service removed locally. Click save to write to DB.");
    if (editingServiceId === id) {
      handleResetServiceForm();
    }
  };

  const handleResetServiceForm = () => {
    setEditingServiceId(null);
    setSrvTitle('');
    setSrvDesc('');
    setSrvBadge('');
    setSrvConsultation('');
    setSrvIcon('Globe');
    setSrvColor('from-[#7C3AED] to-[#06B6D4]');
    setSrvFeaturesText('');
  };

  const handleMoveService = (index: number, direction: 'up' | 'down') => {
    const nextIndex = direction === 'up' ? index - 1 : index + 1;
    if (nextIndex < 0 || nextIndex >= services.length) return;

    const list = [...services];
    const [moved] = list.splice(index, 1);
    list.splice(nextIndex, 0, moved);
    setServices(list);
    triggerToast("Services re-ordered locally. Click save to write to DB.");
  };

  const handleSaveServicesToDB = () => {
    apiPUT('/api/services', services);
  };

  // Skills Management (3)
  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName) return;

    const token = localStorage.getItem('admin_token');
    const res = await fetch('/api/skills', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ name: newSkillName, category: newSkillCat, icon: newSkillIcon })
    });

    if (res.ok) {
      triggerToast("Skill added.");
      setNewSkillName('');
      loadCMSData();
    } else {
      triggerToast("Add skill failed", 'err');
    }
  };

  const handleDeleteSkill = async (id: string) => {
    const token = localStorage.getItem('admin_token');
    const res = await fetch(`/api/skills/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (res.ok) {
      triggerToast("Skill deleted.");
      loadCMSData();
    }
  };

  // Project Management (4)
  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjTitle || !newProjDesc) return;

    const tags = newProjTags.split(',').map(t => t.trim()).filter(Boolean);
    const token = localStorage.getItem('admin_token');

    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        title: newProjTitle,
        desc: newProjDesc,
        techTags: tags,
        liveUrl: newProjLink,
        githubUrl: newProjGit,
        thumbnail: newProjThumb,
        status: newProjStatus
      })
    });

    if (res.ok) {
      triggerToast("Project added.");
      setNewProjTitle('');
      setNewProjDesc('');
      setNewProjTags('');
      setNewProjLink('');
      setNewProjGit('');
      setNewProjThumb('');
      loadCMSData();
    } else {
      triggerToast("Failed to add project", 'err');
    }
  };

  const handleDeleteProject = async (id: string) => {
    const token = localStorage.getItem('admin_token');
    const res = await fetch(`/api/projects/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (res.ok) {
      triggerToast("Project removed.");
      loadCMSData();
    }
  };

  // Save Social (6)
  const handleSaveSocial = () => {
    apiPUT('/api/social', social);
  };

  // File Uploads: Photo (5)
  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPhotoProgress(true);
    const fd = new FormData();
    fd.append('profilePhoto', file);

    const token = localStorage.getItem('admin_token');
    try {
      const res = await fetch('/api/profile-photo', {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` },
        body: fd
      });
      const data = await res.json();
      setPhotoProgress(false);
      if (res.ok) {
        triggerToast("Profile photo uploaded correctly.");
        loadCMSData();
      } else {
        triggerToast(data.error || "File upload error.", 'err');
      }
    } catch {
      setPhotoProgress(false);
      triggerToast("Upload interrupted.", 'err');
    }
  };

  // File Uploads: CV (8)
  const handleCvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setCvProgress(true);
    const fd = new FormData();
    fd.append('cv', file);

    const token = localStorage.getItem('admin_token');
    try {
      const res = await fetch('/api/cv', {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` },
        body: fd
      });
      const data = await res.json();
      setCvProgress(false);
      if (res.ok) {
        triggerToast("CV PDF saved successfully on the server.");
        loadCMSData();
      } else {
        triggerToast(data.error || "Must be PDF only.", 'err');
      }
    } catch {
      setCvProgress(false);
      triggerToast("Upload failure.", 'err');
    }
  };

  // File Uploads: Header Logo
  const handleHeaderLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setHeaderLogoProgress(true);
    const fd = new FormData();
    fd.append('headerLogo', file);

    const token = localStorage.getItem('admin_token');
    try {
      const res = await fetch('/api/header-logo', {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` },
        body: fd
      });
      const data = await res.json();
      setHeaderLogoProgress(false);
      if (res.ok) {
        triggerToast("Header logo image uploaded.");
        if (data.footer) {
          setFooter(data.footer);
        } else if (data.filePath) {
          setFooter(prev => ({ ...prev, headerLogoImg: data.filePath }));
        }
      } else {
        triggerToast(data.error || "Logo upload failed.", 'err');
      }
    } catch {
      setHeaderLogoProgress(false);
      triggerToast("Upload interrupted.", 'err');
    }
  };

  // File Uploads: Footer Logo
  const handleFooterLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFooterLogoProgress(true);
    const fd = new FormData();
    fd.append('footerLogo', file);

    const token = localStorage.getItem('admin_token');
    try {
      const res = await fetch('/api/footer-logo', {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` },
        body: fd
      });
      const data = await res.json();
      setFooterLogoProgress(false);
      if (res.ok) {
        triggerToast("Footer logo image uploaded.");
        if (data.footer) {
          setFooter(data.footer);
        } else if (data.filePath) {
          setFooter(prev => ({ ...prev, footerLogoImg: data.filePath }));
        }
      } else {
        triggerToast(data.error || "Logo upload failed.", 'err');
      }
    } catch {
      setFooterLogoProgress(false);
      triggerToast("Upload interrupted.", 'err');
    }
  };

  // File Uploads: Project Cover Image
  const handleProjectImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setProjectImageProgress(true);
    const fd = new FormData();
    fd.append('projectImage', file);

    const token = localStorage.getItem('admin_token');
    try {
      const res = await fetch('/api/projects/upload', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: fd
      });
      const data = await res.json();
      setProjectImageProgress(false);
      if (res.ok && data.filePath) {
        triggerToast("Project cover image uploaded successfully.");
        setNewProjThumb(data.filePath);
      } else {
        triggerToast(data.error || "Image upload failed.", 'err');
      }
    } catch {
      setProjectImageProgress(false);
      triggerToast("Upload interrupted.", 'err');
    }
  };

  // Contact Messages mark read/delete (7)
  const handleToggleMessageRead = async (id: string, readState: boolean) => {
    const token = localStorage.getItem('admin_token');
    const res = await fetch(`/api/messages/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ read: readState })
    });
    if (res.ok) {
      loadCMSData();
    }
  };

  const handleDeleteMessage = async (id: string) => {
    const token = localStorage.getItem('admin_token');
    const res = await fetch(`/api/messages/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (res.ok) {
      triggerToast("Inquiry deleted from inbox.");
      loadCMSData();
    }
  };

  // Meeting Bookings (10)
  const handleUpdateBookingStatus = async (id: string, status: Booking['status']) => {
    const token = localStorage.getItem('admin_token');
    const res = await fetch(`/api/bookings/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ status })
    });
    if (res.ok) {
      triggerToast(`Booking marked ${status}. Emails dispatched.`);
      loadCMSData();
    } else {
      triggerToast("Update rejected.", 'err');
    }
  };

  const handleDeleteBooking = async (id: string) => {
    const token = localStorage.getItem('admin_token');
    const res = await fetch(`/api/bookings/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (res.ok) {
      triggerToast("Booking removed.");
      loadCMSData();
    }
  };

  // Pricing plans updates (9)
  const handleUpdatePlanPrice = (pIdx: number, field: 'monthlyPrice' | 'annualPrice' | 'name' | 'badgeLabel' | 'colorTheme', val: any) => {
    const updatedPlans = [...pricing.plans];
    updatedPlans[pIdx] = {
      ...updatedPlans[pIdx],
      [field]: val
    };
    setPricing({ ...pricing, plans: updatedPlans });
  };

  const handleUpdatePlanFeature = (pIdx: number, featIdx: number, val: string) => {
    const updatedPlans = [...pricing.plans];
    const feats = [...updatedPlans[pIdx].features];
    feats[featIdx] = val;
    updatedPlans[pIdx] = { ...updatedPlans[pIdx], features: feats };
    setPricing({ ...pricing, plans: updatedPlans });
  };

  const handleAddPlanFeature = (pIdx: number) => {
    const updatedPlans = [...pricing.plans];
    const feats = [...updatedPlans[pIdx].features, 'New feature detail items'];
    updatedPlans[pIdx] = { ...updatedPlans[pIdx], features: feats };
    setPricing({ ...pricing, plans: updatedPlans });
  };

  const handleDeletePlanFeature = (pIdx: number, featIdx: number) => {
    const updatedPlans = [...pricing.plans];
    const feats = updatedPlans[pIdx].features.filter((_, idx) => idx !== featIdx);
    updatedPlans[pIdx] = { ...updatedPlans[pIdx], features: feats };
    setPricing({ ...pricing, plans: updatedPlans });
  };

  const handleAddPricingFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFaqQuest || !newFaqAnswer) return;

    const newItem: FAQItem = {
      id: Math.random().toString(36).substring(7),
      question: newFaqQuest,
      answer: newFaqAnswer
    };

    setPricing({
      ...pricing,
      faq: [...pricing.faq, newItem]
    });
    setNewFaqQuest('');
    setNewFaqAnswer('');
  };

  const handleDeletePricingFaq = (faqId: string) => {
    setPricing({
      ...pricing,
      faq: pricing.faq.filter(f => f.id !== faqId)
    });
  };

  const handleSavePricingPlans = () => {
    apiPUT('/api/pricing', pricing);
  };

  // Availability Updates (11)
  const handleToggleDayActive = (day: string) => {
    if (!availability) return;
    const ws = { ...availability.weeklySchedule };
    const dayName = day as keyof typeof ws;
    ws[dayName] = {
      ...ws[dayName],
      active: !ws[dayName].active
    };
    setAvailability({ ...availability, weeklySchedule: ws });
  };

  const handleUpdateDayTimes = (day: string, field: 'start' | 'end', val: string) => {
    if (!availability) return;
    const ws = { ...availability.weeklySchedule };
    const dayName = day as keyof typeof ws;
    ws[dayName] = {
      ...ws[dayName],
      [field]: val
    };
    setAvailability({ ...availability, weeklySchedule: ws });
  };

  const handleAddBlockedDate = () => {
    if (!availability || !newBlockedDate) return;
    if (availability.blockedDates.includes(newBlockedDate)) return;

    setAvailability({
      ...availability,
      blockedDates: [...availability.blockedDates, newBlockedDate]
    });
    setNewBlockedDate('');
  };

  const handleRemoveBlockedDate = (date: string) => {
    if (!availability) return;
    setAvailability({
      ...availability,
      blockedDates: availability.blockedDates.filter(d => d !== date)
    });
  };

  const handleAddServicesOpt = () => {
    if (!availability || !newService) return;
    if (availability.services.includes(newService)) return;

    setAvailability({
      ...availability,
      services: [...availability.services, newService]
    });
    setNewService('');
  };

  const handleRemoveServicesOpt = (service: string) => {
    if (!availability) return;
    setAvailability({
      ...availability,
      services: availability.services.filter(s => s !== service)
    });
  };

  const handleAddCustomSlot = () => {
    if (!availability || !customSlotDate || !customSlotTime) return;
    
    const currentCustomSlots = availability.customSlots || {};
    const existingDateSlots = currentCustomSlots[customSlotDate] || [];
    
    if (existingDateSlots.includes(customSlotTime)) return;
    
    const updatedDateSlots = [...existingDateSlots, customSlotTime].sort((a, b) => a.localeCompare(b));
    
    setAvailability({
      ...availability,
      customSlots: {
        ...currentCustomSlots,
        [customSlotDate]: updatedDateSlots
      }
    });

    setCustomSlotTime('');
  };

  const handleRemoveCustomSlot = (dateStr: string, timeStr: string) => {
    if (!availability) return;
    const currentCustomSlots = availability.customSlots || {};
    const existingDateSlots = currentCustomSlots[dateStr] || [];
    
    const updatedDateSlots = existingDateSlots.filter(t => t !== timeStr);
    const updatedCustomSlots = { ...currentCustomSlots };
    
    if (updatedDateSlots.length === 0) {
      delete updatedCustomSlots[dateStr];
    } else {
      updatedCustomSlots[dateStr] = updatedDateSlots;
    }
    
    setAvailability({
      ...availability,
      customSlots: updatedCustomSlots
    });
  };

  const handleDeleteCustomDate = (dateStr: string) => {
    if (!availability) return;
    const currentCustomSlots = availability.customSlots || {};
    const updatedCustomSlots = { ...currentCustomSlots };
    delete updatedCustomSlots[dateStr];
    
    setAvailability({
      ...availability,
      customSlots: updatedCustomSlots
    });
  };

  const handleSaveAvailabilitySettings = () => {
    if (!availability) return;
    apiPUT('/api/availability/settings', availability);
  };


  // ==========================================
  // 🔐 RENDERS SECURED LOGIN PANEL
  // ==========================================
  if (!isLoggedIn) {
    return (
      <div className="relative min-h-[75vh] flex items-center justify-center py-16 px-4">
        {/* Glowing Background Blob */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#7C3AED]/20 blur-3xl pointer-events-none" />

        <div className="relative w-full max-w-md glass-card border border-white/5 bg-[#1a1a2e]/80 rounded-3xl p-8 sm:p-10 shadow-2xl">
          <div className="flex flex-col items-center text-center space-y-3 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#7C3AED] via-[#06B6D4] to-[#EC4899] text-white flex items-center justify-center shadow-lg">
              <Lock size={22} />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">devrobayad</h2>
            <p className="text-xs text-[#06B6D4] font-mono select-none uppercase tracking-widest font-semibold">
              Worskhops Crypt Auth
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wider block">Username</label>
              <div className="relative flex items-center">
                <span className="absolute left-4 text-[#94A3B8]">
                  <User size={16} />
                </span>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="robayad"
                  className="w-full bg-[#0F0F1A]/90 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-white focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-wider block">Password</label>
              <div className="relative flex items-center">
                <span className="absolute left-4 text-[#94A3B8]">
                  <Lock size={16} />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-[#0F0F1A]/90 border border-white/10 rounded-xl pl-11 pr-12 py-3 text-sm text-white focus:border-[#7C3AED] focus:outline-none focus:ring-1 focus:ring-[#7C3AED] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 text-[#94A3B8] hover:text-white"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center gap-2">
                <XCircle size={15} />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full py-3.5 rounded-xl font-bold bg-gradient-to-r from-[#7C3AED] via-[#06B6D4] to-[#EC4899] hover:brightness-110 text-white shadow-xl transition-all duration-300 disabled:opacity-40 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {loginLoading && <Loader2 size={16} className="animate-spin" />}
              {loginLoading ? 'Authenticating Key...' : 'Verify Crypt Access'}
            </button>
          </form>

          <p className="mt-6 text-center text-[10px] text-[#94A3B8] leading-relaxed">
            Authorized administrator access keys required only. Rates limits are enforced (max 5 consecutive failures).
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // 💻 RENDER CMS ADMINISTRATIVE DASHBOARD
  // ==========================================
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 select-text">
      
      {/* Toast notifications panel */}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 p-4 rounded-xl shadow-2xl flex items-center gap-2 text-sm border font-medium ${
          toast.status === 'success' 
            ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 shadow-emerald-500/5' 
            : 'bg-rose-500/10 border-rose-500/20 text-rose-450 shadow-rose-500/5'
        }`}>
          {toast.status === 'success' ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
          <span>{toast.text}</span>
        </div>
      )}

      {/* Control center header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-white/5 pb-6 mb-8 select-none">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#7C3AED]/20 border border-[#7C3AED]/30 text-[#7C3AED] flex items-center justify-center">
            <LayoutDashboard size={20} />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white leading-tight">Admin CMS Dashboard</h2>
            <p className="text-xs text-[#06B6D4] font-mono font-medium">Configure portfolio components live</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="px-4 py-2 text-xs font-semibold text-rose-400 hover:text-white bg-rose-500/10 hover:bg-rose-500 border border-rose-500/20 rounded-xl transition-all duration-300 flex items-center gap-1.5 cursor-pointer shadow-sm hover:shadow-rose-500/20"
        >
          <LogOut size={13} />
          Logout Terminal
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COMPONENT: Control Center Sidebar */}
        <div className="lg:col-span-3 glass-card border border-white/5 rounded-2xl p-4 flex flex-col space-y-1 select-none">
          <span className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest pl-3 py-2 border-b border-white/5 mb-2 block">
            Settings Modules
          </span>

          {[
            { id: 'hero', label: '1. Hero & Tagline', icon: Sparkles },
            { id: 'about', label: '2. About Me', icon: UserCheck },
            { id: 'skills', label: '3. Skills List', icon: Flame },
            { id: 'projects', label: '4. Projects Box', icon: FolderGit },
            { id: 'services', label: '5. Services Offered', icon: Sparkles },
            { id: 'photo', label: '6. Profile Photo', icon: Camera },
            { id: 'social', label: '7. Social Links', icon: Globe },
            { id: 'messages', label: '8. Messages Inbox', icon: Mail, count: unreadMsgCount },
            { id: 'cv', label: '9. CV / Resume', icon: FileText },
            { id: 'pricing', label: '10. FAQ Accordion', icon: HelpCircle },
            { id: 'bookings', label: '11. Meeting Bookings', icon: CalendarCheck, count: pendingBookingCount, highlight: true },
            { id: 'availability', label: '12. Availability Rules', icon: Clock },
            { id: 'footer', label: '13. Footer Customize', icon: FileText }
          ].map((sec) => {
            const SelectedIcon = sec.icon;
            const isSel = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => setActiveSection(sec.id as any)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors focus:outline-none cursor-pointer ${
                  isSel 
                    ? 'bg-gradient-to-r from-[#7C3AED]/20 to-[#06B6D4]/10 text-white border-l-4 border-[#06B6D4]' 
                    : 'text-[#94A3B8] hover:bg-white/5 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <SelectedIcon size={14} className={isSel ? 'text-[#06B6D4]' : 'text-[#94A3B8]'} />
                  <span>{sec.label}</span>
                </div>
                {sec.count !== undefined && sec.count > 0 && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    sec.highlight ? 'bg-orange-500/20 text-orange-400 font-bold' : 'bg-[#7C3AED]/20 text-[#06B6D4]'
                  }`}>
                    {sec.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* RIGHT COMPONENT: CMS Active Workspace */}
        <div className="lg:col-span-9 glass-card border border-white/5 rounded-2xl p-6 min-h-[60vh] flex flex-col justify-between">
          <div className="space-y-6">

            {/* SECTION 1: HERO & TAGLINE */}
            {activeSection === 'hero' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white border-b border-white/5 pb-2">Hero & Tagline Settings</h3>
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#94A3B8]">Heading</label>
                    <input
                      type="text"
                      value={hero.heading}
                      onChange={(e) => setHero({ ...hero, heading: e.target.value })}
                      className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#94A3B8] block">Typewriter Dynamic Keywords (one per line)</label>
                    <textarea
                      rows={4}
                      value={hero.typewriterTexts.join('\n')}
                      onChange={(e) => setHero({ ...hero, typewriterTexts: e.target.value.split('\n').filter(Boolean) })}
                      className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none font-mono"
                    />
                  </div>
                </div>
                <button
                  onClick={handleSaveHero}
                  className="px-6 py-2.5 bg-[#06B6D4] text-slate-900 rounded-xl text-xs font-bold hover:brightness-110 cursor-pointer"
                >
                  Save Hero Section
                </button>
              </div>
            )}

            {/* SECTION 2: ABOUT ME BIOGRAPHY */}
            {activeSection === 'about' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white border-b border-white/5 pb-2">About Bio Editor</h3>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#94A3B8]">Biography description paragraph</label>
                  <textarea
                    rows={6}
                    value={about.bio}
                    onChange={(e) => setAbout({ ...about, bio: e.target.value })}
                    className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                  />
                </div>
                <button
                  onClick={handleSaveAbout}
                  className="px-6 py-2.5 bg-[#06B6D4] text-slate-900 rounded-xl text-xs font-bold hover:brightness-110 cursor-pointer"
                >
                  Save Biography Bio
                </button>
              </div>
            )}

            {/* SECTION 3: SKILLS MANAGER */}
            {activeSection === 'skills' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-white border-b border-white/5 pb-2">Skills Manager</h3>

                {/* Add dynamic Skill */}
                <form onSubmit={handleAddSkill} className="glass-card bg-[#0F0F1A]/50 p-4 border border-white/5 rounded-xl space-y-4">
                  <span className="text-[10px] font-bold font-mono tracking-wider text-[#06B6D4] uppercase block">
                    + Register New Skill item:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Skill name, e.g. SQL"
                      value={newSkillName}
                      onChange={(e) => setNewSkillName(e.target.value)}
                      className="bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                    />
                    <select
                      value={newSkillCat}
                      onChange={(e) => setNewSkillCat(e.target.value as any)}
                      className="bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                    >
                      <option value="Frontend">Frontend</option>
                      <option value="Backend">Backend</option>
                      <option value="AI & Agents">AI & Agents</option>
                      <option value="Tools">Tools</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Lucide Icon (e.g. Flame, Cup, Sparkles)"
                      value={newSkillIcon}
                      onChange={(e) => setNewSkillIcon(e.target.value)}
                      className="bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none font-mono"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl text-white bg-[#7C3AED] hover:brightness-110 text-xs font-semibold cursor-pointer"
                  >
                    Add Skill Element
                  </button>
                </form>

                {/* Skills list table */}
                <div className="space-y-3">
                  <span className="text-[10px] font-bold font-mono tracking-wider select-none text-[#94A3B8] uppercase block">
                    Current Registered Skills ({skills.length}):
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
                    {skills.map((skill) => (
                      <div key={skill.id} className="flex items-center justify-between bg-[#0F0F1A] p-3 rounded-xl border border-white/5">
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-white truncate">{skill.name}</p>
                          <p className="text-[10px] text-[#06B6D4] font-mono uppercase">{skill.category} ({skill.icon})</p>
                        </div>
                        <button
                          onClick={() => handleDeleteSkill(skill.id)}
                          className="p-1.5 hover:bg-rose-500/10 text-rose-450 hover:text-white rounded-lg transition"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* SECTION 4: PROJECTS MANAGER */}
            {activeSection === 'projects' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-white border-b border-white/5 pb-2">Projects Deck</h3>

                {/* Create Project Dynamic Form */}
                <form onSubmit={handleAddProject} className="glass-card bg-[#0F0F1A]/55 p-4 border border-white/5 rounded-xl space-y-4">
                  <span className="text-[10px] font-bold font-mono tracking-wider text-[#EC4899] uppercase block">+ Add Project to Portfolio:</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text" required placeholder="Project Title"
                      value={newProjTitle} onChange={(e) => setNewProjTitle(e.target.value)}
                      className="bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                    />
                    <input
                      type="text" placeholder="Tech list (React, Express, JWT)"
                      value={newProjTags} onChange={(e) => setNewProjTags(e.target.value)}
                      className="bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                    />
                    <input
                      type="text" placeholder="Live application URL (e.g. devrobayad.com)"
                      value={newProjLink} onChange={(e) => setNewProjLink(e.target.value)}
                      className="bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                    />
                    <input
                      type="text" placeholder="Source repository (GitHub link)"
                      value={newProjGit} onChange={(e) => setNewProjGit(e.target.value)}
                      className="bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                    />
                    <div className="sm:col-span-2 space-y-2">
                      <label className="text-xs font-semibold text-[#94A3B8]">Project Cover Image</label>
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        <input
                          type="text" placeholder="Thumbnail Image URL (Unsplash link or auto-filled via selector below)"
                          value={newProjThumb} onChange={(e) => setNewProjThumb(e.target.value)}
                          className="flex-grow bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                        />
                        <label className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#06B6D4] text-xs font-semibold rounded-xl text-white cursor-pointer transition">
                          <Upload size={14} className={projectImageProgress ? 'animate-spin' : ''} />
                          {projectImageProgress ? 'Uploading...' : 'Upload Custom Image'}
                          <input type="file" accept="image/*" onChange={handleProjectImageUpload} className="hidden" />
                        </label>
                      </div>
                      {newProjThumb && (
                        <div className="flex items-center gap-3 bg-[#151528] p-2.5 rounded-xl border border-white/5 w-fit">
                          <div className="w-14 h-10 rounded overflow-hidden border border-white/10 bg-[#0F0F1A] shrink-0">
                            <img src={newProjThumb} alt="Project Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[10px] font-semibold text-white leading-none">Selected Cover Image</p>
                            <p className="text-[9px] font-mono text-[#94A3B8] mt-1 max-w-[250px] truncate">{newProjThumb}</p>
                          </div>
                        </div>
                      )}
                    </div>
                    <textarea
                      required placeholder="App description copy..." rows={2}
                      value={newProjDesc} onChange={(e) => setNewProjDesc(e.target.value)}
                      className="bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none sm:col-span-2"
                    />
                    <select
                      value={newProjStatus} onChange={(e) => setNewProjStatus(e.target.value as any)}
                      className="bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none"
                    >
                      <option value="Active">Active status</option>
                      <option value="Coming Soon">Coming Soon style</option>
                    </select>
                  </div>
                  <button type="submit" className="px-5 py-2 rounded-xl text-white bg-[#7C3AED] hover:brightness-110 text-xs font-semibold cursor-pointer">
                    Publish Project Item
                  </button>
                </form>

                {/* Project lists */}
                <div className="space-y-3">
                  <span className="text-[10px] font-bold font-mono tracking-wider text-[#94A3B8] uppercase block">Published Deck List ({projects.length}):</span>
                  <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                    {projects.map((proj) => (
                      <div key={proj.id} className="flex items-center justify-between bg-[#0F0F1A] p-3 rounded-xl border border-white/5">
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white">{proj.title}</p>
                          <p className="text-[10px] text-[#94A3B8] truncate max-w-sm">{proj.desc}</p>
                        </div>
                        <button
                          onClick={() => handleDeleteProject(proj.id)}
                          className="p-1.5 hover:bg-rose-500/10 text-rose-455 hover:text-white rounded-lg"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* SERVICES SECTION */}
            {activeSection === 'services' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/5 pb-2">
                  <div>
                    <h3 className="text-lg font-bold text-white">Services Offered Manager</h3>
                    <p className="text-xs text-zinc-400">Add, edit, design color gradients, and re-order portfolio services.</p>
                  </div>
                  <button
                    onClick={handleSaveServicesToDB}
                    className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-900 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-[0_0_15px_rgba(6,182,212,0.25)]"
                  >
                    <CheckCircle2 size={14} />
                    Save Services list to DB
                  </button>
                </div>

                {/* Form Editor */}
                <form onSubmit={handleSaveServiceForm} className="glass-card bg-[#0F0F1A]/50 p-6 border border-white/5 rounded-2xl space-y-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-xs font-bold font-mono tracking-wider text-[#06B6D4] uppercase block">
                      {editingServiceId ? '✎ Edit Service Item' : '＋ Add New Service Item'}
                    </span>
                    {editingServiceId && (
                      <button
                        type="button"
                        onClick={handleResetServiceForm}
                        className="text-xs text-zinc-400 hover:text-white underline"
                      >
                        Cancel Editing
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Service Title</label>
                      <input
                        type="text"
                        required
                        value={srvTitle}
                        onChange={(e) => setSrvTitle(e.target.value)}
                        placeholder="e.g. Advanced AI Integration & Agents"
                        className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Accent Badge / Category</label>
                      <input
                        type="text"
                        value={srvBadge}
                        onChange={(e) => setSrvBadge(e.target.value)}
                        placeholder="e.g. AI & AUTOMATION"
                        className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Description text</label>
                      <textarea
                        required
                        rows={3}
                        value={srvDesc}
                        onChange={(e) => setSrvDesc(e.target.value)}
                        placeholder="End-to-end integration of LLMs like Gemini SDKs, workflow automation pipelines..."
                        className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Booking Action Target Designation</label>
                      <input
                        type="text"
                        value={srvConsultation}
                        onChange={(e) => setSrvConsultation(e.target.value)}
                        placeholder="e.g. AI Workflow Consultation"
                        className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                      />
                      <span className="text-[9px] text-zinc-500 block leading-tight">Must match or map to your calendar option slot. Default triggers booking form preset.</span>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Lucide Icon name</label>
                      <select
                        value={srvIcon}
                        onChange={(e) => setSrvIcon(e.target.value)}
                        className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                      >
                        <option value="Globe">Globe</option>
                        <option value="Database">Database</option>
                        <option value="Zap">Zap</option>
                        <option value="Sparkles">Sparkles</option>
                        <option value="Flame">Flame</option>
                        <option value="Cpu">Cpu</option>
                        <option value="Code2">Code2</option>
                        <option value="GitBranch">GitBranch</option>
                        <option value="ShieldAlert">ShieldAlert</option>
                        <option value="Layers">Layers</option>
                        <option value="Lock">Lock</option>
                        <option value="Monitor">Monitor</option>
                        <option value="Server">Server</option>
                        <option value="Smartphone">Smartphone</option>
                        <option value="Activity">Activity</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">Color Gradient Pattern</label>
                      <select
                        value={srvColor}
                        onChange={(e) => setSrvColor(e.target.value)}
                        className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                      >
                        <option value="from-[#7C3AED] to-[#06B6D4]">Purple to Cyan</option>
                        <option value="from-[#06B6D4] to-[#EC4899]">Cyan to Pink</option>
                        <option value="from-[#EC4899] to-[#7C3AED]">Pink to Purple</option>
                        <option value="from-[#F59E0B] to-[#7C3AED]">Amber to Purple</option>
                        <option value="from-[#10B981] to-[#06B6D4]">Emerald to Cyan</option>
                        <option value="from-[#EF4444] to-[#F59E0B]">Red to Amber</option>
                      </select>
                    </div>

                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block">Bullets Features list (one per line)</label>
                      <textarea
                        rows={4}
                        value={srvFeaturesText}
                        onChange={(e) => setSrvFeaturesText(e.target.value)}
                        placeholder="Interactive agents integration&#10;Custom vector databases (Pinecone, Chroma)&#10;Context window optimization features"
                        className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none font-mono"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl text-white bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold cursor-pointer"
                    >
                      {editingServiceId ? 'Apply Changes locally' : '＋ Add Service locally'}
                    </button>
                    {editingServiceId && (
                      <button
                        type="button"
                        onClick={handleResetServiceForm}
                        className="px-4 py-2.5 rounded-xl text-zinc-400 hover:text-white text-xs"
                      >
                        Reset Form
                      </button>
                    )}
                  </div>
                </form>

                {/* Services List Table */}
                <div className="space-y-3">
                  <span className="text-[10px] font-bold font-mono tracking-wider text-zinc-400 uppercase block">
                    Current Services List ({services.length}) (Reorder, Edit, or Remove):
                  </span>
                  <div className="space-y-2.5 max-h-[400px] overflow-y-auto pr-1">
                    {services.map((srv, idx) => (
                      <div key={srv.id} className="bg-[#0D0D19] border border-white/5 p-4 rounded-xl flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0">
                          {/* Reordering indicators */}
                          <div className="flex flex-col gap-1">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => handleMoveService(idx, 'up')}
                              className="p-1 hover:bg-white/5 text-zinc-500 hover:text-white rounded disabled:opacity-20"
                              title="Move Up"
                            >
                              ▲
                            </button>
                            <button
                              type="button"
                              disabled={idx === services.length - 1}
                              onClick={() => handleMoveService(idx, 'down')}
                              className="p-1 hover:bg-white/5 text-zinc-500 hover:text-white rounded disabled:opacity-20"
                              title="Move Down"
                            >
                              ▼
                            </button>
                          </div>

                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-bold text-white truncate">{srv.title}</p>
                              {srv.badge && (
                                <span className="px-2 py-0.5 rounded-full bg-white/5 text-[9px] text-cyan-400 uppercase font-mono tracking-wider">
                                  {srv.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-zinc-400 leading-normal line-clamp-1 mt-0.5">{srv.desc}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleEditServiceSelect(srv)}
                            className="p-2 hover:bg-sky-500/10 text-sky-400 hover:text-white rounded-lg transition"
                            title="Edit"
                          >
                            <Edit2 size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteService(srv.id)}
                            className="p-2 hover:bg-rose-500/10 text-rose-455 hover:text-white rounded-lg transition"
                            title="Delete"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    ))}
                    {services.length === 0 && (
                      <div className="text-center py-8 text-xs text-zinc-500">
                        No custom services defined. Fallback items are displayed to website users until services are saved.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* SECTION 5: PROFILE PIC UPLOADER */}
            {activeSection === 'photo' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white border-b border-white/5 pb-2">Profile Avatar</h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  Upload a circular photo to host live on the server to represent Robayad Hasan Jam on the homepage bio card blocks. Max 5MB, JPG or PNG formats only.
                </p>

                <div className="flex items-center gap-6 pt-4">
                  <div className="w-24 h-24 rounded-full border border-white/10 overflow-hidden bg-[#1D1D35] shrink-0 select-none">
                    <img
                      src={(about as any)?.bioPhoto || "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80"}
                      alt="Current"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#white]/5 hover:bg-[#white]/10 border border-white/15 hover:border-[#06B6D4] text-xs font-semibold rounded-xl text-white cursor-pointer transition">
                      <Upload size={14} className={photoProgress ? 'animate-spin' : ''} />
                      {photoProgress ? 'Transmitting image...' : 'Choose PNG/JPG to upload'}
                      <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                    </label>
                    <p className="text-[10px] text-[#94A3B8] font-mono leading-none">Accepted formats: .jpg, .png. Auto cropped.</p>
                  </div>
                </div>
              </div>
            )}

            {/* SECTION 6: SOCIAL INTEGRATION CHANNELS */}
            {activeSection === 'social' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white border-b border-white/5 pb-2">Social Channels</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#94A3B8]">GitHub URL</label>
                    <input
                      type="text" value={social.github}
                      onChange={(e) => setSocial({ ...social, github: e.target.value })}
                      className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#94A3B8]">LinkedIn URL</label>
                    <input
                      type="text" value={social.linkedin}
                      onChange={(e) => setSocial({ ...social, linkedin: e.target.value })}
                      className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#94A3B8]">Facebook URL</label>
                    <input
                      type="text" value={social.facebook}
                      onChange={(e) => setSocial({ ...social, facebook: e.target.value })}
                      className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#94A3B8]">Email Recipient Contact</label>
                    <input
                      type="email" value={social.email}
                      onChange={(e) => setSocial({ ...social, email: e.target.value })}
                      className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>
                <button
                  onClick={handleSaveSocial}
                  className="px-6 py-2.5 bg-[#06B6D4] text-slate-900 rounded-xl text-xs font-bold hover:brightness-110 cursor-pointer"
                >
                  Save Social Channels
                </button>
              </div>
            )}

            {/* SECTION 7: MESSAGE INBOX LISTS */}
            {activeSection === 'messages' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white border-b border-white/5 pb-2">Contact Messages Inbox</h3>
                
                {messages.length === 0 ? (
                  <p className="text-xs text-[#94A3B8] italic select-none">Your inbox is completely empty.</p>
                ) : (
                  <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-1">
                    {messages.map((m) => (
                      <div 
                        key={m.id} 
                        className={`p-4 rounded-xl border flex flex-col space-y-2 transition-all ${
                          m.read 
                            ? 'bg-[#0F0F1A]/50 border-white/5 opacity-70' 
                            : 'bg-[#1A1A2E]/50 border-[#06B6D4]/30 shadow-[0_0_15px_rgba(6,182,212,0.04)]-glow'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2.5">
                          <div>
                            <p className="text-xs font-bold text-white">{m.name} (<a href={`mailto:${m.email}`} className="text-[#06B6D4] hover:underline font-mono">{m.email}</a>)</p>
                            <p className="text-[10px] font-mono text-[#94A3B8]">{new Date(m.createdAt).toLocaleString()}</p>
                            <p className="text-xs font-semibold text-white mt-1">Sub: {m.subject}</p>
                          </div>
                          
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={() => handleToggleMessageRead(m.id, !m.read)}
                              className={`px-2.5 py-1 rounded-lg text-[9px] font-bold font-mono uppercase border ${
                                m.read 
                                  ? 'bg-white/5 border-white/10 text-slate-400 hover:text-white' 
                                  : 'bg-[#06B6D4]/10 border-[#06B6D4]/25 text-[#06B6D4] hover:bg-[#06B6D4]/20'
                              }`}
                            >
                              {m.read ? 'Mark Unread' : 'Mark Read'}
                            </button>
                            <button
                              onClick={() => handleDeleteMessage(m.id)}
                              className="p-1.5 hover:bg-rose-500/10 text-rose-450 hover:text-white rounded-lg transition"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>

                        <p className="text-xs text-slate-300 bg-[#0F0F1A]/85 p-3 rounded-lg border border-white/5 leading-relaxed shrink-0">
                          {m.message}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* SECTION 8: CV / RESUME PDF RESOURCE UPLOADER */}
            {activeSection === 'cv' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white border-b border-white/5 pb-2">CV PDF File Upload</h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  Upload a standard PDF document containing your resume CV. This document will be compiled on the Express backend server and linked live to the "Download CV" button. PDF format only under 5M capacity.
                </p>

                <div className="flex flex-col gap-3 pt-2 select-none">
                  {(social as any).cvPath && (
                    <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono font-semibold bg-emerald-500/10 border border-emerald-500/25 p-3 rounded-xl max-w-sm">
                      <CheckCircle2 size={15} />
                      <span>Saved File: {(social as any).cvPath.split('/').pop()}</span>
                    </div>
                  )}

                  <div className="pt-2">
                    <label className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] text-xs font-bold rounded-xl text-white cursor-pointer transition shadow-lg hover:brightness-110">
                      <Upload size={15} className={cvProgress ? 'animate-spin' : ''} />
                      {cvProgress ? 'Uploading PDF...' : 'Choose PDF to upload'}
                      <input type="file" accept="application/pdf" onChange={handleCvUpload} className="hidden" />
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* SECTION 9: PRICING PLANS & FAQS MANAGEMENTS */}
            {activeSection === 'pricing' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-white border-b border-white/5 pb-2 flex justify-between items-center select-none">
                  <span>FAQ & Pricing Tiers Editor</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#94A3B8]">Enable Annual:</span>
                    <input
                      type="checkbox" checked={pricing.annualEnabled}
                      onChange={(e) => setPricing({ ...pricing, annualEnabled: e.target.checked })}
                      className="w-4 h-4 cursor-pointer accent-[#7C3AED]"
                    />
                  </div>
                </h3>

                {/* Plan parameters */}
                <div className="space-y-6">
                  {pricing.plans.map((p, pIdx) => (
                    <div key={p.id || pIdx} className="glass-card bg-[#0F0F1A]/40 p-5 rounded-2xl border border-white/5 space-y-4">
                      <span className="text-[10px] font-bold font-mono tracking-wider text-[#06B6D4] uppercase block">
                        Tier {pIdx + 1}: {p.name} Settings
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-[#94A3B8]">Plan Name</label>
                          <input
                            type="text" value={p.name}
                            onChange={(e) => handleUpdatePlanPrice(pIdx, 'name', e.target.value)}
                            className="w-full bg-[#0F0F1A] border border-[#ffffff]/10 rounded-lg px-2 py-1.5 text-xs text-white"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-[#94A3B8]">Monthly Price ($)</label>
                          <input
                            type="text" value={p.monthlyPrice}
                            onChange={(e) => handleUpdatePlanPrice(pIdx, 'monthlyPrice', e.target.value)}
                            className="w-full bg-[#0F0F1A] border border-[#ffffff]/10 rounded-lg px-2 py-1.5 text-xs text-white font-mono"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-[#94A3B8]">Annual Price ($)</label>
                          <input
                            type="text" value={p.annualPrice}
                            onChange={(e) => handleUpdatePlanPrice(pIdx, 'annualPrice', e.target.value)}
                            className="w-full bg-[#0F0F1A] border border-[#ffffff]/10 rounded-lg px-2 py-1.5 text-xs text-white font-mono"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-[#94A3B8]">Theme Accent</label>
                          <select
                            value={p.colorTheme}
                            onChange={(e) => handleUpdatePlanPrice(pIdx, 'colorTheme', e.target.value)}
                            className="w-full bg-[#0F0F1A] border border-[#ffffff]/10 rounded-lg px-2 py-1.5 text-xs text-white focus:outline-none"
                          >
                            <option value="cyan">Cyan Accent</option>
                            <option value="purple">Purple Accent</option>
                            <option value="pink">Pink Accent</option>
                          </select>
                        </div>
                      </div>

                      {/* Edit features line */}
                      <div className="space-y-2">
                        <label className="text-[10px] text-[#94A3B8] font-bold uppercase tracking-wider block">Include Features:</label>
                        <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                          {p.features.map((feat, featIdx) => (
                            <div key={featIdx} className="flex items-center gap-2">
                              <input
                                type="text" value={feat}
                                onChange={(e) => handleUpdatePlanFeature(pIdx, featIdx, e.target.value)}
                                className="flex-grow bg-[#0F0F1A] border border-[#ffffff]/5 rounded-lg px-3 py-1.5 text-xs text-slate-300"
                              />
                              <button
                                type="button" onClick={() => handleDeletePlanFeature(pIdx, featIdx)}
                                className="p-1 hover:bg-slate-350 text-rose-455 transition"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          ))}
                        </div>
                        <button
                          type="button" onClick={() => handleAddPlanFeature(pIdx)}
                          className="text-[10px] font-bold text-[#06B6D4] hover:underline"
                        >
                          + Add Feature Row
                        </button>
                      </div>

                    </div>
                  ))}
                </div>

                {/* FAQ section item list */}
                <div className="border-t border-white/5 pt-6 space-y-4">
                  <h4 className="text-sm font-semibold text-white uppercase tracking-wider select-none">FAQ Accordion List</h4>
                  
                  {/* Create FAQ item */}
                  <form onSubmit={handleAddPricingFaq} className="glass-card bg-[#0F0F1A]/50 p-4 border border-white/5 rounded-xl space-y-4">
                    <span className="text-[10px] font-bold text-[#06B6D4] uppercase block">+ Add FAQ Item:</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text" required placeholder="FAQ Question?" value={newFaqQuest}
                        onChange={(e) => setNewFaqQuest(e.target.value)}
                        className="bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none"
                      />
                      <input
                        type="text" required placeholder="FAQ Answer explanation..." value={newFaqAnswer}
                        onChange={(e) => setNewFaqAnswer(e.target.value)}
                        className="bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none"
                      />
                    </div>
                    <button type="submit" className="px-5 py-2 rounded-xl text-white bg-[#7C3AED] hover:brightness-110 text-xs font-semibold cursor-pointer">
                      Publish FAQ Row
                    </button>
                  </form>

                  {/* FAQ list */}
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {pricing.faq.map((faq) => (
                      <div key={faq.id} className="flex items-center justify-between bg-[#0F0F1A] p-3 rounded-xl border border-white/5">
                        <div className="min-w-0 pr-4">
                          <p className="text-xs font-bold text-white truncate">{faq.question}</p>
                          <p className="text-[10px] text-[#94A3B8] truncate">{faq.answer}</p>
                        </div>
                        <button
                          onClick={() => handleDeletePricingFaq(faq.id)}
                          className="p-1 shrink-0 text-rose-455 hover:bg-rose-500/10 rounded"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5">
                  <button
                    onClick={handleSavePricingPlans}
                    className="px-6 py-3 bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white rounded-xl text-xs font-bold hover:brightness-110 cursor-pointer shadow-lg shadow-[#7C3AED]/20"
                  >
                    Save All Pricing & FAQs Changes
                  </button>
                </div>
              </div>
            )}

            {/* SECTION 10: MEETING BOOKINGS */}
            {activeSection === 'bookings' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white border-b border-white/5 pb-2">Consultation Bookings Scheduler</h3>
                
                {bookings.length === 0 ? (
                  <p className="text-xs text-[#94A3B8] italic select-none">No digital bookings have been registered yet.</p>
                ) : (
                  <div className="space-y-4 max-h-[55vh] overflow-y-auto pr-1">
                    {bookings.map((b) => {
                      const isPen = b.status === 'Pending';
                      const isCon = b.status === 'Confirmed';
                      const isCan = b.status === 'Cancelled';
                      const isCom = b.status === 'Completed';

                      // Badge rendering
                      let badgeStyle = 'bg-orange-500/15 text-orange-400 border-orange-500/20';
                      if (isCon) badgeStyle = 'bg-emerald-500/15 text-emerald-405 border-emerald-500/20';
                      if (isCan) badgeStyle = 'bg-rose-500/15 text-rose-455 border-rose-500/20';
                      if (isCom) badgeStyle = 'bg-[#06B6D4]/15 text-[#06B6D4] border-[#06B6D4]/20';

                      return (
                        <div key={b.id} className="p-4 rounded-xl border border-white/5 bg-[#0F0F1A]/60 space-y-3">
                          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
                            <div>
                              <p className="text-xs font-bold text-white leading-none flex items-center gap-2">
                                <span>{b.name}</span>
                                <span className={`px-2 py-0.5 rounded text-[8px] font-bold border uppercase tracking-wider ${badgeStyle}`}>
                                  {b.status}
                                </span>
                              </p>
                              <p className="text-[10px] text-[#94A3B8] font-mono mt-0.5"><a href={`mailto:${b.email}`} className="text-[#06B6D4] hover:underline">{b.email}</a></p>
                            </div>

                            {/* Booking Action Buttons */}
                            <div className="flex items-center gap-1.5 shrink-0 select-none">
                              {isPen && (
                                <>
                                  <button
                                    onClick={() => handleUpdateBookingStatus(b.id, 'Confirmed')}
                                    className="px-2.5 py-1 text-[9px] font-bold text-slate-900 bg-emerald-400 hover:brightness-110 rounded-lg flex items-center gap-1 cursor-pointer"
                                  >
                                    <CheckCircle2 size={10} />
                                    Confirm
                                  </button>
                                  <button
                                    onClick={() => handleUpdateBookingStatus(b.id, 'Cancelled')}
                                    className="px-2.5 py-1 text-[9px] font-bold text-white bg-rose-600 hover:brightness-110 rounded-lg flex items-center gap-1 cursor-pointer"
                                  >
                                    <XCircle size={10} />
                                    Cancel
                                  </button>
                                </>
                              )}
                              {isCon && (
                                <button
                                  onClick={() => handleUpdateBookingStatus(b.id, 'Completed')}
                                  className="px-2.5 py-1 text-[9px] font-bold text-slate-900 bg-[#06B6D4] hover:brightness-110 rounded-lg cursor-pointer"
                                >
                                  Mark Complete
                                </button>
                              )}
                              <button
                                onClick={() => handleDeleteBooking(b.id)}
                                className="p-1.5 hover:bg-rose-500/10 text-rose-455 hover:text-white rounded-lg transition"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 bg-[#05050B] p-2.5 rounded-lg border border-white/5 text-[10px] font-semibold text-slate-300 font-mono leading-none">
                            <p><strong>Service:</strong> {b.service}</p>
                            <p><strong>Date:</strong> {b.date}</p>
                            <p><strong>Time:</strong> {b.time}</p>
                            <p><strong>Format:</strong> {b.meetingType}</p>
                          </div>

                          {b.notes && (
                            <p className="text-[10px] text-[#94A3B8] leading-relaxed italic bg-white/5 p-2 rounded border border-white/5">
                              "{b.notes}"
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* SECTION 11: AVAILABILITY RULES */}
            {activeSection === 'availability' && availability && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-white border-b border-white/5 pb-2">Calendar Availability Rules</h3>

                {/* Weekly hour schedules */}
                <div className="space-y-3">
                  <span className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider block">Weekly Consultation Hours:</span>
                  
                  <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                    {Object.keys(availability.weeklySchedule).map((day) => {
                      const dayConf = availability.weeklySchedule[day as keyof typeof availability.weeklySchedule];
                      return (
                        <div key={day} className="flex flex-wrap items-center justify-between gap-4 bg-[#0F0F1A] border border-[#ffffff]/5 p-2.5 rounded-xl">
                          <label className="flex items-center gap-2 cursor-pointer select-none">
                            <input
                              type="checkbox" checked={dayConf.active}
                              onChange={() => handleToggleDayActive(day)}
                              className="w-4 h-4 rounded cursor-pointer accent-[#06B6D4]"
                            />
                            <span className="text-xs font-semibold text-white uppercase tracking-wider font-mono">{day}</span>
                          </label>

                          {dayConf.active && (
                            <div className="flex items-center gap-2 select-none">
                              <input
                                type="time" value={dayConf.start}
                                onChange={(e) => handleUpdateDayTimes(day, 'start', e.target.value)}
                                className="bg-[#050510] border border-white/10 rounded px-2 py-1 text-xs text-white"
                              />
                              <span className="text-xs text-[#94A3B8]">to</span>
                              <input
                                type="time" value={dayConf.end}
                                onChange={(e) => handleUpdateDayTimes(day, 'end', e.target.value)}
                                className="bg-[#050510] border border-white/10 rounded px-2 py-1 text-xs text-white"
                              />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Constants limits durations */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5 select-none">
                    <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">Durations Slot</label>
                    <select
                      value={availability.slotDuration}
                      onChange={(e) => setAvailability({ ...availability, slotDuration: Number(e.target.value) as any })}
                      className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                    >
                      <option value={30}>30 Minutes</option>
                      <option value={45}>45 Minutes</option>
                      <option value={60}>60 Minutes</option>
                    </select>
                  </div>

                  <div className="space-y-1.5 select-none">
                    <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">Buffer Offset (min)</label>
                    <select
                      value={availability.bufferTime}
                      onChange={(e) => setAvailability({ ...availability, bufferTime: Number(e.target.value) as any })}
                      className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                    >
                      <option value={0}>0 Buffer</option>
                      <option value={15}>15 Minutes</option>
                      <option value={30}>30 Minutes</option>
                    </select>
                  </div>

                  <div className="space-y-1.5 select-none">
                    <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">Max Bookings/Day</label>
                    <input
                      type="number" value={availability.maxBookingsPerDay}
                      onChange={(e) => setAvailability({ ...availability, maxBookingsPerDay: Number(e.target.value) })}
                      className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-3 py-2 text-xs text-white text-center font-mono"
                    />
                  </div>
                </div>

                {/* Double arrays: services options & blocked dates */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/5">
                  
                  {/* Block specific dates */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider block">Block Specific Calendar Dates:</span>
                    <div className="flex gap-2 select-none">
                      <input
                        type="date" value={newBlockedDate}
                        onChange={(e) => setNewBlockedDate(e.target.value)}
                        className="bg-[#0f0f1a] border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-333 truncate"
                      />
                      <button
                        type="button" onClick={handleAddBlockedDate}
                        className="px-4 py-2 bg-[#7C3AED] text-white text-xs font-semibold rounded-xl"
                      >
                        Block
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                      {availability.blockedDates.map((d) => (
                        <span key={d} className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-rose-500/15 border border-rose-500/25 text-rose-400 font-mono text-[9px] font-bold rounded-lg mb-1">
                          {d}
                          <button type="button" onClick={() => handleRemoveBlockedDate(d)} className="text-rose-400 hover:text-white pb-0.5">×</button>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Consultation Catalog */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider block">Service Catalog Catalog:</span>
                    <div className="flex gap-2">
                      <input
                        type="text" value={newService} placeholder="Service name..."
                        onChange={(e) => setNewService(e.target.value)}
                        className="flex-grow bg-[#0f0f1a] border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                      />
                      <button
                        type="button" onClick={handleAddServicesOpt}
                        className="px-4 py-2 bg-[#06B6D4] text-slate-900 text-xs font-bold rounded-xl"
                      >
                        Add
                      </button>
                    </div>

                    <div className="space-y-1 max-h-24 overflow-y-auto">
                      {availability.services.map((s) => (
                        <div key={s} className="flex items-center justify-between text-[11px] font-medium bg-[#0f0f1f]/50 p-1.5 rounded-lg border border-white/5">
                          <span className="truncate">{s}</span>
                          <button type="button" onClick={() => handleRemoveServicesOpt(s)} className="text-rose-455 hover:text-white px-1">×</button>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Visual Section: Specific Date & Time Slots (Availability Overrides) */}
                <div className="border-t border-white/5 pt-6 space-y-4">
                  <h4 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2">
                    <Clock size={16} className="text-[#06B6D4]" />
                    <span>Dynamic Calendar overrides (Specific Date & Time Slots)</span>
                  </h4>
                  
                  <p className="text-xs text-[#94A3B8] leading-relaxed">
                    Set specific operational hours and slots for individual dates. Setting custom slots for a date will override weekly rules and allow fine-grained appointment scheduling for that date. Weekend dates can also be opened here.
                  </p>

                  <div className="glass-card bg-[#0F0F1A]/50 p-4 border border-white/5 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                    <div className="space-y-1.5 select-none">
                      <label className="text-[10px] font-bold text-[#94A3B8] uppercase block">Select Target Date</label>
                      <input
                        type="date"
                        value={customSlotDate}
                        onChange={(e) => setCustomSlotDate(e.target.value)}
                        className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2 text-xs text-white uppercase font-semibold font-mono"
                      />
                    </div>

                    <div className="space-y-1.5 select-none">
                      <label className="text-[10px] font-bold text-[#94A3B8] uppercase block">Designate Time Slot</label>
                      <input
                        type="time"
                        value={customSlotTime}
                        onChange={(e) => setCustomSlotTime(e.target.value)}
                        className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2 text-xs text-white"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={handleAddCustomSlot}
                      className="w-full py-2.5 bg-[#7C3AED] hover:brightness-110 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-[#7C3AED]/20 cursor-pointer transition-all duration-200"
                    >
                      <Plus size={14} />
                      Add Slot Opening
                    </button>
                  </div>

                  {/* Configured Overrides list */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider block">Currently Configured Overrides:</span>
                    
                    {!availability.customSlots || Object.keys(availability.customSlots).length === 0 ? (
                      <div className="text-center p-6 border border-dashed border-white/5 bg-white/[0.01] rounded-2xl text-[#94A3B8] text-xs leading-relaxed italic">
                        No specific single-date time slots configured. Your weekly scheduling rules are currently in full effect.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-60 overflow-y-auto pr-1">
                        {Object.entries(availability.customSlots).map(([dateStr, times]) => (
                          <div key={dateStr} className="glass-card bg-[#0F0F1A] border border-white/5 rounded-2xl p-4 flex flex-col justify-between gap-3">
                            <div className="flex items-center justify-between border-b border-white/5 pb-2">
                              <div className="flex items-center gap-2 animate-pulse">
                                <Calendar size={14} className="text-[#06B6D4]" />
                                <span className="text-xs font-bold text-white font-mono">{dateStr}</span>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleDeleteCustomDate(dateStr)}
                                className="text-rose-455 hover:text-white p-1 hover:bg-white/5 rounded-lg transition"
                                title="Delete entire date override"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>

                            <div className="flex flex-wrap gap-1.5">
                              {(times as string[]).map((t) => (
                                <span 
                                  key={t} 
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#7C3AED]/10 border border-[#7C3AED]/20 text-[#C084FC] text-[10px] font-semibold font-mono"
                                >
                                  {t}
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveCustomSlot(dateStr, t)}
                                    className="text-[#C084FC] hover:text-white font-black hover:bg-white/5 rounded-full w-3.5 h-3.5 flex items-center justify-center pb-0.5"
                                  >
                                    ×
                                  </button>
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5">
                  <button
                    onClick={handleSaveAvailabilitySettings}
                    className="px-6 py-2.5 bg-[#06B6D4] text-slate-900 rounded-xl text-xs font-bold hover:brightness-110 cursor-pointer"
                  >
                    Save Calendar Rules & Catalogs
                  </button>
                </div>
              </div>
            )}

            {/* SECTION 12: FOOTER CUSTOMIZATION */}
            {activeSection === 'footer' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white border-b border-white/5 pb-2">Footer & Branding Customize</h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  Modify the display parameters of the application header/footer branding directly in the CMS database. Changes reflect instantly upon saving.
                </p>

                <div className="space-y-4 pt-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Header Logo Image Upload */}
                    <div className="space-y-1.5 sm:col-span-2 p-4 bg-[#151528]/50 border border-white/5 rounded-xl">
                      <span className="text-xs font-bold text-[#06B6D4] block">Header Logo Image (Top Navbar)</span>
                      <p className="text-[11px] text-[#94A3B8] leading-tight mb-3">Upload an image to represent your branding logo in the top Navigation Bar. If left empty, the logo text fallback below is used.</p>
                      <div className="flex flex-col sm:flex-row items-center gap-4">
                        <div className="h-12 px-4 bg-[#0F0F1A] border border-white/10 rounded-xl flex items-center justify-center font-mono text-[10px] text-zinc-400 w-full sm:w-auto min-w-[150px] overflow-hidden truncate">
                          {footer.headerLogoImg ? (
                            <img src={footer.headerLogoImg} alt="Header Preview" className="h-8 w-auto object-contain" referrerPolicy="no-referrer" />
                          ) : (
                            "No custom image logo"
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <label className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#06B6D4] text-xs font-semibold rounded-xl text-white cursor-pointer transition select-none">
                            <Upload size={14} className={headerLogoProgress ? 'animate-spin' : ''} />
                            {headerLogoProgress ? 'Uploading...' : 'Choose Logo Image'}
                            <input type="file" accept="image/*" onChange={handleHeaderLogoUpload} className="hidden" />
                          </label>
                          {footer.headerLogoImg && (
                            <button
                              type="button"
                              onClick={() => setFooter({ ...footer, headerLogoImg: "" })}
                              className="px-3 py-2 bg-rose-500/10 border border-rose-500/20 text-rose-450 hover:bg-rose-500/20 hover:text-white text-xs font-medium rounded-xl transition"
                            >
                              Remove Image
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Footer Logo Image Upload */}
                    <div className="space-y-1.5 sm:col-span-2 p-4 bg-[#151528]/50 border border-white/5 rounded-xl">
                      <span className="text-xs font-bold text-[#06B6D4] block">Footer Logo Image (Bottom Footer)</span>
                      <p className="text-[11px] text-[#94A3B8] leading-tight mb-3">Upload an image to represent your branding logo in the bottom Footer section. If left empty, the logo text fallback below is used.</p>
                      <div className="flex flex-col sm:flex-row items-center gap-4">
                        <div className="h-12 px-4 bg-[#0F0F1A] border border-white/10 rounded-xl flex items-center justify-center font-mono text-[10px] text-zinc-400 w-full sm:w-auto min-w-[150px] overflow-hidden truncate">
                          {footer.footerLogoImg ? (
                            <img src={footer.footerLogoImg} alt="Footer Preview" className="h-8 w-auto object-contain" referrerPolicy="no-referrer" />
                          ) : (
                            "No custom image logo"
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <label className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#06B6D4] text-xs font-semibold rounded-xl text-white cursor-pointer transition select-none">
                            <Upload size={14} className={footerLogoProgress ? 'animate-spin' : ''} />
                            {footerLogoProgress ? 'Uploading...' : 'Choose Logo Image'}
                            <input type="file" accept="image/*" onChange={handleFooterLogoUpload} className="hidden" />
                          </label>
                          {footer.footerLogoImg && (
                            <button
                              type="button"
                              onClick={() => setFooter({ ...footer, footerLogoImg: "" })}
                              className="px-3 py-2 bg-rose-500/10 border border-rose-500/20 text-rose-450 hover:bg-rose-500/20 hover:text-white text-xs font-medium rounded-xl transition"
                            >
                              Remove Image
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#94A3B8]">Logo text / Brand label fallback</label>
                      <input
                        type="text"
                        value={footer.logoText}
                        onChange={(e) => setFooter({ ...footer, logoText: e.target.value })}
                        className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#06B6D4]"
                        placeholder="devrobayad"
                      />
                    </div>
                    
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#94A3B8]">Copyright Text (Without year prefix)</label>
                      <input
                        type="text"
                        value={footer.copyrightText}
                        onChange={(e) => setFooter({ ...footer, copyrightText: e.target.value })}
                        className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#06B6D4]"
                        placeholder="Robayad Hasan Jam. All rights reserved."
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-xs font-semibold text-[#94A3B8]">Developer text / Titles label</label>
                      <input
                        type="text"
                        value={footer.developerText}
                        onChange={(e) => setFooter({ ...footer, developerText: e.target.value })}
                        className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#06B6D4]"
                        placeholder="Web Developer & AI Agent Developer"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#94A3B8]">Developer URL Text Label</label>
                      <input
                        type="text"
                        value={footer.developerUrlLabel}
                        onChange={(e) => setFooter({ ...footer, developerUrlLabel: e.target.value })}
                        className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#06B6D4]"
                        placeholder="devrobayad.com"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#94A3B8]">Developer Website Link URL</label>
                      <input
                        type="text"
                        value={footer.developerUrl}
                        onChange={(e) => setFooter({ ...footer, developerUrl: e.target.value })}
                        className="w-full bg-[#0F0F1A] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#06B6D4]"
                        placeholder="https://devrobayad.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5">
                  <button
                    onClick={handleSaveFooter}
                    className="px-6 py-2.5 bg-[#06B6D4] text-slate-900 rounded-xl text-xs font-bold hover:brightness-110 cursor-pointer transition-all shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                  >
                    Save Footer Settings
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}
