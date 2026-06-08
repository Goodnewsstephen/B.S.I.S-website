import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, Mail } from 'lucide-react';
import { useState } from 'react';
import { LogoSVG } from './Logo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Admission', href: '/admission' },
    { name: 'Contact Us', href: '/contact' },
  ];

  const bgColor = 'bg-white/80 backdrop-blur-md';
  const textColor = 'text-slate-600 tracking-wide';
  const hoverColor = 'hover:text-[#e61e25]';
  const activeColor = 'text-[#e61e25] font-semibold';

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/50 bg-white/80 backdrop-blur-xl shadow-sm filter">
      <nav className={`w-full py-4 px-6 md:px-12 flex justify-between items-center bg-transparent`}>
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2 group">
            <LogoSVG className="w-10 h-10 transition-transform group-hover:scale-105" />
            <div className="flex flex-col justify-center">
              <span className="font-bold text-lg sm:text-xl md:text-lg lg:text-xl tracking-tight uppercase leading-none">
                BLOOMING SEED
              </span>
              <span className="text-[10px] sm:text-xs md:text-[10px] lg:text-xs font-semibold text-[#e61e25] uppercase leading-none mt-1 tracking-wider lowercase">
                international school
              </span>
            </div>
          </Link>
        </div>
        
        <div className="hidden lg:flex gap-8 text-sm font-medium">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className={`${location.pathname === item.href ? activeColor : textColor} transition-colors ${hoverColor}`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex">
          <a
            href="https://wa.me/2348134832081?text=Hello,%20I%20would%20like%20to%20learn%20more%20about%20admissions%20at%20Blooming%20Seed%20International%20School."
            className="btn-glow bg-[#e61e25] text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-[#c41920] transition-colors"
          >
            Enquire Now
          </a>
        </div>

        <div className="flex items-center lg:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-500 hover:text-[#e61e25] p-2"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-3 rounded-md text-base font-medium ${
                  location.pathname === item.href
                    ? 'bg-[#e61e25]/10 text-[#e61e25]'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-[#e61e25]'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 pb-2">
               <a
                href="https://wa.me/2348134832081?text=Hello,%20I%20would%20like%20to%20learn%20more%20about%20admissions%20at%20Blooming%20Seed%20International%20School."
                onClick={() => setIsOpen(false)}
                className="btn-glow block w-full text-center bg-[#e61e25] text-white px-5 py-3 rounded-md text-base font-medium hover:bg-[#c41920]"
              >
                Enquire Now
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
