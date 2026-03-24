// src/app/contact/page.js
import Link from 'next/link';

export default function Contact() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white p-8 flex flex-col items-center justify-center text-center relative">
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-600 rounded-full blur-[100px] opacity-10"></div>
      
      <h1 className="text-5xl font-black mb-4 tracking-tighter">GET IN TOUCH</h1>
      <p className="text-zinc-500 mb-8">Developed by your favorite Graphic Designer & Developer.</p>
      
      <a 
        href="mailto:contact@yourdomain.com" 
        className="text-3xl md:text-5xl font-mono font-bold hover:text-blue-400 transition-colors break-all"
      >
        info@skldly.co.mz
      </a>

      <div className="mt-12">
        <Link href="/" className="px-8 py-3 bg-zinc-900 border border-zinc-800 rounded-xl hover:bg-zinc-800 transition-all">
          Back to Skills
        </Link>
      </div>
    </main>
  );
}