"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// MOVED DATA INSIDE TO PREVENT "MODULE NOT FOUND" ERRORS
const skills = [
  { 
    id: 1, 
    title: "The 60-30-10 Rule", 
    desc: "A classic decor color rule that helps create a balanced color palette for UI/UX.", 
    link: "https://www.interaction-design.org",
    video: "https://www.youtube.com/results?search_query=60+30+10+color+rule+design" 
  },
  { 
    id: 2, 
    title: "CSS Grid Magic", 
    desc: "Master the 3-column layout with just one line of code using grid-template-columns.", 
    link: "https://developer.mozilla.org",
    video: "https://www.youtube.com/results?search_query=css+grid+tutorial" 
  },
  { 
    id: 3, 
    title: "Glassmorphism", 
    desc: "Learn to create the frosted glass effect using backdrop-filter: blur().", 
    link: "https://web.dev/glassmorphism/",
    video: "https://www.youtube.com/results?search_query=glassmorphism+css+tutorial" 
  },
  { 
    id: 4, 
    title: "Typographic Hierarchy", 
    desc: "Organizing your text so users know exactly what to read first, second, and third.", 
    link: "https://fonts.google.com/knowledge",
    video: "https://www.youtube.com/results?search_query=typography+hierarchy+for+beginners" 
  }
];

export default function Home() {
  // Use index 0 as default, then randomize on mount
  const [skill, setSkill] = useState(skills[0]);
  const [mounted, setMounted] = useState(false);

  const randomize = () => {
    const randomIndex = Math.floor(Math.random() * skills.length);
    setSkill(skills[randomIndex]);
  };

  useEffect(() => {
    setMounted(true);
    randomize();
  }, []);

  // Prevent hydration mismatch
  if (!mounted) return <div className="min-h-screen bg-[#0a0a0a]" />;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500 flex flex-col items-center justify-center p-6 font-sans overflow-hidden relative">
      
      {/* BACKGROUND DECORATION */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-600 rounded-full blur-[100px]"></div>
      </div>

      {/* NAVIGATION */}
      <nav className="fixed top-0 w-full p-8 flex justify-between items-center z-10">
        <Link href="/" className="font-bold tracking-tighter text-xl">SKL_DLY</Link>
        <div className="flex gap-6 text-sm font-medium opacity-70">
          <Link href="/about" className="hover:opacity-100 transition-opacity">About</Link>
          <Link href="/contact" className="hover:opacity-100 transition-opacity">Contact</Link>
        </div>
      </nav>

      {/* MAIN CARD */}
      <main className="relative z-10 max-w-2xl w-full">
        <header className="mb-12">
          <button 
            onClick={randomize}
            className="inline-block px-3 py-1 rounded-md border border-zinc-800 text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-4 bg-zinc-900/50 hover:bg-zinc-800 transition-all cursor-pointer"
          >
            Click to Randomize ↻
          </button>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-6">
            {skill.title}
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 leading-relaxed max-w-md">
            {skill.desc}
          </p>
        </header>

        {/* ACTION LINKS */}
        <div className="flex flex-wrap gap-4">
          <a 
            href={skill.link}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-white text-black font-bold rounded-xl hover:scale-105 transition-transform"
          >
            Learn More
          </a>
          <a 
            href={skill.video}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-colors flex items-center gap-2"
          >
            <span>▶</span> Watch Tutorial
          </a>
        </div>
      </main>

      <footer className="fixed bottom-8 opacity-30 text-[10px] uppercase tracking-widest text-center">
        Developed by Chervan Cachaço for Advanced Web Technology
      </footer>
    </div>
  );
}