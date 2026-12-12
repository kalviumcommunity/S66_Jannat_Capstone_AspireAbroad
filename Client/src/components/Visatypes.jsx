import React from 'react';
import TouristVisa from '../assets/TouristVisa.png';
import StudyVisa from '../assets/Study Visa.png';
import WorkVisa from '../assets/WorkVisa.png';
import PermanentVisa from '../assets/PermanentVisa.png';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

const visaCards = [
  {
    src: TouristVisa,
    alt: 'Tourist Visa',
    badge: 'Visitor & Business',
    desc: 'Hassle-free tourist and business visitor visas with curated itinerary and financial proof guidance.',
  },
  {
    src: StudyVisa,
    alt: 'Study Visa',
    badge: 'Top Universities',
    desc: 'Explore ranked universities, shortlist degrees, prepare IELTS/PTE, and secure your student permit.',
  },
  {
    src: WorkVisa,
    alt: 'Work Visa',
    badge: 'Global Careers',
    desc: 'Employer-sponsored, Global Talent, H-1B, and Post-Study work permits tailored for skilled talent.',
  },
  {
    src: PermanentVisa,
    alt: 'Permanent Residence',
    badge: 'Long-Term Settlement',
    desc: 'Express Entry PR, Subclass 189/190, UK ILR, and U.S. EB-2 NIW Green Card advisory.',
  },
];

const routeMap = {
  Australia: {
    'Tourist Visa': '/Australia/tourist-australia',
    'Study Visa': '/Australia/Study-Australia',
    'Work Visa': '/Australia/work-australia',
    'Permanent Residence': '/Australia/PR-Australia',
  },
  Canada: {
    'Tourist Visa': '/Canada/tourist-Canada',
    'Study Visa': '/Canada/Study-Canada',
    'Work Visa': '/Canada/work-canada',
    'Permanent Residence': '/Canada/PR-Canada',
  },
  UK: {
    'Tourist Visa': '/UK/tourist-UK',
    'Study Visa': '/UK/Study-UK',
    'Work Visa': '/UK/work-UK',
    'Permanent Residence': '/UK/PR-UK',
  },
  USA: {
    'Tourist Visa': '/USA/tourist-USA',
    'Study Visa': '/USA/Study-USA',
    'Work Visa': '/USA/work-USA',
    'Permanent Residence': '/USA/PR-USA',
  },
};

const Visatypes = ({ country }) => {
  const navigate = useNavigate();

  const handleExploreClick = (visaType) => {
    const target = routeMap[country]?.[visaType];
    if (target) navigate(target);
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[#D4AF37]/40 text-[#0B1D3A] text-xs font-bold uppercase tracking-widest mb-3 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> {country} Visa Categories
        </span>
        <h2 className="text-3xl sm:text-5xl font-bold text-[#0B1D3A]">
          Choose Your {country} Pathway
        </h2>
        <p className="text-slate-600 mt-3 text-base">
          Select a visa category to review real-time eligibility, government fees, and required documents.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
        {visaCards.map((card, idx) => (
          <div
            key={idx}
            onClick={() => handleExploreClick(card.alt)}
            className="group cursor-pointer bg-white rounded-2xl border border-[#D4AF37]/30 shadow-lg hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col"
          >
            <div className="relative h-48 overflow-hidden bg-[#071327]">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src={card.src}
                alt={card.alt}
              />
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#071327]/85 border border-[#D4AF37]/50 text-[#F3D97D] text-[11px] font-bold">
                {card.badge}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#0B1D3A] mb-2 font-editorial">{card.alt}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">{card.desc}</p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleExploreClick(card.alt);
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-[#9E1B24] text-white font-semibold text-sm hover:bg-[#0B1D3A] transition flex items-center justify-center gap-2 cursor-pointer"
              >
                Explore <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Visatypes;