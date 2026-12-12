import React from 'react';
import { FileCheck, CreditCard, Stamp } from 'lucide-react';

const ProcessImg = () => {
  const steps = [
    {
      icon: FileCheck,
      title: 'Enroll & Upload Documents',
      description: 'Create your sovereign profile and upload verified records into our encrypted Document Vault.',
    },
    {
      icon: CreditCard,
      title: 'Case Audit & Fee Settlement',
      description: 'Our specialists verify compliance, optimize your file, and confirm your official visa payment.',
    },
    {
      icon: Stamp,
      title: 'Track Milestones & Receive Visa',
      description: 'Follow all 9 real-time embassy stages on your executive dashboard until passport delivery.',
    },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="royal-card rounded-3xl p-8 sm:p-12 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#9E1B24]">
          Sovereign Workflow
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-12 text-[#0B1D3A]">
          Get Your Visa Approved in{' '}
          <span className="text-[#9E1B24]">3 Seamless Steps</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#D4AF37]/30 flex flex-col items-center hover:shadow-lg transition"
            >
              <div className="w-16 h-16 flex items-center justify-center rounded-2xl royal-gradient text-[#D4AF37] shadow-lg mb-4 ring-2 ring-[#D4AF37]/40">
                <step.icon className="w-8 h-8" />
              </div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#9E1B24] mb-1">
                Step 0{index + 1}
              </span>
              <h3 className="text-lg font-bold mb-2 text-[#0B1D3A] font-editorial">{step.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessImg;
