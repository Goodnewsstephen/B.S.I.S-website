import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal, RevealItem } from './Reveal';

export default function Footer() {
  return (
    <footer className="w-full py-16 px-6 md:px-12 bg-[#020202] border-t border-zinc-800 text-white font-sans">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Column 1: Company Description */}
        <RevealItem className="flex flex-col">
          <Link to="/" className="text-xl font-bold tracking-tight uppercase block mb-4 text-white">
            Blooming Seed <span className="text-[#e61e25]">International</span>
          </Link>
          <p className="text-slate-400 text-sm leading-relaxed mb-6">
            Raising confident academically sound children for global impact. We provide the best foundation for a brilliant future.
          </p>
        </RevealItem>

        {/* Column 2: Quick Links */}
        <RevealItem className="flex flex-col gap-4 text-sm">
          <span className="text-white font-bold tracking-widest mb-1 title-font">QUICK LINKS</span>
          <Link to="/" className="text-slate-400 hover:text-[#e61e25] transition-colors font-medium">Home</Link>
          <Link to="/about" className="text-slate-400 hover:text-[#e61e25] transition-colors font-medium">About Us</Link>
          <Link to="/admission" className="text-slate-400 hover:text-[#e61e25] transition-colors font-medium">Admission</Link>
          <Link to="/contact" className="text-slate-400 hover:text-[#e61e25] transition-colors font-medium">Contact Us</Link>
        </RevealItem>

        {/* Column 3: Our Programs */}
        <RevealItem className="flex flex-col gap-4 text-sm">
          <span className="text-white font-bold tracking-widest mb-1 title-font">OUR PROGRAMS</span>
          <span className="text-slate-400 font-medium">Crèche</span>
          <span className="text-slate-400 font-medium">Nursery School</span>
          <span className="text-slate-400 font-medium">Primary School</span>
          <span className="text-slate-400 font-medium">After-School Care</span>
          <span className="text-slate-400 font-medium">Summer Programs</span>
        </RevealItem>

        {/* Column 4: Contact Information */}
        <RevealItem className="flex flex-col gap-4 text-sm">
          <span className="text-white font-bold tracking-widest mb-1 title-font">CONTACT INFORMATION</span>
          <span className="text-slate-400 font-medium flex items-center gap-3"><MapPin size={16} /> 23 Ihediohama St, Diobu, PH</span>
          <a href="tel:08134832081" className="text-slate-400 font-medium hover:text-[#e61e25] transition-colors flex items-center gap-3"><Phone size={16} /> +234 813 483 2081</a>
          <a href="mailto:bloomingseed@gmail.com" className="text-slate-400 font-medium hover:text-[#e61e25] transition-colors flex items-center gap-3"><Mail size={16} /> bloomingseed@gmail.com</a>
          <a href="https://wa.me/2348134832081?text=Hello,%20I%20would%20like%20to%20learn%20more%20about%20admissions%20at%20Blooming%20Seed%20International%20School." target="_blank" rel="noopener noreferrer" className="text-slate-400 font-medium hover:text-[#e61e25] transition-colors flex items-center gap-3">💬 Chat on WhatsApp</a>
        </RevealItem>
      </div>
      
      {/* Bottom Bar */}
      <Reveal className="max-w-[1200px] mx-auto mt-16 pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-500">
        <p>
          &copy; {new Date().getFullYear()} BLOOMING SEED INTERNATIONAL SCHOOL. All Rights Reserved.
        </p>
        <div className="flex gap-4">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <span className="text-zinc-700">|</span>
          <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
          <span className="text-zinc-700">|</span>
          <Link to="/admission" className="hover:text-white transition-colors">Admission</Link>
          <span className="text-zinc-700">|</span>
          <Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link>
        </div>
      </Reveal>
    </footer>
  );
}
