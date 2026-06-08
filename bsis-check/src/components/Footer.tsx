import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal, RevealItem } from './Reveal';

export default function Footer() {
  return (
    <footer className="w-full py-12 px-6 md:px-12 bg-white border-t border-slate-200">
      <Reveal staggerChildren className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
        
        {/* Brand */}
        <RevealItem className="flex-1">
          <Link to="/" className="text-xl font-bold tracking-tight uppercase block mb-4 text-slate-900">
            Blooming Seed <span className="text-[#FF6321]">International School</span>
          </Link>
          <p className="text-slate-500 text-sm mb-6 max-w-sm leading-relaxed">
            Raising confident academically sound children for global impact
          </p>
        </RevealItem>

        {/* Quick Links & Contact Info */}
        <RevealItem className="grid grid-cols-2 lg:grid-cols-3 gap-8 w-full md:w-auto">
          <div className="flex flex-col gap-3 text-sm">
            <span className="text-slate-400 uppercase text-[10px] font-bold tracking-widest mb-1">Quick Links</span>
            <Link to="/" className="text-slate-600 hover:text-[#FF6321] transition-colors font-medium">Home</Link>
            <Link to="/about" className="text-slate-600 hover:text-[#FF6321] transition-colors font-medium">About Us</Link>
            <Link to="/services" className="text-slate-600 hover:text-[#FF6321] transition-colors font-medium">Our Programs</Link>
            <Link to="/contact" className="text-slate-600 hover:text-[#FF6321] transition-colors font-medium">Contact</Link>
          </div>

          <div className="flex flex-col gap-3 text-sm col-span-2 sm:col-span-1">
            <span className="text-slate-400 uppercase text-[10px] font-bold tracking-widest mb-1">Address</span>
            <span className="text-slate-600 font-medium">23 Ihediohama St,<br/>Diobu, Port Harcourt</span>
          </div>

          <div className="flex flex-col gap-3 text-sm">
             <span className="text-slate-400 uppercase text-[10px] font-bold tracking-widest mb-1">Contact</span>
             <a href="tel:08134832081" className="text-[#FF6321] font-bold hover:text-[#e5591e] transition-colors">08134832081</a>
             <a href="mailto:bloomingseed@gmail.com" className="text-slate-600 font-medium hover:text-[#FF6321] transition-colors">bloomingseed@gmail.com</a>
          </div>
        </RevealItem>
      </Reveal>
      
      <Reveal className="max-w-[1200px] mx-auto mt-12 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-400 text-xs">
          &copy; {new Date().getFullYear()} Blooming Seed International School. All rights reserved.
        </p>
      </Reveal>
    </footer>
  );
}
