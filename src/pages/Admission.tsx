import { BookOpen, GraduationCap, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal, RevealItem } from '../components/Reveal';
import { FloatingShape } from '../components/FloatingShape';
import { HowToApply } from '../components/HowToApply';

// import heroImage from '../assets/images/pen.jpg';
const heroImage = "https://images.unsplash.com/photo-1427504494785-319ce5156695?q=80&w=2000&auto=format&fit=crop";

export default function Admission() {
  const services = [
    {
      title: "Creche & Nursery",
      icon: "01",
      desc: "For our youngest seeds, we offer a nurturing environment that focuses on sensory development, early socialization, and play-based learning.",
      features: ["Early literacy", "Social skills development", "Safe play areas", "Caring staff"]
    },
    {
      title: "Primary Education",
      icon: "02",
      desc: "Our primary education curriculum is designed to build a solid academic foundation. We encourage critical thinking, creativity, and a love for learning.",
      features: ["Comprehensive curriculum", "Focus on reading and math", "Science exploration", "Physical education"]
    },
    {
      title: "Secondary School",
      icon: "03",
      desc: "Our secondary education provides a robust, challenge-driven curriculum that equips students for higher education, emphasizing academic excellence and moral leadership.",
      features: ["Advanced academics", "Leadership training", "Career guidance", "Extracurricular clubs"]
    }
  ];

  return (
    <div className="w-full bg-slate-50 font-sans text-slate-900 min-h-screen">
      {/* HERO BANNER SECTION */}
      <div className="relative py-24 md:py-32 overflow-hidden flex items-center justify-center border-b border-zinc-800">
        <div className="absolute inset-0 z-0">
          <img src={heroImage} alt="Admission Application" className="w-full h-full object-cover scale-105" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#F7F7F7]"></div>
          <div className="absolute inset-0 bg-black/30 mix-blend-multiply"></div>
        </div>

        <Reveal
          staggerChildren
          direction="up"
          className="max-w-[1200px] mx-auto px-6 md:px-12 relative z-10 text-center w-full"
        >
           <RevealItem className="inline-block px-3 py-1 bg-[#e61e25]/20 text-[#e61e25] text-xs font-bold uppercase tracking-widest rounded-full mb-6 border border-[#e61e25]/30">
            Admission Information
          </RevealItem>
           <RevealItem>
             <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white mb-6 tracking-tight">Our Programs</h1>
           </RevealItem>
           <RevealItem>
             <p className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed">Providing the right environment for every stage of your child's growth. Comprehensive academic programs designed for holistic student development.</p>
           </RevealItem>
        </Reveal>
      </div>

      <section className="py-14 lg:py-24 max-w-[1200px] mx-auto px-6 md:px-12">
        <Reveal staggerChildren className="space-y-8">
          {services.map((service, idx) => (
            <RevealItem key={idx}>
              <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-8 items-start md:items-center hover:shadow-lg hover:-translate-y-1 hover:border-[#e61e25]/30 transition-all duration-300 group cursor-pointer">
                <div className="w-16 h-16 shrink-0 rounded-2xl bg-[#e61e25]/10 text-[#e61e25] font-bold text-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:bg-[#e61e25] group-hover:text-white">
                  {service.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-[#e61e25] transition-colors">{service.title}</h3>
                  <p className="text-slate-600 text-lg mb-6 leading-relaxed max-w-3xl">{service.desc}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-3">
                         <div className="w-2 h-2 rounded-full bg-[#e61e25]"></div>
                         <span className="text-slate-700 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </RevealItem>
          ))}
        </Reveal>

        <Reveal direction="up" className="mt-20 flex flex-col items-center justify-center text-center p-12 bg-white rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group">
          <FloatingShape delay={0} duration={10} className="absolute top-0 right-0 w-64 h-64 bg-[#e61e25] opacity-5 rounded-full filter blur-3xl transform translate-x-1/2 -translate-y-1/2 transition-transform duration-1000 group-hover:scale-110" />
          <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-6 tracking-tight relative z-10">Ready to Enroll Your Child?</h3>
          <Link to="/contact" className="btn-glow inline-flex justify-center items-center px-8 py-4 bg-[#e61e25] hover:bg-[#c41920] text-white rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-[#e61e25]/40 hover:-translate-y-1 relative z-10">
            Contact Admissions
          </Link>
        </Reveal>
      </section>
      
      <HowToApply />
    </div>
  );
}
