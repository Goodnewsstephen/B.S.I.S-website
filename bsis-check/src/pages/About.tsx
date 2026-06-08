import { CheckCircle2, Users } from 'lucide-react';
import { useState } from 'react';
import { Reveal, RevealItem } from '../components/Reveal';

import schoolImage from '../assets/images/school.jpg';

export default function About() {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleImageSize = () => setIsExpanded((prev) => !prev);
  return (
    <div className="w-full bg-transparent font-sans text-slate-900">
      <div className="bg-transparent py-14 md:py-20 border-b border-slate-200/50">
        <Reveal
          staggerChildren
          className="max-w-[1200px] mx-auto px-6 md:px-12"
        >
          <RevealItem className="inline-block px-3 py-1 bg-[#FF6321]/10 text-[#FF6321] text-xs font-bold uppercase tracking-widest rounded-full mb-6">
            Get to Know Us
          </RevealItem>
          <RevealItem>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
              About Blooming Seed
            </h1>
          </RevealItem>
          <RevealItem>
            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
              Nurturing bright minds. We provide the best foundation for a
              brilliant future.
            </p>
          </RevealItem>
        </Reveal>
      </div>

      <section className="py-14 lg:py-20 max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <Reveal
            direction="right"
            delay={0.2}
            className="order-2 md:order-1 relative group"
          >
            <div className="absolute -inset-4 bg-white rounded-3xl -z-10 shadow-sm border border-slate-200 hidden md:block transition-all duration-700 group-hover:scale-105 opacity-50"></div>
            <div className="overflow-hidden rounded-2xl shadow-lg relative">
              <img
                src={schoolImage}
                alt="School"
                className={`w-full object-cover transition-transform duration-1000 group-hover:scale-105 ${isExpanded ? 'h-[760px] md:h-[780px]' : 'h-[500px]'}`}
              />
              <button
                type="button"
                onClick={toggleImageSize}
                className="absolute bottom-4 right-4 z-10 flex items-center justify-center w-12 h-12 rounded-full bg-[#FF6321] text-white shadow-xl border border-orange-200 hover:bg-orange-600 transition-colors"
                aria-label={isExpanded ? 'Collapse image' : 'Expand image'}
              >
                {isExpanded ? '×' : '+'}
              </button>
            </div>
          </Reveal>
          <Reveal staggerChildren className="order-1 md:order-2">
            <RevealItem>
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#FF6321] mb-2">
                Our Mission and Vision
              </h3>
            </RevealItem>
            <RevealItem>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">
                Committed to Excellence
              </h2>
            </RevealItem>
            <RevealItem>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                At Blooming Seed International School, located at 23 Ihediohama
                street, Diobu, Port Harcourt, River state, our core mission is
                to provide an educational environment that fosters holistic
                development.
              </p>
            </RevealItem>
            <RevealItem>
              <p className="text-slate-600 text-lg mb-10 leading-relaxed border-l-4 border-[#FF6321] pl-6 italic bg-slate-50 py-4 font-medium">
                "We focus heavily on training students, helping them discover
                their potential from a very young age and giving them the
                foundation they need."
              </p>
            </RevealItem>
            <RevealItem className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-slate-200/50 hover:shadow-md transition-all hover:-translate-y-1 hover:border-[#FF6321]/30 duration-300">
                <div className="w-10 h-10 bg-[#FF6321]/10 text-[#FF6321] rounded-xl flex items-center justify-center mb-4">
                  <CheckCircle2 size={20} />
                </div>
                <h4 className="font-bold text-slate-900 text-lg mb-2">
                  Excellence in Education
                </h4>
                <p className="text-slate-500 text-sm">
                  Dedicated to high academic standards and moral development.
                </p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-slate-200/50 hover:shadow-md transition-all hover:-translate-y-1 hover:border-[#FF6321]/30 duration-300">
                <div className="w-10 h-10 bg-slate-100/50 text-slate-600 rounded-xl flex items-center justify-center mb-4">
                  <Users size={20} />
                </div>
                <h4 className="font-bold text-slate-900 text-lg mb-2">
                  Community Focus
                </h4>
                <p className="text-slate-500 text-sm">
                  Building a supportive community of teachers, students, and
                  parents.
                </p>
              </div>
            </RevealItem>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
