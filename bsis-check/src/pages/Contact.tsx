import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Reveal, RevealItem } from '../components/Reveal';

export default function Contact() {
  return (
    <div className="w-full bg-transparent font-sans text-slate-900 min-h-screen">
      <div className="bg-transparent py-14 md:py-20 border-b border-slate-200/50">
        <Reveal staggerChildren className="max-w-[1200px] mx-auto px-6 md:px-12 text-center">
           <RevealItem className="inline-block px-3 py-1 bg-[#FF6321]/10 text-[#FF6321] text-xs font-bold uppercase tracking-widest rounded-full mb-6">
            Get In Touch
           </RevealItem>
           <RevealItem>
             <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">Contact Us</h1>
           </RevealItem>
           <RevealItem>
             <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">We're here to answer any questions you have about our school, admissions, or curriculum.</p>
           </RevealItem>
        </Reveal>
      </div>

      <section className="py-14 lg:py-20 max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Contact Information */}
          <Reveal staggerChildren direction="right" className="lg:col-span-5 space-y-8">
            <RevealItem>
              <h2 className="text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">Let's Talk</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-10">
                Whether you're ready to enroll, or just looking to learn more about the curriculum and environment at Blooming Seed International School, our team is ready to speak with you.
              </p>
            </RevealItem>

            <RevealItem className="space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-start gap-4 hover:border-[#FF6321] hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 bg-[#FF6321]/10 text-[#FF6321] flex items-center justify-center rounded-xl shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg mb-1">Our Location</h4>
                  <p className="text-slate-600 text-sm">23 Ihediohama Street, Diobu,<br/>Port Harcourt, River State</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-start gap-4 hover:border-[#FF6321] hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 bg-slate-100 text-slate-600 flex items-center justify-center rounded-xl shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg mb-1">Call Us</h4>
                  <p className="text-slate-500 text-sm mb-2">We are available during school hours.</p>
                  <a href="tel:08134832081" className="block text-xl font-extrabold text-[#FF6321] hover:text-[#e5591e] transition-colors mb-1">0813 483 2081</a>
                  <a href="https://wa.me/2348134832081" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-slate-600 font-semibold text-sm hover:text-slate-900 transition-colors">
                    Also available on WhatsApp
                  </a>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-start gap-4 hover:border-[#FF6321] hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 bg-slate-100 text-slate-600 flex items-center justify-center rounded-xl shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg mb-1">Email Us</h4>
                  <a href="mailto:bloomingseed@gmail.com" className="text-slate-600 font-medium hover:text-[#FF6321] transition-colors">bloomingseed@gmail.com</a>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-start gap-4 hover:border-[#FF6321] hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 bg-slate-100 text-slate-600 flex items-center justify-center rounded-xl shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg mb-1">School Hours</h4>
                  <p className="text-slate-600 text-sm">Monday - Friday<br/>7:00 AM - 3:00 PM</p>
                </div>
              </div>
            </RevealItem>
          </Reveal>

          {/* Contact Form */}
          <Reveal direction="up" delay={0.2} className="lg:col-span-7 bg-white p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl h-fit gap-8 flex flex-col group hover:border-[#FF6321]/30 transition-colors duration-500">
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Send a Message</h3>
            <form action="https://formspree.io/f/xojbazpe" method="POST" className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">First Name</label>
                  <input type="text" name="firstName" required className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-[#FF6321] focus:ring-1 focus:ring-[#FF6321] outline-none transition-all bg-slate-50 hover:bg-white" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Last Name</label>
                  <input type="text" name="lastName" required className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-[#FF6321] focus:ring-1 focus:ring-[#FF6321] outline-none transition-all bg-slate-50 hover:bg-white" placeholder="Doe" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                <input type="email" name="email" required className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-[#FF6321] focus:ring-1 focus:ring-[#FF6321] outline-none transition-all bg-slate-50 hover:bg-white" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                <input type="tel" name="phone" className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-[#FF6321] focus:ring-1 focus:ring-[#FF6321] outline-none transition-all bg-slate-50 hover:bg-white" placeholder="0813 483 2081" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">How can we help?</label>
                <textarea name="message" required rows={5} className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-[#FF6321] focus:ring-1 focus:ring-[#FF6321] outline-none transition-all bg-slate-50 hover:bg-white" placeholder="Please type your message here..."></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 mt-4">
                Send Message
              </button>
            </form>
          </Reveal>

        </div>
      </section>
    </div>
  );
}
