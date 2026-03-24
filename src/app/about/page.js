// src/app/about/page.js
import Link from 'next/link';

export default function About() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white p-8 flex flex-col items-center justify-center relative">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-10">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-2xl border border-zinc-800 p-10 rounded-2xl bg-zinc-900/30 z-10">
        <h1 className="text-4xl font-black mb-6 tracking-tighter uppercase text-blue-400">About SKL_DLY</h1>
        <p className="text-zinc-400 text-lg leading-relaxed mb-6">
          SKL_DLY (Skill Daily) is a minimalist micro-learning tool designed to solve "tutorial hell." 
          Instead of overwhelming you with a massive library of content, the platform presents exactly one high-impact skill or concept at a time.
        </p>
        <p className="text-zinc-400 text-lg leading-relaxed mb-8">
          The goal is simple: Every refresh provides a new, random skill to help you grow as a developer and designer.
        </p>
        <Link href="/" className="px-6 py-2 border border-zinc-800 rounded-full hover:bg-white hover:text-black transition-all font-bold">
          ← Back Home
        </Link>
      </div>
    </main>
  );
}