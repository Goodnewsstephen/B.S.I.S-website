import { Clock, Mail, MapPin, Phone, HelpCircle, School, MessagesSquare, Facebook, MessageCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { Reveal, RevealItem } from '../components/Reveal';

const heroImage = "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2000&auto=format&fit=crop";

const contactFaqs = [
  { question: "How do I apply?", answer: "You can apply by visiting our campus for to pick up a form or by starting an inquiry with our admissions team via email or WhatsApp." },
  { question: "What age groups do you accept?", answer: "We accept children into early years (crèche & nursery) through primary school." },
  { question: "Do you offer transportation?", answer: "Transportation services may be available depending on your location. Please contact administration for routes." },
  { question: "What curriculum do you use?", answer: "We provide a world-class curriculum designed to promote academic excellence, character development, and critical thinking." }
];

export default function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaq(idx === openFaq ? null : idx);
  };

  return (
    <div className="w-full bg-white font-sans text-slate-900 min-h-screen">
      {/* HERO BANNER SECTION */}
      <div className="relative py-24 md:py-32 overflow-hidden flex items-center justify-center border-b border-zinc-800">
        <div className="absolute inset-0 z-0">
          <img src={heroImage} alt="Contact Us" className="w-full h-full object-cover scale-105" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#F7F7F7]"></div>
          <div className="absolute inset-0 bg-black/30 mix-blend-multiply"></div>
        </div>

        <Reveal
          staggerChildren
          direction="up"
          className="max-w-[1200px] mx-auto px-6 md:px-12 text-center relative z-10 w-full"
        >
           <RevealItem className="inline-block px-3 py-1 bg-[#e61e25]/20 text-[#e61e25] text-xs font-bold uppercase tracking-widest rounded-full mb-6 border border-[#e61e25]/30">
            Get In Touch
           </RevealItem>
           <RevealItem>
             <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-white mb-6 tracking-tight drop-shadow-lg">Contact Us</h1>
           </RevealItem>
           <RevealItem>
             <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed drop-shadow-md">Have questions or want to learn more about our school? Get in touch with us today. We're here to help and would love to hear from you.</p>
           </RevealItem>
        </Reveal>
      </div>

      <section className="py-14 lg:py-24 max-w-[1200px] mx-auto px-6 md:px-12 bg-white space-y-20">
        
        {/* 4. Visit the School Section & 5. WhatsApp CTA */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal className="bg-[#e61e25] text-white p-10 md:p-14 rounded-3xl shadow-xl flex flex-col justify-center relative overflow-hidden group">
            <div className="relative z-10">
              <h2 className="text-3xl font-extrabold mb-4">Visit Our Campus</h2>
              <p className="text-red-100 text-lg mb-8 max-w-sm">We welcome prospective parents and students to tour our facilities, meet our educators, and experience our learning environment firsthand.</p>
              <a href="https://wa.me/2348134832081?text=Hello,%20I%20would%20like%20to%20learn%20more%20about%20admissions%20at%20Blooming%20Seed%20International%20School." target="_blank" rel="noreferrer" className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#e61e25] rounded-xl font-bold hover:bg-slate-50 transition-colors shadow-lg">
                Book a School Tour
              </a>
            </div>
            <School className="absolute -bottom-10 -right-10 w-64 h-64 text-white opacity-5 transform group-hover:scale-110 transition-transform duration-700" />
          </Reveal>
          <Reveal delay={0.2} className="bg-black text-white p-10 md:p-14 rounded-3xl shadow-xl flex flex-col justify-center relative overflow-hidden group">
            <div className="relative z-10">
              <h2 className="text-3xl font-extrabold mb-4">Need Immediate Assistance?</h2>
              <p className="text-slate-400 text-lg mb-8 max-w-sm">Our admissions team is available to answer your questions through WhatsApp.</p>
              <a href="https://wa.me/2348134832081?text=Hello,%20I%20would%20like%20to%20learn%20more%20about%20admissions%20at%20Blooming%20Seed%20International%20School." target="_blank" rel="noreferrer" className="inline-flex items-center justify-center px-8 py-4 bg-[#25D366] text-white rounded-xl font-bold hover:bg-[#20bd5a] transition-colors shadow-lg gap-3">
                <MessageCircle size={20} />
                Contact Admissions
              </a>
            </div>
            <MessageCircle className="absolute -bottom-10 -right-10 w-64 h-64 text-white opacity-5 transform group-hover:scale-110 transition-transform duration-700" />
          </Reveal>
        </div>

        {/* 6. Frequently Asked Questions */}
        <div className="max-w-3xl mx-auto">
          <Reveal className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Frequently Asked Questions</h2>
            <p className="text-slate-600">Find quick answers to common questions.</p>
          </Reveal>
          <Reveal staggerChildren className="space-y-4">
            {contactFaqs.map((faq, idx) => (
              <RevealItem key={idx} className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden">
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between font-bold text-lg text-slate-900 group"
                >
                  <span className="group-hover:text-[#e61e25] transition-colors">{faq.question}</span>
                  <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openFaq === idx ? 'bg-[#e61e25] text-white' : 'bg-slate-200 text-slate-600 group-hover:bg-[#e61e25]/10 group-hover:text-[#e61e25]'}`}>
                    {openFaq === idx ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </div>
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-6 text-slate-600 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </RevealItem>
            ))}
          </Reveal>
        </div>

        {/* 3. Interactive Map */}
        <Reveal className="w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden border border-slate-200 shadow-sm relative">
           <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15904.30908861053!2d6.986866199999999!3d4.795126!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1069ce8dd1055555%3A0xcfabcff8da61bcdd!2sDiobu%2C%20Port%20Harcourt%2C%20Rivers%2C%20Nigeria!5e0!3m2!1sen!2sus!4v1716382101000!5m2!1sen!2sus" 
              className="absolute inset-0 w-full h-full border-0"
              allowFullScreen={true}
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Blooming Seed International School Map Location"
            ></iframe>
        </Reveal>

        {/* Contact Form Section */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start pt-10 border-t border-slate-200">
          
          {/* Contact Information */}
          <Reveal staggerChildren direction="right" className="lg:col-span-5 space-y-8">
            <RevealItem>
              <h2 className="text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">Let's Talk</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                Whether you're ready to enroll, or just looking to learn more about the curriculum and environment at Blooming Seed International School, our team is ready to speak with you.
              </p>
              
              {/* 7. Social Media Links */}
              <div className="mb-10">
                <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Follow Us</h4>
                <div className="flex items-center gap-4">
                  <a href="#" aria-label="Facebook Profile" className="w-12 h-12 rounded-xl bg-[#1877F2]/10 text-[#1877F2] flex items-center justify-center hover:bg-[#1877F2] hover:text-white transition-all hover:-translate-y-1">
                    <Facebook size={24} />
                  </a>
                </div>
              </div>
            </RevealItem>

            <RevealItem className="space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-start gap-4 hover:border-[#e61e25] hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 bg-[#e61e25]/10 text-[#e61e25] flex items-center justify-center rounded-xl shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg mb-1">Our Location</h4>
                  <p className="text-slate-600 text-sm">23 Ihediohama Street, Diobu,<br/>Port Harcourt, River State</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-start gap-4 hover:border-[#e61e25] hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 bg-slate-100 text-slate-600 flex items-center justify-center rounded-xl shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg mb-1">Chat on WhatsApp</h4>
                  <p className="text-slate-500 text-sm mb-2">We are available during school hours.</p>
                  <a href="tel:08134832081" className="block text-xl font-extrabold text-[#e61e25] hover:text-[#c41920] transition-colors mb-1">0813 483 2081</a>
                  <a href="https://wa.me/2348134832081?text=Hello,%20I%20would%20like%20to%20learn%20more%20about%20admissions%20at%20Blooming%20Seed%20International%20School." target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-slate-600 font-semibold text-sm hover:text-slate-900 transition-colors">
                    Also available on WhatsApp
                  </a>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-start gap-4 hover:border-[#e61e25] hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 bg-slate-100 text-slate-600 flex items-center justify-center rounded-xl shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg mb-1">Email Us</h4>
                  <a href="mailto:bloomingseed@gmail.com" className="text-slate-600 font-medium hover:text-[#e61e25] transition-colors">bloomingseed@gmail.com</a>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-start gap-4 hover:border-[#e61e25] hover:shadow-md hover:-translate-y-1 transition-all duration-300">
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
          <Reveal direction="up" delay={0.2} className="lg:col-span-7 bg-white p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl h-fit gap-8 flex flex-col group hover:border-[#e61e25]/30 transition-colors duration-500">
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Send a Message</h3>
            <form action="https://formspree.io/f/xojbazpe" method="POST" className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">First Name</label>
                  <input type="text" name="firstName" required className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-[#e61e25] focus:ring-1 focus:ring-[#e61e25] outline-none transition-all bg-slate-50 hover:bg-white" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Last Name</label>
                  <input type="text" name="lastName" required className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-[#e61e25] focus:ring-1 focus:ring-[#e61e25] outline-none transition-all bg-slate-50 hover:bg-white" placeholder="Doe" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                <input type="email" name="email" required className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-[#e61e25] focus:ring-1 focus:ring-[#e61e25] outline-none transition-all bg-slate-50 hover:bg-white" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                <input type="tel" name="phone" className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-[#e61e25] focus:ring-1 focus:ring-[#e61e25] outline-none transition-all bg-slate-50 hover:bg-white" placeholder="0813 483 2081" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">How can we help?</label>
                <textarea name="message" required rows={5} className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-[#e61e25] focus:ring-1 focus:ring-[#e61e25] outline-none transition-all bg-slate-50 hover:bg-white" placeholder="Please type your message here..."></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-black hover:bg-zinc-900 text-white rounded-xl font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 mt-4">
                Send Message
              </button>
            </form>
          </Reveal>

        </div>
      </section>
    </div>
  );
}
