import {
  ArrowRight,
  BookOpen,
  Clock,
  MapPin,
  Phone,
  GraduationCap,
  Users,
  Heart,
  Star,
  CheckCircle2,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import { Reveal, RevealItem } from '../components/Reveal';
import { FloatingShape } from '../components/FloatingShape';
import { Testimonials } from '../components/Testimonials';

// Provide high-quality generic photos for the school context
// Remove local image imports as we will use high-quality Unsplash URLs
// import childImage from '../assets/images/hero.png';
// import globeImage from '../assets/images/globe.jpg';
// import penImage from '../assets/images/pen.jpg';
// import schoolImage from '../assets/images/school.jpg';

export default function Home() {
  return (
    <div className="w-full text-slate-900 font-sans bg-transparent">
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-[calc(100vh-73px)] lg:h-[calc(100vh-76px)] flex items-center justify-center border-none overflow-hidden">
        {/* Dark Overlay over school kids image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/hero.jpg"
            alt="Blooming Seed Students"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#F7F7F7]"></div>
          <div className="absolute inset-0 bg-black/30 mix-blend-multiply"></div>
        </div>

        <div className="max-w-[1200px] mx-auto px-6 md:px-12 relative z-10 w-full">
          <Reveal
            staggerChildren
            direction="up"
            className="flex flex-col items-center justify-center text-center w-full"
          >
            <RevealItem className="inline-block px-3 py-1 bg-[#e61e25]/20 text-[#e61e25] text-xs font-bold uppercase tracking-widest rounded-full mb-6 relative w-max border border-[#e61e25]/30">
              Education for Excellence
            </RevealItem>
            <RevealItem>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold leading-[1.1] mb-6 tracking-tight text-white max-w-4xl mx-auto drop-shadow-lg">
                Cultivating the{' '}
                <span className="text-[#e61e25] drop-shadow-md">
                  next generation
                </span>{' '}
                of leaders.
              </h1>
            </RevealItem>
            <RevealItem>
              <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl mx-auto leading-relaxed">
                Blooming Seed International School, Nurturing Confident Kids for
                Greatness through a joyful, world-class curriculum in the heart
                of Port Harcourt.
              </p>
            </RevealItem>
            <RevealItem className="flex flex-col sm:flex-row gap-4 justify-center w-full">
              <Link
                to="/contact"
                className="btn-glow inline-flex justify-center bg-[#e61e25] hover:bg-[#c41920] px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-red-200/20 text-white text-center transition-colors"
              >
                Visit Us
              </Link>
              <a
                href="tel:08134832081"
                className="inline-flex justify-center bg-white/10 backdrop-blur-sm border border-white/20 hover:border-white/40 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg text-center transition-colors"
              >
                Contact Us
              </a>
            </RevealItem>
          </Reveal>
        </div>
      </section>

      {/* 2. SERVICES SECTION */}
      <section
        className="bg-white py-14 lg:py-24 border-t border-slate-200/50"
        id="services"
      >
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <Reveal className="mb-12 border-b border-slate-200/50 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="block text-sm font-bold uppercase tracking-widest text-[#e61e25] mb-2">
                Our Core Services
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 tracking-tight">
                Foundation for a Bright Future
              </h2>
            </div>
            <p className="text-slate-600 max-w-md">
              We focus on training students with comprehensive educational
              programs tailored for different developmental stages.
            </p>
          </Reveal>

          <Reveal staggerChildren className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Creche & Nursery',
                icon: '01',
                desc: 'A warm, safe, and stimulating environment where your little ones can explore and grow through play-based learning.',
              },
              {
                title: 'Primary Education',
                icon: '02',
                desc: 'Laying a strong academic foundation with engaging subjects, developing critical thinking and core life skills.',
              },
              {
                title: 'Secondary School',
                icon: '03',
                desc: 'A rigorous and inspiring curriculum designed to prepare students for higher education and future career success with strong moral values.',
              },
            ].map((service, idx) => (
              <RevealItem key={idx}>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col gap-6 hover:shadow-md hover:-translate-y-1 transition-all duration-300 h-full cursor-pointer group">
                  <div className="w-14 h-14 bg-slate-100 text-slate-400 flex items-center justify-center rounded-xl font-bold text-xl transition-colors group-hover:bg-[#e61e25]/10 group-hover:text-[#e61e25]">
                    {service.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-slate-900 mb-3 group-hover:text-[#e61e25] transition-colors">
                      {service.title}
                    </h4>
                    <p className="text-slate-600 leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 3. ABOUT & TRUST / WHY CHOOSE US */}
      <section className="py-14 lg:py-24 bg-black text-white border-t border-zinc-800">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <Reveal
            direction="right"
            className="lg:col-span-5 order-2 lg:order-1 relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-2xl w-full h-56 group border border-zinc-800/50">
                <img
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop"
                  alt="Students learning around a globe"
                  loading="lazy"
                  width="800"
                  height="600"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                />
              </div>
              <div className="overflow-hidden rounded-2xl w-full h-56 mt-8 group border border-zinc-800/50">
                <img
                  src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=800&auto=format&fit=crop"
                  alt="Student using a pen for studies"
                  loading="lazy"
                  width="800"
                  height="600"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                />
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#e61e25] text-white w-24 h-24 rounded-full flex items-center justify-center font-bold text-center leading-tight shadow-xl shadow-red-900/50 border-4 border-slate-900">
              Est.
              <br />
              2024
            </div>
          </Reveal>
          <Reveal staggerChildren className="lg:col-span-7 order-1 lg:order-2">
            <RevealItem>
              <span className="block text-sm font-bold uppercase tracking-widest text-[#e61e25] mb-4">
                About Our School
              </span>
            </RevealItem>
            <RevealItem>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6 tracking-tight">
                Empowering the Next Generation
              </h2>
            </RevealItem>
            <RevealItem>
              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                At Blooming Seed International School, we believe every child is
                a unique seed that, when nurtured correctly, will bloom into a
                brilliant mind. Located in the heart of Diobu, we provide an
                accessible, high-quality, and modern learning environment.
              </p>
            </RevealItem>

            <RevealItem className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                'Experienced teaching staff',
                'Spacious, safe classrooms',
                'Academic excellence',
                'Community-focused',
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 bg-zinc-900/50 p-4 rounded-xl border border-zinc-800/50 hover:border-[#e61e25]/50 transition-colors"
                >
                  <div className="w-2 h-2 rounded-full bg-[#e61e25]"></div>
                  <span className="text-slate-200 font-semibold text-sm">
                    {item}
                  </span>
                </div>
              ))}
            </RevealItem>

            <RevealItem>
              <Link
                to="/about"
                className="btn-glow inline-flex items-center justify-center px-6 py-3 bg-[#e61e25] text-white rounded-xl font-bold hover:bg-[#c41920] shadow-lg shadow-red-900/50 transition-colors hover:-translate-y-0.5"
              >
                Read More About Us
              </Link>
            </RevealItem>
          </Reveal>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="py-14 lg:py-24 bg-white border-t border-slate-200/50">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <Reveal className="mb-12 text-center">
            <span className="block text-sm font-bold uppercase tracking-widest text-[#e61e25] mb-2">
              Our Gallery
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
              Life at Blooming Seed
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Take a glimpse into our vibrant learning environment where
              students discover, play, and grow every day.
            </p>
          </Reveal>

          <Reveal
            staggerChildren
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              '/src/assets/images/WhatsApp Image 2026-06-08 at 10.20.04 PM (1).jpeg',
              '/src/assets/images/WhatsApp Image 2026-06-08 at 10.20.04 PM.jpeg',
              '/src/assets/images/WhatsApp Image 2026-06-08 at 10.20.05 PM (1).jpeg',
              '/src/assets/images/WhatsApp Image 2026-06-08 at 10.20.05 PM.jpeg',
              '/src/assets/images/WhatsApp Image 2026-06-08 at 10.20.06 PM.jpeg',
              '/src/assets/images/WhatsApp Image 2026-06-08 at 10.23.19 PM.jpeg',
            ].map((src, idx) => (
              <RevealItem
                key={idx}
                className="overflow-hidden rounded-2xl h-64 group bg-slate-100 shadow-sm border border-slate-200/50"
              >
                <img
                  src={src}
                  alt={`Blooming Seed International School Gallery Image ${idx + 1}`}
                  loading="lazy"
                  width="800"
                  height="600"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* 4. SESSION TIMES */}
      <section className="py-14 lg:py-24 bg-slate-50 border-t border-slate-200/50">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <Reveal className="bg-[#e61e25] rounded-3xl p-8 lg:p-14 shadow-xl shadow-red-200 flex flex-col lg:flex-row items-center justify-between gap-12 text-white relative overflow-hidden group">
            <FloatingShape className="absolute right-0 top-0 w-64 h-64 bg-white opacity-5 rounded-full filter blur-xl transform translate-x-1/3 -translate-y-1/3 transition-transform duration-1000 group-hover:scale-110" />
            <FloatingShape
              delay={1}
              duration={10}
              className="absolute left-0 bottom-0 w-48 h-48 bg-black opacity-5 rounded-full filter blur-xl transform -translate-x-1/4 translate-y-1/4 transition-transform duration-1000 group-hover:scale-110"
            />

            <div className="lg:w-1/2 relative z-10">
              <span className="block text-sm font-bold uppercase tracking-widest text-red-200 mb-4">
                Schedule
              </span>
              <h2 className="text-4xl lg:text-5xl font-extrabold mb-6 tracking-tight">
                Our Session Times
              </h2>
              <p className="text-red-50 text-lg max-w-md leading-relaxed">
                We operate from Monday to Friday, providing a structured yet
                vibrant daily routine for our students.
              </p>
            </div>
            <div className="lg:w-1/2 w-full max-w-lg bg-white text-slate-900 rounded-2xl p-8 shadow-xl relative z-10 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-slate-100 group/item">
                  <span className="font-bold text-slate-700 group-hover/item:text-[#e61e25] transition-colors">
                    Monday - Friday
                  </span>
                  <span className="text-[#e61e25] font-extrabold bg-[#e61e25]/10 px-4 py-2 rounded-lg">
                    7:00 AM - 3:00 PM
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-slate-100 text-slate-400 group/item">
                  <span className="font-semibold group-hover/item:text-slate-600 transition-colors">
                    Saturday
                  </span>
                  <span className="bg-slate-100 px-4 py-2 rounded-lg text-sm font-bold">
                    Closed
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 text-slate-400 group/item">
                  <span className="font-semibold group-hover/item:text-slate-600 transition-colors">
                    Sunday
                  </span>
                  <span className="bg-slate-100 px-4 py-2 rounded-lg text-sm font-bold">
                    Closed
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* LOCATION & CONTACT QUICK ACTION */}
      <section
        className="py-14 lg:py-24 bg-black text-white border-t border-zinc-800"
        id="contact"
      >
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <Reveal className="mb-12 max-w-2xl">
            <span className="block text-sm font-bold uppercase tracking-widest text-[#e61e25] mb-2">
              Get in Touch
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
              We'd Love to Hear From You
            </h2>
            <p className="text-lg text-slate-300">
              Ready to enroll or have questions about our curriculum? Reach out
              to us directly or visit our school.
            </p>
          </Reveal>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <Reveal
              direction="up"
              className="lg:col-span-7 bg-zinc-900/50 backdrop-blur-sm p-8 md:p-10 rounded-3xl border border-zinc-800/50"
            >
              <form
                action="https://formspree.io/f/xojbazpe"
                method="POST"
                className="space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-300 mb-2">
                      Parent's Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full px-4 py-4 rounded-xl border border-zinc-800 focus:border-[#e61e25] focus:ring-1 focus:ring-[#e61e25] outline-none transition-all bg-black text-white placeholder-slate-500"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-300 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full px-4 py-4 rounded-xl border border-zinc-800 focus:border-[#e61e25] focus:ring-1 focus:ring-[#e61e25] outline-none transition-all bg-black text-white placeholder-slate-500"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    className="w-full px-4 py-4 rounded-xl border border-zinc-800 focus:border-[#e61e25] focus:ring-1 focus:ring-[#e61e25] outline-none transition-all bg-black text-white placeholder-slate-500"
                    placeholder="0813 483 2081"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-300 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    className="w-full px-4 py-4 rounded-xl border border-zinc-800 focus:border-[#e61e25] focus:ring-1 focus:ring-[#e61e25] outline-none transition-all bg-black text-white placeholder-slate-500"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="btn-glow w-full py-4 bg-[#e61e25] hover:bg-[#c41920] shadow-lg shadow-red-900/50 text-white rounded-xl font-bold text-lg transition-colors"
                >
                  Send Message
                </button>
              </form>
            </Reveal>

            <Reveal staggerChildren className="lg:col-span-5 space-y-6">
              <RevealItem>
                <div className="bg-zinc-900/50 backdrop-blur-sm p-6 rounded-2xl border border-zinc-800/50 flex items-start gap-4 hover:border-[#e61e25]/50 hover:shadow-md hover:-translate-y-1 transition-all">
                  <div className="w-12 h-12 bg-[#e61e25]/10 text-[#e61e25] flex items-center justify-center rounded-xl shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg mb-1">
                      Our Location
                    </h4>
                    <p className="text-slate-300 text-sm mb-3">
                      23 Ihediohama Street, Diobu,
                      <br />
                      Port Harcourt, River State
                    </p>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=23+ihediohama+street,+diobu,+port+harcourt+River+state"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#e61e25] font-bold text-sm hover:underline"
                    >
                      Get Directions
                    </a>
                  </div>
                </div>
              </RevealItem>

              <RevealItem>
                <div className="bg-zinc-900/50 backdrop-blur-sm p-6 rounded-2xl border border-zinc-800/50 flex items-start gap-4 hover:border-[#e61e25]/50 hover:shadow-md hover:-translate-y-1 transition-all">
                  <div className="w-12 h-12 bg-black/50 text-slate-400 flex items-center justify-center rounded-xl shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg mb-1">
                      Chat on WhatsApp
                    </h4>
                    <p className="text-slate-300 text-sm mb-3">
                      We're available Monday to Friday
                    </p>
                    <a
                      href="tel:08134832081"
                      className="block text-xl font-extrabold text-[#e61e25] hover:text-[#c41920] transition-colors mb-2"
                    >
                      0813 483 2081
                    </a>
                    <a
                      href="https://wa.me/2348134832081?text=Hello,%20I%20would%20like%20to%20learn%20more%20about%20admissions%20at%20Blooming%20Seed%20International%20School."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-slate-400 font-semibold text-sm hover:text-slate-200 transition-colors"
                    >
                      Message on WhatsApp
                    </a>
                  </div>
                </div>
              </RevealItem>

              <RevealItem>
                <div className="bg-zinc-900/50 backdrop-blur-sm p-6 rounded-2xl border border-zinc-800/50 flex items-start gap-4 hover:border-[#e61e25]/50 hover:shadow-md hover:-translate-y-1 transition-all">
                  <div className="w-12 h-12 bg-black/50 text-slate-400 flex items-center justify-center rounded-xl shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg mb-1">
                      Opening Hours
                    </h4>
                    <p className="text-slate-300 text-sm">
                      Monday - Friday
                      <br />
                      7:00 AM - 3:00 PM
                    </p>
                  </div>
                </div>
              </RevealItem>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
