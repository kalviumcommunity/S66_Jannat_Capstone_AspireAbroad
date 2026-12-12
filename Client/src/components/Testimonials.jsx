import React from 'react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Aarav Mehta',
    role: 'Software Engineer • Canada PR (Express Entry)',
    avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    quote:
      'AspireAbroad guided my CRS optimization and ECA filing seamlessly. My Express Entry PR was approved in under 5 months without a single document query.',
  },
  {
    name: 'Sophia Patel',
    role: 'MSc Data Science • University of Melbourne',
    avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    quote:
      'From university shortlisting to IELTS mock scoring and Subclass 500 filing, the live Visa Tracker kept me confident at every milestone.',
  },
  {
    name: 'Liam Carter',
    role: 'Product Manager • UK Skilled Worker Visa',
    avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
    quote:
      'The Document Vault and real-time advisor desk made relocating to London effortless. Truly a five-star concierge experience.',
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0B1D3A]/[0.03] border-t border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#9E1B24]">
            Verified Client Stories
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#0B1D3A] mt-2">
            Trusted by Global Achievers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-7 border border-[#D4AF37]/30 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between relative"
            >
              <Quote className="w-8 h-8 text-[#D4AF37]/30 absolute top-6 right-6" />
              <div>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                  ))}
                </div>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6">
                  &ldquo;{r.quote}&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-3.5 pt-4 border-t border-slate-100">
                <img
                  src={r.avatar}
                  alt={r.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-[#D4AF37]"
                />
                <div>
                  <p className="font-bold text-[#0B1D3A] text-sm">{r.name}</p>
                  <p className="text-xs text-slate-500">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
