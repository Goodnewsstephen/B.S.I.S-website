import { useState } from 'react';
import { Reveal, RevealItem } from './Reveal';
import { Plus, Minus } from 'lucide-react';

const faqData = [
  {
    question: "What age groups do you admit?",
    answer: "Blooming Seed International School welcomes children across different age groups, from early years to primary school levels. Contact us for specific admission requirements."
  },
  {
    question: "What curriculum do you offer?",
    answer: "We provide a world-class curriculum designed to promote academic excellence, creativity, critical thinking, leadership, and character development."
  },
  {
    question: "Where is the school located?",
    answer: "Blooming Seed International School is located in Port Harcourt, providing a safe and nurturing learning environment for children."
  },
  {
    question: "How do I apply for admission?",
    answer: "Parents can begin the admission process by visiting our school, contacting our admissions team, or completing an inquiry through our website."
  },
  {
    question: "Do you offer extracurricular activities?",
    answer: "Yes. We provide a variety of extracurricular activities, including sports, arts, music, cultural programs, leadership training, and educational clubs."
  },
  {
    question: "What makes Blooming Seed International School different?",
    answer: "We focus on nurturing confident, responsible, and academically excellent children through personalized learning, experienced educators, and a supportive environment."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-14 lg:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-[800px] mx-auto px-6 md:px-12">
        <Reveal className="text-center mb-12">
          <h3 className="text-sm font-bold uppercase tracking-widest text-[#e61e25] mb-2">
            Got Questions?
          </h3>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
        </Reveal>
        <Reveal staggerChildren className="space-y-4">
          {faqData.map((faq, index) => (
            <RevealItem key={index}>
              <div 
                className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${openIndex === index ? 'border-[#e61e25] shadow-md' : 'border-slate-200 hover:border-slate-300'}`}
              >
                <button
                  onClick={() => toggleOpen(index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <span className="font-bold text-lg text-slate-900 pr-8">{faq.question}</span>
                  <span className={`shrink-0 flex items-center justify-center w-8 h-8 rounded-full rounded-full transition-colors ${openIndex === index ? 'bg-[#e61e25] text-white' : 'bg-slate-100 text-slate-500'}`}>
                    {openIndex === index ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                <div 
                  className={`px-6 pb-6 text-slate-600 leading-relaxed transition-all duration-300 text-base ${openIndex === index ? 'block' : 'hidden'}`}
                >
                  {faq.answer}
                </div>
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
