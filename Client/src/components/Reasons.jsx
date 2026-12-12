import React from 'react';
import Swiperimg from './Swiperimg';
import { ShieldCheck, Zap, Compass } from 'lucide-react';

const Reasons = () => {
  const pillars = [
    {
      icon: Zap,
      title: 'Quick & Precision-Guided Process',
      desc: 'Streamlined workflows, automated document checklists, and milestone tracking eliminate costly embassy delays.',
    },
    {
      icon: ShieldCheck,
      title: '99.2% Visa Approval Record',
      desc: 'Every file undergoes multi-point compliance verification tailored to the latest 2026 immigration rules.',
    },
    {
      icon: Compass,
      title: 'End-to-End Sovereign Concierge',
      desc: 'From IELTS/PTE prep and university shortlisting to post-arrival housing, our advisors stay with you at every step.',
    },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Pillars */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#9E1B24] to-[#6E1117] text-white rounded-3xl p-8 shadow-2xl border border-[#D4AF37]/40 flex flex-col justify-between space-y-6">
          {pillars.map((p, idx) => (
            <div key={idx} className={idx !== pillars.length - 1 ? 'pb-6 border-b border-white/15' : ''}>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-white/15 border border-[#D4AF37]/50 flex items-center justify-center">
                  <p.icon className="w-5 h-5 text-[#F3D97D]" />
                </div>
                <h3 className="text-xl font-bold text-[#F3D97D] font-editorial">{p.title}</h3>
              </div>
              <p className="text-sm text-rose-100 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Right Showcase */}
        <div className="lg:col-span-7 royal-gradient rounded-3xl p-8 sm:p-10 shadow-2xl border border-[#D4AF37]/40 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
              The AspireAbroad Distinction
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 mb-4">
              Why Global Applicants Choose Our Concierge
            </h2>
          </div>
          <Swiperimg />
        </div>
      </div>
    </section>
  );
};

export default Reasons;
