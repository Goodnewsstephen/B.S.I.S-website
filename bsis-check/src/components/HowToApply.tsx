import React from 'react';
import { Reveal, RevealItem } from './Reveal';

export function HowToApply() {
  const steps = [
    {
      num: "01",
      title: "Enquire",
      desc: "Submit our quick online enquiry and our admissions team will be in touch within 24 hours."
    },
    {
      num: "02",
      title: "Visit Campus",
      desc: "Tour our classrooms, meet our educators and feel the Blooming Seed spirit first-hand."
    },
    {
      num: "03",
      title: "Apply",
      desc: "Complete the application form along with the required documents and a small registration fee."
    },
    {
      num: "04",
      title: "Welcome",
      desc: "Receive your offer letter, settle in with our orientation programme and begin the adventure!"
    }
  ];

  return (
    <section className="py-14 lg:py-20 bg-transparent border-t border-slate-200/50 relative z-10 w-full" id="how-to-apply">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 text-center">
        <RevealItem className="inline-block px-4 py-1.5 bg-transparent border border-orange-200 text-[#FF6321] text-xs font-bold uppercase tracking-widest rounded-full mb-6 relative">
          HOW TO APPLY
        </RevealItem>
        <RevealItem>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#0B1A2A] tracking-tight mb-16">
            Four Easy Steps
          </h2>
        </RevealItem>

        <Reveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {steps.map((step, idx) => (
            <RevealItem key={idx} className="bg-[#FFFAF5] rounded-3xl p-8 relative overflow-hidden group hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-4xl md:text-5xl font-black text-[#FF6321] mb-6">
                {step.num}
              </h3>
              <h4 className="text-xl font-bold text-slate-900 mb-4 tracking-tight">
                {step.title}
              </h4>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">
                {step.desc}
              </p>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
