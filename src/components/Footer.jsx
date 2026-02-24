import React from 'react';
import { Heart } from 'lucide-react';

const footerLinks = ['Global Registry', 'Annual Reports', 'Partner Portal', 'Legal Insight'];

const Footer = () => (
  <footer className="bg-slate-950 py-32 text-white">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <div className="flex items-center justify-center gap-4 mb-10">
        <Heart className="w-10 h-10 text-rose-500 fill-rose-500 animate-pulse" />
        <span className="text-3xl font-black tracking-tighter">IMPACT CONNECT</span>
      </div>
      <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed mb-16 font-medium">
        Empowering global change through local action. Our mission is to categorize and connect volunteers with
        high-impact initiatives worldwide.
      </p>
      <div className="flex flex-wrap justify-center gap-12 text-slate-600 text-xs font-black uppercase tracking-[0.4em]">
        {footerLinks.map((link) => (
          <span key={link} className="hover:text-indigo-400 transition-colors cursor-pointer">
            {link}
          </span>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;