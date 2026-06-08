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

import childImage from '../assets/images/hero.png';
import globeImage from '../assets/images/globe.jpg';
import penImage from '../assets/images/pen.jpg';

export default function Home() {
  return (
    <div className="w-full text-slate-900 font-sans bg-transparent">
      {/* 1. HERO SECTION */}
      <section className="bg-transparent border-b border-slate-200/50">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-12 min-h-[600px] gap-0">
          <Reveal
            staggerChildren
            direction="up"
            className="md:col-span-7 p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-white/70 backdrop-blur-md relative z-10 w-full h-full"
          >
            <RevealItem className="inline-block px-3 py-1 bg-[#FF6321]/10 text-[#FF6321] text-xs font-bold uppercase tracking-widest rounded-full mb-6 relative w-max">
              Education for Excellence
            </RevealItem>
            <RevealItem>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] mb-6 tracking-tight text-slate-900">
                Cultivating the{' '}
                <span className="text-[#FF6321]">next generation</span> of
                leaders.
              </h1>
            </RevealItem>
            <RevealItem>
              <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
                Blooming Seed International School, Nurturing Confident Kids for
                Greatness through a joyful, world-class curriculum in the heart
                of Port Harcourt.
              </p>
            </RevealItem>
            <RevealItem className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="btn-glow bg-[#FF6321] hover:bg-[#e5591e] px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-orange-200 text-white text-center transition-colors"
              >
                Visit Us
              </Link>
              <a
                href="tel:08134832081"
                className="bg-white/50 backdrop-blur-sm border-2 border-slate-200 hover:border-slate-300 hover:bg-white text-slate-700 px-8 py-4 rounded-xl font-bold text-lg text-center transition-colors"
              >
                Contact Us
              </a>
            </RevealItem>
          </Reveal>
          <Reveal
            direction="left"
            delay={0.2}
            className="md:col-span-5 relative min-h-[400px] flex items-center justify-center overflow-hidden"
          >
            <img
              src={childImage}
              alt="Happy student with painted hands"
              className="w-[90%] max-w-[380px] max-h-[520px] object-contain object-center rounded-[2rem] shadow-2xl shadow-slate-200/50 hover:scale-105 transition-transform duration-1000 ease-out cursor-pointer"
            />
          </Reveal>
        </div>
      </section>

      {/* 2. SERVICES SECTION */}
      <section
        className="bg-transparent py-14 lg:py-20 border-t border-slate-200/50"
        id="services"
      >
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <Reveal className="mb-12 border-b border-slate-200/50 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#FF6321] mb-2">
                Our Core Services
              </h3>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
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
                  <div className="w-14 h-14 bg-slate-100 text-slate-400 flex items-center justify-center rounded-xl font-bold text-xl transition-colors group-hover:bg-[#FF6321]/10 group-hover:text-[#FF6321]">
                    {service.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-slate-900 mb-3 group-hover:text-[#FF6321] transition-colors">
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
      <section className="py-14 lg:py-20 bg-transparent border-t border-slate-200/50">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <Reveal
            direction="right"
            className="lg:col-span-5 order-2 lg:order-1 relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-2xl w-full h-56 group">
                <img
                  src={globeImage}
                  alt="Globe"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="overflow-hidden rounded-2xl w-full h-56 mt-8 group">
                <img
                  src={penImage}
                  alt="Pen"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#FF6321] text-white w-24 h-24 rounded-full flex items-center justify-center font-bold text-center leading-tight shadow-xl shadow-orange-200 border-4 border-white">
              Est.
              <br />
              2024
            </div>
          </Reveal>
          <Reveal staggerChildren className="lg:col-span-7 order-1 lg:order-2">
            <RevealItem>
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">
                About Our School
              </h3>
            </RevealItem>
            <RevealItem>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
                Empowering the Next Generation
              </h2>
            </RevealItem>
            <RevealItem>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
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
                  className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100 hover:border-[#FF6321]/30 transition-colors"
                >
                  <div className="w-2 h-2 rounded-full bg-[#FF6321]"></div>
                  <span className="text-slate-700 font-semibold text-sm">
                    {item}
                  </span>
                </div>
              ))}
            </RevealItem>

            <RevealItem>
              <Link
                to="/about"
                className="btn-glow inline-flex items-center justify-center px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors hover:-translate-y-0.5"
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
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#FF6321] mb-2">
              Our Gallery
            </h3>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
              Life at Blooming Seed
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Take a glimpse into our vibrant learning environment where students discover, play, and grow every day.
            </p>
          </Reveal>

          <Reveal staggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1522661067900-ab828854cd6b?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1427504494785-319ce5156695?q=80&w=800&auto=format&fit=crop"
            ].map((src, idx) => (
              <RevealItem key={idx} className="overflow-hidden rounded-2xl h-64 group bg-slate-100 shadow-sm border border-slate-200/50">
                <img
                  src={src}
                  alt={`Gallery Image ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 4. SESSION TIMES */}
      <section className="py-14 lg:py-20 bg-transparent border-t border-slate-200/50">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <Reveal className="bg-[#FF6321] rounded-3xl p-8 lg:p-14 shadow-xl shadow-orange-200 flex flex-col lg:flex-row items-center justify-between gap-12 text-white relative overflow-hidden group">
            <FloatingShape className="absolute right-0 top-0 w-64 h-64 bg-white opacity-5 rounded-full filter blur-xl transform translate-x-1/3 -translate-y-1/3 transition-transform duration-1000 group-hover:scale-110" />
            <FloatingShape
              delay={1}
              duration={10}
              className="absolute left-0 bottom-0 w-48 h-48 bg-black opacity-5 rounded-full filter blur-xl transform -translate-x-1/4 translate-y-1/4 transition-transform duration-1000 group-hover:scale-110"
            />

            <div className="lg:w-1/2 relative z-10">
              <h3 className="text-sm font-bold uppercase tracking-widest text-orange-200 mb-4">
                Schedule
              </h3>
              <h2 className="text-4xl lg:text-5xl font-extrabold mb-6 tracking-tight">
                Our Session Times
              </h2>
              <p className="text-orange-50 text-lg max-w-md leading-relaxed">
                We operate from Monday to Friday, providing a structured yet
                vibrant daily routine for our students.
              </p>
            </div>
            <div className="lg:w-1/2 w-full max-w-lg bg-white text-slate-900 rounded-2xl p-8 shadow-xl relative z-10 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-slate-100 group/item">
                  <span className="font-bold text-slate-700 group-hover/item:text-[#FF6321] transition-colors">
                    Monday - Friday
                  </span>
                  <span className="text-[#FF6321] font-extrabold bg-[#FF6321]/10 px-4 py-2 rounded-lg">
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
        className="py-14 lg:py-20 bg-transparent border-t border-slate-200/50"
        id="contact"
      >
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <Reveal className="mb-12 max-w-2xl">
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#FF6321] mb-2">
              Get in Touch
            </h3>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
              We'd Love to Hear From You
            </h2>
            <p className="text-lg text-slate-600">
              Ready to enroll or have questions about our curriculum? Reach out
              to us directly or visit our school.
            </p>
          </Reveal>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <Reveal
              direction="up"
              className="lg:col-span-7 bg-white/40 backdrop-blur-sm p-8 md:p-10 rounded-3xl border border-slate-200/50"
            >
              <form
                action="https://formspree.io/f/xojbazpe"
                method="POST"
                className="space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      Parent's Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-[#FF6321] focus:ring-1 focus:ring-[#FF6321] outline-none transition-all bg-white"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-[#FF6321] focus:ring-1 focus:ring-[#FF6321] outline-none transition-all bg-white"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-[#FF6321] focus:ring-1 focus:ring-[#FF6321] outline-none transition-all bg-white"
                    placeholder="0813 483 2081"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-[#FF6321] focus:ring-1 focus:ring-[#FF6321] outline-none transition-all bg-white"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="btn-glow w-full py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-lg transition-colors"
                >
                  Send Message
                </button>
              </form>
            </Reveal>

            <Reveal staggerChildren className="lg:col-span-5 space-y-6">
              <RevealItem>
                <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/50 flex items-start gap-4 hover:border-[#FF6321] hover:shadow-md hover:-translate-y-1 transition-all">
                  <div className="w-12 h-12 bg-[#FF6321]/10 text-[#FF6321] flex items-center justify-center rounded-xl shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg mb-1">
                      Our Location
                    </h4>
                    <p className="text-slate-600 text-sm mb-3">
                      23 Ihediohama Street, Diobu,
                      <br />
                      Port Harcourt, River State
                    </p>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=23+ihediohama+street,+diobu,+port+harcourt+River+state"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FF6321] font-bold text-sm hover:underline"
                    >
                      Get Directions
                    </a>
                  </div>
                </div>
              </RevealItem>

              <RevealItem>
                <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/50 flex items-start gap-4 hover:border-[#FF6321] hover:shadow-md hover:-translate-y-1 transition-all">
                  <div className="w-12 h-12 bg-slate-100 text-slate-600 flex items-center justify-center rounded-xl shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg mb-1">
                      Call Us
                    </h4>
                    <p className="text-slate-600 text-sm mb-3">
                      We're available Monday to Friday
                    </p>
                    <a
                      href="tel:08134832081"
                      className="block text-xl font-extrabold text-[#FF6321] hover:text-[#e5591e] transition-colors mb-2"
                    >
                      0813 483 2081
                    </a>
                    <a
                      href="https://wa.me/2348134832081"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-slate-500 font-semibold text-sm hover:text-slate-800 transition-colors"
                    >
                      Message on WhatsApp
                    </a>
                  </div>
                </div>
              </RevealItem>

              <RevealItem>
                <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/50 flex items-start gap-4 hover:border-[#FF6321] hover:shadow-md hover:-translate-y-1 transition-all">
                  <div className="w-12 h-12 bg-slate-100 text-slate-600 flex items-center justify-center rounded-xl shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg mb-1">
                      Opening Hours
                    </h4>
                    <p className="text-slate-600 text-sm">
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
