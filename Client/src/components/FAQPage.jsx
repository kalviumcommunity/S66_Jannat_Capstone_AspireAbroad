import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const CountryFAQSection = () => {
  const countryFAQs = [
    {
      country: 'Canada',
      image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=800&q=80',
      questions: [
        { q: 'What are the processing times for Canadian visas?', a: 'Visitor visas typically take 14–30 days, while Express Entry PR averages 6 months.' },
        { q: 'Do I need IELTS for Canada immigration?', a: 'Yes, CLB-calibrated language testing (IELTS/CELPIP) is mandatory for Express Entry and Study SDS.' },
        { q: 'What is the Express Entry system?', a: 'Canada’s points-based CRS system ranking skilled candidates for Permanent Residency invitations.' },
      ],
    },
    {
      country: 'United Kingdom',
      image: 'https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=800&q=80',
      questions: [
        { q: "What's the UK visa fee structure?", a: 'Standard Visitor starts at £115, Student visa at £490, and Skilled Worker from £719.' },
        { q: 'Can I switch visas within the UK?', a: 'Students and Graduate Route holders can switch to Skilled Worker inside the UK; visitor visas cannot.' },
        { q: 'What is the Immigration Health Surcharge?', a: 'An annual fee (£776–£1,035/yr) granting full access to UK NHS healthcare.' },
      ],
    },
    {
      country: 'Australia',
      image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80',
      questions: [
        { q: "How does Australia's points system work?", a: 'SkillSelect awards points for age, skilled work experience, qualifications, and Superior English (65+ minimum).' },
        { q: 'What are regional visa options?', a: 'Subclass 491 & regional study pathways grant bonus points and extended post-study work rights.' },
        { q: 'Is health insurance mandatory?', a: 'Yes, OSHC is mandatory for all Student (Subclass 500) visa holders.' },
      ],
    },
    {
      country: 'United States',
      image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=800&q=80',
      questions: [
        { q: "What's the difference between H-1B and L-1?", a: 'H-1B is for specialty occupations via cap lottery; L-1 is for intracompany executive/specialist transfers.' },
        { q: 'How does EB-2 NIW work?', a: 'National Interest Waiver lets qualified professionals self-petition for a Green Card without PERM.' },
        { q: 'What is STEM OPT?', a: 'F-1 STEM graduates can work in the U.S. for up to 36 months post-graduation.' },
      ],
    },
  ];

  const [expandedItems, setExpandedItems] = useState({ '0-0': true });

  const toggleItem = (countryIndex, qIndex) => {
    setExpandedItems((prev) => ({
      ...prev,
      [`${countryIndex}-${qIndex}`]: !prev[`${countryIndex}-${qIndex}`],
    }));
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-50 border border-[#D4AF37]/40 text-[#0B1D3A] text-xs font-bold uppercase tracking-widest mb-3">
          <HelpCircle className="w-3.5 h-3.5 text-[#D4AF37]" /> Essential Briefings
        </span>
        <h2 className="text-3xl sm:text-5xl font-bold text-[#0B1D3A]">
          Country-Specific Visa FAQs
        </h2>
        <p className="text-slate-600 mt-3 text-base sm:text-lg">
          Clarity on processing timelines, language thresholds, and settlement pathways.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
        {countryFAQs.map((country, countryIndex) => (
          <div
            key={countryIndex}
            className="bg-white rounded-2xl border border-[#D4AF37]/30 shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col"
          >
            <div className="relative h-44 overflow-hidden bg-[#071327]">
              <img
                src={country.image}
                alt={country.country}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071327]/90 via-[#071327]/30 to-transparent flex items-end p-5">
                <h3 className="text-xl font-bold text-white font-royal">{country.country}</h3>
              </div>
            </div>

            <div className="p-5 flex-1 space-y-3">
              {country.questions.map((question, qIndex) => {
                const isOpen = !!expandedItems[`${countryIndex}-${qIndex}`];
                return (
                  <div key={qIndex} className="border-b border-slate-100 last:border-0 pb-3 last:pb-0">
                    <button
                      onClick={() => toggleItem(countryIndex, qIndex)}
                      className="w-full flex justify-between items-start text-left gap-2.5 cursor-pointer group"
                    >
                      <span className="text-sm font-semibold text-[#0B1D3A] group-hover:text-[#9E1B24] transition flex-1">
                        {question.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2 text-xs text-slate-600 leading-relaxed pl-1">
                        {question.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CountryFAQSection;