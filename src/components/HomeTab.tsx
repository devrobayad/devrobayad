import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Terminal, Sparkles, Code2, Cpu, Upload } from 'lucide-react';
import { HeroData, AboutData } from '../types';

interface HomeTabProps {
  hero: HeroData | null;
  about: AboutData | null;
  setActiveTab: (tab: string) => void;
}

export default function HomeTab({ hero, about, setActiveTab }: HomeTabProps) {
  const heading = hero?.heading || "Hi, I'm Robayad Hasan Jam 👋";
  const words = hero?.typewriterTexts && hero.typewriterTexts.length > 0 
    ? hero.typewriterTexts 
    : ["Web Developer", "Full-Stack Engineer", "Problem Solver"];

  const defaultPhoto = "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=500&q=80";
  const bioPhoto = (about as any)?.bioPhoto || defaultPhoto;

  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullWord = words[currentWordIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing characters
        setCurrentText(fullWord.substring(0, currentText.length + 1));
        if (currentText === fullWord) {
          // Pause at complete word, then start deleting
          timer = setTimeout(() => setIsDeleting(true), 1500);
          return;
        }
      } else {
        // Deleting characters
        setCurrentText(fullWord.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          setTypingSpeed(100);
          return;
        }
      }

      setTypingSpeed(isDeleting ? 50 : 100);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words, typingSpeed]);

  return (
    <div className="relative min-h-[85vh] bg-[#0F0F1A] text-white flex items-center justify-center py-16 lg:py-24 overflow-hidden">
      
      {/* Dynamic Glowing Ambient Background Blobs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-[#7C3AED]/15 rounded-full blur-[120px] pointer-events-none select-none animate-[pulse_8s_infinite]" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-[#06B6D4]/15 rounded-full blur-[120px] pointer-events-none select-none animate-[pulse_6s_infinite_1s]" />
      
      {/* Subtle futuristic matrix grid backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff05_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none select-none" />

      {/* 🌸 FLOATING VECTOR 1: Pink Dots on LHS Column */}
      <div className="absolute top-24 left-6 sm:left-12 opacity-30 pointer-events-none select-none z-10">
        <svg width="45" height="45" viewBox="0 0 45 45" fill="currentColor" className="text-pink-500">
          <circle cx="8" cy="8" r="2.5" />
          <circle cx="18" cy="11" r="2" />
          <circle cx="28" cy="7" r="2.5" />
          <circle cx="11" cy="20" r="2" />
          <circle cx="22" cy="22" r="2.5" />
          <circle cx="33" cy="17" r="2" />
          <circle cx="9" cy="32" r="3" />
          <circle cx="21" cy="34" r="2" />
          <circle cx="31" cy="30" r="2.5" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full select-text">
        <div id="home-two-columns-wrapper" className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* DIVISION 1: DEVELOPER INFO COLUMN */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left max-w-2xl mx-auto lg:mx-0">
            
            {/* Tagline / Introduction badge */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm font-medium text-zinc-300"
            >
              <Sparkles size={14} className="text-[#06B6D4]" />
              <span>Interactive Portfolio & CMS Platform</span>
            </motion.div>

            {/* Majestic Main Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-[31px] sm:text-[43px] md:text-[55px] font-extrabold tracking-tight text-white leading-[1.15]"
            >
              {heading}
            </motion.h1>

            {/* Typing dynamic rotating display */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg sm:text-2xl md:text-3xl font-bold font-mono h-10 flex items-center justify-center lg:justify-start"
            >
              <span className="text-zinc-400">Professional </span>
              <span className="ml-2 sm:ml-3 bg-gradient-to-r from-[#7C3AED] via-[#06B6D4] to-[#EC4899] bg-clip-text text-transparent border-r-2 border-r-[#06B6D4] pr-1.5 animate-[blink_0.8s_infinite] inline-block">
                {currentText}
              </span>
            </motion.div>

            {/* High craftsmanship descriptive helper */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              I architect full-stack web products, responsive user interfaces, and robust database setups built for peak performance & enterprise scaling.
            </motion.p>

            {/* Calls to Action Buttons Row */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4 select-none"
            >
              <button
                onClick={() => setActiveTab('projects')}
                className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-[#7C3AED] via-[#06B6D4] to-[#EC4899] text-white hover:brightness-110 font-bold rounded-xl text-xs sm:text-sm hover:scale-105 active:scale-98 transition duration-200 shadow-[0_0_20px_rgba(6,182,212,0.25)] flex items-center justify-center gap-2 cursor-pointer"
              >
                Explore My Projects
                <ArrowRight size={16} />
              </button>

              <button
                onClick={() => setActiveTab('services')}
                className="w-full sm:w-auto px-8 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs sm:text-sm font-semibold text-white transition hover:scale-102 flex items-center justify-center gap-2 cursor-pointer"
              >
                View My Services
              </button>
            </motion.div>

            {/* Live System Tech Badge Accents */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="grid grid-cols-2 gap-3 max-w-md mx-auto lg:mx-0 pt-8 text-zinc-400 select-none text-left"
            >
              <div className="flex items-center gap-2 bg-white/3 border border-white/5 px-3 py-2 rounded-xl text-[10px] font-medium tracking-wide">
                <Code2 size={13} className="text-[#7C3AED]" />
                <span>REACT / TYPESCRIPT</span>
              </div>
              <div className="flex items-center gap-2 bg-white/3 border border-white/5 px-3 py-2 rounded-xl text-[10px] font-medium tracking-wide font-mono">
                <Cpu size={13} className="text-[#06B6D4]" />
                <span>SYSTEM ARCHITECTURE</span>
              </div>
            </motion.div>

          </div>

          {/* DIVISION 2: DEVELOPER PHOTO COLUMN */}
          <div className="lg:col-span-6 flex items-center justify-center relative select-none w-full">
            
            <div className="relative w-full aspect-square max-w-[380px] sm:max-w-[420px] lg:max-w-full flex items-center justify-center">
              
              {/* ✨ GORGEOUS DOODLE/VECTOR: Pink/neon curly ribbon layout accents */}
              <div className="absolute -top-6 -right-6 z-30 pointer-events-none select-none opacity-80 animate-[pulse_5s_infinite]">
                <svg width="100" height="90" viewBox="0 0 140 120" fill="none" stroke="#EC4899" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M10,25 C35,20 60,60 80,45 C95,35 75,10 60,25 C50,35 65,55 90,40" />
                  <path d="M95,35 L120,15" />
                  <path d="M98,48 L125,40" />
                  <path d="M92,58 L115,62" />
                </svg>
              </div>

              {/* 🌀 FLOATING SPIRAL: Below the photo container */}
              <div className="absolute -bottom-6 -left-6 z-30 pointer-events-none select-none opacity-70">
                <svg width="45" height="45" viewBox="0 0 60 60" fill="none" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round">
                  <path d="M30,30 C20,35 15,20 25,15 C38,10 48,25 35,38 C22,50 5,30 18,10 C25,2 45,5 50,22" />
                </svg>
              </div>

              {/* Ambient Glowing Halo Backdrop */}
              <div className="absolute w-full h-full rounded-full bg-gradient-to-tr from-[#7C3AED]/25 via-[#EC4899]/25 to-[#06B6D4]/10 blur-[40px] z-0 animate-[pulse_8s_infinite]" />

              {/* Precise Circular Sharp Gradient Backdrop */}
              <div className="absolute w-[92%] h-[92%] rounded-full bg-gradient-to-b from-[#7C3AED] via-[#EC4899] to-[#F43F5E] z-10 opacity-90 shadow-xl" />

              {/* Overflow Mask Container with elegant premium border */}
              <div className="relative z-20 w-[84%] h-[84%] rounded-full overflow-hidden border-[6px] border-white shadow-2xl bg-zinc-900 flex items-center justify-center">
                <img
                  src={bioPhoto}
                  alt={heading}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
