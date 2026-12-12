import React from 'react';
import Australia from '../assets/Australia.png';
import Canada from '../assets/Canada.png';
import England from '../assets/England.png';
import USA from '../assets/USA.png';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

const Countries = () => {
  const navigate = useNavigate();

  const destinations = [
    {
      src: Australia,
      alt: 'Australia',
      tag: 'SkillSelect & Subclass 189/500',
      desc: 'World-ranked Group of Eight universities, high-demand skilled migration, and coastal quality of life.',
      highlight: '4 Visa Pathways',
    },
    {
      src: Canada,
      alt: 'Canada',
      tag: 'Express Entry & PGWP',
      desc: 'Fast-track Permanent Residency via CRS, leading STEM hubs, and welcoming post-study work permits.',
      highlight: 'Fast-Track PR',
    },
    {
      src: England,
      alt: 'UK',
      tag: 'Russell Group & Skilled Route',
      desc: 'Heritage academic institutions, 2-year Graduate Route, and Global Talent sponsorship opportunities.',
      highlight: '2-Yr Graduate Visa',
    },
    {
      src: USA,
      alt: 'USA',
      tag: 'F-1, H-1B & EB-2 NIW',
      desc: 'Ivy League & STEM OPT innovation corridors, specialty occupation sponsorship, and direct NIW pathways.',
      highlight: 'Global Innovation Hub',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="countries">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-50 border border-[#D4AF37]/40 text-[#0B1D3A] text-xs font-bold uppercase tracking-widest mb-3">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> Sovereign Destinations
        </span>
        <h2 className="text-3xl sm:text-5xl font-bold text-[#0B1D3A] leading-tight">
          Countries We Empower for Global Mobility
        </h2>
        <p className="text-slate-600 mt-3 text-base sm:text-lg">
          Select a destination to explore curated Tourist, Study, Work, and Permanent Residency visa frameworks.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
        {destinations.map((item, idx) => (
          <div
            key={idx}
            onClick={() => navigate(`/visas/${item.alt}`)}
            className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-[#D4AF37]/30 shadow-lg hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
          >
            <div className="relative h-60 overflow-hidden bg-[#071327]">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src={item.src}
                alt={item.alt}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071327]/90 via-transparent to-transparent" />
              <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#071327]/85 border border-[#D4AF37]/50 text-[#F3D97D] text-[11px] font-bold">
                {item.highlight}
              </span>
              <div className="absolute bottom-3 left-4 right-4">
                <p className="text-[11px] uppercase tracking-widest text-[#F3D97D] font-semibold">
                  {item.tag}
                </p>
                <h3 className="text-2xl font-bold text-white font-royal">{item.alt}</h3>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between">
              <p className="text-sm text-slate-600 leading-relaxed mb-5">{item.desc}</p>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/visas/${item.alt}`);
                }}
                className="w-full py-2.5 px-4 rounded-xl royal-gradient text-[#F3D97D] font-semibold text-sm flex items-center justify-center gap-2 group-hover:brightness-110 transition cursor-pointer"
              >
                Explore Visas <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Countries;
