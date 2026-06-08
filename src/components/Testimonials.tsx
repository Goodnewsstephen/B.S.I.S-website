import { useEffect, useRef } from 'react';
import { Reveal } from './Reveal';
import { MessageSquareQuote } from 'lucide-react';

const testimonials = [
  {
    name: "Mr. Gideon Iluman",
    role: "Parent of Primary 3 Student",
    text: "Blooming Seed International School has provided my child with a strong academic foundation and excellent moral values. I am impressed with the dedication of the teachers."
  },
  {
    name: "Mr. Emue Godgift",
    role: "Parent of Nursery Student",
    text: "The learning environment is warm, safe, and encouraging. My daughter looks forward to school every day and has grown tremendously."
  },
  {
    name: "Mr. Abuchi",
    role: "Parent of Primary 3 Student",
    text: "The school's commitment to excellence and individual attention has helped my son become more confident and academically outstanding."
  },
  {
    name: "Mrs. Joy Enobong",
    role: "Parent of Kindergarten Student",
    text: "BSIS truly understands how to nurture young minds. The teachers are caring, professional, and passionate about education."
  },
  {
    name: "Mrs. Ezihe",
    role: "Parent of Primary 1 Student",
    text: "Choosing Blooming Seed International School was one of the best decisions for my child. The school balances academics and character development perfectly."
  }
];

export function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-16 md:py-24 bg-white border-t border-slate-100 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 mb-10">
        <Reveal className="text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 tracking-tight mb-3">
            What Parents Say About Us
          </h2>
          <p className="text-xs md:text-sm text-slate-500 max-w-2xl mx-auto uppercase tracking-wide">
            Trusted by parents for quality education, character development, and academic excellence.
          </p>
        </Reveal>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="relative flex overflow-x-hidden group rounded-3xl" style={{ WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}>
          <div className="animate-marquee flex gap-4 whitespace-nowrap py-4 group-hover:pause items-stretch">
            {[...testimonials, ...testimonials].map((testimonial, idx) => (
              <div 
                key={idx} 
                className="w-[280px] shrink-0 bg-slate-50 border border-slate-200/60 rounded-2xl p-5 flex flex-col gap-3 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 whitespace-normal"
              >
                <div className="text-[#e61e25]">
                  <MessageSquareQuote size={24} strokeWidth={1.5} />
                </div>
                <p className="text-slate-600 leading-snug italic text-sm">
                  "{testimonial.text}"
                </p>
                <div className="mt-auto pt-4 border-t border-slate-200/60">
                  <h4 className="font-bold text-slate-900 text-sm">{testimonial.name}</h4>
                  <p className="text-xs text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
