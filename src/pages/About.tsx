import { CheckCircle2, Users } from 'lucide-react';
import { useState } from 'react';
import { Reveal, RevealItem } from '../components/Reveal';
import { FAQ } from '../components/FAQ';
import { Testimonials } from '../components/Testimonials';

// import schoolImage from '../assets/images/school.jpg';
// import heroImage from '../assets/images/globe.jpg';

const schoolImage = "https://images.unsplash.com/photo-1531685250784-656f1ce011c3?q=80&w=1200&auto=format&fit=crop";
const heroImage = "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=2000&auto=format&fit=crop";

export default function About() {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleImageSize = () => setIsExpanded((prev) => !prev);
  return (
    <div className="w-full bg-white font-sans text-slate-900">
      {/* HERO BANNER SECTION */}
      <div className="relative py-24 md:py-32 overflow-hidden flex items-center justify-center border-b border-zinc-800">
        <div className="absolute inset-0 z-0">
          <img src={heroImage} alt="School Environment" className="w-full h-full object-cover scale-105" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#F7F7F7]"></div>
          <div className="absolute inset-0 bg-black/30 mix-blend-multiply"></div>
        </div>

        <Reveal
          staggerChildren
          direction="up"
          className="max-w-[1200px] mx-auto px-6 md:px-12 relative z-10 text-center w-full"
        >
          <RevealItem className="inline-block px-3 py-1 bg-[#e61e25]/20 text-[#e61e25] text-xs font-bold uppercase tracking-widest rounded-full mb-6 border border-[#e61e25]/30">
            Get to Know Us
          </RevealItem>
          <RevealItem>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-white mb-6 tracking-tight drop-shadow-lg">
              About Blooming Seed
            </h1>
          </RevealItem>
          <RevealItem>
            <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
              At Blooming Seed International School, we nurture young minds through quality education, strong values, and a supportive learning environment where every child can grow and succeed.
            </p>
          </RevealItem>
        </Reveal>
      </div>

      <section className="py-14 lg:py-24 max-w-[1200px] mx-auto px-6 md:px-12 bg-white">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {isExpanded && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-md">
              <div className="relative w-full h-full flex items-center justify-center max-w-7xl mx-auto">
                <img
                  src={schoolImage}
                  alt="School Fullscreen"
                  loading="lazy"
                  width="1200"
                  height="800"
                  className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                />
                <button
                  type="button"
                  onClick={toggleImageSize}
                  className="absolute top-4 right-4 z-10 flex items-center justify-center w-12 h-12 rounded-full bg-white text-black shadow-xl hover:bg-slate-200 transition-colors text-2xl font-light"
                  aria-label="Close fullscreen"
                >
                  ×
                </button>
              </div>
            </div>
          )}

          <Reveal
            direction="right"
            delay={0.2}
            className="order-2 md:order-1 relative group"
          >
            <div className="absolute -inset-4 bg-white rounded-3xl -z-10 shadow-sm border border-slate-200 hidden md:block transition-all duration-700 group-hover:scale-105 opacity-50"></div>
            <div className="overflow-hidden rounded-2xl shadow-lg relative">
              <img
                src={schoolImage}
                alt="School building exterior"
                loading="lazy"
                width="800"
                height="500"
                className="w-full object-cover transition-transform duration-1000 group-hover:scale-105 h-[500px]"
              />
              <button
                type="button"
                onClick={toggleImageSize}
                className="absolute bottom-4 right-4 z-10 flex items-center justify-center w-12 h-12 rounded-full bg-[#e61e25] text-white shadow-xl border border-red-200 hover:bg-red-600 transition-colors"
                aria-label="Expand image"
              >
                +
              </button>
            </div>
          </Reveal>
          <Reveal staggerChildren className="order-1 md:order-2">
            <RevealItem>
              <span className="block text-sm font-bold uppercase tracking-widest text-[#e61e25] mb-2">
                Our Mission and Vision
              </span>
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
              <p className="text-slate-600 text-lg mb-10 leading-relaxed border-l-4 border-[#e61e25] pl-6 italic bg-slate-50 py-4 font-medium">
                "We focus heavily on training students, helping them discover
                their potential from a very young age and giving them the
                foundation they need."
              </p>
            </RevealItem>
            <RevealItem className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-slate-200/50 hover:shadow-md transition-all hover:-translate-y-1 hover:border-[#e61e25]/30 duration-300">
                <div className="w-10 h-10 bg-[#e61e25]/10 text-[#e61e25] rounded-xl flex items-center justify-center mb-4">
                  <CheckCircle2 size={20} />
                </div>
                <h4 className="font-bold text-slate-900 text-lg mb-2">
                  Excellence in Education
                </h4>
                <p className="text-slate-500 text-sm">
                  Dedicated to high academic standards and moral development.
                </p>
              </div>
              <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-slate-200/50 hover:shadow-md transition-all hover:-translate-y-1 hover:border-[#e61e25]/30 duration-300">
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
      
      <section className="py-14 lg:py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-[1000px] mx-auto px-6 md:px-12">
          <Reveal className="text-center mb-12">
            <span className="block text-sm font-bold uppercase tracking-widest text-[#e61e25] mb-2">
              Why Parents Choose
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
              Blooming Seed International School
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed max-w-3xl mx-auto">
              At Blooming Seed International School (BSIS), we are committed to providing an exceptional educational experience that helps every child grow, learn, and succeed. Parents choose us because of our dedication to academic excellence, character development, and personalized learning.
            </p>
          </Reveal>

          <Reveal staggerChildren className="grid sm:grid-cols-2 gap-8">
            <RevealItem className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <h4 className="text-xl font-bold text-slate-900 mb-3">Quality Education</h4>
              <p className="text-slate-600 leading-relaxed">
                We provide a strong academic foundation through a well-structured curriculum designed to develop critical thinking, creativity, and problem-solving skills.
              </p>
            </RevealItem>
            <RevealItem className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <h4 className="text-xl font-bold text-slate-900 mb-3">Experienced and Caring Teachers</h4>
              <p className="text-slate-600 leading-relaxed">
                Our dedicated educators create a supportive learning environment where every child feels valued, encouraged, and motivated to achieve their best.
              </p>
            </RevealItem>
            <RevealItem className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <h4 className="text-xl font-bold text-slate-900 mb-3">Child-Centered Learning</h4>
              <p className="text-slate-600 leading-relaxed">
                We recognize that every child is unique. Our teaching approach focuses on individual strengths, learning styles, and developmental needs to help each student reach their full potential.
              </p>
            </RevealItem>
            <RevealItem className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <h4 className="text-xl font-bold text-slate-900 mb-3">Safe and Nurturing Environment</h4>
              <p className="text-slate-600 leading-relaxed">
                We maintain a secure, welcoming, and inclusive atmosphere where students can learn, grow, and build confidence.
              </p>
            </RevealItem>
          </Reveal>
        </div>
      </section>

      <Testimonials />
      
      {/* FAQ SECTION */}
      <FAQ />
    </div>
  );
}
